import { describe, expect, it } from 'vitest'
import {
  amplitudeRatio,
  angleError,
  arterialPressure,
  capnogram,
  dampingFromRatio,
  dopplerShift,
  dopplerVelocity,
  fickCardiacOutput,
  flushResponse,
  hydrostaticError,
  oscillationAmplitude,
  overshootRatio,
  spo2FromRatio,
  thermistorResistance,
  thermodilutionCo,
  ultrasoundDepth,
  thermocoupleVoltage,
} from '../widgets/physik/models/monitoring'

describe('hydrostatischer Fehler', () => {
  it('ergibt rund 7,4 mmHg je 10 cm', () => {
    expect(hydrostaticError(-10)).toBeCloseTo(7.35, 2)
  })
  it('zeigt bei zu hoch angebrachtem Wandler zu niedrig an', () => {
    expect(hydrostaticError(20)).toBeLessThan(0)
  })
})

describe('Resonanz und Dämpfung', () => {
  it('überhöht nahe der Eigenfrequenz bei geringer Dämpfung', () => {
    expect(amplitudeRatio(10, 10, 0.1)).toBeCloseTo(5, 6)
  })
  it('gibt tiefe Frequenzen unverfälscht wieder', () => {
    expect(amplitudeRatio(0.01, 20, 0.6)).toBeCloseTo(1, 3)
  })
  it('rekonstruiert ζ aus dem Überschwingerverhältnis', () => {
    expect(dampingFromRatio(overshootRatio(0.3))).toBeCloseTo(0.3, 6)
  })
  it('kennt kein Überschwingen bei kritischer Dämpfung', () => {
    expect(overshootRatio(1)).toBe(0)
  })
  it('beginnt die Sprungantwort bei 1 und klingt ab', () => {
    expect(flushResponse(0, 15, 0.3)).toBeCloseTo(1, 6)
    expect(Math.abs(flushResponse(2, 15, 0.3))).toBeLessThan(0.01)
    expect(flushResponse(0, 15, 1.5)).toBeCloseTo(1, 6)
  })
  it('verstärkt bei unterdämpftem System die Amplitude der Druckkurve', () => {
    const range = (sys?: { fn: number; zeta: number }) => {
      const v = Array.from({ length: 200 }, (_, i) => arterialPressure(i * 0.004, 75, 90, sys))
      return Math.max(...v) - Math.min(...v)
    }
    expect(range({ fn: 8, zeta: 0.15 })).toBeGreaterThan(range())
    expect(range({ fn: 30, zeta: 1.5 })).toBeLessThan(range())
  })
})

describe('Oszillometrie, Pulsoxymetrie, Temperatur, Kapnographie', () => {
  it('hat die maximale Oszillation beim MAP', () => {
    expect(oscillationAmplitude(90, 90)).toBe(1)
    expect(oscillationAmplitude(120, 90)).toBeLessThan(1)
  })
  it('ordnet R = 1 einer SpO₂ von 85 % zu', () => {
    expect(spo2FromRatio(1)).toBe(85)
    expect(spo2FromRatio(0.4)).toBe(100)
  })
  it('hat beim NTC-Thermistor fallenden Widerstand mit steigender Temperatur', () => {
    expect(thermistorResistance(25)).toBeCloseTo(10000, 6)
    expect(thermistorResistance(37)).toBeLessThan(thermistorResistance(25))
  })
  it('liefert beim Thermoelement eine lineare Spannung', () => {
    expect(thermocoupleVoltage(10)).toBe(400)
  })
  it('erreicht die Basislinie nur ohne Rückatmung', () => {
    expect(capnogram(0.1, 'normal')).toBe(0)
    expect(capnogram(0.1, 'rueckatmung')).toBeGreaterThan(0)
  })
})

describe('Doppler', () => {
  it('verschwindet bei senkrechter Beschallung', () => {
    expect(dopplerShift(5e6, 1, 90)).toBeCloseTo(0, 6)
  })
  it('ist bei paralleler Beschallung maximal', () => {
    expect(dopplerShift(5e6, 1, 0)).toBeCloseTo((2 * 5e6 * 1) / 1540, 3)
  })
  it('rechnet die Geschwindigkeit zurück', () => {
    const shift = dopplerShift(5e6, 1.2, 30)
    expect(dopplerVelocity(5e6, shift, 30)).toBeCloseTo(1.2, 6)
  })
  it('unterschätzt die Geschwindigkeit bei 60 Grad um die Hälfte', () => {
    expect(angleError(60)).toBeCloseTo(1, 6)
    expect(angleError(0)).toBeCloseTo(0, 6)
  })
  it('tauscht Eindringtiefe gegen Auflösung', () => {
    const flach = ultrasoundDepth(12)
    const tief = ultrasoundDepth(3)
    expect(tief.depthCm).toBeGreaterThan(flach.depthCm)
    expect(tief.resolutionMm).toBeGreaterThan(flach.resolutionMm)
  })
})

describe('Herzzeitvolumen', () => {
  it('rechnet nach dem Fick-Prinzip', () => {
    expect(fickCardiacOutput(250, 20, 15)).toBeCloseTo(5, 6)
    expect(fickCardiacOutput(240, 20, 14)).toBeCloseTo(4, 6)
  })
  it('verhält sich umgekehrt zur Kurvenfläche', () => {
    expect(thermodilutionCo(12)).toBeCloseTo(5, 6)
    expect(thermodilutionCo(24)).toBeLessThan(thermodilutionCo(12))
  })
})
