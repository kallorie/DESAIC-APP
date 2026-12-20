import { describe, expect, it } from 'vitest'
import {
  AKI_PATTERNS,
  HRS_CRITERIA,
  HRS_THERAPY,
  RRT_DRUGS,
  citrateCheck,
  dosingRelevance,
  extracorporealClearance,
  sievingCoefficient,
  deliveredDose,
  filtrationFraction,
  kdigoStage,
  plasmaFlow,
  predilutionFactor,
  RRT_MODES,
  rrtReasons,
} from '../widgets/klinik/models/nierenersatz'

describe('KDIGO', () => {
  it('stuft nach Kreatinin ein', () => {
    expect(kdigoStage(1, 1.1, 1, 24)).toBe(0)
    expect(kdigoStage(1, 1.3, 1, 24)).toBe(1)
    expect(kdigoStage(1, 2.2, 1, 24)).toBe(2)
    expect(kdigoStage(1, 3.1, 1, 24)).toBe(3)
    expect(kdigoStage(2, 4.1, 1, 24)).toBe(3)
    expect(kdigoStage(1, 1, 1, 24, true)).toBe(3)
  })
  it('stuft nach Urin ein', () => {
    expect(kdigoStage(1, 1, 0.4, 8)).toBe(1)
    expect(kdigoStage(1, 1, 0.4, 14)).toBe(2)
    expect(kdigoStage(1, 1, 0.2, 24)).toBe(3)
    expect(kdigoStage(1, 1, 0, 12)).toBe(3)
  })
})

describe('Indikationen', () => {
  it('erkennt AEIOU', () => {
    const r = rrtReasons({ ph: 7.1, k: 7, overload: true, uremia: false, intox: false })
    expect(r.filter((x) => x.present).map((x) => x.id)).toEqual(['A', 'E', 'O'])
    expect(rrtReasons({ ph: 7.3, k: 5, overload: false, uremia: false, intox: false }).some((x) => x.present)).toBe(false)
  })
})

describe('Verfahren und Dosis', () => {
  it('hat fünf Verfahren', () => {
    expect(RRT_MODES).toHaveLength(5)
    expect(RRT_MODES.find((m) => m.id === 'ihd')!.stable).toBeLessThan(RRT_MODES.find((m) => m.id === 'cvvh')!.stable)
  })
  it('rechnet Plasmafluss und Filtrationsfraktion', () => {
    expect(plasmaFlow(200, 0.3)).toBeCloseTo(140)
    expect(filtrationFraction(200, 0.3, 0, 2000)).toBeCloseTo(2000 / 8400)
    expect(filtrationFraction(200, 0.3, 1000, 1000)).toBeLessThan(filtrationFraction(200, 0.3, 0, 2000))
  })
  it('korrigiert die Dosis', () => {
    expect(predilutionFactor(200, 0.3, 0)).toBe(1)
    expect(deliveredDose(80, 200, 0.3, 0, 2000)).toBeCloseTo(25)
    expect(deliveredDose(80, 200, 0.3, 2000, 0)).toBeLessThan(25)
    expect(deliveredDose(80, 200, 0.3, 0, 2000, 0, 6)).toBeCloseTo(18.75)
  })
})

describe('Citrat', () => {
  it('erkennt Akkumulation', () => {
    expect(citrateCheck({ postFilterCa: 0.3, systemicCa: 1.1, totalCa: 2.3 }).accumulation).toBe(false)
    expect(citrateCheck({ postFilterCa: 0.3, systemicCa: 0.9, totalCa: 2.5 }).accumulation).toBe(true)
    expect(citrateCheck({ postFilterCa: 0.5, systemicCa: 1.1, totalCa: 2.2 }).filter).toBe('zu wenig Citrat')
  })
})

describe('Hepatorenales Syndrom', () => {
  it('unterscheidet die drei Muster am Ansprechen auf Volumen', () => {
    const praerenal = AKI_PATTERNS.find((p) => p.id === 'praerenal')!
    const hrs = AKI_PATTERNS.find((p) => p.id === 'hrs')!
    const atn = AKI_PATTERNS.find((p) => p.id === 'atn')!
    // Prärenal und HRS teilen die Urinwerte; nur das Ansprechen trennt sie.
    expect(hrs.urineNa).toBe(praerenal.urineNa)
    expect(hrs.feNa).toBe(praerenal.feNa)
    expect(praerenal.volumeResponse).not.toBe(hrs.volumeResponse)
    expect(atn.sediment).toMatch(/Zylinder/)
  })

  it('nennt Ausschluss und Albumintest unter den Kriterien', () => {
    expect(HRS_CRITERIA.length).toBeGreaterThanOrEqual(4)
    expect(HRS_CRITERIA.join(' ')).toMatch(/Albumin/)
    expect(HRS_CRITERIA.join(' ')).toMatch(/Schock/)
  })

  it('führt Albumin, Terlipressin und die Transplantation', () => {
    const ids = HRS_THERAPY.map((t) => t.id)
    expect(ids).toContain('albumin')
    expect(ids).toContain('terlipressin')
    expect(ids).toContain('transplantation')
    for (const t of HRS_THERAPY) expect(t.caution.length).toBeGreaterThan(10)
  })
})

describe('Dosierung unter Nierenersatztherapie', () => {
  it('leitet den Siebkoeffizienten aus der Eiweißbindung ab', () => {
    const mero = RRT_DRUGS.find((d) => d.id === 'meropenem')!
    const vanco = RRT_DRUGS.find((d) => d.id === 'vancomycin')!
    expect(sievingCoefficient(mero)).toBeCloseTo(0.98, 2)
    expect(sievingCoefficient(vanco)).toBeCloseTo(0.5, 2)
    expect(sievingCoefficient(mero)).toBeGreaterThan(sievingCoefficient(vanco))
  })

  it('rechnet die Effluentdosis in eine Clearance um', () => {
    const mero = RRT_DRUGS.find((d) => d.id === 'meropenem')!
    const c = extracorporealClearance(mero, 25, 80)
    // 25 ml/kg/h bei 80 kg sind rund 33 ml/min, davon 98 Prozent gesiebt.
    expect(c.crrt).toBeCloseTo((25 * 80) / 60 * 0.98, 4)
    expect(c.share).toBeGreaterThan(0)
    expect(c.share).toBeLessThan(1)
  })

  it('steigert den Anteil des Verfahrens mit der Effluentdosis', () => {
    const mero = RRT_DRUGS.find((d) => d.id === 'meropenem')!
    expect(extracorporealClearance(mero, 40, 80).share).toBeGreaterThan(extracorporealClearance(mero, 15, 80).share)
  })

  it('zeigt beim großen Verteilungsvolumen einen kleineren Anteil', () => {
    const cipro = RRT_DRUGS.find((d) => d.id === 'ciprofloxacin')!
    const mero = RRT_DRUGS.find((d) => d.id === 'meropenem')!
    expect(extracorporealClearance(cipro, 25, 80).share).toBeLessThan(extracorporealClearance(mero, 25, 80).share)
  })

  it('stuft den Einfluss des Verfahrens ein', () => {
    expect(dosingRelevance(0.1)).toBe('gering')
    expect(dosingRelevance(0.35)).toBe('mäßig')
    expect(dosingRelevance(0.8)).toBe('bestimmend')
  })

  it('reduziert Linezolid nicht', () => {
    const lz = RRT_DRUGS.find((d) => d.id === 'linezolid')!
    expect(lz.crrt).toMatch(/keine Anpassung/)
  })
})
