import { describe, expect, it } from 'vitest'
import {
  arterialBufferFlow,
  childPughClass,
  childPughScore,
  clearanceClass,
  enzymeActivity,
  extractionRatio,
  hepaticClearance,
  LIVER_SUPPLY,
  meldRisk,
  meldScore,
  totalHepaticFlow,
} from '../widgets/physio/models/leber'

describe('Leberdurchblutung', () => {
  it('Lebergesamtfluss ist etwa ein Viertel des Herzzeitvolumens', () => {
    expect(totalHepaticFlow(5)).toBeCloseTo(1250, 0)
  })

  it('Pfortader trägt mehr Fluss, aber gleich viel Sauerstoff wie die Arterie', () => {
    expect(LIVER_SUPPLY.portal.flowShare).toBeGreaterThan(LIVER_SUPPLY.arterial.flowShare)
    expect(LIVER_SUPPLY.portal.oxygenShare).toBeCloseTo(LIVER_SUPPLY.arterial.oxygenShare, 5)
  })

  it('arterielle Pufferantwort steigt bei fallendem Pfortaderfluss', () => {
    const normal = arterialBufferFlow(0.7)
    const niedrig = arterialBufferFlow(0.4)
    expect(normal).toBeCloseTo(0.3, 5)
    expect(niedrig).toBeGreaterThan(normal)
    expect(arterialBufferFlow(0)).toBeLessThanOrEqual(0.6)
  })
})

describe('Hepatische Clearance', () => {
  it('bei hoher Extraktion nähert sich die Clearance dem Fluss', () => {
    const e = extractionRatio({ flow: 1500, intrinsic: 20000, unbound: 1 })
    expect(e).toBeGreaterThan(0.9)
    expect(clearanceClass(e)).toBe('fluss')
    expect(hepaticClearance({ flow: 1500, intrinsic: 20000, unbound: 1 })).toBeGreaterThan(1350)
  })

  it('bei niedriger Extraktion zählt die intrinsische Clearance', () => {
    const e = extractionRatio({ flow: 1500, intrinsic: 50, unbound: 0.1 })
    expect(e).toBeLessThan(0.1)
    expect(clearanceClass(e)).toBe('kapazität')
  })

  it('Extraktionsrate liegt zwischen 0 und 1', () => {
    const e = extractionRatio({ flow: 1500, intrinsic: 1500, unbound: 1 })
    expect(e).toBeCloseTo(0.5, 2)
    expect(clearanceClass(e)).toBe('intermediär')
  })
})

describe('Enzymkinetik', () => {
  it('Hemmung wirkt schnell, Induktion braucht Tage', () => {
    expect(enzymeActivity('hemmung', 1)).toBeLessThan(0.4)
    expect(enzymeActivity('induktion', 1)).toBeLessThan(enzymeActivity('induktion', 10))
    expect(enzymeActivity('induktion', 0)).toBeCloseTo(1, 5)
  })
})

describe('Child-Pugh-Score', () => {
  it('gesunde Leber ergibt 5 Punkte, Klasse A', () => {
    const s = childPughScore({ bilirubin: 0.8, albumin: 4.2, inr: 1.0, ascites: 'keine', enzephalopathie: 0 })
    expect(s).toBe(5)
    expect(childPughClass(s).klasse).toBe('A')
  })

  it('dekompensierte Zirrhose ergibt die höchste Punktzahl, Klasse C', () => {
    const s = childPughScore({ bilirubin: 4, albumin: 2.4, inr: 2.5, ascites: 'ausgeprägt', enzephalopathie: 3 })
    expect(s).toBe(15)
    expect(childPughClass(s).klasse).toBe('C')
  })

  it('mittlere Werte ergeben Klasse B', () => {
    const s = childPughScore({ bilirubin: 2.5, albumin: 3.0, inr: 1.5, ascites: 'keine', enzephalopathie: 1 })
    expect(s).toBeGreaterThanOrEqual(7)
    expect(s).toBeLessThanOrEqual(9)
    expect(childPughClass(s).klasse).toBe('B')
  })
})

describe('MELD-Score', () => {
  it('Normalwerte ergeben den Mindestscore', () => {
    expect(meldScore({ bilirubin: 1, inr: 1, kreatinin: 1 })).toBe(6)
    expect(meldRisk(meldScore({ bilirubin: 1, inr: 1, kreatinin: 1 }))).toBe('niedrig')
  })

  it('steigt mit Bilirubin, INR und Kreatinin', () => {
    const niedrig = meldScore({ bilirubin: 2, inr: 1.2, kreatinin: 1 })
    const hoch = meldScore({ bilirubin: 10, inr: 2.5, kreatinin: 3 })
    expect(hoch).toBeGreaterThan(niedrig)
    expect(meldRisk(hoch)).toBe('hoch')
  })

  it('ist auf 6 bis 40 begrenzt', () => {
    expect(meldScore({ bilirubin: 0.1, inr: 0.5, kreatinin: 0.1 })).toBe(6)
    expect(meldScore({ bilirubin: 50, inr: 10, kreatinin: 10 })).toBe(40)
  })
})
