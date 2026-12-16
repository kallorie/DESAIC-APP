import { describe, expect, it } from 'vitest'
import { apfelCount, apfelRisk, prednisoloneEquivalent, prophylaxisCoverage, stressDose } from '../widgets/pharm/models/weitere'

describe('apfelCount', () => {
  it('zählt keine Faktoren', () => {
    expect(apfelCount({ weiblich: false, nichtraucher: false, ponvAnamnese: false, postopOpioide: false })).toBe(0)
  })

  it('zählt alle vier Faktoren', () => {
    expect(apfelCount({ weiblich: true, nichtraucher: true, ponvAnamnese: true, postopOpioide: true })).toBe(4)
  })

  it('zählt eine Teilmenge', () => {
    expect(apfelCount({ weiblich: true, nichtraucher: false, ponvAnamnese: true, postopOpioide: false })).toBe(2)
  })
})

describe('apfelRisk', () => {
  it('steigt mit der Anzahl der Faktoren', () => {
    expect(apfelRisk(0)).toBe(10)
    expect(apfelRisk(4)).toBe(79)
    for (let n = 1; n <= 4; n++) expect(apfelRisk(n)).toBeGreaterThan(apfelRisk(n - 1))
  })

  it('begrenzt Werte außerhalb von 0 bis 4', () => {
    expect(apfelRisk(-1)).toBe(10)
    expect(apfelRisk(7)).toBe(79)
  })
})

describe('prophylaxisCoverage', () => {
  it('ist im Fenster 0 bis 60 Minuten vor Schnitt maximal', () => {
    expect(prophylaxisCoverage(45)).toBe(100)
    expect(prophylaxisCoverage(60)).toBe(100)
  })

  it('ist bei Gabe nach dem Schnitt unzureichend', () => {
    expect(prophylaxisCoverage(-30)).toBeLessThan(prophylaxisCoverage(30))
    expect(prophylaxisCoverage(-60)).toBe(0)
  })

  it('fällt bei zu früher Gabe wieder ab', () => {
    expect(prophylaxisCoverage(120)).toBeLessThan(100)
    expect(prophylaxisCoverage(180)).toBeLessThan(prophylaxisCoverage(120))
  })

  it('bleibt zwischen 0 und 100', () => {
    for (let t = -90; t <= 240; t += 15) {
      const c = prophylaxisCoverage(t)
      expect(c).toBeGreaterThanOrEqual(0)
      expect(c).toBeLessThanOrEqual(100)
    }
  })
})

describe('Glukokortikoide', () => {
  it('rechnet in Prednisolonäquivalent um', () => {
    expect(prednisoloneEquivalent('hc', 20)).toBeCloseTo(5)
    expect(prednisoloneEquivalent('dexa', 1.5)).toBeCloseTo(10)
    expect(prednisoloneEquivalent('mp', 8)).toBeCloseTo(10)
  })
  it('empfiehlt Stressdosis nur bei möglicher Achsensuppression', () => {
    expect(stressDose(4, 52, 'groß').suppressed).toBe(false)
    expect(stressDose(10, 2, 'groß').suppressed).toBe(false)
    expect(stressDose(10, 12, 'groß').plan).toContain('200 mg/24 h')
    expect(stressDose(10, 12, 'klein').plan).toContain('verdoppeln')
  })
})
