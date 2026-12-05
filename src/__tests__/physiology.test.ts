import { describe, expect, it } from 'vitest'
import {
  alveolarPO2,
  closingCapacity,
  frc,
  MMHG_PER_KPA,
  NORMAL,
  oxygenContent,
  oxygenDelivery,
  p50,
  saturation,
  totalCompliance,
} from '../widgets/physiology'

describe('Sauerstoffbindungskurve', () => {
  it('trifft den P50 des Erwachsenen (26,6 mmHg)', () => {
    expect(p50(NORMAL)).toBeCloseTo(26.6, 0)
  })

  it('reproduziert die klassischen Wertepaare', () => {
    expect(saturation(40, NORMAL) * 100).toBeCloseTo(75, 0)
    const s60 = saturation(60, NORMAL) * 100
    expect(s60).toBeGreaterThan(89)
    expect(s60).toBeLessThan(92)
    expect(saturation(100, NORMAL) * 100).toBeGreaterThan(97)
  })

  it('verschiebt sich bei Azidose nach rechts, bei Alkalose nach links', () => {
    expect(p50({ ...NORMAL, pH: 7.2 })).toBeGreaterThan(p50(NORMAL))
    expect(p50({ ...NORMAL, pH: 7.6 })).toBeLessThan(p50(NORMAL))
  })

  it('verschiebt sich bei Hyperthermie nach rechts, bei Hypothermie nach links', () => {
    expect(p50({ ...NORMAL, tempC: 41 })).toBeGreaterThan(p50(NORMAL))
    expect(p50({ ...NORMAL, tempC: 32 })).toBeLessThan(p50(NORMAL))
  })

  it('zeigt für HbF einen P50 um 19 mmHg', () => {
    expect(p50({ ...NORMAL, p50Factor: 19 / 26.8 })).toBeCloseTo(19, 0)
  })
})

describe('alveoläre Gasgleichung', () => {
  it('ergibt unter Raumluft etwa 13,3 kPa', () => {
    expect(alveolarPO2({ fio2: 0.21, pb: 101.3, paco2: 5.3, rq: 0.8 })).toBeCloseTo(13.3, 1)
  })

  it('senkt den PAO₂ bei Hyperkapnie in den hypoxämischen Bereich', () => {
    expect(alveolarPO2({ fio2: 0.21, pb: 101.3, paco2: 10, rq: 0.8 })).toBeLessThan(8)
  })

  it('rechnet mmHg und kPa konsistent um', () => {
    expect(alveolarPO2({ fio2: 0.21, pb: 101.3, paco2: 5.3, rq: 0.8 }) * MMHG_PER_KPA).toBeCloseTo(100, 0)
  })
})

describe('O₂-Gehalt und Angebot', () => {
  it('ergibt arteriell etwa 20 ml/dl', () => {
    const c = oxygenContent({ hb: 15, sao2: 0.98, pao2: 13.3 })
    expect(c.total).toBeCloseTo(20, 0)
    expect(c.dissolved / c.total).toBeLessThan(0.02)
  })

  it('ergibt ein DO₂ von etwa 1000 ml/min', () => {
    const c = oxygenContent({ hb: 15, sao2: 0.98, pao2: 13.3 })
    expect(oxygenDelivery(5, c.total)).toBeCloseTo(1000, -2)
  })

  it('halbiert sich mit halbiertem Hämoglobin', () => {
    const a = oxygenContent({ hb: 15, sao2: 0.98, pao2: 13.3 })
    const b = oxygenContent({ hb: 7.5, sao2: 0.98, pao2: 13.3 })
    expect(b.bound / a.bound).toBeCloseTo(0.5, 2)
  })
})

describe('Lungenvolumina', () => {
  it('senkt die FRC in Rückenlage und in Narkose', () => {
    const upright = frc({ age: 30, bmi: 24, supine: false, anaesthesia: false })
    const supine = frc({ age: 30, bmi: 24, supine: true, anaesthesia: false })
    expect(supine).toBeLessThan(upright)
    expect(frc({ age: 30, bmi: 24, supine: true, anaesthesia: true })).toBeLessThan(supine)
  })

  it('lässt die Closing Capacity mit dem Alter steigen', () => {
    expect(closingCapacity(70)).toBeGreaterThan(closingCapacity(25))
  })

  it('erreicht die liegende FRC um das 45. Lebensjahr', () => {
    const supineFrc = frc({ age: 44, bmi: 24, supine: true, anaesthesia: false })
    expect(closingCapacity(44)).toBeCloseTo(supineFrc, 1)
  })

  it('berechnet die Gesamtcompliance als Reihenschaltung', () => {
    expect(totalCompliance(200, 200)).toBeCloseTo(100, 5)
  })
})
