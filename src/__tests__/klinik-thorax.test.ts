import { describe, expect, it } from 'vitest'
import {
  airwayFireRisk,
  conduitPerfusion,
  DLT_POSITIONS,
  ESOPHAGECTOMY_APPROACHES,
  FIRE_STEPS,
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

describe('airwayFireRisk', () => {
  it('stuft die sichere Konstellation als gering ein', () => {
    const r = airwayFireRisk(0.25, false, true, true)
    expect(r.band).toBe('gering')
    expect(r.score).toBeLessThan(3)
  })

  it('stuft hohen Sauerstoff mit Lachgas und Zündquelle als hoch ein', () => {
    const r = airwayFireRisk(0.6, true, true, false)
    expect(r.band).toBe('hoch')
    expect(r.advice).toMatch(/FiO₂/)
  })

  it('senkt das Risiko, wenn der FiO₂ unter 0,3 fällt', () => {
    const hoch = airwayFireRisk(0.6, false, true, true)
    const niedrig = airwayFireRisk(0.25, false, true, true)
    expect(niedrig.score).toBeLessThan(hoch.score)
  })

  it('bestraft den nicht laserfesten Tubus nur bei aktiver Zündquelle', () => {
    expect(airwayFireRisk(0.25, false, false, false).score).toBe(airwayFireRisk(0.25, false, false, true).score)
    expect(airwayFireRisk(0.25, false, true, false).score).toBeGreaterThan(airwayFireRisk(0.25, false, true, true).score)
  })

  it('nennt vier Schritte für den Brandfall, beginnend mit der Gastrennung', () => {
    expect(FIRE_STEPS).toHaveLength(4)
    expect(FIRE_STEPS[0]).toMatch(/Gase/)
  })
})

describe('ESOPHAGECTOMY_APPROACHES', () => {
  it('beschreibt vier Zugangswege mit eindeutigen Kennungen', () => {
    expect(ESOPHAGECTOMY_APPROACHES).toHaveLength(4)
    expect(new Set(ESOPHAGECTOMY_APPROACHES.map((a) => a.id)).size).toBe(4)
  })

  it('verzichtet beim transhiatalen Zugang auf die Einlungenventilation', () => {
    const t = ESOPHAGECTOMY_APPROACHES.find((a) => a.id === 'transhiatal')!
    expect(t.anaesthesia).toMatch(/keine Einlungenventilation/)
  })

  it('nennt beim Zugang über den Hals die Rekurrensparese', () => {
    const m = ESOPHAGECTOMY_APPROACHES.find((a) => a.id === 'mckeown')!
    expect(m.risk).toMatch(/Rekurrens/)
  })
})

describe('conduitPerfusion', () => {
  it('bewertet Mitteldruck 70, wenig Noradrenalin und ausgeglichene Bilanz als gut', () => {
    const r = conduitPerfusion({ map: 80, noradrenaline: 0.05, balance: 1.5 })
    expect(r.band).toBe('gut')
    expect(r.perfusion).toBeGreaterThan(0.8)
  })

  it('verschlechtert die Durchblutung bei hoher Vasopressordosis trotz gutem Druck', () => {
    const niedrig = conduitPerfusion({ map: 80, noradrenaline: 0.05, balance: 1.5 })
    const hoch = conduitPerfusion({ map: 80, noradrenaline: 0.5, balance: 1.5 })
    expect(hoch.perfusion).toBeLessThan(niedrig.perfusion)
    expect(hoch.vasoconstriction).toBeLessThan(niedrig.vasoconstriction)
  })

  it('verschlechtert die Durchblutung bei positiver Bilanz über zwei Litern', () => {
    expect(conduitPerfusion({ map: 80, noradrenaline: 0.05, balance: 2 }).oedema).toBe(1)
    expect(conduitPerfusion({ map: 80, noradrenaline: 0.05, balance: 6 }).oedema).toBeLessThan(1)
  })

  it('stuft den niedrigen Mitteldruck als gefährdet ein', () => {
    expect(conduitPerfusion({ map: 55, noradrenaline: 0.05, balance: 1.5 }).band).toBe('gefährdet')
  })

  it('hält alle Teilfaktoren zwischen null und eins', () => {
    for (const map of [40, 55, 70, 95]) {
      for (const nor of [0, 0.2, 0.6, 1]) {
        for (const bal of [0, 3, 8]) {
          const r = conduitPerfusion({ map, noradrenaline: nor, balance: bal })
          for (const v of [r.pressure, r.vasoconstriction, r.oedema, r.perfusion]) {
            expect(v).toBeGreaterThanOrEqual(0)
            expect(v).toBeLessThanOrEqual(1)
          }
        }
      }
    }
  })
})
