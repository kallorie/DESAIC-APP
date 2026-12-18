import { CYP2D6_GROUPS, DRUG_INTERACTIONS, morphineFromCodeine, PHARMACOGENETIC_VARIANTS } from '../widgets/pharm/models/pkpd'
import { describe, expect, it } from 'vitest'
import {
  adjustedBodyWeight,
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
  idealBodyWeight,
  isobole,
  leanBodyWeight,
  mmClearance,
  mmDecay,
  mmRate,
  mmSteadyState,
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

describe('Sättigbare Elimination', () => {
  it('Rate erreicht bei C = km die Hälfte von vmax und nähert sich vmax', () => {
    expect(mmRate(10, 100, 10)).toBeCloseTo(50, 6)
    expect(mmRate(1000, 100, 10)).toBeGreaterThan(99)
    expect(mmRate(0, 100, 10)).toBe(0)
  })

  it('weit unterhalb von km verhält sich die Rate proportional zur Konzentration', () => {
    const low = mmRate(0.1, 100, 10)
    const double = mmRate(0.2, 100, 10)
    expect(double / low).toBeCloseTo(2, 1)
  })

  it('scheinbare Clearance fällt mit steigender Konzentration', () => {
    expect(mmClearance(0, 100, 10)).toBeCloseTo(10, 6)
    expect(mmClearance(90, 100, 10)).toBeCloseTo(1, 6)
    expect(mmClearance(50, 100, 10)).toBeLessThan(mmClearance(10, 100, 10))
  })

  it('Fließgleichgewicht steigt überproportional und entfällt bei R gleich vmax', () => {
    expect(mmSteadyState(50, 100, 10)).toBeCloseTo(10, 6)
    expect(mmSteadyState(80, 100, 10)).toBeCloseTo(40, 6)
    expect(mmSteadyState(95, 100, 10)).toBeCloseTo(190, 6)
    expect(mmSteadyState(100, 100, 10)).toBe(Infinity)
    expect(mmSteadyState(0, 100, 10)).toBe(0)
  })

  it('Abfall ist oberhalb von km nahezu linear und erreicht null', () => {
    const pts = mmDecay(60, 100, 10, 50, 48)
    const slopeHigh = (pts[0][1] - pts[100][1]) / (pts[100][0] - pts[0][0])
    const slopeMid = (pts[100][1] - pts[200][1]) / (pts[200][0] - pts[100][0])
    expect(slopeMid / slopeHigh).toBeCloseTo(1, 1)
    expect(pts[pts.length - 1][1]).toBeLessThan(5)
  })
})

describe('Gewichtsmaße', () => {
  it('Idealgewicht nach Devine', () => {
    expect(idealBodyWeight(172, 'm')).toBeCloseTo(67.64, 2)
    expect(idealBodyWeight(172, 'w')).toBeCloseTo(63.14, 2)
    expect(idealBodyWeight(152.4, 'm')).toBeCloseTo(50, 6)
  })

  it('fettfreie Masse nach Janmahasatian bleibt auch bei schwerer Adipositas plausibel', () => {
    const lbw = leanBodyWeight(140, 172, 'm')
    expect(lbw).toBeGreaterThan(70)
    expect(lbw).toBeLessThan(85)
    expect(leanBodyWeight(250, 172, 'm')).toBeGreaterThan(lbw)
    expect(leanBodyWeight(140, 172, 'w')).toBeLessThan(lbw)
  })

  it('Gewichtsmaße ordnen sich bei Adipositas als IBW < LBW < ABW < TBW', () => {
    const h = 172
    const w = 140
    expect(idealBodyWeight(h, 'm')).toBeLessThan(leanBodyWeight(w, h, 'm'))
    expect(leanBodyWeight(w, h, 'm')).toBeLessThan(adjustedBodyWeight(w, h, 'm'))
    expect(adjustedBodyWeight(w, h, 'm')).toBeLessThan(w)
  })

  it('angepasstes Gewicht fällt bei Normalgewicht mit dem Idealgewicht zusammen', () => {
    expect(adjustedBodyWeight(60, 172, 'm')).toBeCloseTo(idealBodyWeight(172, 'm'), 6)
    expect(adjustedBodyWeight(140, 172, 'm', 0)).toBeCloseTo(idealBodyWeight(172, 'm'), 6)
  })
})

describe('Pharmakogenetik und Interaktionen', () => {
  it('bildet aus Codein je nach Phänotyp sehr verschiedene Morphinmengen', () => {
    expect(morphineFromCodeine(60, 'langsam')).toBeLessThan(1)
    expect(morphineFromCodeine(60, 'normal')).toBeCloseTo(6, 1)
    expect(morphineFromCodeine(60, 'ultraschnell')).toBeGreaterThan(2 * morphineFromCodeine(60, 'normal'))
  })

  it('ordnet die Phänotypen nach steigender Aktivität', () => {
    const activities = CYP2D6_GROUPS.map((g) => g.activity)
    expect(activities).toEqual([...activities].sort((a, b) => a - b))
  })

  it('verteilt die Bevölkerungsanteile auf etwa eins', () => {
    const sum = CYP2D6_GROUPS.reduce((acc, g) => acc + g.share, 0)
    expect(sum).toBeCloseTo(1, 1)
  })

  it('nennt zu jeder Variante Gen, Wirkung und Konsequenz', () => {
    expect(PHARMACOGENETIC_VARIANTS.length).toBeGreaterThanOrEqual(5)
    for (const v of PHARMACOGENETIC_VARIANTS) {
      expect(v.gen.length).toBeGreaterThan(2)
      expect(v.konsequenz.length).toBeGreaterThan(10)
    }
  })

  it('kennt alle drei Ebenen der Interaktion', () => {
    const kinds = new Set(DRUG_INTERACTIONS.map((i) => i.kind))
    expect(kinds.has('pharmazeutisch')).toBe(true)
    expect(kinds.has('pharmakokinetisch')).toBe(true)
    expect(kinds.has('pharmakodynamisch')).toBe(true)
  })
})
