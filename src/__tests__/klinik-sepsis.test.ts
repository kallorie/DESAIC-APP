import { describe, expect, it } from 'vitest'
import {
  candidaScore,
  CANDIDA_SCORE_ITEMS,
  RESISTANT_ORGANISMS,
  betaLactamConc,
  bundle,
  fTimeAboveMic,
  isSepsis,
  isSepticShock,
  qsofa,
  SOFA_ORGANS,
  sofaTotal,
} from '../widgets/klinik/models/sepsis'

describe('Sepsis', () => {
  it('SOFA hat sechs Organsysteme mit je fünf Stufen', () => {
    expect(SOFA_ORGANS).toHaveLength(6)
    for (const o of SOFA_ORGANS) expect(o.levels).toHaveLength(5)
    expect(sofaTotal([4, 4, 4, 4, 4, 4])).toBe(24)
    expect(sofaTotal([1, 0, 0, 2, 0, 0])).toBe(3)
  })
  it('Sepsis-3-Definition', () => {
    expect(isSepsis(0, 2, true)).toBe(true)
    expect(isSepsis(0, 2, false)).toBe(false)
    expect(isSepsis(3, 4, true)).toBe(false)
    expect(isSepticShock(true, true, 3)).toBe(true)
    expect(isSepticShock(true, true, 1.5)).toBe(false)
  })
  it('qSOFA', () => {
    expect(qsofa(24, true, 95)).toBe(3)
    expect(qsofa(18, false, 120)).toBe(0)
    expect(qsofa(22, false, 101)).toBe(1)
  })
  it('Antibiotika im Schock innerhalb 1 h, bei möglicher Sepsis 3 h', () => {
    const abx = (s: Parameters<typeof bundle>[0]) => bundle(s).find((b) => b.label === 'Antibiotikum')!.hours
    expect(abx('schock')).toBe(1)
    expect(abx('wahrscheinlich')).toBe(1)
    expect(abx('moeglich')).toBe(3)
    expect(abx('unwahrscheinlich')).toBeNull()
    expect(bundle('schock').find((b) => b.label.startsWith('Kristalloid'))!.hours).toBe(3)
  })
  it('Kurzinfusion erreicht höhere Spitzen, verlängerte Infusion mehr Zeit über der MHK', () => {
    const peakShort = Math.max(...Array.from({ length: 80 }, (_, i) => betaLactamConc('kurz', 8 + i * 0.1)))
    const peakLong = Math.max(...Array.from({ length: 80 }, (_, i) => betaLactamConc('verlaengert', 8 + i * 0.1)))
    expect(peakShort).toBeGreaterThan(peakLong)
    expect(fTimeAboveMic('verlaengert', 8)).toBeGreaterThan(fTimeAboveMic('kurz', 8))
    expect(fTimeAboveMic('kontinuierlich', 8)).toBeGreaterThan(0.95)
  })
})

describe('Candida-Score', () => {
  it('summiert die gewählten Punkte', () => {
    expect(candidaScore([]).score).toBe(0)
    expect(candidaScore(['kolonisation', 'op']).score).toBe(2)
    expect(candidaScore(['schock']).score).toBe(2)
    expect(candidaScore(['kolonisation', 'op', 'tpn', 'schock']).score).toBe(5)
  })

  it('empfiehlt eine Therapie erst ab drei Punkten', () => {
    expect(candidaScore(['kolonisation', 'op']).treat).toBe(false)
    expect(candidaScore(['kolonisation', 'schock']).treat).toBe(true)
  })

  it('erhöht die Wahrscheinlichkeit mit der Punktzahl', () => {
    expect(candidaScore([]).probability).toBeCloseTo(2.3, 2)
    expect(candidaScore(['kolonisation', 'schock']).probability).toBeCloseTo(13.8, 2)
    expect(candidaScore(['kolonisation', 'op', 'tpn', 'schock']).probability).toBeGreaterThan(20)
  })

  it('wiegt den septischen Schock doppelt', () => {
    const schock = CANDIDA_SCORE_ITEMS.find((i) => i.id === 'schock')
    expect(schock?.points).toBe(2)
    expect(CANDIDA_SCORE_ITEMS.reduce((a, i) => a + i.points, 0)).toBe(5)
  })

  it('ignoriert unbekannte Kennungen', () => {
    expect(candidaScore(['gibtesnicht']).score).toBe(0)
  })
})

describe('Multiresistente Erreger', () => {
  it('beschreibt jede Gruppe vollständig', () => {
    expect(RESISTANT_ORGANISMS).toHaveLength(5)
    for (const o of RESISTANT_ORGANISMS) {
      expect(o.mechanism.length).toBeGreaterThan(20)
      expect(o.therapy.length).toBeGreaterThan(10)
      expect(o.hygiene.length).toBeGreaterThan(10)
    }
  })

  it('vergibt eindeutige Kennungen', () => {
    const ids = RESISTANT_ORGANISMS.map((o) => o.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('nennt bei Clostridioides difficile das Händewaschen', () => {
    const cd = RESISTANT_ORGANISMS.find((o) => o.id === 'cdiff')
    expect(cd?.hygiene).toMatch(/Wasser und Seife/)
  })

  it('unterscheidet 3MRGN und 4MRGN über die Carbapenemase', () => {
    expect(RESISTANT_ORGANISMS.find((o) => o.id === 'mrgn3')?.therapy).toMatch(/Carbapeneme/)
    expect(RESISTANT_ORGANISMS.find((o) => o.id === 'mrgn4')?.mechanism).toMatch(/Carbapenemase/)
  })
})
