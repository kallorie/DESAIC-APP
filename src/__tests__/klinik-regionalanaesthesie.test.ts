import { describe, expect, it } from 'vitest'
import { chargeNc, LOCAL_ANAESTHETICS, lipidRescue, maxDose, segmentName, spinalLevel, stimulationThreshold } from '../widgets/klinik/models/ra'

describe('Segmentnamen', () => {
  it('ordnet Indizes zu', () => {
    expect(segmentName(4)).toBe('Th4')
    expect(segmentName(10)).toBe('Th10')
    expect(segmentName(13)).toBe('L1')
    expect(segmentName(18)).toBe('S1')
    expect(segmentName(0)).toBe('C8')
  })
})

describe('Ausbreitung der Spinalanästhesie', () => {
  const base = { baricity: 'hyperbar' as const, position: 'rueckenlage' as const, reducedCsf: false }
  it('hyperbar 15 mg in Rückenlage erreicht etwa Th4', () => {
    const r = spinalLevel({ ...base, doseMg: 15 })
    expect(Math.round(r.level)).toBe(4)
  })
  it('hyperbar 7,5 mg erreicht etwa Th10', () => {
    expect(Math.round(spinalLevel({ ...base, doseMg: 7.5 }).level)).toBe(10)
  })
  it('mehr Dosis breitet sich höher aus', () => {
    expect(spinalLevel({ ...base, doseMg: 12 }).level).toBeLessThan(spinalLevel({ ...base, doseMg: 8 }).level)
  })
  it('sitzend entsteht ein Sattelblock', () => {
    expect(spinalLevel({ ...base, doseMg: 7.5, position: 'sitzend' }).level).toBeGreaterThanOrEqual(17)
  })
  it('weniger Liquor (Schwangerschaft) führt höher', () => {
    expect(spinalLevel({ ...base, doseMg: 10, reducedCsf: true }).level).toBeLessThan(spinalLevel({ ...base, doseMg: 10 }).level)
  })
  it('isobar streut stärker als hyperbar', () => {
    expect(spinalLevel({ ...base, doseMg: 15, baricity: 'isobar' }).spread).toBeGreaterThan(spinalLevel({ ...base, doseMg: 15 }).spread)
  })
})

describe('Grenzdosen', () => {
  const ropi = LOCAL_ANAESTHETICS.find((l) => l.id === 'ropi')!
  it('Ropivacain 3 mg/kg bei 70 kg = 210 mg = 28 ml 0,75 %', () => {
    const r = maxDose(ropi, 70, false, 0.75)
    expect(r.mg).toBeCloseTo(210)
    expect(r.ml).toBeCloseTo(28)
  })
  it('Adrenalin erhöht die Grenzdosis von Lidocain', () => {
    const lido = LOCAL_ANAESTHETICS.find((l) => l.id === 'lido')!
    expect(maxDose(lido, 70, true, 1).mg).toBeGreaterThan(maxDose(lido, 70, false, 1).mg)
  })
  it('Lipid-Bolus 1,5 ml/kg', () => {
    expect(lipidRescue(70).bolusMl).toBeCloseTo(105)
  })
})

describe('Nervenstimulation', () => {
  it('bei Impulsbreite = Chronaxie ist die doppelte Rheobase nötig', () => {
    expect(stimulationThreshold(0.1, 0.1, 0.25)).toBeCloseTo(0.5)
  })
  it('kurze Impulse erfordern höhere Ströme', () => {
    expect(stimulationThreshold(0.05, 0.1, 0.25)).toBeGreaterThan(stimulationThreshold(1, 0.1, 0.25))
  })
  it('0,5 mA bei 0,1 ms entsprechen 50 nC', () => {
    expect(chargeNc(0.5, 0.1)).toBeCloseTo(50)
  })
})
