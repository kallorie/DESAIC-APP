import { describe, expect, it } from 'vitest'
import {
  distribute,
  infusionSid,
  interpretRotem,
  maxAllowableBloodLoss,
  NORMAL_COAG,
  pulsePressureVariation,
  rotem,
  SOLUTIONS,
  transfusionVerdict,
} from '../widgets/klinik/fl'
import { burnedArea, cpp, o2ContentWithCo, parkland, pulseOximeterReading, shockState, txaBenefit } from '../widgets/klinik/tr'

describe('Infusionslösungen', () => {
  it('verteilt Glukose 5 % im Gesamtkörperwasser und Kristalloide im Extrazellulärraum', () => {
    expect(distribute('glucose', false).plasma).toBeCloseTo(83, 0)
    expect(distribute('crystalloid', false).plasma).toBe(250)
    expect(distribute('crystalloid', false).icf).toBe(0)
    expect(distribute('colloid', true).plasma).toBeGreaterThan(distribute('colloid', false).plasma)
  })
  it('NaCl 0,9 % hat eine SID von 0, Plasma etwa 40 mmol/l', () => {
    expect(infusionSid(SOLUTIONS[1])).toBe(0)
    expect(infusionSid(SOLUTIONS[0])).toBeGreaterThan(38)
  })
})

describe('Volumenreagibilität', () => {
  it('PPV ist auf dem steilen Kurvenabschnitt größer', () => {
    expect(pulsePressureVariation(15)).toBeGreaterThan(0.13)
    expect(pulsePressureVariation(80)).toBeLessThan(0.1)
  })
})

describe('Transfusionstrigger', () => {
  it('folgt den Querschnitts-Leitlinien', () => {
    expect(transfusionVerdict({ hb: 5.5, riskFactors: false, hypoxiaSigns: false })).toBe('indiziert')
    expect(transfusionVerdict({ hb: 7, riskFactors: false, hypoxiaSigns: false })).toBe('nicht indiziert')
    expect(transfusionVerdict({ hb: 7, riskFactors: true, hypoxiaSigns: false })).toBe('eher indiziert')
    expect(transfusionVerdict({ hb: 9, riskFactors: true, hypoxiaSigns: false })).toBe('nicht indiziert')
    expect(transfusionVerdict({ hb: 9, riskFactors: false, hypoxiaSigns: true })).toBe('Einzelfall')
    expect(transfusionVerdict({ hb: 11, riskFactors: true, hypoxiaSigns: true })).toBe('nicht indiziert')
  })
  it('berechnet den tolerablen Blutverlust', () => {
    expect(maxAllowableBloodLoss(5000, 0.42, 0.24)).toBeCloseTo(2798, 0)
  })
})

describe('ROTEM-Modell', () => {
  it('liegt bei normaler Gerinnung im Referenzbereich', () => {
    const ex = rotem('EXTEM', NORMAL_COAG)
    const fib = rotem('FIBTEM', NORMAL_COAG)
    expect(ex.ct).toBeGreaterThan(40)
    expect(ex.ct).toBeLessThan(80)
    expect(ex.mcf).toBeGreaterThan(50)
    expect(ex.mcf).toBeLessThan(72)
    expect(fib.a10).toBeGreaterThanOrEqual(12)
    expect(ex.ml).toBeLessThan(15)
  })
  it('erkennt die typischen Muster', () => {
    expect(interpretRotem({ ...NORMAL_COAG, fibrinogen: 1 }).join()).toMatch(/Fibrinogen/)
    expect(interpretRotem({ ...NORMAL_COAG, platelets: 30 }).join()).toMatch(/thrombozytär/)
    expect(interpretRotem({ ...NORMAL_COAG, factors: 0.4 }).join()).toMatch(/PPSB/)
    expect(interpretRotem({ ...NORMAL_COAG, lysis: 0.8 }).join()).toMatch(/Tranexam/)
    expect(interpretRotem({ ...NORMAL_COAG, heparin: 1 }).join()).toMatch(/Protamin/)
  })
})

describe('Trauma', () => {
  it('ordnet Schockklassen nach ATLS zu', () => {
    expect(shockState(10).klass).toBe('I')
    expect(shockState(25).klass).toBe('II')
    expect(shockState(35).klass).toBe('III')
    expect(shockState(45).klass).toBe('IV')
    expect(shockState(45).shockIndex).toBeGreaterThan(1)
    expect(shockState(5).shockIndex).toBeLessThan(0.8)
  })
  it('Tranexamsäure nach drei Stunden ohne Nutzen', () => {
    expect(txaBenefit(0)).toBe(1)
    expect(txaBenefit(180)).toBe(0)
  })
  it('CPP = MAP − ICP', () => {
    expect(cpp(90, 20)).toBe(70)
    expect(cpp(80, 5, 12)).toBe(68)
  })
  it('Neunerregel und Parkland', () => {
    expect(burnedArea(['rumpfV', 'armLV', 'armLR'], false)).toBe(27)
    expect(burnedArea(['kopfV', 'kopfR'], true)).toBe(18)
    const p = parkland(80, 30)
    expect(p.total).toBe(9600)
    expect(p.first8h).toBe(4800)
  })
  it('CO senkt die O₂-Abgabe stärker als eine gleich große Anämie, das Pulsoxymeter bleibt hoch', () => {
    // abgebbarer Sauerstoff zwischen arteriellem PO₂ 100 und 26 mmHg
    const co = o2ContentWithCo(100, 15, 0.5) - o2ContentWithCo(26, 15, 0.5)
    const anemia = o2ContentWithCo(100, 7.5, 0) - o2ContentWithCo(26, 7.5, 0)
    expect(co).toBeLessThan(anemia)
    expect(pulseOximeterReading(100, 0.3)).toBeGreaterThan(0.95)
  })
})
