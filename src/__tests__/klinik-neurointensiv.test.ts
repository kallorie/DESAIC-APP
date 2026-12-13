import { describe, expect, it } from 'vitest'
import { ihaRequirements, respiratoryRisk, seStage, strokeDecision } from '../widgets/klinik/models/neurointensiv'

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
