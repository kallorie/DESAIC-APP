import { describe, expect, it } from 'vitest'
import {
  ANAPHYLAXIS_GRADES,
  LYMPHOCYTE_NADIR_HOURS,
  SURGICAL_INSULTS,
  crpCourse,
  il6Course,
  lymphocyteCourse,
  ANAPHYLAXIS_TRIGGERS,
  BLOOD_FRACTIONS,
  BLOOD_GROUPS,
  COAG_FACTORS,
  HAEMOSTASIS_PHASES,
  TRANSFUSION_REACTIONS,
  VISCO_NORMAL,
  amplitudeAt,
  factorsIn,
  haemoglobinFromHct,
  hbRise,
  lysisRemaining,
  oxygenContent,
  oxygenDelivery,
  oxygenTransportIndex,
  plasmaCompatible,
  redCellsCompatible,
  relativeViscosity,
  residualActivity,
  tryptaseThreshold,
  viscoAmplitude,
} from '../widgets/physio/models/haemostase'

describe('Zusammensetzung und Rheologie', () => {
  it('teilt das Vollblut vollständig auf', () => {
    expect(BLOOD_FRACTIONS.reduce((s, f) => s + f.share, 0)).toBe(100)
  })

  it('gibt bei einem Hämatokrit von 0,45 eine relative Viskosität um 3 an', () => {
    expect(relativeViscosity(0.45)).toBeGreaterThan(2.8)
    expect(relativeViscosity(0.45)).toBeLessThan(3.4)
    expect(relativeViscosity(0.2)).toBeLessThan(relativeViscosity(0.45))
  })

  it('zeigt zwischen Hämatokrit 0,30 und 0,45 ein flaches Optimum des Sauerstofftransports', () => {
    const werte = [0.3, 0.35, 0.4, 0.45].map(oxygenTransportIndex)
    for (const v of werte) expect(v).toBeGreaterThan(0.97)
    // Jenseits des Plateaus fällt der Index deutlich ab.
    expect(oxygenTransportIndex(0.65)).toBeLessThan(0.9)
    expect(oxygenTransportIndex(0.15)).toBeLessThan(0.85)
  })

  it('rechnet Hämatokrit in Hämoglobin um', () => {
    expect(haemoglobinFromHct(0.45)).toBeCloseTo(15, 1)
  })

  it('liefert für 15 g/dl einen Sauerstoffgehalt um 20 ml/dl und ein Angebot um 1000 ml/min', () => {
    const gehalt = oxygenContent(15)
    expect(gehalt).toBeGreaterThan(19.5)
    expect(gehalt).toBeLessThan(20.5)
    expect(oxygenDelivery(5, gehalt)).toBeCloseTo(1000, -2)
  })
})

describe('Zellbasiertes Modell', () => {
  it('bildet den größten Teil des Thrombins in der Propagation', () => {
    const summe = HAEMOSTASIS_PHASES.reduce((s, p) => s + p.thrombinShare, 0)
    expect(summe).toBe(100)
    expect(HAEMOSTASIS_PHASES.at(-1)!.thrombinShare).toBeGreaterThan(80)
  })
})

describe('Gerinnungsfaktoren und Globaltests', () => {
  it('ordnet die Faktoren den Tests zu', () => {
    const pt = factorsIn('pt').map((f) => f.id)
    expect(pt).toContain('vii')
    expect(pt).not.toContain('viii')
    const aptt = factorsIn('aptt').map((f) => f.id)
    expect(aptt).toContain('viii')
    expect(aptt).toContain('ix')
    expect(aptt).not.toContain('vii')
  })

  it('erfasst Faktor XIII von keinem Globaltest', () => {
    expect(COAG_FACTORS.find((f) => f.id === 'xiii')!.tests).toHaveLength(0)
  })

  it('lässt Faktor VII als ersten Vitamin-K-abhängigen Faktor abfallen', () => {
    const vii = COAG_FACTORS.find((f) => f.id === 'vii')!
    const ii = COAG_FACTORS.find((f) => f.id === 'ii')!
    expect(residualActivity(vii, 24)).toBeLessThan(0.1)
    expect(residualActivity(ii, 24)).toBeGreaterThan(0.6)
  })
})

describe('Fibrinolyse', () => {
  it('hemmt die Lyse bei zehn Milligramm Tranexamsäure je Liter nahezu vollständig', () => {
    expect(lysisRemaining(10)).toBeLessThan(0.15)
    expect(lysisRemaining(0.5)).toBeGreaterThan(0.8)
  })
})

