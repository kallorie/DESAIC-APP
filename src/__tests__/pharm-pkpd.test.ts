import { describe, expect, it } from 'vitest'
import {
  bateman,
  batemanTmax,
  contextSensitiveHalfTime,
  doseRatio,
  DRUGS,
  extractionRatio,
  halfLife,
  hepaticClearance,
  hill,
  ionTrapRatio,
  isobole,
  simulate,
  therapeuticIndex,
  timeToPeakEffect,
  unionisedFraction,
} from '../widgets/pharm/models/pkpd'

describe('Grundgrößen', () => {
  it('Halbwertszeit = 0,693 · V / Cl', () => {
    expect(halfLife(100, 1)).toBeCloseTo(69.3, 1)
  })

  it('Bateman-Funktion: Maximum bei tmax, Fläche skaliert mit der Bioverfügbarkeit', () => {
    const tmax = batemanTmax(2, 0.2)
    const c = (t: number) => bateman(100, 1, 50, 2, 0.2, t)
    expect(c(tmax)).toBeGreaterThan(c(tmax - 0.1))
    expect(c(tmax)).toBeGreaterThan(c(tmax + 0.1))
    expect(bateman(100, 0.5, 50, 2, 0.2, 3)).toBeCloseTo(c(3) / 2, 6)
  })

  it('therapeutischer Index', () => {
    expect(therapeuticIndex(100, 10)).toBe(10)
  })
})

describe('Ionisation', () => {
  it('bei pH = pKa sind 50 % ungeladen', () => {
    expect(unionisedFraction(7.4, 7.4, 'base')).toBeCloseTo(0.5, 6)
    expect(unionisedFraction(4, 4, 'acid')).toBeCloseTo(0.5, 6)
  })

  it('Lidocain (pKa 7,9) liegt bei pH 7,4 zu etwa einem Viertel ungeladen vor', () => {
    const f = unionisedFraction(7.9, 7.4, 'base')
    expect(f).toBeGreaterThan(0.22)
    expect(f).toBeLessThan(0.27)
  })

  it('Azidose vermindert den ungeladenen Anteil einer Base', () => {
    expect(unionisedFraction(7.9, 7.0, 'base')).toBeLessThan(unionisedFraction(7.9, 7.4, 'base'))
  })

  it('Ionenfalle: eine Base reichert sich im saureren Kompartiment an', () => {
    // fetal 7,3 gegenüber maternal 7,4: fetal/maternal > 1
    expect(ionTrapRatio(7.9, 7.4, 7.3, 'base')).toBeGreaterThan(1)
  })
})

describe('Hepatische Clearance', () => {
  it('kann den Leberblutfluss nicht überschreiten', () => {
    expect(hepaticClearance(1.5, 1, 1000)).toBeLessThan(1.5)
    expect(hepaticClearance(1.5, 1, 1000)).toBeGreaterThan(1.49)
  })

  it('hohe Extraktion: Clearance folgt dem Fluss', () => {
    const lo = hepaticClearance(1, 1, 20)
    const hi = hepaticClearance(2, 1, 20)
    expect(hi / lo).toBeGreaterThan(1.8)
  })

  it('niedrige Extraktion: Clearance folgt freier Fraktion und Enzymaktivität, kaum dem Fluss', () => {
    const lo = hepaticClearance(1, 0.1, 0.1)
    const hi = hepaticClearance(2, 0.1, 0.1)
    expect(hi / lo).toBeLessThan(1.01)
    expect(extractionRatio(1.5, 0.1, 0.1)).toBeLessThan(0.3)
  })
})

describe('Drei-Kompartiment-Modell', () => {
  it('Bolus: Plasmakonzentration fällt monoton', () => {
    const sim = simulate(DRUGS.propofol, 100, 0, 0, 30)
    for (let i = 1; i < sim.length; i++) expect(sim[i].cp).toBeLessThanOrEqual(sim[i - 1].cp + 1e-9)
  })

  it('Infusion nähert sich dem Fließgleichgewicht c = Rate / Cl', () => {
    const d = DRUGS.remifentanil
    const cl = d.k10 * d.v1
    const sim = simulate(d, 0, 10, 2000, 1500, 0.1)
    expect(sim.at(-1)!.cp).toBeCloseTo(10 / cl, 1)
  })

  it('Remifentanil: kontextsensitive Halbwertszeit unter 5 min, unabhängig von der Dauer', () => {
    for (const t of [30, 120, 480]) expect(contextSensitiveHalfTime(DRUGS.remifentanil, t)).toBeLessThan(5)
  })

  it('Fentanyl: nach 8 h über 200 min', () => {
    expect(contextSensitiveHalfTime(DRUGS.fentanyl, 480)).toBeGreaterThan(200)
  })

  it('Sufentanil bleibt nach 8 h deutlich unter Fentanyl', () => {
    expect(contextSensitiveHalfTime(DRUGS.sufentanil, 480)).toBeLessThan(contextSensitiveHalfTime(DRUGS.fentanyl, 480) / 3)
  })

  it('kontextsensitive Halbwertszeit steigt mit der Infusionsdauer', () => {
    expect(contextSensitiveHalfTime(DRUGS.propofol, 240)).toBeGreaterThan(contextSensitiveHalfTime(DRUGS.propofol, 10))
  })

  it('Zeit bis zum Wirkmaximum: Remifentanil und Propofol schnell, Sufentanil langsam', () => {
    expect(timeToPeakEffect(DRUGS.remifentanil)).toBeLessThan(2)
    expect(timeToPeakEffect(DRUGS.propofol)).toBeLessThan(2.5)
    expect(timeToPeakEffect(DRUGS.fentanyl)).toBeGreaterThan(2.5)
    expect(timeToPeakEffect(DRUGS.sufentanil)).toBeGreaterThan(4.5)
  })
})

describe('Pharmakodynamik', () => {
  it('Hill: halbmaximaler Effekt bei EC50, steilere Kurve bei größerem γ', () => {
    expect(hill(2, 2, 1)).toBeCloseTo(0.5, 6)
    expect(hill(2, 2, 4)).toBeCloseTo(0.5, 6)
    expect(hill(3, 2, 4)).toBeGreaterThan(hill(3, 2, 1))
  })

  it('kompetitiver Antagonist: Dosisverhältnis 1 + [B]/KB', () => {
    expect(doseRatio(9, 1)).toBe(10)
  })

  it('Isobole: additiv linear, Synergie unterhalb der Geraden', () => {
    expect(isobole(0.5, 0)).toBeCloseTo(0.5, 6)
    expect(isobole(0.5, 3)).toBeLessThan(0.5)
    expect(isobole(0.5, -0.5)).toBeGreaterThan(0.5)
    expect(isobole(1, 2)).toBe(0)
  })
})
