import { describe, expect, it } from 'vitest'
import { airwayFireRisk, bubbleExpansion, intraocularPressure } from '../widgets/klinik/models/hnoauge'
import { brainPressure, pneumoperitoneum, turSodium } from '../widgets/klinik/models/urologieortho'

describe('Atemwegsbrand', () => {
  it('bewertet Oxidans und Brennstoff', () => {
    expect(airwayFireRisk({ fio2: 0.3, n2o: false, laserTube: true, salineCuff: true }).level).toBe('niedrig')
    expect(airwayFireRisk({ fio2: 1, n2o: true, laserTube: false, salineCuff: false }).level).toBe('hoch')
    expect(airwayFireRisk({ fio2: 0.6, n2o: false, laserTube: true, salineCuff: true }).level).toBe('erhöht')
  })
})

describe('Augeninnendruck und Gasblase', () => {
  it('summiert Einflussfaktoren', () => {
    expect(intraocularPressure(15, [])).toBe(15)
    expect(intraocularPressure(15, ['husten'])).toBeGreaterThan(40)
    expect(intraocularPressure(15, ['propofol', 'acetazolamid'])).toBeLessThan(15)
  })
  it('lässt die Gasblase unter Lachgas wachsen', () => {
    expect(bubbleExpansion(0)).toBe(0)
    expect(bubbleExpansion(0.5)).toBeCloseTo(1)
    expect(bubbleExpansion(0.7)).toBeGreaterThan(2)
  })
})

describe('Laparoskopie, TUR und Beach Chair', () => {
  it('modelliert das Kapnoperitoneum', () => {
    expect(pneumoperitoneum(0, 'flach').venousReturn).toBe(1)
    expect(pneumoperitoneum(8, 'flach').venousReturn).toBeGreaterThan(1)
    expect(pneumoperitoneum(20, 'flach').venousReturn).toBeLessThan(1)
    expect(pneumoperitoneum(12, 'kopfhoch').venousReturn).toBeLessThan(pneumoperitoneum(12, 'flach').venousReturn)
  })
  it('verdünnt das Natrium', () => {
    const r = turSodium(140, 70, 3)
    expect(r.na).toBeCloseTo(130.7, 1)
    expect(turSodium(140, 70, 6).severity).toBe('mittel')
    expect(turSodium(140, 70, 0.5).severity).toBe('keine')
  })
  it('korrigiert den hydrostatischen Gradienten', () => {
    expect(brainPressure(70, 30)).toBeCloseTo(47.8, 1)
  })
})
