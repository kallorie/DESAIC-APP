import { describe, expect, it } from 'vitest'
import {
  bodyWaterFraction,
  cardiacOutputPregnancy,
  desaturationTime,
  estimatedWeight,
  hemoglobinPregnancy,
  macByAge,
} from '../widgets/physio/models/lebensphasen'

describe('lebensphasen-Modell', () => {
  it('das Herzzeitvolumen steigt in der Schwangerschaft und erreicht ein Plateau', () => {
    expect(cardiacOutputPregnancy(0)).toBeCloseTo(1, 2)
    expect(cardiacOutputPregnancy(32)).toBeCloseTo(1.5, 2)
    expect(cardiacOutputPregnancy(40)).toBeCloseTo(1.5, 2)
    expect(cardiacOutputPregnancy(16)).toBeGreaterThan(cardiacOutputPregnancy(0))
    expect(cardiacOutputPregnancy(16)).toBeLessThan(cardiacOutputPregnancy(32))
  })

  it('das Hämoglobin fällt in der Schwangerschaft (Dilutionsanämie)', () => {
    expect(hemoglobinPregnancy(0)).toBeCloseTo(13.5, 1)
    expect(hemoglobinPregnancy(40)).toBeLessThan(hemoglobinPregnancy(0))
    expect(hemoglobinPregnancy(40)).toBeCloseTo(11.5, 1)
  })

  it('das geschätzte Gewicht folgt der pädiatrischen Formel 2 × Alter + 8', () => {
    expect(estimatedWeight(1)).toBe(10)
    expect(estimatedWeight(5)).toBe(18)
    expect(estimatedWeight(10)).toBe(28)
  })

  it('das Kind entsättigt deutlich rascher als der Erwachsene', () => {
    expect(desaturationTime('Neugeborenes')).toBeLessThan(desaturationTime('Kind'))
    expect(desaturationTime('Kind')).toBeLessThan(desaturationTime('Erwachsener'))
    expect(desaturationTime('Neugeborenes')).toBeLessThanOrEqual(60)
  })

  it('der Körperwasseranteil ist beim Neugeborenen am höchsten und beim Betagten am niedrigsten', () => {
    expect(bodyWaterFraction('Neugeborenes')).toBe(75)
    expect(bodyWaterFraction('Erwachsener')).toBe(60)
    expect(bodyWaterFraction('Betagter')).toBeLessThan(bodyWaterFraction('Erwachsener'))
  })

  it('die MAC sinkt mit dem Alter um etwa 6 % je Jahrzehnt', () => {
    expect(macByAge(40)).toBeCloseTo(1, 2)
    expect(macByAge(80)).toBeLessThan(macByAge(40))
    // ~6 % Abfall je Dekade
    expect(macByAge(50)).toBeCloseTo(0.94, 2)
    expect(macByAge(80)).toBeCloseTo(0.78, 2)
  })

  it('die MAC ist bei jungen Erwachsenen höher als bei 40-Jährigen', () => {
    expect(macByAge(20)).toBeGreaterThan(macByAge(40))
  })
})
