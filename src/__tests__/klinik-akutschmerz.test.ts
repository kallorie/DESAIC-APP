import { describe, expect, it } from 'vitest'
import { PCA_LEVELS, needsTreatment, painResponse, simulatePca } from '../widgets/klinik/models/akutschmerz'

describe('Akutschmerz-Modelle', () => {
  it('Sensibilisierung senkt die Schwelle und verstärkt die Antwort', () => {
    expect(painResponse(3, 'normal')).toBe(0)
    expect(painResponse(3, 'zentral')).toBeGreaterThan(0)
    expect(painResponse(6, 'peripher')).toBeGreaterThan(painResponse(6, 'normal'))
  })
  it('Interventionsgrenzen in Ruhe und unter Belastung', () => {
    expect(needsTreatment(4, false)).toBe(true)
    expect(needsTreatment(4, true)).toBe(false)
    expect(needsTreatment(6, true)).toBe(true)
  })
  it('PCA ohne Basalrate bleibt unter der Sedierungsschwelle', () => {
    const r = simulatePca({ bolus: 2, lockout: 10, basal: 0, loading: 7.5 })
    expect(r.boluses).toBeGreaterThan(0)
    expect(r.max).toBeLessThan(PCA_LEVELS.sedation)
  })
  it('Eine hohe Basalrate führt über die Sedierungsschwelle hinaus', () => {
    const r = simulatePca({ bolus: 2, lockout: 10, basal: 4, loading: 7.5 })
    expect(r.max).toBeGreaterThan(PCA_LEVELS.sedation)
  })
})
