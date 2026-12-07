import { describe, expect, it } from 'vitest'
import { factorActivity, protamineDose, VKA_FACTORS } from '../widgets/pharm/models/gerinnung'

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
