import { describe, expect, it } from 'vitest'
import {
  ardsSeverity,
  co2Removal,
  predictedBodyWeight,
  simulateBreath,
  simulateDyssynchrony,
  vvEcmo,
} from '../widgets/klinik/models/ventilation'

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

describe('Asynchronien', () => {
  const input = { mode: 'vc' as const, vt: 420, peep: 8, compliance: 35, resistance: 12, rate: 15, pause: 0.2 }

  it('synchron: ein Hub je Anstrengung, kein asynchrones Ereignis', () => {
    const r = simulateDyssynchrony('synchron', input, 2)
    expect(r.deliveredBreaths).toBe(2)
    expect(r.efforts).toBe(2)
    expect(r.asynchronyIndex).toBe(0)
  })

  it('Flow-Hunger dellt die Druckkurve ein, ohne Fluss und Volumen zu ändern', () => {
    const ohne = simulateDyssynchrony('synchron', input, 1)
    const mit = simulateDyssynchrony('flowStarvation', input, 1)
    const pOhne = Math.max(...ohne.points.map((p) => p.p))
    const pMit = Math.max(...mit.points.map((p) => p.p))
    expect(pMit).toBeLessThan(pOhne)
    expect(mit.maxVolume).toBeCloseTo(ohne.maxVolume, 6)
    expect(Math.max(...mit.points.map((p) => p.pmus))).toBeGreaterThan(0)
    // Flow-Hunger ist kein Trigger- oder Zyklusfehler und zählt nicht in den Asynchronieindex.
    expect(mit.asynchronyIndex).toBe(0)
  })

  it('Doppeltriggerung stapelt das Volumen und liefert zwei Hübe je Anstrengung', () => {
    const einzeln = simulateDyssynchrony('synchron', input, 1)
    const doppelt = simulateDyssynchrony('doubleTrigger', input, 1)
    expect(doppelt.deliveredBreaths).toBe(2)
    expect(doppelt.efforts).toBe(1)
    expect(doppelt.maxVolume).toBeGreaterThan(1.3 * einzeln.maxVolume)
  })

  it('frustrane Triggerung: zwei Anstrengungen, nur ein Hub', () => {
    const r = simulateDyssynchrony('ineffectiveEffort', input, 1)
    expect(r.efforts).toBe(2)
    expect(r.deliveredBreaths).toBe(1)
    expect(r.asynchronyIndex).toBeGreaterThan(0)
    const inExspiration = r.points.filter((p) => p.t > 60 / input.rate / 3)
    expect(Math.max(...inExspiration.map((p) => p.pmus))).toBeGreaterThan(0)
    // Der Fluss bleibt exspiratorisch, die Anstrengung löst keinen Hub aus.
    expect(Math.max(...inExspiration.map((p) => p.flow))).toBeLessThanOrEqual(0)
    expect(r.maxVolume).toBeLessThan(1.05 * input.vt)
  })

  it('Autotriggerung: mehr Hübe als Anstrengungen', () => {
    const r = simulateDyssynchrony('autoTrigger', input, 2)
    expect(r.deliveredBreaths).toBeGreaterThan(r.efforts)
    expect(Math.max(...r.points.map((p) => p.pmus))).toBe(0)
  })

  it('stärkere Anstrengung dellt die Druckkurve tiefer ein', () => {
    const schwach = simulateDyssynchrony('flowStarvation', input, 1, 4)
    const stark = simulateDyssynchrony('flowStarvation', input, 1, 12)
    expect(Math.min(...stark.points.map((p) => p.p))).toBeLessThan(Math.min(...schwach.points.map((p) => p.p)))
  })
})

describe('Veno-venöse ECMO', () => {
  const base = { flow: 4, cardiacOutput: 5, recirculation: 0.1, nativeShunt: 0.9, vo2: 250, hb: 10 }

  it('ein steigendes Herzzeitvolumen senkt die Sättigung', () => {
    const normal = vvEcmo(base)
    const hoch = vvEcmo({ ...base, cardiacOutput: 8 })
    expect(hoch.sao2).toBeLessThan(normal.sao2)
    expect(normal.sao2).toBeGreaterThan(0.8)
  })

  it('Rezirkulation vermindert den wirksamen Fluss', () => {
    const r = vvEcmo({ ...base, recirculation: 0.4 })
    expect(r.effectiveFlow).toBeCloseTo(2.4, 5)
    expect(r.sao2).toBeLessThan(vvEcmo(base).sao2)
  })

  it('reicht der Fluss an das Herzzeitvolumen heran, wird nahezu vollständig gesättigt', () => {
    const r = vvEcmo({ ...base, flow: 7, recirculation: 0 })
    expect(r.effectiveFraction).toBe(1)
    expect(r.sao2).toBeCloseTo(1, 2)
  })

  it('die gemischtvenöse Sättigung liegt stets unter der arteriellen', () => {
    const r = vvEcmo(base)
    expect(r.svo2).toBeLessThan(r.sao2)
  })

  it('Kohlendioxid wird schon bei niedrigem Blutfluss entfernt', () => {
    expect(co2Removal(1, 8)).toBeCloseTo(100, 5)
    expect(co2Removal(0.5, 8)).toBeLessThan(co2Removal(1, 8))
    expect(co2Removal(4, 0.5)).toBe(30)
  })
})
