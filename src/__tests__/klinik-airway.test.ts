import { describe, expect, it } from 'vitest'
import {
  AIRWAY_DEVICES,
  AIRWAY_PLANS,
  AIRWAY_RATES,
  APNOEA_PATIENTS,
  BEDSIDE_TESTS,
  CORMACK_GRADES,
  EXTUBATION_RISKS,
  RSI_DRUGS,
  MUCOSAL_PERFUSION_PRESSURE,
  VL_EVIDENCE,
  alveolarPo2,
  cuffPressure,
  tubeDepth,
  tubeResistance,
  tubeSizeByAge,
  blockFraction,
  cuffLeakReassuring,
  desaturationCurve,
  expectedEvents,
  extubationIsAtRisk,
  failuresPer1000,
  lungOxygenStore,
  npv,
  paco2Rise,
  ppv,
  spo2FromPo2,
  testCounts,
  timeToSpo2,
} from '../widgets/klinik/models/airway'

describe('Vorhersagewert der Bedside-Tests', () => {
  it('rechnet den positiven Vorhersagewert nach Bayes', () => {
    // Sensitivität 0,5, Spezifität 0,9, Prävalenz 0,1: 50 richtig, 90 falsch positiv.
    expect(ppv(0.5, 0.9, 0.1)).toBeCloseTo(50 / 140, 6)
    expect(npv(0.5, 0.9, 0.1)).toBeCloseTo(810 / 860, 6)
  })

  it('liefert bei seltener Schwierigkeit mehr Fehlalarme als Treffer', () => {
    const mallampati = BEDSIDE_TESTS.find((t) => t.id === 'mallampati')!
    const value = ppv(mallampati.sens, mallampati.spec, 0.06)
    expect(value).toBeLessThan(0.3)
    const c = testCounts(mallampati.sens, mallampati.spec, 0.06)
    expect(c.falsePositive).toBeGreaterThan(c.truePositive)
  })

  it('zählt immer 1000 Patienten', () => {
    const c = testCounts(0.51, 0.87, 0.06)
    expect(c.truePositive + c.falseNegative + c.falsePositive + c.trueNegative).toBeCloseTo(1000, 6)
  })

  it('hat für jeden Test plausible Kennzahlen', () => {
    for (const t of BEDSIDE_TESTS) {
      expect(t.sens).toBeGreaterThan(0)
      expect(t.sens).toBeLessThan(1)
      expect(t.spec).toBeGreaterThan(0.8)
      expect(t.spec).toBeLessThan(1)
    }
  })

  it('nennt den Upper-Lip-Bite-Test als empfindlichsten Einzeltest', () => {
    const best = [...BEDSIDE_TESTS].sort((a, b) => b.sens - a.sens)[0]
    expect(best.id).toBe('ulbt')
  })
})

