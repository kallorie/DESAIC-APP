import { describe, expect, it } from 'vitest'
import { budapest, NEUROPATHIC_DRUGS, nnt, opioidRotation, SYMP_BLOCKS } from '../widgets/klinik/models/chronschmerz'

describe('Budapest-Kriterien', () => {
  const base = {
    symptoms: ['sensorisch', 'vasomotorisch', 'motorisch'] as const,
    signs: ['sensorisch', 'motorisch'] as const,
    disproportionate: true,
    noOther: true,
  }
  it('prüft Symptome, Befunde und Zusatzbedingungen', () => {
    expect(budapest({ ...base, symptoms: [...base.symptoms], signs: [...base.signs] }).met).toBe(true)
    expect(budapest({ ...base, symptoms: ['sensorisch', 'motorisch'], signs: [...base.signs] }).symptomsOk).toBe(false)
    expect(budapest({ ...base, symptoms: [...base.symptoms], signs: ['sensorisch'] }).met).toBe(false)
    expect(budapest({ ...base, symptoms: [...base.symptoms], signs: [...base.signs], noOther: false }).met).toBe(false)
  })
})

describe('Opioidumstellung', () => {
  it('rechnet über orale Morphinäquivalente', () => {
    const r = opioidRotation('oxycodon', 40, 'morphin-po', 0)
    expect(r.ome).toBe(60)
    expect(r.equivalent).toBe(60)
    expect(opioidRotation('morphin-po', 60, 'fentanyl-td', 0).equivalent).toBeCloseTo(25)
    expect(opioidRotation('morphin-po', 75, 'hydromorphon', 0).equivalent).toBeCloseTo(10)
    const red = opioidRotation('morphin-po', 120, 'oxycodon', 0.3)
    expect(red.start).toBeCloseTo(56)
    expect(red.rescue).toBeCloseTo(14)
    expect(opioidRotation('morphin-po', 200, 'oxycodon', 0).highDose).toBe(true)
  })
})

describe('Sympathikusblockaden', () => {
  it('ordnet die Blockaden von kranial nach kaudal', () => {
    const levels = SYMP_BLOCKS.map((b) => b.level)
    expect([...levels].sort((a, b) => a - b)).toEqual(levels)
  })
})

describe('Number needed to treat', () => {
  it('berechnet die NNT aus Ansprechraten', () => {
    expect(nnt(0.5, 0.25)).toBeCloseTo(4)
    expect(nnt(0.3, 0.3)).toBe(Infinity)
  })
  it('ordnet Trizyklika die kleinste NNT der systemischen Mittel erster Wahl zu', () => {
    const first = NEUROPATHIC_DRUGS.filter((d) => d.line === 1)
    expect(Math.min(...first.map((d) => d.nnt))).toBe(NEUROPATHIC_DRUGS.find((d) => d.id === 'tca')?.nnt)
  })
})
