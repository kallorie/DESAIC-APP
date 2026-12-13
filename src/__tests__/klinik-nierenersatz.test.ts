import { describe, expect, it } from 'vitest'
import {
  citrateCheck,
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
