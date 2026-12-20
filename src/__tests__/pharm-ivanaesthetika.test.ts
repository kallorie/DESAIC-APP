import { describe, expect, it } from 'vitest'
import {
  AGENT_PROFILES,
  ALPHA2_DRUGS,
  DOSING_RULES,
  alpha2Response,
  dosePerBasis,
  weightScalars,
  IV_AGENTS,
  KETAMINE_BANDS,
  PRIS_FEATURES,
  TCI_TARGETS,
  agentById,
  bolusCourse,
  csht,
  emergenceTime,
  esketamineDose,
  flumazenilShift,
  gabaResponse,
  ketamineBandFor,
  peakEffectTime,
  prisRisk,
  tciCourse,
} from '../widgets/pharm/models/ivanaesthetika'

describe('Kinetik der Einleitungssubstanzen', () => {
  it('findet jede Substanz über ihre Id, mit Rückfall auf die erste', () => {
    expect(agentById('ketamin').name).toBe('Ketamin')
    expect(agentById('gibtesnicht').id).toBe('propofol')
  })

  it('erreicht den Höchstwert am Effektort innerhalb von ein bis zwei Minuten', () => {
    for (const a of IV_AGENTS) {
      const peak = peakEffectTime(a)
      expect(peak).toBeGreaterThan(30)
      expect(peak).toBeLessThan(360)
    }
    expect(peakEffectTime(agentById('remimazolam'))).toBeLessThan(peakEffectTime(agentById('midazolam')))
  })

  it('lässt die Konzentration im Plasma der am Effektort vorauseilen', () => {
    const course = bolusCourse(agentById('propofol'), 140, 10)
    const early = course.find((p) => p.t >= 0.3)!
    expect(early.cp).toBeGreaterThan(early.ce)
    const late = course.at(-1)!
    expect(late.ce).toBeGreaterThan(late.cp)
  })

  it('beendet die Einzeldosis durch Umverteilung in wenigen Minuten', () => {
    expect(emergenceTime(agentById('propofol'), 2)!).toBeLessThan(12)
    expect(emergenceTime(agentById('thiopental'), 4)!).toBeLessThan(12)
    expect(emergenceTime(agentById('remimazolam'), 0.25)!).toBeLessThan(8)
  })

  it('häuft Thiopental bei langer Infusion an, Remimazolam nicht', () => {
    const thio = csht(agentById('thiopental'), 240)
    const remi = csht(agentById('remimazolam'), 240)
    const prop = csht(agentById('propofol'), 240)
    expect(thio).toBeGreaterThan(prop * 4)
    expect(remi).toBeLessThan(5)
    expect(csht(agentById('remimazolam'), 30)).toBeCloseTo(csht(agentById('remimazolam'), 480), 0)
  })

  it('steigt die kontextsensitive Halbwertszeit mit der Infusionsdauer', () => {
    const agent = agentById('propofol')
    expect(csht(agent, 480)).toBeGreaterThan(csht(agent, 30))
  })

  it('nähert sich die Zielsteuerung der Zielkonzentration an', () => {
    const course = tciCourse(agentById('propofol'), 4, 20)
    const atTarget = course.find((p) => p.t >= 10)!
    expect(atTarget.ce).toBeGreaterThan(3)
    expect(atTarget.ce).toBeLessThan(5.5)
  })
})

describe('Wirkprofile', () => {
  it('beschreibt für jede Substanz ein Profil', () => {
    for (const a of IV_AGENTS) {
      expect(AGENT_PROFILES.some((p) => p.id === a.id)).toBe(true)
    }
  })

  it('hebt Ketamin den Druck, während Propofol ihn am stärksten senkt', () => {
    const ketamin = AGENT_PROFILES.find((p) => p.id === 'ketamin')!
    const propofol = AGENT_PROFILES.find((p) => p.id === 'propofol')!
    const etomidat = AGENT_PROFILES.find((p) => p.id === 'etomidat')!
    expect(ketamin.map).toBeGreaterThan(0)
    expect(propofol.map).toBeLessThan(etomidat.map)
    expect(Math.abs(etomidat.map)).toBeLessThan(10)
  })

  it('senkt nur Ketamin den zerebralen Stoffwechsel nicht', () => {
    for (const p of AGENT_PROFILES) {
      if (p.id === 'ketamin') expect(p.cmro2).toBeGreaterThan(0)
      else expect(p.cmro2).toBeLessThan(0)
    }
  })
})

