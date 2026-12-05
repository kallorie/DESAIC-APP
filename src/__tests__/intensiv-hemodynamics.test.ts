import { describe, expect, it } from 'vitest'
import { meanArterialPressure, pulsePressureVariation, shockIndex, strokeVolume, systemicVascularResistance } from '../widgets/klinik/models/hemodynamics'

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
