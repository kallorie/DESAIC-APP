import { describe, expect, it } from 'vitest'
import { alpha2Response, atropineHeartRate, baroreflexHeartRate } from '../widgets/pharm/models/vegetativ'

describe('vegetativ-Modell', () => {
  it('der Baroreflex senkt die Herzfrequenz bei steigendem Blutdruck', () => {
    expect(baroreflexHeartRate(90)).toBe(70)
    expect(baroreflexHeartRate(120)).toBeLessThan(baroreflexHeartRate(90))
    expect(baroreflexHeartRate(60)).toBeGreaterThan(baroreflexHeartRate(90))
  })

  it('die Baroreflexantwort ist auf einen physiologischen Bereich begrenzt', () => {
    expect(baroreflexHeartRate(200)).toBeGreaterThanOrEqual(40)
    expect(baroreflexHeartRate(20)).toBeLessThanOrEqual(130)
  })

  it('Atropin wirkt biphasisch: kleine Dosis paradox, hohe Dosis tachykard', () => {
    expect(atropineHeartRate(0)).toBe(70)
    expect(atropineHeartRate(0.2)).toBeLessThan(70)
    expect(atropineHeartRate(1)).toBeGreaterThan(70)
    expect(atropineHeartRate(2)).toBeGreaterThan(atropineHeartRate(1))
  })

  it('die Atropinwirkung läuft in ein Plateau und übersteigt es nicht', () => {
    expect(atropineHeartRate(5)).toBeLessThanOrEqual(120)
    expect(atropineHeartRate(10)).toBeLessThanOrEqual(120)
    expect(atropineHeartRate(3)).toBeGreaterThanOrEqual(110)
  })

  it('die paradoxe Bradykardie ist am stärksten bei mittlerer kleiner Dosis', () => {
    // Dip bei ~0,25 mg ausgeprägter als knapp unter der Schwelle
    expect(atropineHeartRate(0.25)).toBeLessThan(atropineHeartRate(0.45))
  })
})

describe('alpha2Response', () => {
  it('zeigt den biphasischen Verlauf nach raschem Bolus', () => {
    const early = alpha2Response(2, 3, true)
    expect(early.map).toBeGreaterThan(100)
    expect(early.phase).toBe('peripher (α₂B)')
    const late = alpha2Response(2, 40, true)
    expect(late.map).toBeLessThan(60)
    expect(late.hr).toBeLessThan(55)
    expect(late.phase).toBe('zentral (α₂A)')
  })
  it('vermeidet den Druckanstieg bei langsamer Gabe', () => {
    expect(alpha2Response(2, 3, false).map).toBeLessThan(alpha2Response(2, 3, true).map)
    expect(alpha2Response(0, 20, true).map).toBeCloseTo(85)
  })
})