describe('Viskoelastische Kurve', () => {
  it('bleibt vor der Gerinnungszeit flach', () => {
    expect(viscoAmplitude(VISCO_NORMAL.extem, 40)).toBe(0)
  })

  it('erreicht nach fünf Minuten die klinisch genutzten Frühwerte', () => {
    expect(amplitudeAt(VISCO_NORMAL.extem, 5)).toBeGreaterThan(34)
    expect(amplitudeAt(VISCO_NORMAL.fibtem, 5)).toBeGreaterThan(9)
    expect(amplitudeAt(VISCO_NORMAL.fibtem, 5)).toBeLessThan(25)
  })

  it('nähert sich der maximalen Festigkeit', () => {
    expect(viscoAmplitude(VISCO_NORMAL.extem, 1800)).toBeCloseTo(VISCO_NORMAL.extem.mcf, 0)
  })

  it('baut die Amplitude bei Hyperfibrinolyse wieder ab', () => {
    const lyse = { ...VISCO_NORMAL.extem, ml: 0.5 }
    expect(viscoAmplitude(lyse, 3600)).toBeLessThan(viscoAmplitude(lyse, 1800) * 0.7)
  })
})

describe('Blutgruppen', () => {
  it('summiert die Häufigkeiten auf hundert Prozent', () => {
    expect(BLOOD_GROUPS.reduce((s, g) => s + g.frequency, 0)).toBe(100)
  })

  it('macht 0 zum Universalspender für Erythrozyten', () => {
    for (const g of BLOOD_GROUPS) expect(redCellsCompatible('o', g.id)).toBe(true)
    expect(redCellsCompatible('a', 'o')).toBe(false)
    expect(redCellsCompatible('ab', 'a')).toBe(false)
    expect(redCellsCompatible('a', 'ab')).toBe(true)
  })

  it('kehrt die Richtung beim Plasma um: AB ist Universalspender', () => {
    for (const g of BLOOD_GROUPS) expect(plasmaCompatible('ab', g.id)).toBe(true)
    expect(plasmaCompatible('o', 'a')).toBe(false)
    expect(plasmaCompatible('a', 'ab')).toBe(false)
  })

  it('hebt den Hämoglobinwert mit einem Konzentrat um etwa ein Gramm je Deziliter', () => {
    expect(hbRise(70)).toBeGreaterThan(1)
    expect(hbRise(70)).toBeLessThan(1.3)
    expect(hbRise(50)).toBeGreaterThan(hbRise(90))
  })
})

describe('Transfusionsreaktionen und Anaphylaxie', () => {
  it('beschreibt jede Reaktion vollständig', () => {
    for (const r of TRANSFUSION_REACTIONS) {
      expect(r.mechanismus.length).toBeGreaterThan(10)
      expect(r.massnahme.length).toBeGreaterThan(10)
      expect(r.oneIn).toBeGreaterThan(50)
    }
  })

  it('kennt vier Schweregrade der Anaphylaxie', () => {
    expect(ANAPHYLAXIS_GRADES.map((g) => g.grade)).toEqual([1, 2, 3, 4])
  })

  it('nennt die Muskelrelaxanzien als häufigsten Auslöser', () => {
    expect(ANAPHYLAXIS_TRIGGERS.reduce((s, t) => s + t.share, 0)).toBe(100)
    const groesster = [...ANAPHYLAXIS_TRIGGERS].sort((a, b) => b.share - a.share)[0]
    expect(groesster.id).toBe('nmba')
  })

  it('rechnet die Tryptaseschwelle nach der Regel 1,2 × Basalwert plus 2', () => {
    expect(tryptaseThreshold(5)).toBeCloseTo(8, 5)
    expect(tryptaseThreshold(0)).toBe(2)
  })
})

describe('Perioperative Immunreaktion', () => {
  const gross = SURGICAL_INSULTS[2]
  const klein = SURGICAL_INSULTS[0]
  const hours = Array.from({ length: 121 }, (_, h) => h)

  it('Interleukin 6 gipfelt vor dem C-reaktiven Protein', () => {
    const il6Peak = hours.reduce((best, h) => (il6Course(gross, h) > il6Course(gross, best) ? h : best), 0)
    const crpPeak = hours.reduce((best, h) => (crpCourse(gross, h) > crpCourse(gross, best) ? h : best), 0)
    expect(il6Peak).toBeLessThan(12)
    expect(crpPeak).toBeGreaterThan(il6Peak)
    expect(crpPeak).toBeLessThan(72)
  })

  it('ein größerer Eingriff erzeugt eine stärkere Antwort', () => {
    expect(il6Course(gross, 6)).toBeGreaterThan(il6Course(klein, 6))
    expect(crpCourse(gross, 48)).toBeGreaterThan(crpCourse(klein, 48))
  })

  it('die Lymphozyten fallen am ersten Tag und erholen sich danach', () => {
    const nadir = hours.reduce((best, h) => (lymphocyteCourse(gross, h) < lymphocyteCourse(gross, best) ? h : best), 0)
    expect(Math.abs(nadir - LYMPHOCYTE_NADIR_HOURS)).toBeLessThan(12)
    expect(lymphocyteCourse(gross, nadir)).toBeLessThan(0.7)
    expect(lymphocyteCourse(gross, 120)).toBeGreaterThan(lymphocyteCourse(gross, nadir))
  })

  it('ohne Eingriff bleiben die Ausgangswerte erhalten', () => {
    expect(il6Course(gross, 0)).toBeLessThan(10)
    expect(lymphocyteCourse(gross, 0)).toBe(1)
  })
})
