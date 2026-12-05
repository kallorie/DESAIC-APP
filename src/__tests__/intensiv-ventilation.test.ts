import { describe, expect, it } from 'vitest'
import { ardsSeverity, predictedBodyWeight, simulateBreath } from '../widgets/klinik/models/ventilation'

describe('Beatmungsmodell', () => {
  it('berechnet das ideale Körpergewicht nach ARDSNet', () => {
    expect(predictedBodyWeight(180, 'm')).toBeCloseTo(75.1, 1)
    expect(predictedBodyWeight(165, 'w')).toBeCloseTo(57.0, 1)
  })

  it('volumenkontrolliert: Plateau = PEEP + VT/C, Spitzendruck enthält den Resistanceanteil', () => {
    const r = simulateBreath({ mode: 'vc', vt: 450, peep: 5, compliance: 45, resistance: 10, rate: 12 })
    expect(r.drivingPressure).toBeCloseTo(10, 5)
    expect(r.pplat).toBeCloseTo(15, 1)
    expect(r.ppeak).toBeGreaterThan(r.pplat)
    expect(r.autoPeep).toBeLessThan(0.1)
  })

  it('druckkontrolliert: VT steigt mit der Compliance', () => {
    const a = simulateBreath({ mode: 'pc', vt: 0, pinsp: 15, peep: 5, compliance: 30, resistance: 10, rate: 15 })
    const b = simulateBreath({ mode: 'pc', vt: 0, pinsp: 15, peep: 5, compliance: 60, resistance: 10, rate: 15 })
    expect(b.vt).toBeGreaterThan(a.vt * 1.8)
    expect(a.vt).toBeLessThanOrEqual(450)
  })

  it('erzeugt bei hoher Resistance und Frequenz einen Auto-PEEP', () => {
    const r = simulateBreath({ mode: 'vc', vt: 500, peep: 5, compliance: 60, resistance: 30, rate: 30 })
    expect(r.autoPeep).toBeGreaterThan(1)
  })

  it('stuft den Horovitz-Quotienten ein', () => {
    expect(ardsSeverity(80, 0.5).grade).toBe('moderat')
    expect(ardsSeverity(60, 0.8).grade).toBe('schwer')
    expect(ardsSeverity(100, 0.21).grade).toBe('kein ARDS')
  })
})