describe('Sauerstoffspeicher und Apnoe', () => {
  it('rechnet den Lungenspeicher aus FRC und endexspiratorischem Sauerstoff', () => {
    expect(lungOxygenStore(2.4, 0.9)).toBeCloseTo(2160, 6)
    expect(lungOxygenStore(2.4, 0.21)).toBeCloseTo(504, 6)
  })

  it('gibt nach vollständiger Präoxygenierung einen hohen Alveolardruck', () => {
    const normal = APNOEA_PATIENTS.find((p) => p.id === 'normal')!
    const po2 = alveolarPo2(normal, 0.9, false, 0)
    expect(po2).toBeGreaterThan(500)
    expect(po2).toBeLessThan(700)
  })

  it('leert den Speicher mit der Zeit', () => {
    const normal = APNOEA_PATIENTS.find((p) => p.id === 'normal')!
    const reihe = [0, 2, 4, 6, 8].map((t) => alveolarPo2(normal, 0.9, false, t))
    for (let i = 1; i < reihe.length; i++) expect(reihe[i]).toBeLessThan(reihe[i - 1])
    expect(reihe.at(-1)).toBe(0)
  })

  it('bildet die Sättigungskurve nach Severinghaus ab', () => {
    expect(spo2FromPo2(26.86)).toBeCloseTo(50, 0)
    expect(spo2FromPo2(60)).toBeGreaterThan(88)
    expect(spo2FromPo2(60)).toBeLessThan(93)
    expect(spo2FromPo2(100)).toBeGreaterThan(97)
    expect(spo2FromPo2(0)).toBe(0)
  })

  it('gibt dem gesunden Erwachsenen mehrere Minuten, dem adipösen Patienten kaum zwei', () => {
    const normal = APNOEA_PATIENTS.find((p) => p.id === 'normal')!
    const adipos = APNOEA_PATIENTS.find((p) => p.id === 'adipos')!
    const tNormal = timeToSpo2(normal, 0.9, false)!
    const tAdipos = timeToSpo2(adipos, 0.9, false)!
    expect(tNormal).toBeGreaterThan(5)
    expect(tNormal).toBeLessThan(9)
    expect(tAdipos).toBeLessThan(4)
    expect(tAdipos).toBeGreaterThan(1.5)
  })

  it('verkürzt fehlende Präoxygenierung die Zeit auf unter eine Minute', () => {
    const normal = APNOEA_PATIENTS.find((p) => p.id === 'normal')!
    expect(timeToSpo2(normal, 0.21, false)!).toBeLessThan(1)
  })

  it('verlängert apnoeische Oxygenierung die Zeit, am wenigsten beim großen Shunt', () => {
    for (const p of APNOEA_PATIENTS) {
      const ohne = timeToSpo2(p, 0.9, false) ?? 12
      const mit = timeToSpo2(p, 0.9, true) ?? 12
      expect(mit).toBeGreaterThan(ohne)
    }
    const adipos = APNOEA_PATIENTS.find((p) => p.id === 'adipos')!
    const kritisch = APNOEA_PATIENTS.find((p) => p.id === 'kritisch')!
    const gewinn = (p: (typeof APNOEA_PATIENTS)[number]) => (timeToSpo2(p, 0.9, true) ?? 12) / (timeToSpo2(p, 0.9, false) ?? 12)
    expect(gewinn(kritisch)).toBeLessThan(gewinn(adipos))
  })

  it('beginnt jede Kurve nahe der vollen Sättigung und fällt monoton', () => {
    const normal = APNOEA_PATIENTS.find((p) => p.id === 'normal')!
    const curve = desaturationCurve(normal, 0.9, false)
    expect(curve[0].spo2).toBeGreaterThan(97)
    for (let i = 1; i < curve.length; i++) expect(curve[i].spo2).toBeLessThanOrEqual(curve[i - 1].spo2 + 1e-9)
  })

  it('lässt den Shunt die erreichbare Sättigung begrenzen', () => {
    const kritisch = APNOEA_PATIENTS.find((p) => p.id === 'kritisch')!
    expect(desaturationCurve(kritisch, 0.9, false)[0].spo2).toBeLessThan(96)
  })

  it('rechnet den Kohlendioxidanstieg mit 0,15 kPa/min unter nasalem Fluss', () => {
    expect(paco2Rise(10, 'hfno')).toBeCloseTo(1.5, 6)
    expect(paco2Rise(10, 'klassisch')).toBeCloseTo(4, 6)
    expect(paco2Rise(0, 'hfno')).toBe(0)
  })
})

describe('Geräte und Laryngoskopie', () => {
  it('ordnet die Geräte vom geringsten zum besten Aspirationsschutz', () => {
    expect(AIRWAY_DEVICES.map((d) => d.id)).toEqual(['maske', 'sga1', 'sga2', 'tubus'])
  })

  it('beschreibt fünf Sichten nach Cormack und Lehane mit fallendem Anteil', () => {
    expect(CORMACK_GRADES).toHaveLength(5)
    for (let i = 1; i < CORMACK_GRADES.length; i++) {
      expect(CORMACK_GRADES[i].pogo).toBeLessThanOrEqual(CORMACK_GRADES[i - 1].pogo)
    }
    expect(CORMACK_GRADES.at(-1)!.pogo).toBe(0)
  })

  it('senkt jedes Videolaryngoskop die misslungenen Intubationen', () => {
    for (const v of VL_EVIDENCE) {
      expect(v.failed).toBeLessThan(1)
      expect(failuresPer1000(0.012, v.failed)).toBeLessThan(failuresPer1000(0.012, 1))
    }
  })

  it('rechnet Fehlschläge je 1000 Versuche', () => {
    expect(failuresPer1000(0.012, 1)).toBeCloseTo(12, 6)
    expect(failuresPer1000(0.012, 0.41)).toBeCloseTo(4.92, 6)
  })
})

