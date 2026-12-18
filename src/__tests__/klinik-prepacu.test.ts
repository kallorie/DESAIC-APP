import { describe, expect, it } from 'vitest'
import {
  aldreteReady,
  CESSATION_STEPS,
  MODIFICATION_MEASURES,
  smokingPulmonaryRisk,
  smokingWoundRisk,
  aldreteTotal,
  apfelRisk,
  coreTemp,
  doakPauseHours,
  fio2Mask,
  fio2Nasal,
  naloxoneBlock,
  netDepression,
  opioidEffect,
  ponvProphylaxis,
  rcriRisk,
  stopBangRisk,
} from '../widgets/klinik/models/prepacu'

describe('RCRI', () => {
  it('ordnet jeder Punktzahl ein MACE-Risiko zu', () => {
    expect(rcriRisk(0)).toBe(0.4)
    expect(rcriRisk(1)).toBe(0.9)
    expect(rcriRisk(2)).toBe(6.6)
    expect(rcriRisk(3)).toBe(11)
    expect(rcriRisk(6)).toBe(11)
  })

  it('steigt monoton mit der Punktzahl', () => {
    const werte = [0, 1, 2, 3].map(rcriRisk)
    expect(werte).toEqual([...werte].sort((a, b) => a - b))
  })
})

describe('STOP-BANG', () => {
  const alle = (n: number) => Array.from({ length: 8 }, (_, i) => i < n)

  it('wertet bis zwei Punkte als niedriges Risiko', () => {
    expect(stopBangRisk(alle(0))).toBe('niedrig')
    expect(stopBangRisk(alle(2))).toBe('niedrig')
  })

  it('wertet ab fünf Punkten als hohes Risiko', () => {
    expect(stopBangRisk(alle(5))).toBe('hoch')
    expect(stopBangRisk(alle(8))).toBe('hoch')
  })

  it('hebt drei bis vier Punkte auf hoch, wenn zwei STOP-Fragen und ein Zusatzmerkmal positiv sind', () => {
    // S, T positiv plus BMI > 35
    const mitBmi = [true, true, false, false, true, false, false, false]
    expect(stopBangRisk(mitBmi)).toBe('hoch')
  })

  it('bleibt bei drei Punkten ohne Zusatzmerkmal intermediär', () => {
    const ohneZusatz = [true, true, true, false, false, false, false, false]
    expect(stopBangRisk(ohneZusatz)).toBe('intermediär')
  })
})

describe('DOAK-Pause', () => {
  it('verlangt bei niedrigem Blutungsrisiko unabhängig von der Substanz 24 h', () => {
    expect(doakPauseHours('xa', 80, 'niedrig')).toBe(24)
    expect(doakPauseHours('dabigatran', 80, 'niedrig')).toBe(24)
  })

  it('verdoppelt die Pause bei hohem Blutungsrisiko', () => {
    expect(doakPauseHours('xa', 60, 'mittel')).toBe(24)
    expect(doakPauseHours('xa', 60, 'hoch')).toBe(48)
  })

  it('verlängert die Pause für Dabigatran mit fallender Nierenfunktion', () => {
    expect(doakPauseHours('dabigatran', 90, 'hoch')).toBe(48)
    expect(doakPauseHours('dabigatran', 60, 'hoch')).toBe(72)
    expect(doakPauseHours('dabigatran', 40, 'hoch')).toBe(96)
  })

  it('gibt keinen Wert an, wenn die Substanz bei der Nierenfunktion nicht infrage kommt', () => {
    expect(doakPauseHours('dabigatran', 25, 'hoch')).toBeNull()
    expect(doakPauseHours('xa', 10, 'hoch')).toBeNull()
  })
})

describe('PONV', () => {
  it('bildet die Apfel-Inzidenzen ab', () => {
    expect([0, 1, 2, 3, 4].map(apfelRisk)).toEqual([10, 21, 39, 61, 79])
  })

  it('begrenzt Werte außerhalb des Bereichs', () => {
    expect(apfelRisk(-1)).toBe(10)
    expect(apfelRisk(7)).toBe(79)
  })

  it('staffelt die Prophylaxe nach der Zahl der Risikofaktoren', () => {
    expect(ponvProphylaxis(0)).toMatch(/keine/)
    expect(ponvProphylaxis(2)).toMatch(/zwei/)
    expect(ponvProphylaxis(4)).toMatch(/drei bis vier/)
  })
})

