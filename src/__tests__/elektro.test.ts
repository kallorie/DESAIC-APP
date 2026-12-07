import { describe, expect, it } from 'vitest'
import {
  capacitorEnergy,
  cmrrFactor,
  currentDensity,
  currentMa,
  dischargeVoltage,
  macroEffect,
  relativeHeating,
  relativeThreshold,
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