describe('Ketamin', () => {
  it('ordnet eine Dosis dem richtigen Wirkbereich zu', () => {
    expect(ketamineBandFor(0.2)!.label).toBe('Analgesie')
    expect(ketamineBandFor(0.5)!.label).toBe('Sedierung')
    expect(ketamineBandFor(1.5)!.label).toBe('Dissoziative Anästhesie')
    expect(ketamineBandFor(0.05)).toBeNull()
  })

  it('schließen die Bereiche lückenlos aneinander an', () => {
    for (let i = 1; i < KETAMINE_BANDS.length; i++) {
      expect(KETAMINE_BANDS[i].from).toBeCloseTo(KETAMINE_BANDS[i - 1].to, 6)
    }
  })

  it('halbiert sich die Dosis bei Esketamin', () => {
    expect(esketamineDose(2)).toBe(1)
  })
})

describe('GABA-A-Modulation', () => {
  it('verschiebt ein positiver Modulator die Kurve nach links', () => {
    expect(gabaResponse(5, 3)).toBeGreaterThan(gabaResponse(5, 1))
    expect(gabaResponse(10, 1)).toBeCloseTo(0.5, 2)
  })

  it('erreicht der Modulator ohne GABA keine Wirkung', () => {
    expect(gabaResponse(0, 5)).toBe(0)
  })

  it('wirkt eine direkte Komponente auch ohne GABA', () => {
    expect(gabaResponse(0, 1, 0.3)).toBeCloseTo(0.3, 6)
    expect(gabaResponse(100, 1, 0.3)).toBeLessThanOrEqual(1)
  })

  it('hebt Flumazenil die Verschiebung konzentrationsabhängig auf', () => {
    expect(flumazenilShift(5, 0)).toBe(5)
    expect(flumazenilShift(5, 1)).toBe(3)
    expect(flumazenilShift(5, 100)).toBeLessThan(1.1)
  })
})

describe('Zielsteuerung und Propofol-Infusionssyndrom', () => {
  it('nennt für jede Phase einen Zielbereich', () => {
    for (const t of TCI_TARGETS) {
      expect(t.high).toBeGreaterThan(t.low)
    }
    expect(TCI_TARGETS.find((t) => t.id === 'einleitung')!.low).toBeGreaterThan(
      TCI_TARGETS.find((t) => t.id === 'sedierung')!.high,
    )
  })

  it('stuft das Risiko nach Dosisrate und Dauer ein', () => {
    expect(prisRisk(2, 12)).toBe('gering')
    expect(prisRisk(5, 12)).toBe('erhöht')
    expect(prisRisk(2, 72)).toBe('erhöht')
    expect(prisRisk(5, 72)).toBe('hoch')
  })

  it('führt die Befunde des Syndroms auf', () => {
    expect(PRIS_FEATURES.length).toBeGreaterThanOrEqual(5)
    expect(PRIS_FEATURES.some((f) => f.includes('Azidose'))).toBe(true)
  })
})

describe('Etomidat und die Nebennierenrinde', () => {
  it('dämpft Etomidat die Kortisolantwort auf den operativen Reiz', async () => {
    const { cortisolCourse } = await import('../widgets/pharm/models/ivanaesthetika')
    expect(cortisolCourse(2, true)).toBeLessThan(cortisolCourse(2, false))
    expect(cortisolCourse(2, false)).toBeGreaterThan(25)
  })

  it('erholt sich die Antwort im Verlauf eines Tages', async () => {
    const { cortisolCourse } = await import('../widgets/pharm/models/ivanaesthetika')
    const früh = cortisolCourse(2, false) - cortisolCourse(2, true)
    const spät = cortisolCourse(24, false) - cortisolCourse(24, true)
    expect(spät).toBeLessThan(früh)
    expect(Math.abs(spät)).toBeLessThan(1)
  })

  it('gibt die Dauer der messbaren Hemmung in Stunden an', async () => {
    const { adrenalSuppressionHours } = await import('../widgets/pharm/models/ivanaesthetika')
    const h = adrenalSuppressionHours()
    expect(h).toBeGreaterThan(12)
    expect(h).toBeLessThan(30)
  })
})

