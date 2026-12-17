import { describe, expect, it } from 'vitest'
import {
  bodyWaterFraction,
  cardiacOutputPregnancy,
  desaturationTime,
  estimatedWeight,
  hemoglobinPregnancy,
  ionTrapping,
  macByAge,
  neonatalTransition,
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

describe('neonatalTransition', () => {
  it('senkt den Lungengefäßwiderstand nach der Geburt', () => {
    const birth = neonatalTransition(0, 60, 7.35)
    expect(birth.pvr).toBeCloseTo(1, 1)
    expect(birth.state).toBe('fetal')
    const day1 = neonatalTransition(24, 90, 7.4)
    expect(day1.pvr).toBeLessThan(0.3)
    expect(day1.state).toBe('adult')
  })
  it('hält ihn bei Hypoxie und Azidose hoch', () => {
    const sick = neonatalTransition(12, 30, 7.1)
    expect(sick.pvr).toBeGreaterThan(neonatalTransition(12, 90, 7.4).pvr)
    expect(sick.ductalShunt).toBeGreaterThan(0)
  })
})

describe('ionTrapping', () => {
  it('reichert schwache Basen im azidotischen Feten an', () => {
    expect(ionTrapping(8.1, 7.4, 7.4)).toBeCloseTo(1)
    expect(ionTrapping(8.1, 7.4, 7.1)).toBeGreaterThan(1.5)
    expect(ionTrapping(7.7, 7.4, 7.2)).toBeGreaterThan(1)
  })
})
