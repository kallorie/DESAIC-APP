import { describe, expect, it } from 'vitest'
import { hypothermiaStage, peRisk, toxidromeMatch } from '../widgets/klinik/models/notfaelle'

describe('Lungenembolie', () => {
  const base = { shock: false, spesi: false, rv: false, troponin: false }
  it('stratifiziert das Risiko', () => {
    expect(peRisk(base).risk).toBe('niedrig')
    expect(peRisk({ ...base, shock: true }).risk).toBe('hoch')
    expect(peRisk({ ...base, spesi: true }).risk).toBe('intermediär-niedrig')
    expect(peRisk({ ...base, spesi: true, rv: true, troponin: true }).risk).toBe('intermediär-hoch')
    expect(peRisk({ ...base, rv: true }).risk).toBe('intermediär-niedrig')
  })
})

describe('Toxidrome', () => {
  it('erkennt typische Muster', () => {
    const opioid = { pupils: 'eng', mental: 'niedrig', hr: 'niedrig', rr: 'niedrig', skin: 'normal', bowel: 'niedrig' } as const
    expect(toxidromeMatch(opioid)[0].tox.id).toBe('opioid')
    const anti = { pupils: 'weit', mental: 'hoch', hr: 'hoch', rr: 'normal', skin: 'trocken', bowel: 'niedrig' } as const
    expect(toxidromeMatch(anti)[0].tox.id).toBe('anticholinerg')
    const sym = { ...anti, skin: 'feucht', bowel: 'normal', rr: 'hoch' } as const
    expect(toxidromeMatch(sym)[0].tox.id).toBe('sympathomimetisch')
    const chol = { pupils: 'eng', mental: 'niedrig', hr: 'niedrig', rr: 'normal', skin: 'feucht', bowel: 'hoch' } as const
    expect(toxidromeMatch(chol)[0].tox.id).toBe('cholinerg')
  })
})

describe('Hypothermie', () => {
  it('ordnet Stadien und ECLS-Indikation zu', () => {
    expect(hypothermiaStage({ temp: 34, arrest: false, unstable: false })).toMatchObject({ stage: 'mild', ecls: false })
    expect(hypothermiaStage({ temp: 30, arrest: false, unstable: false }).stage).toBe('mittel')
    expect(hypothermiaStage({ temp: 29, arrest: false, unstable: false }).ecls).toBe(true)
    expect(hypothermiaStage({ temp: 31, arrest: false, unstable: true }).ecls).toBe(true)
    expect(hypothermiaStage({ temp: 25, arrest: false, unstable: false }).stage).toBe('schwer')
    expect(hypothermiaStage({ temp: 26, arrest: true, unstable: false }).warming).toContain('3 Defibrillationen')
  })
})