describe('α₂-Agonisten', () => {
  it('führt Clonidin und Dexmedetomidin mit ihrer Selektivität', () => {
    const ids = ALPHA2_DRUGS.map((d) => d.id)
    expect(ids).toContain('clonidin')
    expect(ids).toContain('dexmedetomidin')
    const dex = ALPHA2_DRUGS.find((d) => d.id === 'dexmedetomidin')!
    const clo = ALPHA2_DRUGS.find((d) => d.id === 'clonidin')!
    expect(dex.selectivity).toBeGreaterThan(clo.selectivity)
    expect(dex.halfLife).toBeLessThan(clo.halfLife)
  })

  it('sediert mit steigender Dosisrate monoton', () => {
    const a = alpha2Response(0.2, false)
    const b = alpha2Response(0.7, false)
    const c = alpha2Response(1.4, false)
    expect(a.sedation).toBeLessThan(b.sedation)
    expect(b.sedation).toBeLessThan(c.sedation)
    expect(c.sedation).toBeLessThan(1)
  })

  it('senkt ohne Bolus Druck und Frequenz', () => {
    const r = alpha2Response(1, false, 90, 75)
    expect(r.map).toBeLessThan(90)
    expect(r.hr).toBeLessThan(75)
    expect(r.vasoconstriction).toBe(false)
  })

  it('kehrt die Druckwirkung nach Bolus vorübergehend um', () => {
    const ohne = alpha2Response(0.4, false, 90, 75)
    const mit = alpha2Response(0.4, true, 90, 75)
    expect(mit.map).toBeGreaterThan(ohne.map)
    expect(mit.vasoconstriction).toBe(true)
    expect(mit.hr).toBeLessThan(ohne.hr)
  })
})

describe('Gewichtsbezug der Dosierung', () => {
  it('berechnet das Idealgewicht nach Devine allein aus der Größe', () => {
    const a = weightScalars(170, 120, false)
    const b = weightScalars(170, 70, false)
    expect(a.ideal).toBeCloseTo(b.ideal, 6)
    expect(a.ideal).toBeCloseTo(50 + 0.91 * (170 - 152.4), 6)
    expect(weightScalars(170, 70, true).ideal).toBeLessThan(b.ideal)
  })

  it('ordnet die vier Bezüge beim Adipösen der Größe nach', () => {
    const w = weightScalars(170, 120, false)
    expect(w.ideal).toBeLessThan(w.lean)
    expect(w.lean).toBeLessThan(w.adjusted)
    expect(w.adjusted).toBeLessThan(w.total)
    expect(w.bmi).toBeCloseTo(120 / 1.7 / 1.7, 3)
  })

  it('addiert beim angepassten Gewicht 40 Prozent des Überschusses', () => {
    const w = weightScalars(170, 120, false)
    expect(w.adjusted).toBeCloseTo(w.ideal + 0.4 * (120 - w.ideal), 6)
  })

  it('dosiert Propofol nach Magermasse und Succinylcholin nach tatsächlichem Gewicht', () => {
    const prop = DOSING_RULES.find((r) => r.id === 'propofol')!
    expect(prop.induction).toBe('lean')
    expect(prop.maintenance).toBe('adjusted')
    expect(DOSING_RULES.find((r) => r.id === 'succinylcholin')!.induction).toBe('total')
    expect(DOSING_RULES.find((r) => r.id === 'rocuronium')!.induction).toBe('ideal')
  })

  it('rechnet die Dosis auf den gewählten Bezug um', () => {
    const w = weightScalars(170, 120, false)
    expect(dosePerBasis(2, 'total', w)).toBeCloseTo(240, 6)
    expect(dosePerBasis(2, 'lean', w)).toBeCloseTo(2 * w.lean, 6)
    expect(dosePerBasis(2, 'lean', w)).toBeLessThan(dosePerBasis(2, 'total', w))
  })
})
