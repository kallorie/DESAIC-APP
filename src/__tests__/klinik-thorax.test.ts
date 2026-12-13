import { describe, expect, it } from 'vitest'
import {
  DLT_POSITIONS,
  isolationWorks,
  ppo,
  RESECTIONS,
  resectionRisk,
  shuntFraction,
  shuntPaO2,
  TOTAL_SEGMENTS,
  upperLungFlow,
} from '../widgets/klinik/models/thorax'

describe('Postoperative Lungenfunktion', () => {
  it('zählt 19 Segmente', () => {
    const pn = RESECTIONS.filter((r) => r.id.startsWith('pn-')).reduce((a, r) => a + r.segments, 0)
    expect(pn).toBe(TOTAL_SEGMENTS)
  })
  it('rechnet ppo nach Segmenten', () => {
    expect(ppo(80, 5)).toBe(59)
    expect(ppo(100, 0)).toBe(100)
    expect(ppo(60, 19)).toBe(0)
    expect(ppo(60, 30)).toBe(0)
  })
  it('stuft das Risiko ein', () => {
    expect(resectionRisk(65, 70)).toBe('gering')
    expect(resectionRisk(55, 70)).toBe('mittel')
    expect(resectionRisk(29, 70)).toBe('hoch')
    expect(resectionRisk(70, 25)).toBe('hoch')
  })
})

describe('Einlungenventilation', () => {
  it('verteilt die Durchblutung nach Seite und HPV', () => {
    expect(upperLungFlow('links', 0)).toBe(35)
    expect(upperLungFlow('rechts', 0)).toBe(45)
    expect(upperLungFlow('links', 0.5)).toBeCloseTo(17.5)
    expect(shuntFraction('rechts', 0.5)).toBeGreaterThan(shuntFraction('links', 0.5))
  })
  it('senkt den paO2 mit steigendem Shunt', () => {
    const a = shuntPaO2(10, 1)
    const b = shuntPaO2(25, 1)
    const c = shuntPaO2(40, 1)
    expect(a).toBeGreaterThan(b)
    expect(b).toBeGreaterThan(c)
    expect(c).toBeLessThan(80)
    expect(a).toBeGreaterThan(300)
  })
  it('profitiert bei großem Shunt kaum von höherer FiO2', () => {
    const gainSmall = shuntPaO2(10, 1) - shuntPaO2(10, 0.5)
    const gainLarge = shuntPaO2(40, 1) - shuntPaO2(40, 0.5)
    expect(gainSmall).toBeGreaterThan(gainLarge)
  })
})

describe('Doppellumentubus', () => {
  it('erlaubt die Seitentrennung nur in korrekter Lage', () => {
    expect(DLT_POSITIONS.filter(isolationWorks).map((p) => p.id)).toEqual(['korrekt'])
  })
})

describe('Seitenlage', () => {
  it('verschiebt die Ventilation nach oben, die Perfusion nicht', async () => {
    const { LATERAL_STATES } = await import('../widgets/klinik/models/thorax')
    const wach = LATERAL_STATES.find((s) => s.id === 'wach')!
    const offen = LATERAL_STATES.find((s) => s.id === 'offen')!
    expect(offen.upperV).toBeGreaterThan(wach.upperV)
    expect(offen.upperQ).toBe(wach.upperQ)
    expect(LATERAL_STATES.find((s) => s.id === 'elv')!.upperV).toBe(0)
  })
})
