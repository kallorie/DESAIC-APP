import { describe, expect, it } from 'vitest'
import {
  EPIDURAL_PROCEDURES,
  PAED_ANALGESICS,
  PCA_LEVELS,
  SEGMENTS,
  coversSegments,
  epiduralSpread,
  needsTreatment,
  paedDose,
  painResponse,
  simulatePca,
} from '../widgets/klinik/models/akutschmerz'

describe('Akutschmerz-Modelle', () => {
  it('Sensibilisierung senkt die Schwelle und verstärkt die Antwort', () => {
    expect(painResponse(3, 'normal')).toBe(0)
    expect(painResponse(3, 'zentral')).toBeGreaterThan(0)
    expect(painResponse(6, 'peripher')).toBeGreaterThan(painResponse(6, 'normal'))
  })
  it('Interventionsgrenzen in Ruhe und unter Belastung', () => {
    expect(needsTreatment(4, false)).toBe(true)
    expect(needsTreatment(4, true)).toBe(false)
    expect(needsTreatment(6, true)).toBe(true)
  })
  it('PCA ohne Basalrate bleibt unter der Sedierungsschwelle', () => {
    const r = simulatePca({ bolus: 2, lockout: 10, basal: 0, loading: 7.5 })
    expect(r.boluses).toBeGreaterThan(0)
    expect(r.max).toBeLessThan(PCA_LEVELS.sedation)
  })
  it('Eine hohe Basalrate führt über die Sedierungsschwelle hinaus', () => {
    const r = simulatePca({ bolus: 2, lockout: 10, basal: 4, loading: 7.5 })
    expect(r.max).toBeGreaterThan(PCA_LEVELS.sedation)
  })
})

describe('Segmentale Periduralanalgesie', () => {
  it('bildet 22 Segmente von T1 bis S5 ab', () => {
    expect(SEGMENTS).toHaveLength(22)
    expect(SEGMENTS[0]).toBe('T1')
    expect(SEGMENTS[21]).toBe('S5')
  })

  it('breitet sich mit dem Volumen symmetrisch um die Punktionshöhe aus', () => {
    const klein = epiduralSpread(7, 5)
    const gross = epiduralSpread(7, 15)
    expect(gross[1] - gross[0]).toBeGreaterThan(klein[1] - klein[0])
    expect(klein[0]).toBeLessThanOrEqual(7)
    expect(klein[1]).toBeGreaterThanOrEqual(7)
  })

  it('deckt bei empfohlener Höhe und ausreichendem Volumen das benötigte Band ab', () => {
    for (const p of EPIDURAL_PROCEDURES) {
      expect(coversSegments(epiduralSpread(p.insertion, 16), p.need)).toBe(true)
      expect(coversSegments(epiduralSpread(p.insertion, 3), p.need)).toBe(false)
    }
  })

  it('erreicht die thorakalen Segmente von lumbal nur mit großem Volumen', () => {
    const thorakotomie = EPIDURAL_PROCEDURES[0]
    expect(coversSegments(epiduralSpread(15, 12), thorakotomie.need)).toBe(false)
  })
})

describe('Analgetikadosierung im Kindesalter', () => {
  it('rechnet Einzel- und Tagesdosis aus dem Körpergewicht', () => {
    const paracetamol = PAED_ANALGESICS.find((d) => d.id === 'paracetamol')!
    const d = paedDose(paracetamol, 20)
    expect(d.single).toBeCloseTo(300)
    expect(d.daily).toBeCloseTo(1200)
    expect(d.maxDaily).toBeCloseTo(1200)
  })

  it('begrenzt bei großen Kindern auf die absolute Tageshöchstdosis', () => {
    const ibuprofen = PAED_ANALGESICS.find((d) => d.id === 'ibuprofen')!
    const d = paedDose(ibuprofen, 90)
    expect(d.capped).toBe(true)
    expect(d.maxDaily).toBe(2400)
    expect(d.daily).toBeLessThanOrEqual(2400)
  })

  it('dosiert Opioide um mehr als das Hundertfache niedriger als Nichtopioide', () => {
    const morphin = paedDose(PAED_ANALGESICS.find((d) => d.id === 'morphin')!, 20)
    const metamizol = paedDose(PAED_ANALGESICS.find((d) => d.id === 'metamizol')!, 20)
    expect(morphin.single).toBeCloseTo(1)
    expect(metamizol.single / morphin.single).toBeGreaterThan(100)
  })
})
