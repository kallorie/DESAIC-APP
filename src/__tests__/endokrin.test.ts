import { describe, expect, it } from 'vitest'
import {
  anionGap,
  cortisolCircadian,
  correctedCalcium,
  insulinGlucagonBalance,
  perioperativeHydrocortisone,
  plasmaOsmolality,
  STEROID_EQUIV,
  tshFromT4,
} from '../widgets/physio/models/endokrin'

describe('Kortisol', () => {
  it('Maximum am frühen Morgen, Minimum am Abend', () => {
    const morgen = cortisolCircadian(8)
    const abend = cortisolCircadian(20)
    expect(morgen).toBeGreaterThan(abend)
    expect(morgen).toBeCloseTo(15, 0)
    expect(abend).toBeCloseTo(3, 0)
  })

  it('perioperative Hydrokortisondosis steigt mit der Eingriffsschwere', () => {
    expect(perioperativeHydrocortisone('klein')).toBeLessThan(perioperativeHydrocortisone('mittel'))
    expect(perioperativeHydrocortisone('mittel')).toBeLessThan(perioperativeHydrocortisone('groß'))
    expect(perioperativeHydrocortisone('groß')).toBe(100)
  })
})

describe('Steroidäquivalenz', () => {
  it('Dexamethason hat die höchste glukokortikoide Potenz und keine mineralokortikoide', () => {
    const dexa = STEROID_EQUIV.find((s) => s.name === 'Dexamethason')!
    const hc = STEROID_EQUIV.find((s) => s.name === 'Hydrokortison')!
    expect(dexa.gluko).toBeGreaterThan(hc.gluko)
    expect(dexa.mineralo).toBe(0)
  })

  it('äquivalente Dosen: 20 mg Hydrokortison entsprechen 5 mg Prednisolon', () => {
    expect(STEROID_EQUIV.find((s) => s.name === 'Hydrokortison')!.glukoAequiv).toBe(20)
    expect(STEROID_EQUIV.find((s) => s.name === 'Prednisolon')!.glukoAequiv).toBe(5)
  })
})

describe('Schilddrüsenrückkopplung', () => {
  it('hohes T4 senkt das TSH, niedriges T4 hebt es', () => {
    expect(tshFromT4(22)).toBeLessThan(tshFromT4(12))
    expect(tshFromT4(8)).toBeGreaterThan(2)
    expect(tshFromT4(30)).toBeLessThan(0.4)
  })
})

describe('Glukosehomöostase', () => {
  it('Insulin überwiegt bei hohem, Glukagon bei niedrigem Blutzucker', () => {
    expect(insulinGlucagonBalance(10)).toBeGreaterThan(0)
    expect(insulinGlucagonBalance(3)).toBeLessThan(0)
    expect(insulinGlucagonBalance(5.5)).toBeCloseTo(0, 5)
  })
})

describe('Säure-Basen und Osmolalität', () => {
  it('Anionenlücke aus Natrium, Chlorid und Bikarbonat', () => {
    expect(anionGap(140, 100, 24)).toBe(16)
  })

  it('Plasmaosmolalität steigt mit Glukose', () => {
    const normal = plasmaOsmolality(140, 5, 5)
    const hyper = plasmaOsmolality(140, 40, 5)
    expect(normal).toBeCloseTo(290, 0)
    expect(hyper).toBeGreaterThan(normal)
  })
})

describe('Kalziumkorrektur', () => {
  it('hebt bei Hypoalbuminämie das gemessene Kalzium an', () => {
    expect(correctedCalcium(2.1, 20)).toBeCloseTo(2.5, 5)
    expect(correctedCalcium(2.4, 40)).toBeCloseTo(2.4, 5)
  })
})
