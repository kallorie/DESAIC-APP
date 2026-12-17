import { describe, expect, it } from 'vitest'
import { doakPause, factorActivity, fourT, protamineDose, VKA_FACTORS } from '../widgets/pharm/models/gerinnung'

describe('factorActivity', () => {
  it('beginnt bei voller Aktivität', () => {
    expect(factorActivity(6, 0)).toBe(100)
    expect(factorActivity(60, 0)).toBe(100)
  })

  it('halbiert sich nach einer Halbwertszeit', () => {
    expect(factorActivity(6, 6)).toBe(50)
    expect(factorActivity(60, 60)).toBe(50)
  })

  it('fällt für Faktor VII schneller als für Faktor II', () => {
    const vii = VKA_FACTORS.find((f) => f.faktor === 'Faktor VII')!
    const ii = VKA_FACTORS.find((f) => f.faktor === 'Faktor II')!
    expect(factorActivity(vii.halfLifeH, 24)).toBeLessThan(factorActivity(ii.halfLifeH, 24))
  })

  it('nimmt monoton mit der Zeit ab', () => {
    let prev = 101
    for (let h = 0; h <= 120; h += 12) {
      const a = factorActivity(40, h)
      expect(a).toBeLessThanOrEqual(prev)
      prev = a
    }
  })
})

describe('protamineDose', () => {
  it('rechnet 1 mg je 100 IE Heparin', () => {
    expect(protamineDose(2000)).toBe(20)
    expect(protamineDose(5000)).toBe(50)
  })

  it('deckelt die Einzeldosis bei 50 mg', () => {
    expect(protamineDose(10000)).toBe(50)
  })

  it('ist bei null oder negativer Heparinmenge null', () => {
    expect(protamineDose(0)).toBe(0)
    expect(protamineDose(-100)).toBe(0)
  })
})

describe('4T-Score', () => {
  it('summiert und klassifiziert', () => {
    expect(fourT([2, 2, 2, 2])).toEqual({ score: 8, risk: 'hoch' })
    expect(fourT([1, 2, 0, 1]).risk).toBe('mittel')
    expect(fourT([1, 0, 0, 2]).risk).toBe('niedrig')
    expect(fourT([3, 3, 0, 0]).score).toBe(4)
  })
})

describe('DOAK-Pause', () => {
  it('folgt Nierenfunktion und Blutungsrisiko', () => {
    expect(doakPause('dabigatran', 90, 'niedrig')).toBe(24)
    expect(doakPause('dabigatran', 60, 'hoch')).toBe(72)
    expect(doakPause('dabigatran', 40, 'hoch')).toBe(96)
    expect(doakPause('dabigatran', 25, 'niedrig')).toBeNull()
    expect(doakPause('dabigatran', 40, 'neuraxial')).toBe(120)
    expect(doakPause('xa', 60, 'niedrig')).toBe(24)
    expect(doakPause('xa', 20, 'niedrig')).toBe(36)
    expect(doakPause('xa', 20, 'neuraxial')).toBe(72)
    expect(doakPause('xa', 10, 'hoch')).toBeNull()
  })
})
