import { describe, expect, it } from 'vitest'
import {
  AGENTS,
  chamberFraction,
  cylinderGasVolume,
  cylinderMinutes,
  drivingPressure,
  pcvVolume,
  remainingFraction,
  timeConstant,
  vaporizerOutputPct,
  vcvPressures,
} from '../widgets/physik/models/narkosegeraet'

describe('Druckzylinder', () => {
  it('ergibt aus 10 L Wasservolumen bei 200 bar 2000 L Gas', () => {
    expect(cylinderGasVolume(10, 200)).toBe(2000)
  })

  it('reicht bei 2 L/min 1000 Minuten', () => {
    expect(cylinderMinutes(10, 200, 2)).toBe(1000)
  })

  it('ist bei Flow null unbegrenzt', () => {
    expect(cylinderMinutes(10, 200, 0)).toBe(Infinity)
  })
})

describe('Bypass-Verdampfer', () => {
  const sevo = AGENTS.find((a) => a.key === 'sevo')!

  it('leitet für 2 % Sevofluran knapp 8 % des Frischgases durch die Kammer', () => {
    expect(chamberFraction(2, sevo.svp)).toBeCloseTo(0.0784, 3)
  })

  it('ist mit der Auslasskonzentration invers konsistent', () => {
    const f = chamberFraction(3, sevo.svp)
    expect(vaporizerOutputPct(f, sevo.svp)).toBeCloseTo(3, 6)
  })

  it('braucht für dieselbe Konzentration bei höherem Dampfdruck weniger Kammerfluss', () => {
    const iso = AGENTS.find((a) => a.key === 'iso')!
    expect(chamberFraction(2, iso.svp)).toBeLessThan(chamberFraction(2, sevo.svp))
  })

  it('versagt, wenn der Dampfdruck den Umgebungsdruck erreicht', () => {
    expect(chamberFraction(2, 800)).toBeNaN()
  })
})

describe('Atemmechanik', () => {
  it('berechnet τ = R · C in Sekunden', () => {
    expect(timeConstant(10, 50)).toBeCloseTo(0.5, 6)
  })

  it('lässt nach drei Zeitkonstanten etwa 5 % zurück', () => {
    expect(remainingFraction(3, 1)).toBeCloseTo(0.0498, 3)
  })

  it('berechnet den Driving Pressure als Vt / C', () => {
    expect(drivingPressure(500, 50)).toBe(10)
  })

  it('trennt Spitzen- und Plateaudruck durch den resistiven Anteil', () => {
    const p = vcvPressures(500, 50, 10, 0.5, 5)
    expect(p.plateau).toBe(15)
    expect(p.peak).toBe(20)
  })

  it('nähert das Volumen bei PCV asymptotisch ΔP · C an', () => {
    expect(pcvVolume(10, 50, 0.5, 100)).toBeCloseTo(500, 6)
    expect(pcvVolume(10, 50, 0.5, 0.5)).toBeCloseTo(500 * (1 - Math.exp(-1)), 6)
  })
})
