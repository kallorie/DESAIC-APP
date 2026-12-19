import { describe, expect, it } from 'vitest'
import {
  AGENT_STATES,
  AWARENESS_RATES,
  BANDS,
  DEPTH_ENDPOINTS,
  EEG_STATES,
  INDEX_CASES,
  NOCICEPTION_MONITORS,
  NOCICEPTION_TARGET,
  alphaPowerForAge,
  burstSuppressionTrace,
  courseWeight,
  dbToUnit,
  expectedCases,
  hill,
  jetRgb,
  nociceptionIndex,
  powerSpectrum,
  rng,
  spectralDensity,
  spindleGate,
  suppressionFromSupply,
  suppressionRatio,
  synthEeg,
} from '../widgets/klinik/models/eeg'

const state = (id: string) => {
  const s = [...EEG_STATES, ...AGENT_STATES].find((x) => x.id === id)
  if (!s) throw new Error(`Zustand ${id} fehlt`)
  return s
}

describe('Dosis-Wirkungs-Kurven der Narkosetiefe', () => {
  it('erreicht bei der halbmaximalen Dosis 50 Prozent', () => {
    expect(hill(1, 1, 8)).toBeCloseTo(0.5, 6)
    expect(hill(0.34, 0.34)).toBeCloseTo(0.5, 6)
  })
  it('ist monoton und bleibt zwischen 0 und 1', () => {
    expect(hill(0, 1)).toBe(0)
    expect(hill(0.5, 1, 8)).toBeLessThan(hill(1.5, 1, 8))
    expect(hill(5, 1, 8)).toBeLessThan(1)
    expect(hill(5, 1, 8)).toBeGreaterThan(0.99)
  })
  it('ordnet die Endpunkte in der klinischen Reihenfolge', () => {
    const macs = DEPTH_ENDPOINTS.map((e) => e.mac50)
    expect(macs).toEqual([...macs].sort((a, b) => a - b))
    expect(DEPTH_ENDPOINTS[0].mac50).toBeCloseTo(0.34, 2)
  })
  it('trennt Bewusstlosigkeit von Immobilität: bei 0,5 MAC wach kaum, Bewegung häufig', () => {
    const awake = DEPTH_ENDPOINTS[0]
    const immo = DEPTH_ENDPOINTS[1]
    expect(hill(0.5, awake.mac50, awake.gamma)).toBeGreaterThan(0.95)
    expect(hill(0.5, immo.mac50, immo.gamma)).toBeLessThan(0.01)
  })
})

describe('Synthetisches EEG', () => {
  it('liefert mit gleichem Startwert dieselbe Folge', () => {
    const a = rng(42)
    const b = rng(42)
    expect([a(), a(), a()]).toEqual([b(), b(), b()])
  })
  it('gibt die erwartete Zahl von Abtastwerten', () => {
    expect(synthEeg(state('wach'), 10, 100).length).toBe(1000)
  })
  it('bildet die Amplituden der Zustände ab: Narkose viel größer als wach', () => {
    const rms = (xs: number[]) => Math.sqrt(xs.reduce((s, x) => s + x * x, 0) / xs.length)
    const wach = rms(synthEeg(state('wach'), 10, 100, 3))
    const narkose = rms(synthEeg(state('narkose'), 10, 100, 3))
    expect(wach).toBeGreaterThan(1.5)
    expect(wach).toBeLessThan(12)
    expect(narkose / wach).toBeGreaterThan(3)
  })
  it('lässt Spindeln nur in Schüben zu', () => {
    expect(spindleGate(0.75)).toBeCloseTo(1, 2)
    expect(spindleGate(3)).toBe(0)
    expect(spindleGate(6.75)).toBeCloseTo(1, 2)
  })
})

