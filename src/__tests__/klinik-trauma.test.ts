import { describe, expect, it } from 'vitest'
import {
  burnArea,
  burnIndex,
  coagChecks,
  gcs,
  hemClass,
  NINES,
  parkland,
  shockIndex,
  shtGrade,
  typicalVitals,
} from '../widgets/klinik/models/trauma'

describe('Blutungsklassen', () => {
  it('ordnet den Verlust zu', () => {
    expect(hemClass(10)).toBe(1)
    expect(hemClass(20)).toBe(2)
    expect(hemClass(35)).toBe(3)
    expect(hemClass(45)).toBe(4)
  })
  it('rechnet den Schockindex', () => {
    expect(shockIndex(120, 100)).toBeCloseTo(1.2)
    expect(typicalVitals(0).si).toBeLessThan(0.7)
    expect(typicalVitals(40).si).toBeGreaterThan(1)
    expect(typicalVitals(40).sys).toBeLessThan(typicalVitals(20).sys)
  })
})

describe('Koagulopathie', () => {
  it('prüft die Zielwerte', () => {
    const ok = coagChecks({ temp: 36, ph: 7.35, ca: 1.1, fib: 2, plt: 150, hb: 9 })
    expect(ok.every((c) => c.ok)).toBe(true)
    const bad = coagChecks({ temp: 33, ph: 7.1, ca: 0.8, fib: 1, plt: 80, hb: 6 }, true)
    expect(bad.filter((c) => !c.ok)).toHaveLength(6)
    expect(coagChecks({ temp: 36, ph: 7.35, ca: 1.1, fib: 2, plt: 80, hb: 9 }).every((c) => c.ok)).toBe(true)
  })
})

describe('GCS', () => {
  it('summiert und stuft ein', () => {
    expect(gcs(4, 5, 6)).toBe(15)
    expect(gcs(1, 1, 1)).toBe(3)
    expect(shtGrade(15)).toBe('leicht')
    expect(shtGrade(13)).toBe('mittelschwer')
    expect(shtGrade(8)).toBe('schwer')
  })
})

describe('Verbrennungen', () => {
  it('summiert die Neunerregel auf 100 %', () => {
    expect(Object.values(NINES.erwachsen).reduce((a, b) => a + b, 0)).toBe(100)
    expect(Object.values(NINES.kind).reduce((a, b) => a + b, 0)).toBe(100)
    expect(burnArea({ armL: 1, rumpfV: 0.5 })).toBe(18)
    expect(burnArea({ kopf: 1 }, 'kind')).toBe(18)
  })
  it('rechnet Parkland', () => {
    const p = parkland(80, 30)
    expect(p.total).toBe(9600)
    expect(p.rateFirst).toBe(600)
    expect(p.rateNext).toBe(300)
    expect(p.urine).toEqual([40, 80])
    expect(parkland(80, 30, 2).rateFirst).toBe(800)
    expect(parkland(80, 30, 10).rateFirst).toBe(0)
  })
  it('rechnet den Verbrennungsindex', () => {
    expect(burnIndex(70, 55)).toBe(125)
  })
})