describe('Rapid Sequence Induction', () => {
  it('erreicht Succinylcholin die Blockade früher als Rocuronium', () => {
    const sux = RSI_DRUGS.find((d) => d.id === 'sux')!
    const roc = RSI_DRUGS.find((d) => d.id === 'roc')!
    const roc06 = RSI_DRUGS.find((d) => d.id === 'roc06')!
    expect(blockFraction(sux, 60)).toBeGreaterThan(blockFraction(roc, 60))
    expect(blockFraction(roc, 60)).toBeGreaterThan(blockFraction(roc06, 60))
  })

  it('beginnt bei null und nähert sich eins', () => {
    const roc = RSI_DRUGS.find((d) => d.id === 'roc')!
    expect(blockFraction(roc, 0)).toBe(0)
    expect(blockFraction(roc, -5)).toBe(0)
    expect(blockFraction(roc, 600)).toBeGreaterThan(0.99)
  })

  it('ist zur Anschlagzeit nahezu vollständig blockiert', () => {
    for (const d of RSI_DRUGS) {
      expect(blockFraction(d, d.onset)).toBeGreaterThan(0.95)
      expect(blockFraction(d, d.onset / 3)).toBeLessThan(0.95)
    }
  })

  it('erholt sich Succinylcholin deutlich schneller als Rocuronium 1,2 mg/kg', () => {
    const sux = RSI_DRUGS.find((d) => d.id === 'sux')!
    const roc = RSI_DRUGS.find((d) => d.id === 'roc')!
    expect(sux.duration).toBeLessThan(roc.duration / 4)
  })
})

describe('Algorithmus und Häufigkeiten', () => {
  it('hat vier Pläne in fester Reihenfolge', () => {
    expect(AIRWAY_PLANS.map((p) => p.id)).toEqual(['a', 'b', 'c', 'd'])
    for (const p of AIRWAY_PLANS) {
      expect(p.steps.length).toBeGreaterThanOrEqual(4)
      expect(p.exit.length).toBeGreaterThan(10)
    }
  })

  it('nennt für Plan A und B die Obergrenze der Versuche', () => {
    expect(AIRWAY_PLANS[0].limit).toContain('3')
    expect(AIRWAY_PLANS[1].limit).toContain('3')
  })

  it('rechnet erwartete Ereignisse je Narkosezahl', () => {
    expect(expectedEvents(20000, 20000)).toBeCloseTo(1, 6)
    expect(expectedEvents(10000, 19000)).toBeCloseTo(0.5263, 3)
  })

  it('ordnet die Häufigkeiten von häufig nach selten', () => {
    for (let i = 1; i < AIRWAY_RATES.length; i++) {
      expect(AIRWAY_RATES[i].oneIn).toBeGreaterThan(AIRWAY_RATES[i - 1].oneIn)
    }
  })
})

describe('Extubation', () => {
  it('macht ein einziger Risikopunkt die Extubation zur gefährdeten', () => {
    expect(extubationIsAtRisk([])).toBe(false)
    expect(extubationIsAtRisk(['bekannt'])).toBe(true)
    expect(extubationIsAtRisk(['unbekannter-punkt'])).toBe(false)
  })

  it('ordnet jeden Risikopunkt einer Gruppe zu', () => {
    for (const r of EXTUBATION_RISKS) {
      expect(['atemweg', 'patient', 'eingriff']).toContain(r.group)
      expect(r.detail.length).toBeGreaterThan(20)
    }
  })

  it('wertet den Leckagetest ab etwa 110 ml als beruhigend', () => {
    expect(cuffLeakReassuring(60)).toBe(false)
    expect(cuffLeakReassuring(150)).toBe(true)
  })
})

describe('Tubus und Cuff', () => {
  it('rechnet die Tubusgröße nach dem Alter', () => {
    expect(tubeSizeByAge(6, true)).toBeCloseTo(5, 5)
    expect(tubeSizeByAge(10, true)).toBeCloseTo(6, 5)
    expect(tubeSizeByAge(6, false)).toBeCloseTo(5.5, 5)
    expect(tubeSizeByAge(0.5, true)).toBe(3)
  })

  it('die Einführtiefe entspricht dem dreifachen Innendurchmesser', () => {
    expect(tubeDepth(5)).toBe(15)
    expect(tubeDepth(4)).toBe(12)
  })

  it('der Widerstand steigt mit der vierten Potenz', () => {
    expect(tubeResistance(8)).toBeCloseTo(1, 5)
    expect(tubeResistance(6)).toBeCloseTo((8 / 6) ** 4, 5)
    expect(tubeResistance(6, true)).toBeGreaterThan(tubeResistance(6))
  })

  it('Lachgas hebt den Cuffdruck über den Kapillardruck', () => {
    expect(cuffPressure(25, 0, 60)).toBeCloseTo(25, 5)
    const mitLachgas = cuffPressure(25, 60, 60)
    expect(mitLachgas).toBeGreaterThan(MUCOSAL_PERFUSION_PRESSURE)
    expect(mitLachgas).toBeGreaterThan(cuffPressure(25, 60, 15))
  })
})
