import { describe, expect, it } from 'vitest'
import { act, protamine, spinalPerfusionPressure, CLAMP_EFFECTS } from '../widgets/klinik/cs'
import { ppo, ppoRisk, olvShunt, paO2FromShunt, predictedBodyWeight, TOTAL_SEGMENTS, SEGMENTS } from '../widgets/klinik/th'
import { icp, cpp, cbf } from '../widgets/klinik/na'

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

describe('Thoraxanästhesie', () => {
  it('19 Segmente', () => {
    expect(Object.values(SEGMENTS).reduce((a, b) => a + b, 0)).toBe(TOTAL_SEGMENTS)
  })
  it('ppoFEV1 nach Unterlappenresektion rechts', () => {
    expect(ppo(80, 5)).toBeCloseTo(58.9, 1)
    expect(ppoRisk(65, 70)).toBe('niedrig')
    expect(ppoRisk(25, 70)).toBe('Spiroergometrie erforderlich')
  })
  it('HPV halbiert die Perfusion der kollabierten Lunge', () => {
    expect(olvShunt({ hpv: 1 })).toBeCloseTo(0.25)
    expect(olvShunt({ hpv: 0 })).toBeCloseTo(0.45)
  })
  it('Shuntgleichung: ohne Shunt hoher, mit 25 % Shunt deutlich niedrigerer paO2 unter FiO2 1,0', () => {
    expect(paO2FromShunt({ fio2: 1, shunt: 0.02 })).toBeGreaterThan(450)
    const p = paO2FromShunt({ fio2: 1, shunt: 0.25 })
    expect(p).toBeGreaterThan(100)
    expect(p).toBeLessThan(300)
  })
  it('Idealgewicht', () => {
    expect(predictedBodyWeight(180, false)).toBeCloseTo(75.1, 1)
  })
})

describe('Neuroanästhesie', () => {
  it('Druck-Volumen-Kurve ist flach, dann steil', () => {
    expect(icp(0)).toBe(8)
    expect(icp(12) - icp(0)).toBeLessThan(5)
    expect(icp(48) - icp(36)).toBeGreaterThan(30)
  })
  it('CPP', () => expect(cpp(80, 20)).toBe(60))
  it('Autoregulation hält den CBF im Plateau konstant', () => {
    expect(cbf({ map: 70, paco2: 40 })).toBeCloseTo(50)
    expect(cbf({ map: 130, paco2: 40 })).toBeCloseTo(50)
    expect(cbf({ map: 40, paco2: 40 })).toBeLessThan(40)
  })
  it('CO₂-Reaktivität: Hyperventilation auf 30 mmHg senkt den CBF um etwa ein Drittel', () => {
    expect(cbf({ map: 90, paco2: 30 })).toBeCloseTo(35)
  })
})