describe('Spektrum', () => {
  it('findet bei der Propofol-Narkose ein Maximum im Alphaband', () => {
    const s = powerSpectrum(synthEeg(state('narkose'), 20, 100, 11), 100, 40)
    const peak = s.filter((p) => p.f >= 7 && p.f <= 13).reduce((m, p) => (p.db > m.db ? p : m))
    const beta = s.filter((p) => p.f >= 15 && p.f <= 25).reduce((m, p) => (p.db > m.db ? p : m))
    expect(peak.db).toBeGreaterThan(beta.db + 6)
  })
  it('zeigt im Wachzustand mehr Leistung über 13 Hz als in der Narkose', () => {
    // Summe der linearen Leistung, weil Dezibel einzelner Stützstellen nicht addierbar sind
    const fast = (id: string) =>
      powerSpectrum(synthEeg(state(id), 20, 100, 5), 100, 40)
        .filter((p) => p.f >= 13)
        .reduce((s, p) => s + 10 ** (p.db / 10), 0)
    expect(fast('wach')).toBeGreaterThan(2 * fast('narkose'))
  })
  it('bildet mit der glatten Leistungsdichte dieselbe Rangfolge: Theta nur bei 1 MAC Sevofluran', () => {
    const sub = spectralDensity(state('sevo-sub'), 6)
    const mac = spectralDensity(state('sevo-mac'), 6)
    expect(mac).toBeGreaterThan(sub + 3)
  })
  it('gibt bei Ketamin im Gammaband mehr Leistung als bei Propofol', () => {
    expect(spectralDensity(state('ketamin'), 30)).toBeGreaterThan(spectralDensity(state('propofol'), 30) + 6)
  })
  it('deckt mit den Bändern den Bereich bis 45 Hz lückenlos ab', () => {
    expect(BANDS[0].from).toBeCloseTo(0.1, 6)
    expect(BANDS[BANDS.length - 1].to).toBe(45)
  })
})

describe('Verlauf des Beispielfalls', () => {
  it('ist wach, steigt an, hält und fällt wieder ab', () => {
    expect(courseWeight(1)).toBe(0)
    expect(courseWeight(2.5)).toBeCloseTo(0.5, 6)
    expect(courseWeight(6)).toBe(1)
    expect(courseWeight(10.25)).toBeCloseTo(0.5, 6)
    expect(courseWeight(11.5)).toBe(0)
  })
})

describe('Farbskala des Spektrogramms', () => {
  it('beginnt dunkelblau, ist in der Mitte grün und endet dunkelrot', () => {
    expect(jetRgb(0)).toEqual([0, 0, 128])
    expect(jetRgb(0.5)).toEqual([128, 255, 128])
    expect(jetRgb(1)).toEqual([128, 0, 0])
  })
  it('durchläuft Cyan und Gelb', () => {
    expect(jetRgb(0.375)).toEqual([0, 255, 255])
    expect(jetRgb(0.625)).toEqual([255, 255, 0])
  })
  it('steigt im Rotanteil monoton bis drei Viertel', () => {
    const reds = [0.5, 0.6, 0.7, 0.75].map((t) => jetRgb(t)[0])
    expect(reds).toEqual([...reds].sort((a, b) => a - b))
  })
  it('bleibt außerhalb von 0 bis 1 an den Enden', () => {
    expect(jetRgb(-2)).toEqual(jetRgb(0))
    expect(jetRgb(5)).toEqual(jetRgb(1))
  })
  it('normiert Dezibelwerte auf die Skala', () => {
    expect(dbToUnit(14, 14, 34)).toBe(0)
    expect(dbToUnit(24, 14, 34)).toBeCloseTo(0.5, 6)
    expect(dbToUnit(40, 14, 34)).toBe(1)
    expect(dbToUnit(0, 14, 34)).toBe(0)
  })
})

describe('Burst Suppression', () => {
  it('misst den eingestellten Suppressionsanteil wieder', () => {
    const t = burstSuppressionTrace(state('narkose'), 0.5, 40, 100, 7)
    expect(suppressionRatio(t, 100)).toBeGreaterThan(0.35)
    expect(suppressionRatio(t, 100)).toBeLessThan(0.65)
  })
  it('findet ohne Suppression keine stillen Fenster', () => {
    expect(suppressionRatio(burstSuppressionTrace(state('narkose'), 0, 20, 100, 7), 100)).toBe(0)
  })
  it('verlängert die Stille mit steigendem Anteil', () => {
    const low = suppressionRatio(burstSuppressionTrace(state('narkose'), 0.3, 40, 100, 7), 100)
    const high = suppressionRatio(burstSuppressionTrace(state('narkose'), 0.8, 40, 100, 7), 100)
    expect(high).toBeGreaterThan(low + 0.3)
  })
  it('setzt im Stoffwechselmodell erst unterhalb der Schwelle ein', () => {
    expect(suppressionFromSupply(0.8)).toBe(0)
    expect(suppressionFromSupply(0.6)).toBe(0)
    expect(suppressionFromSupply(0.3)).toBeCloseTo(0.5, 6)
    expect(suppressionFromSupply(0)).toBe(1)
  })
})

