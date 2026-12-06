import { describe, expect, it } from 'vitest'
import { cuffedTubeId, estimateWeight, maintenance421, maxAllowableBloodLoss, oralTubeDepth, uncuffedTubeId } from '../widgets/klinik/models/pd'

describe('Kinderanästhesie: Faustregeln', () => {
  it('schätzt das Gewicht nach APLS', () => {
    expect(estimateWeight(0.5)).toBe(7)
    expect(estimateWeight(1)).toBe(10)
    expect(estimateWeight(4)).toBe(16)
    expect(estimateWeight(8)).toBe(31)
  })
  it('berechnet Tubusgrößen', () => {
    expect(cuffedTubeId(4)).toBe(4.5)
    expect(uncuffedTubeId(4)).toBe(5)
    expect(cuffedTubeId(8)).toBe(5.5)
    expect(oralTubeDepth(6, 20)).toBe(15)
    expect(oralTubeDepth(0.2, 4)).toBe(10)
  })
  it('wendet die 4-2-1-Regel an', () => {
    expect(maintenance421(8)).toBe(32)
    expect(maintenance421(15)).toBe(50)
    expect(maintenance421(30)).toBe(70)
  })
  it('berechnet den tolerablen Blutverlust', () => {
    expect(maxAllowableBloodLoss(800, 0.4, 0.25)).toBeCloseTo(300)
    expect(maxAllowableBloodLoss(800, 0.25, 0.3)).toBe(0)
  })
})
