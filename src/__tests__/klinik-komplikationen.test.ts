import { describe, expect, it } from 'vitest'
import {
  CAPNO_PATTERNS,
  DENTAL_RISK_FACTORS,
  DENTAL_STEPS,
  ERROR_BARRIERS,
  MEDICATION_ERROR_TYPES,
  SYRINGE_LABELS,
  dentalRisk,
  residualErrorRisk,
  exposure,
  hypotensionRisk,
  POSITIONS,
  relativeDrop,
  SITES,
  sitesFor,
  VTE_GROUPS,
  vteGroup,
} from '../widgets/klinik/models/komplikationen'

describe('Intraoperative Hypotension', () => {
  it('rechnet die Expositionsfläche unter 65 mmHg', () => {
    expect(exposure(55, 10)).toBe(100)
    expect(exposure(70, 10)).toBe(0)
  })
  it('stuft Dauer und Tiefe ein', () => {
    expect(hypotensionRisk(70, 60)).toBe('gering')
    expect(hypotensionRisk(62, 5)).toBe('gering')
    expect(hypotensionRisk(62, 12)).toBe('erhöht')
    expect(hypotensionRisk(52, 2)).toBe('erhöht')
    expect(hypotensionRisk(52, 6)).toBe('hoch')
    expect(hypotensionRisk(60, 60)).toBe('hoch')
  })
  it('rechnet den relativen Abfall', () => {
    expect(relativeDrop(100, 75)).toBe(25)
    expect(relativeDrop(0, 50)).toBe(0)
  })
})

describe('Kapnographie', () => {
  it('fällt beim Muster plötzlich null auf 0', () => {
    const p = CAPNO_PATTERNS.find((x) => x.id === 'null')!
    expect(p.curve(10)).toBeGreaterThan(30)
    expect(p.curve(30)).toBe(0)
  })
  it('steigt beim Anstieg und fällt beim Abfall', () => {
    const up = CAPNO_PATTERNS.find((x) => x.id === 'anstieg')!
    const down = CAPNO_PATTERNS.find((x) => x.id === 'abfall')!
    expect(up.curve(60)).toBeGreaterThan(up.curve(10))
    expect(down.curve(60)).toBeLessThan(down.curve(10))
  })
  it('nennt für jedes Muster Ursachen', () => {
    for (const p of CAPNO_PATTERNS) expect(p.causes.length).toBeGreaterThanOrEqual(3)
  })
})

describe('Thromboserisiko', () => {
  it('hat drei Gruppen', () => {
    expect(VTE_GROUPS.map((g) => g.id)).toEqual(['niedrig', 'mittel', 'hoch'])
  })
  it('ordnet Eingriff und Disposition zu', () => {
    expect(vteGroup(0, 0)).toBe('niedrig')
    expect(vteGroup(0, 1)).toBe('mittel')
    expect(vteGroup(1, 0)).toBe('mittel')
    expect(vteGroup(1, 2)).toBe('hoch')
    expect(vteGroup(2, 0)).toBe('hoch')
  })
})

describe('Lagerung', () => {
  it('kennt nur definierte Strukturen', () => {
    for (const p of POSITIONS) for (const s of p.sites) expect(SITES[s]).toBeTruthy()
  })
  it('gefährdet den N. peronaeus in Steinschnittlage', () => {
    expect(sitesFor('steinschnitt')).toContain('peronaeus')
    expect(sitesFor('bauchlage')).toContain('auge')
    expect(sitesFor('unbekannt')).toEqual([])
  })
})

describe('Medikationsfehler', () => {
  it('führt die Fehlerarten mit plausiblen Anteilen', () => {
    expect(MEDICATION_ERROR_TYPES.length).toBeGreaterThanOrEqual(5)
    const sum = MEDICATION_ERROR_TYPES.reduce((a, t) => a + t.share, 0)
    expect(sum).toBeGreaterThan(90)
    expect(sum).toBeLessThan(110)
    const dosis = MEDICATION_ERROR_TYPES.find((t) => t.id === 'dosis')!
    const weg = MEDICATION_ERROR_TYPES.find((t) => t.id === 'weg')!
    expect(dosis.share).toBeGreaterThan(weg.share)
  })

  it('vergibt den Farbcode nach ISO 26825 eindeutig', () => {
    const ids = SYRINGE_LABELS.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(SYRINGE_LABELS.find((l) => l.id === 'relaxanzien')!.colour).toBe('rot')
    expect(SYRINGE_LABELS.find((l) => l.id === 'opioide')!.colour).toBe('blau')
    expect(SYRINGE_LABELS.find((l) => l.id === 'hypnotika')!.colour).toBe('gelb')
    for (const l of SYRINGE_LABELS) expect(l.hex).toMatch(/^#[0-9a-f]{6}$/)
  })

  it('senkt das Restrisiko mit jeder Schranke', () => {
    const base = 1 / 150
    expect(residualErrorRisk(base, [])).toBeCloseTo(base, 10)
    const eine = residualErrorRisk(base, ['etikett'])
    const zwei = residualErrorRisk(base, ['etikett', 'barcode'])
    expect(eine).toBeLessThan(base)
    expect(zwei).toBeLessThan(eine)
    expect(zwei).toBeGreaterThan(0)
  })

  it('multipliziert die Lücken der Schranken', () => {
    const base = 1
    const erwartet = ERROR_BARRIERS.reduce((r, b) => r * (1 - b.caught), 1)
    expect(residualErrorRisk(base, ERROR_BARRIERS.map((b) => b.id))).toBeCloseTo(erwartet, 10)
  })

  it('ignoriert unbekannte Schranken', () => {
    const base = 1 / 150
    expect(residualErrorRisk(base, ['gibtesnicht'])).toBeCloseTo(base, 10)
  })
})

describe('Zahnschäden', () => {
  it('ordnet jeden Faktor einer Gruppe zu', () => {
    for (const f of DENTAL_RISK_FACTORS) {
      expect(['gebiss', 'atemweg', 'vorgehen']).toContain(f.group)
      expect(f.points).toBeGreaterThan(0)
    }
  })

  it('stuft das Risiko nach der Punktsumme', () => {
    expect(dentalRisk([]).band).toBe('niedrig')
    expect(dentalRisk(['krone', 'mallampati']).band).toBe('erhöht')
    expect(dentalRisk(['parodontitis', 'krone', 'mallampati', 'mehrfach']).band).toBe('hoch')
  })

  it('zählt nur bekannte Faktoren', () => {
    expect(dentalRisk(['parodontitis']).points).toBe(3)
    expect(dentalRisk(['parodontitis', 'unbekannt']).points).toBe(3)
  })

  it('rät bei hohem Risiko zu Zahnschutz und Videolaryngoskop', () => {
    const r = dentalRisk(['parodontitis', 'einzelzahn', 'mundoeffnung', 'notfall'])
    expect(r.band).toBe('hoch')
    expect(r.advice).toMatch(/Zahnschutz/)
    expect(r.advice).toMatch(/Videolaryngoskop/)
  })

  it('nennt die Schritte nach einem Zahnschaden', () => {
    expect(DENTAL_STEPS.length).toBe(5)
    expect(DENTAL_STEPS[0].t).toMatch(/Fragment/)
    for (const s of DENTAL_STEPS) expect(s.d.length).toBeGreaterThan(30)
  })
})