describe('Indexmonitore', () => {
  it('nennt für jeden Fall Wert, Zustand und Folge', () => {
    expect(INDEX_CASES.length).toBeGreaterThanOrEqual(6)
    for (const c of INDEX_CASES) {
      expect(c.index).toBeGreaterThan(0)
      expect(c.index).toBeLessThanOrEqual(100)
      expect(c.state.length).toBeGreaterThan(10)
      expect(c.risk.length).toBeGreaterThan(10)
    }
  })
  it('hebt Ketamin und Lachgas über den Zielbereich und Dexmedetomidin darunter', () => {
    const at = (id: string) => INDEX_CASES.find((c) => c.id === id)!.index
    expect(at('ketamin')).toBeGreaterThan(60)
    expect(at('lachgas')).toBeGreaterThan(60)
    expect(at('dexmedetomidin')).toBeLessThan(40)
  })
})

describe('Alpha-Leistung und Alter', () => {
  it('fehlt beim Neugeborenen und erscheint im ersten Lebensjahr', () => {
    expect(alphaPowerForAge(0.2)).toBe(0)
    expect(alphaPowerForAge(1)).toBeGreaterThan(0)
  })
  it('erreicht im Schulkindalter das Maximum', () => {
    expect(alphaPowerForAge(7)).toBeCloseTo(1, 6)
    expect(alphaPowerForAge(7)).toBeGreaterThan(alphaPowerForAge(40))
  })
  it('fällt im Erwachsenenalter weiter ab, ohne null zu werden', () => {
    expect(alphaPowerForAge(80)).toBeLessThan(alphaPowerForAge(40))
    expect(alphaPowerForAge(90)).toBeGreaterThan(0)
    expect(alphaPowerForAge(90)).toBeLessThan(0.2)
  })
})

describe('Awareness', () => {
  it('führt die Häufigkeiten des Audits', () => {
    const at = (id: string) => AWARENESS_RATES.find((r) => r.id === id)!.oneIn
    expect(at('gesamt')).toBe(19600)
    expect(at('nmba')).toBeLessThan(at('ohne'))
    expect(at('sectio')).toBeLessThan(at('nmba'))
  })
  it('rechnet die erwartete Zahl an Fällen aus', () => {
    expect(expectedCases(19600, 19600)).toBeCloseTo(1, 6)
    expect(expectedCases(20000, 670)).toBeCloseTo(29.85, 1)
    expect(expectedCases(0, 8200)).toBe(0)
  })
})

describe('Messung der Nozizeption', () => {
  it('beschreibt jeden Monitor vollständig', () => {
    expect(NOCICEPTION_MONITORS).toHaveLength(4)
    for (const m of NOCICEPTION_MONITORS) {
      expect(m.label.length).toBeGreaterThan(3)
      expect(m.signal.length).toBeGreaterThan(10)
      expect(m.range.length).toBeGreaterThan(3)
      expect(m.stoerung.length).toBeGreaterThan(10)
    }
    const ids = NOCICEPTION_MONITORS.map((m) => m.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('steigt mit der Reizstärke und fällt mit der Opioidwirkung', () => {
    expect(nociceptionIndex(1, 0.5)).toBeGreaterThan(nociceptionIndex(0.5, 0.5))
    expect(nociceptionIndex(1, 1)).toBeLessThan(nociceptionIndex(1, 0.5))
  })

  it('liegt bei ausgeglichener Bilanz in der Mitte', () => {
    expect(nociceptionIndex(0.6, 0.6)).toBeCloseTo(50, 6)
  })

  it('bleibt zwischen 0 und 100', () => {
    expect(nociceptionIndex(0, 2)).toBeGreaterThan(0)
    expect(nociceptionIndex(2, 0)).toBeLessThan(100)
  })

  it('erreicht denselben Wert aus verschiedenen Kombinationen', () => {
    expect(nociceptionIndex(0.9, 0.7)).toBeCloseTo(nociceptionIndex(0.5, 0.3), 6)
  })

  it('setzt einen sinnvollen Zielkorridor', () => {
    expect(NOCICEPTION_TARGET.low).toBeLessThan(NOCICEPTION_TARGET.high)
    expect(NOCICEPTION_TARGET.low).toBeGreaterThan(0)
    expect(NOCICEPTION_TARGET.high).toBeLessThan(100)
  })
})
