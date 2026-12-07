import { describe, expect, it } from 'vitest'
import { atropineHeartRate, baroreflexHeartRate } from '../widgets/pharm/models/vegetativ'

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
