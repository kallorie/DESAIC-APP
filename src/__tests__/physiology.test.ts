import { describe, expect, it } from 'vitest'
import {
  coronaryPerfusionPressure,
  diastolicFraction,
  diastolicTime,
  map,
  pvLoop,
  svr,
  wallTension,
} from '../widgets/physio/models/cardio'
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
} from '../widgets/physio/models/physiology'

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

describe('Herz-Kreislauf', () => {
  const normal = { edv: 120, ees: 2.5, ea: 1.6, hr: 70 }

  it('ergibt bei Normalwerten plausibles Schlagvolumen, EF und HZV', () => {
    const r = pvLoop(normal)
    expect(r.sv).toBeGreaterThan(55)
    expect(r.sv).toBeLessThan(85)
    expect(r.ef).toBeGreaterThan(0.5)
    expect(r.co).toBeGreaterThan(4)
    expect(r.co).toBeLessThan(6)
    expect(r.ped).toBeGreaterThan(3)
    expect(r.ped).toBeLessThan(15)
    expect(r.pes).toBeGreaterThan(90)
    expect(r.pes).toBeLessThan(140)
  })

  it('steigert das Schlagvolumen mit der Vorlast (Frank-Starling)', () => {
    expect(pvLoop({ ...normal, edv: 150 }).sv).toBeGreaterThan(pvLoop(normal).sv)
  })

  it('senkt das Schlagvolumen bei höherer Nachlast und erhöht das endsystolische Volumen', () => {
    const higher = pvLoop({ ...normal, ea: 3.2 })
    expect(higher.sv).toBeLessThan(pvLoop(normal).sv)
    expect(higher.esv).toBeGreaterThan(pvLoop(normal).esv)
  })

  it('trifft der Nachlastanstieg das insuffiziente Herz anteilig stärker', () => {
    const healthy = pvLoop(normal)
    const sick = pvLoop({ ...normal, ees: 0.8 })
    const healthyLoss = (healthy.sv - pvLoop({ ...normal, ea: 3.2 }).sv) / healthy.sv
    const sickLoss = (sick.sv - pvLoop({ ...normal, ees: 0.8, ea: 3.2 }).sv) / sick.sv
    expect(sickLoss).toBeGreaterThan(healthyLoss)
    // Und der insuffiziente Ventrikel startet ohnehin mit kleinerem Schlagvolumen.
    expect(sick.sv).toBeLessThan(healthy.sv)
  })

  it('erhöht die Auswurffraktion mit der Kontraktilität', () => {
    expect(pvLoop({ ...normal, ees: 4 }).ef).toBeGreaterThan(pvLoop({ ...normal, ees: 1.2 }).ef)
  })

  it('berechnet MAP und SVR wie in der Klinik', () => {
    expect(map(120, 60)).toBeCloseTo(80, 5)
    expect(svr(80, 5, 8)).toBeCloseTo(750, 5)
    expect(svr(90, 5, 5)).toBeGreaterThan(1200)
  })

  it('verkürzt die Diastole bei Tachykardie überproportional', () => {
    expect(diastolicFraction(70)).toBeGreaterThan(diastolicFraction(140))
    expect(diastolicTime(140)).toBeLessThan(diastolicTime(70) / 2)
  })

  it('senkt einen hohen LVEDP den Koronarperfusionsdruck', () => {
    expect(coronaryPerfusionPressure(80, 10)).toBe(70)
    expect(coronaryPerfusionPressure(50, 25)).toBe(25)
  })

  it('erhöht Dilatation die Wandspannung, Hypertrophie senkt sie', () => {
    expect(wallTension(120, 3, 1)).toBeGreaterThan(wallTension(120, 2, 1))
    expect(wallTension(120, 3, 1.5)).toBeLessThan(wallTension(120, 3, 1))
  })
})
