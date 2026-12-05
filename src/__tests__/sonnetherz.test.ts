import { describe, expect, it } from 'vitest'
import {
  couple, coronaryPerfusionPressure, diastoleSeconds, edpvr, edvAtPressure, fickCardiacOutput, laplaceTension, pvr, svr, systoleSeconds,
} from '../widgets/sonnet/herz'

describe('Herzfunktion (Sonnet-Version): Formeln', () => {
  it('Kopplung: Normalwerte', () => {
    const c = couple(120, 2.5, 1.6, 75)
    expect(c.sv).toBeGreaterThan(60)
    expect(c.sv).toBeLessThan(75)
    expect(c.ef).toBeGreaterThan(0.5)
    expect(c.pes).toBeGreaterThan(100)
    expect(c.co).toBeGreaterThan(4.5)
    expect(c.co).toBeLessThan(5.5)
  })
  it('Kopplung: Kontraktilität ↑ senkt ESV, Nachlast ↑ erhöht ESV', () => {
    const base = couple(120, 2.5, 1.6, 75)
    expect(couple(120, 3.5, 1.6, 75).esv).toBeLessThan(base.esv)
    expect(couple(120, 2.5, 2.4, 75).esv).toBeGreaterThan(base.esv)
    expect(couple(150, 2.5, 1.6, 75).sv).toBeGreaterThan(base.sv)
  })
  it('EDPVR und Umkehrfunktion sind konsistent', () => {
    expect(edvAtPressure(edpvr(130))).toBeCloseTo(130, 6)
    expect(edpvr(120, 2)).toBeGreaterThan(edpvr(120, 1))
  })
  it('Laplace: Radius ↑ erhöht, Wanddicke ↑ senkt die Wandspannung', () => {
    expect(laplaceTension(16, 3, 1)).toBeGreaterThan(laplaceTension(16, 2.5, 1))
    expect(laplaceTension(16, 2.5, 1.2)).toBeLessThan(laplaceTension(16, 2.5, 1))
  })
  it('Gefäßwiderstände: Zahlenbeispiele', () => {
    expect(svr(90, 5, 5)).toBe(1360)
    expect(pvr(15, 8, 5)).toBeCloseTo(112, 6)
  })
  it('Diastolendauer fällt mit der Frequenz überproportional', () => {
    expect(diastoleSeconds(75)).toBeCloseTo(0.485, 2)
    expect(systoleSeconds(150)).toBeCloseTo(0.21, 2)
    expect(diastoleSeconds(150) / diastoleSeconds(75)).toBeLessThan(0.4)
  })
  it('Fick: VO₂ 250 ml/min bei 5 ml/dl → 5 l/min; Koronarperfusionsdruck', () => {
    expect(fickCardiacOutput(250, 5)).toBe(5)
    expect(coronaryPerfusionPressure(70, 10)).toBe(60)
  })
})
