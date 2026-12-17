import { describe, expect, it } from 'vitest'
import {
  INTERFERENCE_SOURCES,
  capacitiveReactance,
  capacitorEnergy,
  cmrrFactor,
  currentDensity,
  currentMa,
  dischargeVoltage,
  macroEffect,
  relativeHeating,
  impedance,
  inductiveReactance,
  interferenceRisk,
  leakageCurrentUa,
  peakFromRms,
  relativeThreshold,
  rmsFromPeak,
} from '../widgets/physik/models/elektro'

describe('Ohmsches Gesetz und Stromwirkung', () => {
  it('ergibt bei 230 V über 1 kΩ 230 mA', () => {
    expect(currentMa(230, 1000)).toBeCloseTo(230, 6)
  })
  it('ordnet 230 mA dem Kammerflimmern zu', () => {
    expect(macroEffect(230)).toBe('Kammerflimmern bei Makroschock')
  })
  it('ist unter 1 mA nicht wahrnehmbar', () => {
    expect(macroEffect(0.5)).toBe('nicht wahrnehmbar')
  })
  it('hat die niedrigste Flimmerschwelle im Bereich der Netzfrequenz', () => {
    expect(relativeThreshold(50)).toBeCloseTo(1, 6)
    expect(relativeThreshold(500000)).toBeGreaterThan(100)
    expect(relativeThreshold(5)).toBeGreaterThan(relativeThreshold(50))
  })
})

describe('Kondensator', () => {
  it('speichert bei 32 µF und 5000 V 400 J', () => {
    expect(capacitorEnergy(32, 5000)).toBeCloseTo(400, 6)
  })
  it('entlädt sich nach einer Zeitkonstante auf 37 %', () => {
    // τ = 50 Ω · 32 µF = 1,6 ms
    expect(dischargeVoltage(1000, 32, 50, 1.6) / 1000).toBeCloseTo(Math.exp(-1), 6)
  })
})

describe('Neutralelektrode und Verstärker', () => {
  it('teilt den Strom durch die Fläche', () => {
    expect(currentDensity(500, 100)).toBe(5)
  })
  it('vervierfacht die Erwärmung bei halbierter Fläche', () => {
    expect(relativeHeating(50, 100)).toBe(4)
  })
  it('entspricht 100 dB einem Faktor von 100 000', () => {
    expect(cmrrFactor(100)).toBeCloseTo(100000, 3)
  })
})

describe('Wechselstromgrößen', () => {
  it('rechnet Effektiv- und Scheitelwert ineinander um', () => {
    expect(peakFromRms(230)).toBeCloseTo(325, 0)
    expect(rmsFromPeak(peakFromRms(230))).toBeCloseTo(230)
  })

  it('lässt den kapazitiven Blindwiderstand mit der Frequenz fallen', () => {
    const bei50 = capacitiveReactance(50, 1e-9)
    const bei500k = capacitiveReactance(500000, 1e-9)
    expect(bei50).toBeCloseTo(3.18e6, -4)
    expect(bei500k).toBeLessThan(bei50 / 1000)
  })

  it('lässt den induktiven Blindwiderstand mit der Frequenz steigen', () => {
    expect(inductiveReactance(100, 0.01)).toBeGreaterThan(inductiveReactance(50, 0.01))
  })

  it('bildet die Impedanz aus Wirk- und Blindwiderständen', () => {
    expect(impedance(3, 4, 0)).toBeCloseTo(5)
    expect(impedance(10, 5, 5)).toBeCloseTo(10)
  })

  it('erzeugt bei Netzfrequenz nur Mikroampere, bei Megahertz Ampere', () => {
    const netz = leakageCurrentUa(230, 50, 1)
    const hf = leakageCurrentUa(230, 1000000, 1)
    expect(netz).toBeGreaterThan(50)
    expect(netz).toBeLessThan(100)
    expect(hf).toBeGreaterThan(1e6)
  })
})

describe('Störung implantierter Geräte', () => {
  it('stuft die monopolare Technik höher ein als die bipolare', () => {
    const mono = INTERFERENCE_SOURCES.find((s) => s.id === 'monopolar')!
    const bi = INTERFERENCE_SOURCES.find((s) => s.id === 'bipolar')!
    expect(mono.risk).toBeGreaterThan(bi.risk * 5)
  })

  it('lässt die Störwirkung mit dem Quadrat des Abstands fallen', () => {
    const mono = INTERFERENCE_SOURCES.find((s) => s.id === 'monopolar')!
    expect(interferenceRisk(mono, 15)).toBeCloseTo(1)
    expect(interferenceRisk(mono, 30)).toBeCloseTo(0.25)
    expect(interferenceRisk(mono, 60)).toBeCloseTo(0.0625)
  })
})