describe('Sauerstoffgabe', () => {
  it('rechnet die Nasensonde mit 4 % je Liter', () => {
    expect(fio2Nasal(0)).toBe(20)
    expect(fio2Nasal(4)).toBe(36)
  })

  it('begrenzt die Nasensonde nach oben', () => {
    expect(fio2Nasal(10)).toBe(44)
  })

  it('gibt für die Maske unter 5 l/min keinen sinnvollen Wert', () => {
    expect(Number.isNaN(fio2Mask(3))).toBe(true)
    expect(fio2Mask(8)).toBe(52)
  })
})

describe('Aldrete-Score', () => {
  it('summiert die fünf Kategorien', () => {
    expect(aldreteTotal([2, 2, 2, 2, 2])).toBe(10)
  })

  it('verlegt ab neun Punkten, aber nur ohne Nullwertung', () => {
    expect(aldreteReady([2, 2, 2, 2, 1])).toBe(true)
    expect(aldreteReady([2, 2, 2, 2, 0])).toBe(false)
    expect(aldreteReady([2, 2, 2, 1, 1])).toBe(false)
  })
})

describe('Kerntemperatur', () => {
  it('beginnt beim Ausgangswert', () => {
    expect(coreTemp(0, { prewarm: false, activeWarming: false })).toBeCloseTo(36.8, 2)
  })

  it('fällt in der ersten Stunde durch Umverteilung', () => {
    const t60 = coreTemp(60, { prewarm: false, activeWarming: false })
    expect(t60).toBeLessThan(35.8)
  })

  it('mildert den Abfall nach Prewarming', () => {
    const ohne = coreTemp(60, { prewarm: false, activeWarming: false })
    const mit = coreTemp(60, { prewarm: true, activeWarming: false })
    expect(mit).toBeGreaterThan(ohne + 0.5)
  })

  it('hält ohne aktive Wärmung das Plateau bei 34,5 °C', () => {
    expect(coreTemp(600, { prewarm: false, activeWarming: false })).toBeCloseTo(34.5, 2)
  })
})

describe('Remorphinisierung', () => {
  it('halbiert die Opioidwirkung nach einer Halbwertszeit', () => {
    expect(opioidEffect(180, 180)).toBeCloseTo(0.5, 3)
  })

  it('setzt den Naloxonblock vor der Gabe auf null', () => {
    expect(naloxoneBlock(10, 30)).toBe(0)
    expect(naloxoneBlock(30, 30)).toBeCloseTo(1, 3)
  })

  it('lässt die Atemdepression nach Abklingen des Naloxons wiederkehren', () => {
    const halfLife = 180
    const tn = 30
    const unterNaloxon = netDepression(35, halfLife, tn)
    const spaeter = netDepression(150, halfLife, tn)
    expect(unterNaloxon).toBeLessThanOrEqual(0)
    expect(spaeter).toBeGreaterThan(0.3)
  })
})

describe('Risikomodifikation vor dem Eingriff', () => {
  it('beginnt beim Raucher mit deutlich erhöhtem Risiko', () => {
    expect(smokingPulmonaryRisk(0)).toBeGreaterThan(1.5)
    expect(smokingWoundRisk(0)).toBeGreaterThan(2)
  })

  it('senkt das pulmonale Risiko in den ersten zwei Wochen noch nicht', () => {
    expect(smokingPulmonaryRisk(2)).toBeGreaterThanOrEqual(smokingPulmonaryRisk(0))
  })

  it('senkt das Risiko für Wundheilungsstörungen von Beginn an', () => {
    expect(smokingWoundRisk(2)).toBeLessThan(smokingWoundRisk(0))
  })

  it('nähert das pulmonale Risiko nach acht Wochen dem des Nichtrauchers an', () => {
    expect(smokingPulmonaryRisk(8)).toBeLessThan(smokingPulmonaryRisk(4))
    expect(smokingPulmonaryRisk(12)).toBeLessThan(1.2)
  })

  it('bleibt nie unter dem Niveau des Nichtrauchers', () => {
    expect(smokingPulmonaryRisk(40)).toBeGreaterThanOrEqual(1)
    expect(smokingWoundRisk(40)).toBeGreaterThanOrEqual(1)
  })

  it('beschreibt die Zeitachse nach dem Rauchstopp aufsteigend', () => {
    const weeks = CESSATION_STEPS.map((s) => s.weeks)
    expect(weeks).toEqual([...weeks].sort((a, b) => a - b))
  })

  it('nennt für jede Maßnahme Vorlauf und Wirkung', () => {
    expect(MODIFICATION_MEASURES.length).toBeGreaterThanOrEqual(5)
    for (const m of MODIFICATION_MEASURES) {
      expect(m.lead.length).toBeGreaterThan(3)
      expect(m.effect.length).toBeGreaterThan(10)
    }
  })
})
