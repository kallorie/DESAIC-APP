import { describe, expect, it } from 'vitest'
import { absoluteHumidity, boyleVolume, convertPressure, n2oCylinderPressure, o2CylinderPressure, poiseuilleRelative, reynolds, saturationVapourPressure } from '../widgets/physik/models/gasfluss'

describe('boyleVolume', () => {
  it('halbiert das Volumen bei doppeltem Druck', () => {
    expect(boyleVolume(1, 10, 2)).toBe(5)
  })

  it('verdoppelt das Volumen bei halbem Druck', () => {
    expect(boyleVolume(2, 5, 1)).toBe(10)
  })

  it('ist bei Druck null unkritisch', () => {
    expect(boyleVolume(1, 10, 0)).toBe(0)
  })
})

describe('o2CylinderPressure', () => {
  it('ist proportional zum Inhalt', () => {
    expect(o2CylinderPressure(1)).toBe(137)
    expect(o2CylinderPressure(0.5)).toBe(69)
    expect(o2CylinderPressure(0)).toBe(0)
  })
})

describe('n2oCylinderPressure', () => {
  it('bleibt konstant, solange Flüssigkeit vorhanden ist', () => {
    expect(n2oCylinderPressure(1)).toBe(44)
    expect(n2oCylinderPressure(0.5)).toBe(44)
    expect(n2oCylinderPressure(0.25)).toBe(44)
  })

  it('fällt erst nach Verdampfen der Flüssigkeit ab', () => {
    expect(n2oCylinderPressure(0.125)).toBe(22)
    expect(n2oCylinderPressure(0)).toBe(0)
  })

  it('zeigt bei halbem Inhalt denselben Druck wie bei vollem', () => {
    expect(n2oCylinderPressure(0.5)).toBe(n2oCylinderPressure(1))
  })
})

describe('poiseuilleRelative', () => {
  it('skaliert mit der vierten Potenz des Radius', () => {
    expect(poiseuilleRelative(1)).toBe(1)
    expect(poiseuilleRelative(2)).toBe(16)
    expect(poiseuilleRelative(0.5)).toBeCloseTo(0.0625)
  })
})

describe('reynolds', () => {
  it('berechnet die Reynolds-Zahl', () => {
    expect(reynolds(1000, 2, 0.01, 0.001)).toBe(20000)
  })

  it('ist bei Viskosität null unkritisch', () => {
    expect(reynolds(1000, 2, 0.01, 0)).toBe(0)
  })
})

describe('Druckeinheiten und Feuchte', () => {
  it('rechnet Druckeinheiten um', () => {
    expect(convertPressure(1, 'kPa', 'mmHg')).toBeCloseTo(7.5, 1)
    expect(convertPressure(1, 'kPa', 'cmH2O')).toBeCloseTo(10.2, 1)
    expect(convertPressure(1, 'atm', 'mmHg')).toBeCloseTo(760, 0)
    expect(convertPressure(1, 'bar', 'kPa')).toBeCloseTo(100, 6)
  })
  it('liefert die Lehrbuchwerte der absoluten Feuchte', () => {
    expect(saturationVapourPressure(37)).toBeCloseTo(6.27, 1)
    expect(absoluteHumidity(37, 100)).toBeCloseTo(44, 0)
    expect(absoluteHumidity(21, 100)).toBeCloseTo(18, 0)
    expect(absoluteHumidity(37, 50)).toBeCloseTo(22, 0)
  })
})
