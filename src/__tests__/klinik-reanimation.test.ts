import { describe, expect, it } from 'vitest'
import {
  arrestTimeline,
  cppSeries,
  cumulativeAdrenaline,
  etco2Trend,
  RESTERNOTOMY_TARGET,
  rhythmSample,
  STACKED_SHOCKS,
  survivalAfterDelay,
  thoracotomyIndication,
  TRAUMA_CAUSES,
} from '../widgets/klinik/models/rea'

describe('Reanimation', () => {
  it('Überleben sinkt ohne Wiederbelebung schneller als mit', () => {
    expect(survivalAfterDelay(0, false)).toBeCloseTo(0.7)
    expect(survivalAfterDelay(5, false)).toBeLessThan(survivalAfterDelay(5, true))
    expect(survivalAfterDelay(10, false)).toBeLessThan(0.25)
  })
  it('kontinuierliche Kompression erreicht das Plateau', () => {
    const r = cppSeries(0)
    expect(r.fraction).toBeCloseTo(1, 1)
    expect(r.samples[r.samples.length - 1].cpp).toBeGreaterThan(24)
  })
  it('längere Pausen senken Druck und Kompressionsanteil', () => {
    const short = cppSeries(5)
    const long = cppSeries(15)
    expect(long.mean).toBeLessThan(short.mean)
    expect(long.fraction).toBeLessThan(short.fraction)
    expect(short.fraction).toBeGreaterThan(0.7)
  })
  it('Adrenalin bei Kammerflimmern erst nach dem dritten Schock', () => {
    const tl = arrestTimeline('defibrillierbar')
    expect(tl[0].drugs).toEqual([])
    expect(tl[2].drugs).toContain('Adrenalin 1 mg')
    expect(tl[2].drugs).toContain('Amiodaron 300 mg')
    expect(tl[4].drugs).toContain('Amiodaron 150 mg')
    expect(tl[3].drugs).toEqual([])
  })
  it('Adrenalin bei nicht defibrillierbarem Rhythmus sofort', () => {
    const tl = arrestTimeline('nicht defibrillierbar')
    expect(tl[0].drugs).toEqual(['Adrenalin 1 mg'])
    expect(tl.every((e) => !e.shock)).toBe(true)
    expect(cumulativeAdrenaline('nicht defibrillierbar', 6)).toBe(3)
    expect(cumulativeAdrenaline('defibrillierbar', 6)).toBe(2)
  })
  it('Rhythmusstreifen sind beschränkt', () => {
    for (const k of ['vf', 'vt', 'asystolie', 'pea'] as const) {
      for (let t = 0; t < 4; t += 0.01) expect(Math.abs(rhythmSample(k, t))).toBeLessThan(1.5)
    }
    expect(Math.abs(rhythmSample('asystolie', 1))).toBeLessThan(0.05)
  })
  it('ETCO₂ steigt nach ROSC deutlich an', () => {
    expect(etco2Trend(100, 120)).toBeLessThan(30)
    expect(etco2Trend(160, 120)).toBeGreaterThan(35)
  })
})

describe('thoracotomyIndication', () => {
  it('gibt dem penetrierenden Thoraxtrauma das längere Zeitfenster', () => {
    expect(thoracotomyIndication({ mechanism: 'penetrierend-thorakal', downtime: 5, signsOfLife: true }).limit).toBe(15)
    expect(thoracotomyIndication({ mechanism: 'stumpf', downtime: 5, signsOfLife: true }).limit).toBe(10)
  })

  it('hält die Thorakotomie beim penetrierenden Thoraxtrauma im Fenster für indiziert', () => {
    const r = thoracotomyIndication({ mechanism: 'penetrierend-thorakal', downtime: 12, signsOfLife: false })
    expect(r.verdict).toBe('indiziert')
    expect(r.indicated).toBe(true)
  })

  it('hält sie jenseits des Fensters für aussichtslos', () => {
    const r = thoracotomyIndication({ mechanism: 'penetrierend-thorakal', downtime: 16, signsOfLife: true })
    expect(r.verdict).toBe('aussichtslos')
    expect(r.indicated).toBe(false)
  })

  it('erwägt sie beim stumpfen Trauma nur mit Lebenszeichen', () => {
    expect(thoracotomyIndication({ mechanism: 'stumpf', downtime: 5, signsOfLife: true }).verdict).toBe('erwägen')
    expect(thoracotomyIndication({ mechanism: 'stumpf', downtime: 5, signsOfLife: false }).verdict).toBe('aussichtslos')
  })

  it('nennt die vier Ursachen nach HOTT mit den Anfangsbuchstaben', () => {
    expect(TRAUMA_CAUSES.map((c) => c.letter).join('')).toBe('HOTT')
    expect(new Set(TRAUMA_CAUSES.map((c) => c.id)).size).toBe(4)
  })

  it('nennt für den Spannungspneumothorax die Thorakostomie', () => {
    const t = TRAUMA_CAUSES.find((c) => c.id === 'spannungspneumothorax')!
    expect(t.action).toMatch(/Thorakostomie/)
  })

  it('hält die Zeitziele nach Herzchirurgie fest', () => {
    expect(RESTERNOTOMY_TARGET).toBe(5)
    expect(STACKED_SHOCKS).toBe(3)
  })
})
