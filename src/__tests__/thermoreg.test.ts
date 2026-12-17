import { describe, expect, it } from 'vitest'
import {
  anesthesiaCore,
  CORE_NORMAL,
  dantroleneDose,
  dantroleneInitialDose,
  dantroleneMaxDose,
  heatLossTotal,
  hypothermiaGrade,
  interthresholdRange,
  metabolicRateFactor,
  shellTemperature,
  SHIVERING_DRUGS,
} from '../widgets/physio/models/thermoreg'

describe('thermoreg-Modell', () => {
  it('Schale liegt in kühler Umgebung unter dem Kern und gleicht sich in warmer an', () => {
    expect(shellTemperature(20)).toBeCloseTo(33, 1)
    expect(shellTemperature(37)).toBeCloseTo(37, 1)
    expect(shellTemperature(28)).toBeGreaterThan(shellTemperature(20))
  })

  it('der interthreshold range weitet sich unter Anästhesie deutlich', () => {
    const wach = interthresholdRange(false)
    const narkose = interthresholdRange(true)
    expect(wach).toBeLessThanOrEqual(0.5)
    expect(narkose).toBeGreaterThanOrEqual(2)
    expect(narkose).toBeGreaterThan(wach)
  })

  it('der Temperaturverlauf ist dreiphasig mit Umverteilung, linearem Verlust und Plateau', () => {
    expect(anesthesiaCore(0)).toBeCloseTo(CORE_NORMAL, 2)
    const nach1h = anesthesiaCore(60)
    expect(CORE_NORMAL - nach1h).toBeCloseTo(1.1, 1)
    expect(anesthesiaCore(120)).toBeLessThan(nach1h)
    // Plateau: nach langer Zeit kein weiterer Abfall
    expect(anesthesiaCore(600)).toBeCloseTo(anesthesiaCore(400), 2)
  })

  it('die Umverteilung dominiert die erste Stunde gegenüber dem linearen Verlust', () => {
    const phase1 = CORE_NORMAL - anesthesiaCore(60)
    const phase2 = anesthesiaCore(60) - anesthesiaCore(120)
    expect(phase1).toBeGreaterThan(phase2)
  })

  it('die Hypothermie wird nach Kerntemperatur eingeteilt', () => {
    expect(hypothermiaGrade(36)).toBe('normotherm')
    expect(hypothermiaGrade(34)).toBe('mild')
    expect(hypothermiaGrade(30)).toBe('moderat')
    expect(hypothermiaGrade(27)).toBe('schwer')
  })

  it('der Stoffwechsel sinkt mit fallender Temperatur und steigt mit Fieber', () => {
    expect(metabolicRateFactor(-1)).toBeLessThan(1)
    expect(metabolicRateFactor(0)).toBeCloseTo(1, 3)
    expect(metabolicRateFactor(1)).toBeGreaterThan(1)
    expect(metabolicRateFactor(-10)).toBeCloseTo(0.463, 2)
  })

  it('die Verlustanteile summieren sich auf 100 Prozent', () => {
    expect(heatLossTotal()).toBe(100)
  })

  it('die Dantrolendosis skaliert mit dem Körpergewicht', () => {
    expect(dantroleneInitialDose(70)).toBe(175)
    expect(dantroleneMaxDose(70)).toBe(700)
    expect(dantroleneMaxDose(70)).toBe(dantroleneInitialDose(70) * 4)
  })

  it('die initiale Dantrolendosis bleibt unter der maximalen', () => {
    expect(dantroleneInitialDose(80)).toBeLessThan(dantroleneMaxDose(80))
  })
})

describe('Dantrolen: Flaschen und Lösungsvolumen', () => {
  it('rechnet die klassische Zubereitung', () => {
    const d = dantroleneDose(80, 10, 'klassisch')
    expect(d.mg).toBe(800)
    expect(d.vials).toBe(40)
    expect(d.solventMl).toBe(2400)
  })
  it('braucht nanokristallin deutlich weniger Flaschen', () => {
    const d = dantroleneDose(80, 10, 'nanokristallin')
    expect(d.vials).toBe(4)
    expect(d.solventMl).toBe(20)
  })
  it('rundet angebrochene Flaschen auf', () => {
    expect(dantroleneDose(80, 2.5, 'klassisch').vials).toBe(10)
    expect(dantroleneDose(30, 2.5, 'klassisch').vials).toBe(4)
  })
  it('nennt Pethidin als Mittel gegen Kältezittern', () => {
    expect(SHIVERING_DRUGS.map((d) => d.name)).toContain('Pethidin')
  })
})
