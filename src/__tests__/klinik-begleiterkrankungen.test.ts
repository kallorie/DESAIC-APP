import { describe, expect, it } from 'vitest'
import { adjbw, autoPeep, bmi, childPugh, ibw, lbw } from '../widgets/klinik/cm'
import { autoregFlow, macFactor, macForAge, pao2ForAge } from '../widgets/klinik/ger'
import { padss, turSodium } from '../widgets/klinik/sp'

describe('Gewichtsbegriffe', () => {
  it('IBW nach Devine', () => {
    expect(ibw(180, 'm')).toBeCloseTo(75.1, 0)
    expect(ibw(165, 'w')).toBeCloseTo(57, 0)
  })
  it('LBW liegt zwischen IBW-naher Masse und TBW', () => {
    const l = lbw(140, 175, 'm')
    expect(bmi(140, 175)).toBeCloseTo(45.7, 0)
    expect(l).toBeGreaterThan(65)
    expect(l).toBeLessThan(85)
    expect(adjbw(140, 175, 'm')).toBeCloseTo(ibw(175, 'm') + 0.4 * (140 - ibw(175, 'm')), 5)
  })
})

describe('Intrinsischer PEEP', () => {
  it('ist bei kurzer Zeitkonstante vernachlässigbar', () => {
    expect(autoPeep(500, 12, 2, 0.4).peepi).toBeLessThan(0.1)
  })
  it('steigt mit Atemfrequenz und Zeitkonstante', () => {
    const a = autoPeep(500, 12, 2, 1.2).peepi
    const b = autoPeep(500, 20, 2, 1.2).peepi
    expect(b).toBeGreaterThan(a)
    expect(a).toBeGreaterThan(0.5)
    expect(b).toBeGreaterThan(2)
  })
})

describe('Child-Pugh', () => {
  it('Minimum A, Maximum C', () => {
    expect(childPugh({ bilirubin: 1, albumin: 4, inr: 1.1, ascites: 1, encephalopathy: 1 })).toEqual({ points: 5, cls: 'A' })
    expect(childPugh({ bilirubin: 5, albumin: 2.5, inr: 2.5, ascites: 3, encephalopathy: 3 })).toEqual({ points: 15, cls: 'C' })
    expect(childPugh({ bilirubin: 2.5, albumin: 3, inr: 1.5, ascites: 2, encephalopathy: 1 }).cls).toBe('B')
  })
})

describe('Geriatrie', () => {
  it('MAC sinkt um etwa 6 % je Jahrzehnt', () => {
    expect(macFactor(50)).toBeCloseTo(0.94, 2)
    expect(macForAge(1.8, 80)).toBeCloseTo(1.41, 1)
  })
  it('PaO2 nach Sorbini', () => {
    expect(pao2ForAge(80)).toBeCloseTo(74.6, 1)
  })
  it('Autoregulation mit Plateau', () => {
    expect(autoregFlow(100)).toBe(100)
    expect(autoregFlow(40)).toBeLessThan(100)
    expect(autoregFlow(70, 80, 180)).toBeLessThan(autoregFlow(70))
  })
})

describe('Urologie und ambulante Anästhesie', () => {
  it('TUR: 3 l Glycin bei 70 kg senken Natrium um etwa 11 mmol/l', () => {
    const na = turSodium(140, 70, 3)
    expect(140 - na).toBeGreaterThan(10)
    expect(140 - na).toBeLessThan(12)
  })
  it('PADSS ab 9 Punkten ohne Nullkategorie', () => {
    expect(padss({ vital: 2, activity: 2, nausea: 2, pain: 2, bleeding: 1 }).discharge).toBe(true)
    expect(padss({ vital: 2, activity: 2, nausea: 2, pain: 2, bleeding: 0 }).discharge).toBe(false)
  })
})
