import { describe, expect, it } from 'vitest'
import {
  INFUSION_SOLUTIONS,
  NEUTRAL_SID,
  acidBaseEffect,
  allowableLoss,
  allowableLossLinear,
  bloodVolume,
  coagCriticalAt,
  coagLevel,
  distribute,
  fibrinogenDose,
  hbAfterLoss,
  metabolisableAnions,
  oxygenDelivery,
  strongIonDifference,
  transfusionIndication,
} from '../widgets/klinik/models/fluid'

const sum = (d: { intravasal: number; interstitiell: number; intrazellulaer: number }) => d.intravasal + d.interstitiell + d.intrazellulaer

describe('Verteilung von Infusionslösungen', () => {
  it('erhält das Volumen', () => {
    for (const s of ['glukose', 'kristalloid', 'kolloid'] as const) expect(sum(distribute(s, 1000, 'normovolaem'))).toBeCloseTo(1000)
  })
  it('lässt Kristalloide zu etwa einem Fünftel intravasal', () => {
    expect(distribute('kristalloid', 1000, 'hypovolaem').intravasal).toBe(200)
  })
  it('verteilt freies Wasser überwiegend intrazellulär', () => {
    const d = distribute('glukose', 1200, 'normovolaem')
    expect(d.intrazellulaer).toBe(800)
    expect(d.intravasal).toBe(100)
  })
  it('hält Kolloide bei Hypovolämie besser intravasal als bei Normovolämie', () => {
    expect(distribute('kolloid', 1000, 'hypovolaem').intravasal).toBeGreaterThan(distribute('kolloid', 1000, 'normovolaem').intravasal)
    expect(distribute('kolloid', 1000, 'normovolaem').interstitiell).toBe(600)
  })
})

describe('Blutvolumen und tolerabler Blutverlust', () => {
  it('schätzt das Blutvolumen', () => {
    expect(bloodVolume(80, 'mann')).toBe(5600)
    expect(bloodVolume(60, 'frau')).toBe(3900)
  })
  it('rechnet den Verlust bis zum Ziel-Hb', () => {
    expect(allowableLoss(5000, 14, 7)).toBeCloseTo(5000 * Math.LN2)
    expect(allowableLoss(5000, 7, 8)).toBe(0)
    expect(allowableLossLinear(5000, 14, 7)).toBeCloseTo(3333.3, 0)
  })
  it('ist mit hbAfterLoss konsistent', () => {
    const loss = allowableLoss(5000, 13, 8)
    expect(hbAfterLoss(13, 5000, loss)).toBeCloseTo(8)
  })
})

describe('Sauerstoffangebot', () => {
  it('liegt beim Gesunden um 1000 ml/min', () => {
    expect(oxygenDelivery(5, 15, 0.98)).toBeGreaterThan(950)
    expect(oxygenDelivery(5, 15, 0.98)).toBeLessThan(1050)
  })
  it('halbiert sich mit dem Hb bei gleichem HZV etwa', () => {
    expect(oxygenDelivery(5, 7.5, 0.98) / oxygenDelivery(5, 15, 0.98)).toBeCloseTo(0.5, 1)
  })
})

describe('Transfusionstrigger', () => {
  it('transfundiert unter 6 g/dl immer', () => {
    expect(transfusionIndication({ hb: 5.8, risk: false, hypoxia: false })).toBe('ja')
  })
  it('macht 6–8 g/dl von Risiko und Hypoxiezeichen abhängig', () => {
    expect(transfusionIndication({ hb: 7, risk: false, hypoxia: false })).toBe('nein')
    expect(transfusionIndication({ hb: 7, risk: true, hypoxia: false })).toBe('ja')
  })
  it('wertet 8–10 g/dl nur bei Hypoxiezeichen individuell', () => {
    expect(transfusionIndication({ hb: 9, risk: true, hypoxia: false })).toBe('nein')
    expect(transfusionIndication({ hb: 9, risk: false, hypoxia: true })).toBe('individuell')
    expect(transfusionIndication({ hb: 11, risk: true, hypoxia: true })).toBe('nein')
  })
})

describe('Verdünnungskoagulopathie', () => {
  it('erreicht zuerst die Fibrinogenschwelle, zuletzt die Thrombozyten', () => {
    expect(coagCriticalAt('fibrinogen')).toBeLessThan(coagCriticalAt('quick'))
    expect(coagCriticalAt('quick')).toBeLessThan(coagCriticalAt('platelets'))
  })
  it('halbiert das Fibrinogen nach etwa 0,7 Blutvolumina', () => {
    expect(coagLevel('fibrinogen', Math.LN2)).toBeCloseTo(1.5)
  })
  it('dosiert Fibrinogen nach Gewicht', () => {
    expect(fibrinogenDose(75, 1)).toBe(3)
    expect(fibrinogenDose(75, -1)).toBe(0)
  })
})

describe('Differenz der starken Ionen', () => {
  const byId = (id: string) => {
    const s = INFUSION_SOLUTIONS.find((x) => x.id === id)
    if (!s) throw new Error(`unbekannte Lösung: ${id}`)
    return s
  }

  it('Kochsalzlösung hat eine SID von null', () => {
    expect(strongIonDifference(byId('nacl'))).toBe(0)
    expect(acidBaseEffect(byId('nacl'))).toBe('azidotisch')
  })

  it('Plasma liegt deutlich über dem neutralen Wert', () => {
    expect(strongIonDifference(byId('plasma'))).toBeGreaterThan(40)
  })

  it('balancierte Lösungen liegen nahe am neutralen Wert', () => {
    for (const id of ['ringer-acetat', 'balanciert-malat']) {
      expect(Math.abs(strongIonDifference(byId(id)) - NEUTRAL_SID)).toBeLessThanOrEqual(3)
      expect(acidBaseEffect(byId(id))).toBe('neutral')
    }
  })

  it('metabolisierbare Anionen fehlen in Kochsalzlösung und tragen die SID der balancierten Lösungen', () => {
    expect(metabolisableAnions(byId('nacl'))).toBe(0)
    expect(metabolisableAnions(byId('ringer-laktat'))).toBeGreaterThan(0)
    expect(metabolisableAnions(byId('balanciert-malat'))).toBeGreaterThan(0)
  })
})
