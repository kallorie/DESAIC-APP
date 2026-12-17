import { describe, expect, it } from 'vitest'
import { airwayFireRisk, bubbleExpansion, intraocularPressure, middleEarPressure } from '../widgets/klinik/models/hnoauge'
import { BARIATRIC_PROCEDURES, bariatricIndication, brainPressure, pneumoperitoneum, turSodium } from '../widgets/klinik/models/urologieortho'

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

describe('Adipositaschirurgie', () => {
  it('bejaht die Indikation ab einem BMI von 40', () => {
    expect(bariatricIndication(41, false).indicated).toBe(true)
  })
  it('verlangt unter 40 eine schwere Begleiterkrankung', () => {
    expect(bariatricIndication(37, true).indicated).toBe(true)
    expect(bariatricIndication(37, false).indicated).toBe(false)
  })
  it('sieht unter einem BMI von 35 keine Indikation', () => {
    expect(bariatricIndication(33, true).indicated).toBe(false)
  })
  it('ordnet die Verfahren nach steigendem Risiko', () => {
    const risks = BARIATRIC_PROCEDURES.map((p) => p.risk)
    expect([...risks].sort((a, b) => a - b)).toEqual(risks)
    expect(BARIATRIC_PROCEDURES.filter((p) => p.kind === 'kombiniert').length).toBe(2)
  })
})

describe('Mittelohrdruck unter Lachgas', () => {
  it('steigt unter Lachgas an und bleibt unter dem Maximalwert', () => {
    const p = middleEarPressure(30, 0.7, false).pressure
    expect(p).toBeGreaterThan(250)
    expect(p).toBeLessThanOrEqual(375)
  })
  it('begrenzt den Druck bei durchgängiger Tube', () => {
    expect(middleEarPressure(60, 0.7, true).pressure).toBeLessThanOrEqual(250)
    expect(middleEarPressure(60, 0.7, true).vented).toBe(true)
  })
  it('wird nach dem Abstellen negativ', () => {
    expect(middleEarPressure(135, 0.7, false, 60).pressure).toBeLessThan(0)
  })
  it('bleibt ohne Lachgas bei null', () => {
    expect(middleEarPressure(60, 0, false).pressure).toBeCloseTo(0, 5)
  })
})
