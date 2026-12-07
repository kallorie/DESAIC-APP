import { describe, expect, it } from 'vitest'
import {
  betaLactamConc,
  bundle,
  fTimeAboveMic,
  isSepsis,
  isSepticShock,
  qsofa,
  SOFA_ORGANS,
  sofaTotal,
} from '../widgets/klinik/models/sepsis'

describe('Sepsis', () => {
  it('SOFA hat sechs Organsysteme mit je fünf Stufen', () => {
    expect(SOFA_ORGANS).toHaveLength(6)
    for (const o of SOFA_ORGANS) expect(o.levels).toHaveLength(5)
    expect(sofaTotal([4, 4, 4, 4, 4, 4])).toBe(24)
    expect(sofaTotal([1, 0, 0, 2, 0, 0])).toBe(3)
  })
  it('Sepsis-3-Definition', () => {
    expect(isSepsis(0, 2, true)).toBe(true)
    expect(isSepsis(0, 2, false)).toBe(false)
    expect(isSepsis(3, 4, true)).toBe(false)
    expect(isSepticShock(true, true, 3)).toBe(true)
    expect(isSepticShock(true, true, 1.5)).toBe(false)
  })
  it('qSOFA', () => {
    expect(qsofa(24, true, 95)).toBe(3)
    expect(qsofa(18, false, 120)).toBe(0)
    expect(qsofa(22, false, 101)).toBe(1)
  })
  it('Antibiotika im Schock innerhalb 1 h, bei möglicher Sepsis 3 h', () => {
    const abx = (s: Parameters<typeof bundle>[0]) => bundle(s).find((b) => b.label === 'Antibiotikum')!.hours
    expect(abx('schock')).toBe(1)
    expect(abx('wahrscheinlich')).toBe(1)
    expect(abx('moeglich')).toBe(3)
    expect(abx('unwahrscheinlich')).toBeNull()
    expect(bundle('schock').find((b) => b.label.startsWith('Kristalloid'))!.hours).toBe(3)
  })
  it('Kurzinfusion erreicht höhere Spitzen, verlängerte Infusion mehr Zeit über der MHK', () => {
    const peakShort = Math.max(...Array.from({ length: 80 }, (_, i) => betaLactamConc('kurz', 8 + i * 0.1)))
    const peakLong = Math.max(...Array.from({ length: 80 }, (_, i) => betaLactamConc('verlaengert', 8 + i * 0.1)))
    expect(peakShort).toBeGreaterThan(peakLong)
    expect(fTimeAboveMic('verlaengert', 8)).toBeGreaterThan(fTimeAboveMic('kurz', 8))
    expect(fTimeAboveMic('kontinuierlich', 8)).toBeGreaterThan(0.95)
  })
})
