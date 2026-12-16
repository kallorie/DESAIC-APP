import { describe, expect, it } from 'vitest'
import { csfPattern, ihaRequirements, respiratoryRisk, seStage, strokeDecision, tcdSpasm } from '../widgets/klinik/models/neurointensiv'

const base = { hours: 2, sbp: 170, dbp: 90, lvo: true, mismatch: false, anticoag: false, bleed: false }

describe('Schlaganfall', () => {
  it('entscheidet über Lyse und Thrombektomie', () => {
    expect(strokeDecision(base)).toMatchObject({ lysis: 'ja', mt: 'ja' })
    expect(strokeDecision({ ...base, sbp: 200 }).lysis).toBe('nach Blutdrucksenkung')
    expect(strokeDecision({ ...base, hours: 6 }).lysis).toBe('nein')
    expect(strokeDecision({ ...base, hours: 12, mismatch: true }).mt).toBe('ja')
    expect(strokeDecision({ ...base, hours: 12 }).mt).toBe('erwägen')
    expect(strokeDecision({ ...base, anticoag: true }).lysis).toBe('nein')
    expect(strokeDecision({ ...base, bleed: true }).mt).toBe('nein')
    expect(strokeDecision({ ...base, lvo: false, hours: 8 }).bpTarget).toContain('220/120')
  })
})

describe('Status epilepticus', () => {
  it('ordnet Stufen zu', () => {
    expect(seStage(2).stage).toBe(0)
    expect(seStage(6).stage).toBe(1)
    expect(seStage(20).stage).toBe(2)
    expect(seStage(60).stage).toBe(3)
    expect(seStage(2000).stage).toBe(4)
  })
})

describe('Atemmuskulatur', () => {
  it('wendet die 20/30/40-Regel an', () => {
    expect(respiratoryRisk(40, -60, 80).level).toBe('stabil')
    expect(respiratoryRisk(18, -60, 80).n).toBe(1)
    expect(respiratoryRisk(15, -20, 30).level).toBe('Intubation erwägen')
  })
})

describe('Hirnfunktionsausfall', () => {
  it('liefert Beobachtungszeiten', () => {
    expect(ihaRequirements('ab3', 'supratentoriell').hours).toBe(12)
    expect(ihaRequirements('ab3', 'sekundär').hours).toBe(72)
    expect(ihaRequirements('ab3', 'infratentoriell').apparative).toContain('obligat')
    expect(ihaRequirements('kleinkind', 'supratentoriell').hours).toBe(24)
    expect(ihaRequirements('neugeboren', 'sekundär').hours).toBe(72)
  })
})

describe('Transkranieller Doppler', () => {
  it('trennt Hyperämie und Vasospasmus über den Lindegaard-Index', () => {
    expect(tcdSpasm(90, 40).grade).toBe('normal')
    expect(tcdSpasm(160, 80).grade).toBe('Hyperämie')
    expect(tcdSpasm(130, 40).grade).toBe('leichter Vasospasmus')
    expect(tcdSpasm(170, 40).grade).toBe('mäßiger Vasospasmus')
    expect(tcdSpasm(210, 40).grade).toBe('schwerer Vasospasmus')
    expect(tcdSpasm(210, 40).ratio).toBeCloseTo(5.25)
  })
})

describe('Liquorbefund', () => {
  it('ordnet typische Muster zu', () => {
    expect(csfPattern({ cells: 3, neutrophils: 0, glucoseRatio: 0.6, protein: 30 })).toBe('unauffällig')
    expect(csfPattern({ cells: 2500, neutrophils: 0.9, glucoseRatio: 0.2, protein: 250 })).toBe('bakteriell')
    expect(csfPattern({ cells: 150, neutrophils: 0.1, glucoseRatio: 0.6, protein: 70 })).toBe('viral')
    expect(csfPattern({ cells: 200, neutrophils: 0.2, glucoseRatio: 0.3, protein: 180 })).toBe('tuberkulös oder Pilz')
  })
})
