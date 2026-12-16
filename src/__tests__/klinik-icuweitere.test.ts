import { describe, expect, it } from 'vitest'
import { atlanta, camIcu, iapGrade, nutritionFraction, nutritionPlan, rassAssess, smr } from '../widgets/klinik/models/icuweitere'

describe('RASS', () => {
  it('ordnet Zielbereich und CAM-ICU-Fähigkeit zu', () => {
    expect(rassAssess(0).zone).toBe('Ziel')
    expect(rassAssess(-1).zone).toBe('Ziel')
    expect(rassAssess(-3)).toMatchObject({ zone: 'zu tief', camIcu: true })
    expect(rassAssess(-4).camIcu).toBe(false)
    expect(rassAssess(2).zone).toBe('agitiert')
    expect(rassAssess(-5).level.label).toBe('nicht erweckbar')
  })
})

describe('CAM-ICU', () => {
  const base = { acute: true, inattention: true, rass: 0, disorganized: false }
  it('verknüpft die Merkmale', () => {
    expect(camIcu(base).result).toBe('negativ')
    expect(camIcu({ ...base, rass: -2 }).result).toBe('positiv')
    expect(camIcu({ ...base, disorganized: true }).result).toBe('positiv')
    expect(camIcu({ ...base, inattention: false, rass: 2 }).result).toBe('negativ')
    expect(camIcu({ ...base, acute: false, rass: 1 }).result).toBe('negativ')
    expect(camIcu({ ...base, rass: -4 }).result).toBe('nicht beurteilbar')
  })
})

describe('Ernährung', () => {
  it('baut die Zufuhr auf und berücksichtigt Adipositas', () => {
    expect(nutritionFraction(1, false)).toBeLessThan(nutritionFraction(3, false))
    expect(nutritionFraction(4, false)).toBe(1)
    expect(nutritionFraction(2, true)).toBeCloseTo(0.4)
    expect(nutritionFraction(7, true)).toBe(1)
    const p = nutritionPlan({ weightKg: 80, heightCm: 180, day: 5, refeeding: false })
    expect(p.kcal).toBe(2000)
    expect(p.protein).toBeCloseTo(104)
    const o = nutritionPlan({ weightKg: 140, heightCm: 170, day: 5, refeeding: false })
    expect(o.refWeight).toBeCloseTo(70 + 70 / 3)
  })
})

describe('Intraabdomineller Druck', () => {
  it('graduiert IAH und erkennt das ACS', () => {
    expect(iapGrade(8, 80, false).grade).toBe(0)
    expect(iapGrade(14, 80, false).label).toBe('IAH Grad I')
    expect(iapGrade(22, 80, false)).toMatchObject({ grade: 3, acs: false, app: 58 })
    expect(iapGrade(22, 80, true).acs).toBe(true)
    expect(iapGrade(18, 80, true).acs).toBe(false)
    expect(iapGrade(30, 80, false).grade).toBe(4)
  })
})

describe('Standardisierte Mortalitätsrate', () => {
  it('berechnet SMR und Konfidenzintervall', () => {
    const r = smr(50, 40)
    expect(r.smr).toBeCloseTo(1.25)
    expect(r.lower).toBeCloseTo(0.93, 2)
    expect(r.upper).toBeCloseTo(1.65, 2)
  })
})

describe('Atlanta-Klassifikation', () => {
  it('stuft nach Dauer des Organversagens und lokalen Komplikationen ein', () => {
    expect(atlanta(0, false)).toBe('leicht')
    expect(atlanta(0, true)).toBe('mittelschwer')
    expect(atlanta(24, false)).toBe('mittelschwer')
    expect(atlanta(72, false)).toBe('schwer')
  })
})
