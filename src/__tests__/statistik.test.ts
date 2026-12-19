import { describe, expect, it } from 'vitest'
import {
  diagnostic,
  kaplanMeier,
  medianSurvival,
  noninferiority,
  riskDifferenceCi,
  survivalCurve,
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

describe('Überlebenszeitanalyse', () => {
  it('fällt monoton und startet bei eins', () => {
    const c = survivalCurve(0.03, 1, 36)
    expect(c[0].s).toBeCloseTo(1, 6)
    for (let i = 1; i < c.length; i += 1) expect(c[i].s).toBeLessThan(c[i - 1].s)
  })

  it('lässt eine Hazard Ratio unter 1 höher verlaufen', () => {
    const control = survivalCurve(0.03, 1, 36)
    const treated = survivalCurve(0.03, 0.7, 36)
    expect(treated[treated.length - 1].s).toBeGreaterThan(control[control.length - 1].s)
  })

  it('rechnet die mediane Überlebenszeit als ln 2 durch die Rate', () => {
    expect(medianSurvival(0.03, 1)).toBeCloseTo(Math.LN2 / 0.03, 6)
    expect(medianSurvival(0.03, 0.5)).toBeCloseTo(2 * medianSurvival(0.03, 1), 6)
    expect(medianSurvival(0, 1)).toBe(Infinity)
  })

  it('erzeugt im Kaplan-Meier-Schätzer nur bei Ereignissen eine Stufe', () => {
    const km = kaplanMeier([
      { t: 2, event: true },
      { t: 4, event: false },
      { t: 6, event: true },
      { t: 8, event: false },
    ])
    // Start plus zwei Ereignisse
    expect(km).toHaveLength(3)
    expect(km[1].t).toBe(2)
    expect(km[1].s).toBeCloseTo(0.75, 6)
    // bei t=6 sind noch 2 unter Risiko: 0,75 * (1 - 1/2)
    expect(km[2].s).toBeCloseTo(0.375, 6)
  })

  it('fasst gleichzeitige Ereignisse zu einer Stufe zusammen', () => {
    const km = kaplanMeier([
      { t: 5, event: true },
      { t: 5, event: true },
      { t: 9, event: true },
      { t: 9, event: false },
    ])
    expect(km[1].t).toBe(5)
    expect(km[1].s).toBeCloseTo(0.5, 6)
  })

  it('bleibt ohne Ereignis bei eins', () => {
    const km = kaplanMeier([
      { t: 3, event: false },
      { t: 7, event: false },
    ])
    expect(km).toHaveLength(1)
    expect(km[0].s).toBe(1)
  })
})

describe('Nichtunterlegenheit', () => {
  it('erkennt Nichtunterlegenheit ohne Überlegenheit', () => {
    expect(noninferiority(-0.03, 0.07, 0.05)).toBe('nichtunterlegen')
  })

  it('erkennt Nichtunterlegenheit mit Überlegenheit', () => {
    expect(noninferiority(0.01, 0.09, 0.05)).toBe('nichtunterlegen und überlegen')
  })

  it('erkennt ein unentschiedenes Ergebnis', () => {
    expect(noninferiority(-0.08, 0.06, 0.05)).toBe('nicht nachgewiesen')
  })

  it('erkennt Unterlegenheit', () => {
    expect(noninferiority(-0.12, -0.06, 0.05)).toBe('unterlegen')
  })

  it('wertet das Vorzeichen der Marge nicht', () => {
    expect(noninferiority(-0.03, 0.07, -0.05)).toBe('nichtunterlegen')
  })

  it('verengt das Intervall mit wachsender Fallzahl', () => {
    const klein = riskDifferenceCi(0.14, 0.12, 100)
    const gross = riskDifferenceCi(0.14, 0.12, 1600)
    expect(gross.upper - gross.lower).toBeLessThan(klein.upper - klein.lower)
    expect(gross.diff).toBeCloseTo(0.02, 6)
  })
})
