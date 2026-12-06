import { describe, expect, it } from 'vitest'
import { act, protamine, spinalPerfusionPressure, CLAMP_EFFECTS } from '../widgets/klinik/models/cs'

describe('Herz- und Gefäßchirurgie', () => {
  it('ACT erreicht mit 300–400 IE/kg den Zielbereich um 480 s', () => {
    expect(act(0)).toBe(120)
    expect(act(300)).toBeLessThan(480)
    expect(act(400)).toBeGreaterThan(480)
  })
  it('Protamin 1 mg je 100 IE', () => {
    expect(protamine(30000)).toBe(300)
  })
  it('spinaler Perfusionsdruck nutzt den höheren Gegendruck', () => {
    expect(spinalPerfusionPressure(85, 10, 12)).toBe(73)
  })
  it('supracoeliakales Klemmen belastet am stärksten', () => {
    expect(CLAMP_EFFECTS.supracoeliakal.map).toBeGreaterThan(CLAMP_EFFECTS.infrarenal.map)
  })
})


describe('ACT und Antagonisierung', () => {
  it('steigt linear mit der Heparindosis', () => {
    const d = act(400) - act(300)
    expect(d).toBeCloseTo(act(200) - act(100), 6)
  })
  it('erreicht mit 400 IE/kg den Bereich für den kardiopulmonalen Bypass', () => {
    expect(act(400)).toBeGreaterThanOrEqual(480)
  })
  it('bleibt bei der Heparinisierung für Gefäßeingriffe unter dem Bypass-Ziel', () => {
    expect(act(100)).toBeLessThan(300)
  })
  it('berücksichtigt eine abweichende Ausgangs-ACT', () => {
    expect(act(0, 150)).toBe(150)
    expect(act(300, 150)).toBeGreaterThan(act(300, 120))
  })
  it('bildet eine Heparinresistenz als geringere Empfindlichkeit ab', () => {
    expect(act(400, 120, 0.6)).toBeLessThan(act(400, 120, 1.1))
  })
  it('antagonisiert anteilig', () => {
    expect(protamine(10000)).toBe(100)
    expect(protamine(45000)).toBe(450)
  })
  it('erlaubt ein reduziertes Verhältnis nach langem Bypass', () => {
    expect(protamine(30000, 0.5)).toBe(150)
    expect(protamine(30000, 0.5)).toBeLessThan(protamine(30000))
  })
  it('gibt ohne Heparin kein Protamin', () => {
    expect(protamine(0)).toBe(0)
  })
})

describe('Aortales Abklemmen', () => {
  it('belastet den Kreislauf umso stärker, je höher geklemmt wird', () => {
    expect(CLAMP_EFFECTS.infrarenal.map).toBeLessThan(CLAMP_EFFECTS.suprarenal.map)
    expect(CLAMP_EFFECTS.suprarenal.map).toBeLessThan(CLAMP_EFFECTS.supracoeliakal.map)
  })
  it('senkt die Ejektionsfraktion mit steigender Klemmhöhe', () => {
    expect(CLAMP_EFFECTS.supracoeliakal.ef).toBeLessThan(CLAMP_EFFECTS.suprarenal.ef)
    expect(CLAMP_EFFECTS.suprarenal.ef).toBeLessThan(CLAMP_EFFECTS.infrarenal.ef)
  })
  it('zeigt neue Wandbewegungsstörungen erst oberhalb der Nierenarterien', () => {
    expect(CLAMP_EFFECTS.infrarenal.wallMotion).toBe(0)
    expect(CLAMP_EFFECTS.suprarenal.wallMotion).toBeGreaterThan(0)
    expect(CLAMP_EFFECTS.supracoeliakal.wallMotion).toBeGreaterThan(CLAMP_EFFECTS.suprarenal.wallMotion)
  })
  it('lässt den Wedgedruck infrarenal unverändert', () => {
    expect(CLAMP_EFFECTS.infrarenal.pcwp).toBe(0)
    expect(CLAMP_EFFECTS.supracoeliakal.pcwp).toBeGreaterThan(CLAMP_EFFECTS.suprarenal.pcwp)
  })
  it('beschreibt alle drei Klemmhöhen', () => {
    expect(Object.keys(CLAMP_EFFECTS)).toHaveLength(3)
  })
})

describe('Spinaler Perfusionsdruck', () => {
  it('zieht den Liquordruck ab, wenn er über dem ZVD liegt', () => {
    expect(spinalPerfusionPressure(80, 15, 8)).toBe(65)
  })
  it('zieht den ZVD ab, wenn er über dem Liquordruck liegt', () => {
    expect(spinalPerfusionPressure(80, 8, 15)).toBe(65)
  })
  it('steigt mit der Liquordrainage', () => {
    expect(spinalPerfusionPressure(70, 10, 5)).toBeGreaterThan(spinalPerfusionPressure(70, 20, 5))
  })
  it('steigt mit dem mittleren arteriellen Druck', () => {
    expect(spinalPerfusionPressure(95, 12, 10)).toBeGreaterThan(spinalPerfusionPressure(75, 12, 10))
  })
  it('wird bei niedrigem Druck und hohem Liquordruck kritisch klein', () => {
    expect(spinalPerfusionPressure(60, 20, 10)).toBeLessThan(50)
  })
  it('kann negativ werden, wenn der Gegendruck den Perfusionsdruck übersteigt', () => {
    expect(spinalPerfusionPressure(20, 30, 10)).toBeLessThan(0)
  })
})
