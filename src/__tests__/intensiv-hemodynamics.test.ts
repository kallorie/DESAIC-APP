import { describe, expect, it } from 'vitest'
import {
  SUPPORT_DEVICES,
  co2Gap,
  co2GapCriticalCo,
  CO2_GAP_THRESHOLD,
  diameterErrorEffect,
  do2,
  echoCardiacIndex,
  echoCardiacOutput,
  echoStrokeVolume,
  lvotArea,
  meanArterialPressure,
  oxygenExtraction,
  PERFUSION_CASES,
  pulsePressureVariation,
  shockIndex,
  strokeVolume,
  systemicVascularResistance,
  venousSaturation,
} from '../widgets/klinik/models/hemodynamics'

describe('Hämodynamikmodell', () => {
  it('Frank-Starling: Schlagvolumen steigt mit der Vorlast und flacht ab', () => {
    expect(strokeVolume(4)).toBeLessThan(strokeVolume(8))
    expect(strokeVolume(20) - strokeVolume(16)).toBeLessThan(strokeVolume(6) - strokeVolume(2))
  })

  it('Pulsdruckvariation ist im steilen Teil hoch, im flachen Teil niedrig', () => {
    expect(pulsePressureVariation(3)).toBeGreaterThan(13)
    expect(pulsePressureVariation(18)).toBeLessThan(10)
  })

  it('berechnet MAP, SVR und Schockindex', () => {
    expect(meanArterialPressure(120, 60)).toBeCloseTo(80, 5)
    expect(systemicVascularResistance(90, 5, 5)).toBeCloseTo(1360, 0)
    expect(shockIndex(120, 80)).toBeCloseTo(1.5, 5)
  })
})

describe('Perfusionsmarker', () => {
  it('venöse Sättigung im Normalfall etwa 70 Prozent', () => {
    const svo2 = venousSaturation(5, 13, 250, 0.98)
    expect(svo2).toBeGreaterThan(0.65)
    expect(svo2).toBeLessThan(0.75)
  })

  it('jede der vier Größen senkt die venöse Sättigung in der erwarteten Richtung', () => {
    const base = venousSaturation(5, 13, 250, 0.98)
    expect(venousSaturation(2.5, 13, 250, 0.98)).toBeLessThan(base)
    expect(venousSaturation(5, 7, 250, 0.98)).toBeLessThan(base)
    expect(venousSaturation(5, 13, 450, 0.98)).toBeLessThan(base)
    expect(venousSaturation(5, 13, 250, 0.88)).toBeLessThan(base)
  })

  it('Extraktionsrate und Sauerstoffangebot passen zum Fick-Prinzip', () => {
    const svo2 = venousSaturation(5, 13, 250, 0.98)
    const extraction = oxygenExtraction(0.98, svo2)
    expect(extraction).toBeGreaterThan(0.25)
    expect(extraction).toBeLessThan(0.35)
    // Angebot mal Extraktion ergibt wieder den Verbrauch.
    expect(do2(5, 13, 0.98) * extraction).toBeCloseTo(250, 0)
  })

  it('CO₂-Differenz ist umgekehrt proportional zum Herzzeitvolumen', () => {
    expect(co2Gap(5)).toBeCloseTo(5, 6)
    expect(co2Gap(2.5)).toBeCloseTo(2 * co2Gap(5), 6)
    expect(co2Gap(10)).toBeLessThan(co2Gap(5))
    expect(co2Gap(co2GapCriticalCo())).toBeCloseTo(CO2_GAP_THRESHOLD, 6)
  })

  it('Fallbeispiele treffen die erwarteten Muster', () => {
    const byKey = Object.fromEntries(PERFUSION_CASES.map((c) => [c.key, c]))
    const svo2 = (k: string) => {
      const c = byKey[k]
      return venousSaturation(c.co, c.hb, c.vo2, c.sao2)
    }
    expect(svo2('lowFlow')).toBeLessThan(0.6)
    expect(co2Gap(byKey.lowFlow.co)).toBeGreaterThan(CO2_GAP_THRESHOLD)
    // Sepsis: hohe Sättigung trotz hohem Laktat, CO₂-Differenz unauffällig.
    expect(svo2('cytopathic')).toBeGreaterThan(0.8)
    expect(byKey.cytopathic.lactate).toBeGreaterThan(4)
    expect(co2Gap(byKey.cytopathic.co)).toBeLessThan(CO2_GAP_THRESHOLD)
    // Anämie: Sättigung fällt, der Fluss ist nicht das Problem.
    expect(svo2('anaemia')).toBeLessThan(0.65)
    expect(co2Gap(byKey.anaemia.co)).toBeLessThan(CO2_GAP_THRESHOLD)
  })
})

describe('Herzzeitvolumen aus dem Ausflusstrakt', () => {
  it('rechnet Fläche, Schlagvolumen und Herzzeitvolumen plausibel', () => {
    expect(lvotArea(2)).toBeCloseTo(3.14, 2)
    expect(echoStrokeVolume(2, 14)).toBeCloseTo(44, 0)
    expect(echoCardiacOutput(2, 14, 100)).toBeCloseTo(4.4, 1)
    expect(echoCardiacIndex(2, 14, 100, 1.9)).toBeCloseTo(2.3, 1)
  })

  it('verdoppelt den relativen Fehler des Durchmessers', () => {
    const effect = diameterErrorEffect(2, 2.2)
    expect(effect).toBeGreaterThan(0.19)
    expect(effect).toBeLessThan(0.22)
  })

  it('normale Werte ergeben ein Schlagvolumen im erwarteten Bereich', () => {
    const sv = echoStrokeVolume(2, 20)
    expect(sv).toBeGreaterThan(60)
    expect(sv).toBeLessThan(100)
  })
})

describe('Mechanische Kreislaufunterstützung', () => {
  it('nur die veno-arterielle ECMO erhöht die linksventrikuläre Nachlast', () => {
    const raising = SUPPORT_DEVICES.filter((d) => d.afterload > 0)
    expect(raising.map((d) => d.id)).toEqual(['va-ecmo'])
  })

  it('die Ballonpumpe liefert den geringsten Fluss', () => {
    const least = [...SUPPORT_DEVICES].sort((a, b) => a.flow - b.flow)[0]
    expect(least.id).toBe('iabp')
    expect(least.flow).toBeLessThan(1)
  })
})
