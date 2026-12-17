import { describe, expect, it } from 'vitest'
import {
  ALDRETE_5,
  ALDRETE_EXT,
  bromageReady,
  DISCHARGE_SCORES,
  koivurantaRisk,
  PACU_OPIOIDS,
  PADSS,
  peakTime,
  pressureDeviation,
  pressureState,
  scoreMax,
  scoreReady,
  scoreTotal,
  stacksDoses,
  titrationCourse,
} from '../widgets/klinik/models/pacu'

describe('Koivuranta-Score', () => {
  it('bildet die Inzidenzen für 0–5 Faktoren ab', () => {
    expect([0, 1, 2, 3, 4, 5].map(koivurantaRisk)).toEqual([18, 20, 40, 55, 75, 90])
  })
  it('begrenzt Werte außerhalb des Bereichs', () => {
    expect(koivurantaRisk(-2)).toBe(18)
    expect(koivurantaRisk(9)).toBe(90)
  })
})

describe('Blutdruckabweichung', () => {
  it('rechnet die prozentuale Abweichung', () => {
    expect(pressureDeviation(100, 75)).toBe(-25)
    expect(pressureDeviation(80, 100)).toBe(25)
    expect(pressureDeviation(0, 50)).toBe(0)
  })
  it('wertet mehr als 20 % Abweichung als therapiebedürftig', () => {
    expect(pressureState(100, 79)).toBe('Hypotension')
    expect(pressureState(100, 80)).toBe('im Zielbereich')
    expect(pressureState(100, 121)).toBe('Hypertension')
  })
})

describe('Verlegungs- und Entlassungsscores', () => {
  it('hat drei Stufen je Kategorie', () => {
    for (const s of DISCHARGE_SCORES) for (const i of s.items) expect(i.levels).toHaveLength(3)
  })
  it('kennt die Maximalwerte', () => {
    expect(scoreMax(ALDRETE_5)).toBe(10)
    expect(scoreMax(ALDRETE_EXT)).toBe(14)
    expect(scoreMax(PADSS)).toBe(10)
  })
  it('verlangt beim Aldrete-Score mindestens 9 Punkte ohne Null', () => {
    expect(scoreReady(ALDRETE_5, [2, 2, 2, 2, 1])).toBe(true)
    expect(scoreReady(ALDRETE_5, [2, 2, 2, 1, 1])).toBe(false)
    expect(scoreReady(ALDRETE_5, [2, 2, 2, 2, 0])).toBe(false)
  })
  it('verlangt beim erweiterten Score 12 Punkte ohne Null', () => {
    expect(scoreReady(ALDRETE_EXT, [2, 2, 2, 2, 2, 1, 1])).toBe(true)
    expect(scoreReady(ALDRETE_EXT, [2, 2, 2, 2, 2, 2, 0])).toBe(false)
    expect(scoreReady(ALDRETE_EXT, [2, 2, 2, 2, 1, 1, 1])).toBe(false)
  })
  it('lässt beim PADSS eine Null zu, wenn 9 Punkte erreicht sind', () => {
    expect(scoreReady(PADSS, [2, 2, 2, 2, 1])).toBe(true)
    expect(scoreReady(PADSS, [2, 2, 2, 1, 1])).toBe(false)
  })
  it('prüft die Zahl der Werte', () => {
    expect(scoreReady(PADSS, [2, 2, 2, 2])).toBe(false)
    expect(scoreTotal([1, 2, 0])).toBe(3)
  })
})

describe('Bromage-Score', () => {
  it('erlaubt die Verlegung erst unter Bromage II', () => {
    expect(bromageReady(0)).toBe(true)
    expect(bromageReady(1)).toBe(true)
    expect(bromageReady(2)).toBe(false)
    expect(bromageReady(3)).toBe(false)
  })
})

describe('Titration von Opioiden', () => {
  const piritramid = PACU_OPIOIDS[0]

  it('das Wirkmaximum liegt für Piritramid bei etwa einer Viertelstunde', () => {
    expect(peakTime(piritramid)).toBeGreaterThan(12)
    expect(peakTime(piritramid)).toBeLessThan(16)
  })

  it('Fentanyl flutet deutlich schneller an als Morphin', () => {
    const [, morphin, fentanyl] = PACU_OPIOIDS
    expect(peakTime(fentanyl)).toBeLessThan(peakTime(morphin) / 2)
  })

  it('Nachinjektion vor dem Wirkmaximum staffelt die Wirkung', () => {
    expect(stacksDoses(piritramid, 5)).toBe(true)
    expect(stacksDoses(piritramid, 20)).toBe(false)
    const früh = Math.max(...titrationCourse(piritramid, 3, 5, 3))
    const spät = Math.max(...titrationCourse(piritramid, 3, 20, 3))
    expect(früh).toBeGreaterThan(spät)
  })

  it('ein einzelner Bolus steigt an und fällt wieder ab', () => {
    const course = titrationCourse(piritramid, 3, 10, 1)
    const peakIndex = course.indexOf(Math.max(...course))
    expect(peakIndex).toBeGreaterThan(5)
    expect(course[60]).toBeLessThan(course[peakIndex])
  })
})
