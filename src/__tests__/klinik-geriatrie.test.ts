import { describe, expect, it } from 'vitest'
import { autoregFlow, gfrForAge, hrMaxForAge, macFactor, macForAge, organReserve, pao2ForAge } from '../widgets/klinik/models/ger'

describe('MAC im Alter', () => {
  it('entspricht bei 40 Jahren dem Referenzwert', () => {
    expect(macForAge(2, 40)).toBeCloseTo(2, 6)
    expect(macFactor(40)).toBeCloseTo(1, 6)
  })
  it('fällt um etwa 6 % je Lebensjahrzehnt', () => {
    expect(macFactor(50) / macFactor(40)).toBeCloseTo(0.94, 2)
    expect(macFactor(80) / macFactor(70)).toBeCloseTo(0.94, 2)
  })
  it('liegt beim 80-Jährigen rund ein Fünftel unter dem Wert des 40-Jährigen', () => {
    expect(macFactor(80)).toBeGreaterThan(0.75)
    expect(macFactor(80)).toBeLessThan(0.82)
  })
  it('ist beim jungen Erwachsenen höher als bei 40 Jahren', () => {
    expect(macFactor(20)).toBeGreaterThan(1)
  })
  it('skaliert linear mit dem Referenz-MAC', () => {
    expect(macForAge(2, 75)).toBeCloseTo(2 * macForAge(1, 75), 6)
  })
})

describe('Altersabhängige Organfunktion', () => {
  it('senkt den arteriellen Sauerstoffpartialdruck mit dem Alter', () => {
    expect(pao2ForAge(30)).toBeGreaterThan(pao2ForAge(80))
    expect(pao2ForAge(80)).toBeGreaterThan(70)
  })
  it('bildet die maximale Herzfrequenz nach der Faustregel ab', () => {
    expect(hrMaxForAge(20)).toBe(200)
    expect(hrMaxForAge(80)).toBe(140)
  })
  it('hält die GFR bis 40 Jahre konstant und senkt sie danach', () => {
    expect(gfrForAge(25)).toBe(120)
    expect(gfrForAge(40)).toBe(120)
    expect(gfrForAge(80)).toBe(80)
  })
  it('gibt für einen 30-Jährigen überall volle Reserve an', () => {
    const r = organReserve(30)
    for (const v of Object.values(r)) expect(v).toBeCloseTo(1, 6)
  })
  it('vermindert jede Reserve beim 80-Jährigen', () => {
    const r = organReserve(80)
    for (const v of Object.values(r)) expect(v).toBeLessThan(1)
  })
  it('trifft die Vitalkapazität stärker als das Körperwasser', () => {
    const r = organReserve(80)
    expect(r.vc).toBeLessThan(r.tbw)
  })
  it('begrenzt den Rückgang der maximalen Sauerstoffaufnahme nach unten', () => {
    expect(organReserve(120).vo2max).toBe(0.3)
  })
  it('nimmt mit jedem Jahrzehnt weiter ab', () => {
    expect(organReserve(70).gfr).toBeLessThan(organReserve(60).gfr)
    expect(organReserve(80).liver).toBeLessThan(organReserve(70).liver)
  })
})

describe('Zerebrale Autoregulation', () => {
  it('hält das Plateau zwischen den Grenzen konstant', () => {
    expect(autoregFlow(80)).toBe(100)
    expect(autoregFlow(120)).toBe(100)
  })
  it('lässt den Fluss unterhalb der unteren Grenze abfallen', () => {
    expect(autoregFlow(40)).toBeLessThan(100)
    expect(autoregFlow(30)).toBeLessThan(autoregFlow(50))
  })
  it('lässt den Fluss oberhalb der oberen Grenze ansteigen', () => {
    expect(autoregFlow(180)).toBeGreaterThan(100)
  })
  it('verschiebt sich bei chronischer Hypertonie nach rechts', () => {
    expect(autoregFlow(70, 90, 170)).toBeLessThan(100)
    expect(autoregFlow(70)).toBe(100)
  })
  it('wird bei sehr niedrigem Druck nicht negativ', () => {
    expect(autoregFlow(0)).toBe(0)
    expect(autoregFlow(10)).toBeGreaterThanOrEqual(0)
  })
})
