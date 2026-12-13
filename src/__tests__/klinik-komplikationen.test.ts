import { describe, expect, it } from 'vitest'
import {
  CAPNO_PATTERNS,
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
