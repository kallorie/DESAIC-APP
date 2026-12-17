import { describe, expect, it } from 'vitest'
import {
  cuffedTubeId,
  estimateWeight,
  inductionSpeed,
  maintenance421,
  maxAllowableBloodLoss,
  oralTubeDepth,
  SHUNT_LESIONS,
  shuntChange,
  uncuffedTubeId,
} from '../widgets/klinik/models/pd'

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

describe('Shuntvitien', () => {
  const keiner = SHUNT_LESIONS[0]
  const lr = SHUNT_LESIONS[1]
  const rl = SHUNT_LESIONS[2]

  it('lässt die Einleitung beim herzgesunden Kind unverändert', () => {
    expect(inductionSpeed(keiner, 'inhalativ')).toBe(1)
    expect(inductionSpeed(keiner, 'intravenös')).toBe(1)
  })

  it('verzögert beim Rechts-links-Shunt die inhalative Einleitung', () => {
    expect(inductionSpeed(rl, 'inhalativ')).toBeLessThan(0.8)
  })

  it('beschleunigt beim Rechts-links-Shunt die intravenöse Einleitung', () => {
    expect(inductionSpeed(rl, 'intravenös')).toBeGreaterThan(1.2)
  })

  it('wirkt sich beim Links-rechts-Shunt kaum auf die Einleitung aus', () => {
    expect(inductionSpeed(lr, 'inhalativ')).toBeGreaterThan(0.95)
    expect(inductionSpeed(lr, 'intravenös')).toBeGreaterThan(0.95)
  })

  it('verstärkt den Rechts-links-Shunt beim Abfall des systemischen Widerstands', () => {
    expect(shuntChange(-0.3, 0)).toBeGreaterThan(0)
  })

  it('vermindert den Rechts-links-Shunt, wenn der systemische Widerstand steigt', () => {
    expect(shuntChange(0.3, 0)).toBeLessThan(0)
  })

  it('verstärkt den Rechts-links-Shunt beim Anstieg des pulmonalen Widerstands', () => {
    expect(shuntChange(0, 0.2)).toBeGreaterThan(0)
  })
})
