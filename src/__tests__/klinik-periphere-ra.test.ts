import { describe, expect, it } from 'vitest'
import { BLOCKS, distanceForCurrent, laBudget, thresholdAtDistance } from '../widgets/klinik/models/rp'

describe('Periphere Regionalanästhesie', () => {
  it('Reizschwelle steigt quadratisch mit dem Abstand', () => {
    expect(thresholdAtDistance(0)).toBeCloseTo(0.2)
    const d1 = thresholdAtDistance(1) - 0.2
    const d2 = thresholdAtDistance(2) - 0.2
    expect(d2 / d1).toBeCloseTo(4)
  })
  it('Abstand und Strom sind Umkehrfunktionen', () => {
    for (const mm of [0.5, 1, 1.5]) expect(distanceForCurrent(thresholdAtDistance(mm))).toBeCloseTo(mm)
    expect(distanceForCurrent(0.1)).toBe(0)
  })
  it('Blockadeliste deckt drei Regionen ab und hat eindeutige Ids', () => {
    const ids = new Set(BLOCKS.map((b) => b.id))
    expect(ids.size).toBe(BLOCKS.length)
    for (const r of ['obere', 'untere', 'rumpf']) expect(BLOCKS.some((b) => b.region === r)).toBe(true)
  })
  it('Lokalanästhetika-Budget addiert Volumina und vergleicht mit der Grenzdosis', () => {
    const r = laBudget(['isb'], 'ropi', 0.5, 70)
    expect(r.ml).toBe(10)
    expect(r.mg).toBeCloseTo(50)
    expect(r.maxMg).toBeCloseTo(210)
    const both = laBudget(['tap', 'rsb', 'esp'], 'ropi', 0.375, 60)
    expect(both.ml).toBe(50)
    expect(both.mg).toBeCloseTo(187.5)
    expect(both.fraction).toBeGreaterThan(1)
  })
})
