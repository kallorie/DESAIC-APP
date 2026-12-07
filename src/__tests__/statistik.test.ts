import { describe, expect, it } from 'vitest'
import {
  diagnostic,
  lognormalCentres,
  normalCdf,
  normalQuantile,
  poolFixed,
  power,
  riskMeasures,
  rocAuc,
  rocPoint,
  sampleSize,
} from '../widgets/physik/models/statistik'

describe('Normalverteilung', () => {
  it('enthält ±1,96 SD 95 %', () => {
    expect(normalCdf(1.96) - normalCdf(-1.96)).toBeCloseTo(0.95, 3)
  })
  it('kehrt die Verteilungsfunktion um', () => {
    expect(normalQuantile(0.975)).toBeCloseTo(1.96, 2)
  })
  it('ordnet bei Rechtsschiefe Modus < Median < Mittelwert', () => {
    const c = lognormalCentres(1, 0.6)
    expect(c.modus).toBeLessThan(c.median)
    expect(c.median).toBeLessThan(c.mittelwert)
  })
})

describe('Teststärke und Fallzahl', () => {
  it('braucht für einen Effekt von 0,5 SD bei 80 % Power etwa 63 je Gruppe', () => {
    expect(sampleSize(0.5)).toBe(63)
  })
  it('erreicht mit dieser Fallzahl etwa 80 % Power', () => {
    expect(power(0.5, 63)).toBeCloseTo(0.8, 2)
  })
  it('steigt mit der Fallzahl', () => {
    expect(power(0.5, 100)).toBeGreaterThan(power(0.5, 30))
  })
})

describe('Diagnostische Tests', () => {
  it('berechnet die Vierfeldertafel', () => {
    const d = diagnostic(0.9, 0.9, 0.1, 1000)
    expect(d.rp).toBeCloseTo(90, 6)
    expect(d.fp).toBeCloseTo(90, 6)
    expect(d.ppv).toBeCloseTo(0.5, 6)
  })
  it('senkt den PPV bei niedriger Prävalenz', () => {
    expect(diagnostic(0.9, 0.9, 0.01).ppv).toBeLessThan(diagnostic(0.9, 0.9, 0.3).ppv)
  })
  it('berechnet Likelihood-Ratios', () => {
    const d = diagnostic(0.9, 0.8, 0.2)
    expect(d.lrPlus).toBeCloseTo(4.5, 6)
    expect(d.lrMinus).toBeCloseTo(0.125, 6)
  })
  it('hat bei fehlender Trennschärfe eine AUC von 0,5', () => {
    expect(rocAuc(0)).toBeCloseTo(0.5, 6)
    expect(rocPoint(1, 0.5).sens).toBeCloseTo(normalCdf(0.5), 6)
  })
})

describe('Risikomaße und Metaanalyse', () => {
  it('berechnet RR, ARR, RRR und NNT', () => {
    const r = riskMeasures(0.15, 0.2)
    expect(r.rr).toBeCloseTo(0.75, 6)
    expect(r.arr).toBeCloseTo(0.05, 6)
    expect(r.rrr).toBeCloseTo(0.25, 6)
    expect(r.nnt).toBeCloseTo(20, 6)
  })
  it('nähert die Odds Ratio bei seltenen Ereignissen dem RR an', () => {
    const r = riskMeasures(0.015, 0.02)
    expect(r.or).toBeCloseTo(r.rr, 2)
  })
  it('poolt identische Studien ohne Heterogenität', () => {
    const p = poolFixed([
      { logEst: -0.2, se: 0.1 },
      { logEst: -0.2, se: 0.1 },
    ])
    expect(p.est).toBeCloseTo(-0.2, 6)
    expect(p.i2).toBe(0)
    expect(p.se).toBeCloseTo(0.1 / Math.SQRT2, 6)
  })
})
