import { describe, expect, it } from 'vitest'
import { AED_PROFILES, AGENTS, cbfCo2, cbfMap, cbfO2, cpp, elastance, icp, icpPhase, mepAmplitude, rocuroniumDuration, sodiumDx, succinylcholineRisk } from '../widgets/klinik/models/neuro'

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

describe('Motorisch evozierte Potenziale', () => {
  it('ist ohne dämpfende Einflüsse nahezu unbeeinflusst', () => {
    const r = mepAmplitude({ mac: 0, propofol: 0, n2o: 0, block: 0 })
    expect(r.amplitude).toBeCloseTo(1, 6)
    expect(r.usable).toBe(true)
    expect(r.dominant).toBe('keiner')
  })

  it('dämpft volatile Anästhetika stärker als Propofol', () => {
    const volatil = mepAmplitude({ mac: 0.5, propofol: 0, n2o: 0, block: 0 })
    const propofol = mepAmplitude({ mac: 0, propofol: 4, n2o: 0, block: 0 })
    expect(volatil.amplitude).toBeLessThan(propofol.amplitude)
    expect(volatil.dominant).toBe('volatil')
  })

  it('macht das Signal bei 1 MAC unbrauchbar', () => {
    expect(mepAmplitude({ mac: 1, propofol: 0, n2o: 0, block: 0 }).usable).toBe(false)
  })

  it('lässt die übliche TIVA-Führung beurteilbar bleiben', () => {
    const tiva = mepAmplitude({ mac: 0, propofol: 4, n2o: 0, block: 0 })
    expect(tiva.usable).toBe(true)
  })

  it('löscht das Signal bei vollständiger Blockade', () => {
    const r = mepAmplitude({ mac: 0, propofol: 3, n2o: 0, block: 1 })
    expect(r.amplitude).toBe(0)
    expect(r.dominant).toBe('relaxans')
  })

  it('erkennt Lachgas als stärksten Einfluss', () => {
    expect(mepAmplitude({ mac: 0, propofol: 2, n2o: 50, block: 0 }).dominant).toBe('lachgas')
  })
})

describe('Succinylcholin nach Denervierung', () => {
  it('ist in den ersten 24 Stunden noch sicher', () => {
    expect(succinylcholineRisk(0)).toBe('sicher')
    expect(succinylcholineRisk(23)).toBe('sicher')
  })

  it('kennzeichnet den Übergangsbereich', () => {
    expect(succinylcholineRisk(36)).toBe('Übergangsbereich')
  })

  it('ist danach für Monate kontraindiziert', () => {
    expect(succinylcholineRisk(72)).toBe('kontraindiziert')
    expect(succinylcholineRisk(24 * 120)).toBe('kontraindiziert')
  })
})

describe('Antiepileptika und Relaxanzien', () => {
  it('verkürzt die Wirkdauer nur unter Enzyminduktoren', () => {
    const basis = 35
    const keine = AED_PROFILES.find((p) => p.id === 'keine')!
    const phenytoin = AED_PROFILES.find((p) => p.id === 'phenytoin')!
    const levetiracetam = AED_PROFILES.find((p) => p.id === 'levetiracetam')!
    expect(rocuroniumDuration(basis, keine)).toBe(35)
    expect(rocuroniumDuration(basis, phenytoin)).toBeLessThan(20)
    expect(rocuroniumDuration(basis, levetiracetam)).toBe(35)
  })

  it('führt genau einen Enzyminduktor-Eintrag mit kürzerer Wirkdauer', () => {
    const inducers = AED_PROFILES.filter((p) => p.inducer)
    expect(inducers).toHaveLength(1)
    for (const p of inducers) expect(p.rocuroniumFactor).toBeLessThan(1)
    for (const p of AED_PROFILES.filter((x) => !x.inducer)) expect(p.rocuroniumFactor).toBe(1)
  })

  it('erklärt jedes Profil', () => {
    for (const p of AED_PROFILES) expect(p.note.length).toBeGreaterThan(20)
  })
})
