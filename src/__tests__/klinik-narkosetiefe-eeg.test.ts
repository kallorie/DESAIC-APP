import { describe, expect, it } from 'vitest'
import {
  alphaAgeFactor,
  amplitudes,
  burstSuppressionRatio,
  edgeFrequency,
  powerAt,
  rawEeg,
  spectrum,
} from '../widgets/klinik/eeg'

describe('EEG-Spektralmodell', () => {
  it('SEF95 liegt über der Medianfrequenz', () => {
    const s = spectrum(amplitudes('propofol', 0.5, 40))
    expect(edgeFrequency(s, 0.95)).toBeGreaterThan(edgeFrequency(s, 0.5))
  })

  it('Propofol verschiebt die Leistung zu niedrigen Frequenzen, Ketamin nicht', () => {
    const awake = edgeFrequency(spectrum(amplitudes('propofol', 0, 40)), 0.95)
    const prop = edgeFrequency(spectrum(amplitudes('propofol', 0.5, 40)), 0.95)
    const ket = edgeFrequency(spectrum(amplitudes('ketamin', 0.5, 40)), 0.95)
    expect(prop).toBeLessThan(awake)
    expect(ket).toBeGreaterThan(prop + 5)
  })

  it('Propofol erzeugt einen frontalen Alpha-Gipfel, Dexmedetomidin nicht', () => {
    const prop = amplitudes('propofol', 0.5, 40)
    const dex = amplitudes('dexmedetomidin', 0.5, 40)
    expect(powerAt(prop, 10)).toBeGreaterThan(powerAt(prop, 7) * 2)
    expect(powerAt(dex, 10)).toBeLessThan(powerAt(prop, 10) / 3)
  })

  it('Sevofluran hat mehr Theta als Propofol', () => {
    expect(powerAt(amplitudes('sevofluran', 0.6, 40), 6)).toBeGreaterThan(powerAt(amplitudes('propofol', 0.6, 40), 6))
  })

  it('Alpha-Leistung nimmt mit dem Alter ab', () => {
    expect(alphaAgeFactor(80)).toBeLessThan(alphaAgeFactor(30))
    expect(alphaAgeFactor(20)).toBe(1)
  })

  it('Burst Suppression tritt im Alter früher und nur unter GABAergen Substanzen auf', () => {
    expect(burstSuppressionRatio('propofol', 0.85, 80)).toBeGreaterThan(burstSuppressionRatio('propofol', 0.85, 30))
    expect(burstSuppressionRatio('ketamin', 1, 80)).toBe(0)
  })

  it('Roh-EEG ist reproduzierbar und hat die geforderte Länge', () => {
    const a = amplitudes('propofol', 0.5, 40)
    const x = rawEeg(a, 2, 100, 1)
    expect(x).toHaveLength(200)
    expect(rawEeg(a, 2, 100, 1)).toEqual(x)
  })
})
