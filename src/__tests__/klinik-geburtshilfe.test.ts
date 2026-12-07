import { describe, expect, it } from 'vitest'
import { OPIOID_FM, ionTrappingRatio, isTreatableHypotension, mgZone, pphGrade, spinalSbp } from '../widgets/klinik/models/geburt'

describe('Geburtshilfe-Modelle', () => {
  it('Ionenfalle: gleicher pH ergibt Verhältnis 1, fetale Azidose reichert an', () => {
    expect(ionTrappingRatio(7.9, 7.4)).toBeCloseTo(1)
    const normal = ionTrappingRatio(7.9, 7.32)
    const acid = ionTrappingRatio(7.9, 7.0)
    expect(normal).toBeGreaterThan(1)
    expect(acid).toBeGreaterThan(normal)
  })
  it('Pethidin hat die höchste, Alfentanil die niedrigste F/M-Ratio', () => {
    const sorted = [...OPIOID_FM].sort((a, b) => b.fm - a.fm)
    expect(sorted[0].name).toBe('Pethidin')
    expect(sorted[sorted.length - 1].name).toBe('Alfentanil')
  })
  it('Phenylephrin-Prophylaxe hält den Druck über der Behandlungsschwelle', () => {
    expect(isTreatableHypotension(120, spinalSbp(120, 10, 'keine'))).toBe(true)
    expect(isTreatableHypotension(120, spinalSbp(120, 10, 'phenylephrin'))).toBe(false)
    expect(spinalSbp(120, 0, 'keine')).toBe(120)
  })
  it('Magnesiumzonen und PPH-Schwellen', () => {
    expect(mgZone(3).tone).toBe('ok')
    expect(mgZone(6).label).toContain('Atem')
    expect(pphGrade(800, 'vaginal')).toBe('PPH')
    expect(pphGrade(800, 'sectio')).toBe('keine')
    expect(pphGrade(1600, 'sectio')).toBe('schwere PPH')
  })
})
