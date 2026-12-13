import { describe, expect, it } from 'vitest'
import { AGENTS, cbfCo2, cbfMap, cbfO2, cpp, elastance, icp, icpPhase, sodiumDx } from '../widgets/klinik/models/neuro'

describe('Druck-Volumen-Kurve', () => {
  it('steigt exponentiell', () => {
    expect(icp(0)).toBe(8)
    expect(icp(25)).toBeCloseTo(80)
    expect(elastance(20)).toBeGreaterThan(elastance(5))
    expect(icp(10, 15)).toBeGreaterThan(icp(10, 25))
  })
  it('rechnet den CPP', () => {
    expect(cpp(80, 20)).toBe(60)
    expect(cpp(80, 5, 12)).toBe(68)
  })
  it('ordnet Phasen zu', () => {
    expect(icpPhase(10)).toBe('kompensiert')
    expect(icpPhase(18)).toBe('grenzwertig')
    expect(icpPhase(30)).toBe('dekompensiert')
  })
})

describe('Hirndurchblutung', () => {
  it('hält den Fluss im Autoregulationsbereich konstant', () => {
    expect(cbfMap(60)).toBe(50)
    expect(cbfMap(140)).toBe(50)
    expect(cbfMap(40)).toBeLessThan(50)
    expect(cbfMap(70, 80, 180)).toBeLessThan(50)
  })
  it('folgt dem CO2 linear', () => {
    expect(cbfCo2(40)).toBe(50)
    expect(cbfCo2(80)).toBe(110)
    expect(cbfCo2(20)).toBe(20)
    expect(cbfCo2(100)).toBe(cbfCo2(80))
  })
  it('steigt erst bei Hypoxämie', () => {
    expect(cbfO2(100)).toBe(50)
    expect(cbfO2(40)).toBeGreaterThan(55)
  })
})

describe('Anästhetika', () => {
  it('kennzeichnet hohe Volatila-Dosen als vasodilatierend', () => {
    const hi = AGENTS.find((a) => a.id === 'vol-hi')!
    expect(hi.cbf).toBeGreaterThan(0)
    expect(hi.autoreg).toBe('aufgehoben')
    expect(AGENTS.find((a) => a.id === 'propofol')!.cbf).toBeLessThan(0)
  })
})

describe('Natriumstörungen', () => {
  it('unterscheidet DI, SIADH und Salzverlust', () => {
    expect(sodiumDx({ na: 152, urine: 4, urineNa: 15, volume: 'normo' })).toBe('Diabetes insipidus')
    expect(sodiumDx({ na: 126, urine: 0.6, urineNa: 60, volume: 'normo' })).toBe('SIADH')
    expect(sodiumDx({ na: 126, urine: 2, urineNa: 90, volume: 'hypo' })).toBe('Zerebrales Salzverlustsyndrom')
    expect(sodiumDx({ na: 140, urine: 1, urineNa: 40, volume: 'normo' })).toBe('unklar')
  })
})
