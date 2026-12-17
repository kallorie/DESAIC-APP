import { describe, expect, it } from 'vitest'
import {
  METABOLITES,
  agonistEffect,
  CO2_AWAKE,
  co2Response,
  contextSensitiveHalftime,
  CSHT,
  doseRatio,
  equianalgesicDose,
  metaboliteAccumulation,
  metaboliteBurden,
  minuteVentilation,
  morphineEquivalent,
  NON_OPIOIDS,
  nonOpioidById,
  POTENCIES,
  rotationDose,
  steadyStatePaco2,
} from '../widgets/pharm/models/opioids'

describe('CO2-Antwortkurve', () => {
  it('ergibt wach bei 40 mmHg das Ruheatemminutenvolumen von 7,5 l/min', () => {
    expect(minuteVentilation(40, CO2_AWAKE)).toBeCloseTo(7.5, 6)
  })

  it('verdreifacht die Ventilation bei einem Anstieg auf 45 mmHg', () => {
    expect(minuteVentilation(45, CO2_AWAKE)).toBeCloseTo(20, 6)
  })

  it('stellt ohne Opioid einen paCO₂ von 40 mmHg ein', () => {
    expect(steadyStatePaco2(CO2_AWAKE)).toBeCloseTo(40, 5)
  })

  it('flacht unter Opioid ab und verschiebt die Apnoeschwelle nach rechts', () => {
    const r = co2Response({ opioid: 1 })
    expect(r.slope).toBeLessThan(CO2_AWAKE.slope)
    expect(r.threshold).toBeGreaterThan(CO2_AWAKE.threshold)
    expect(r.threshold).toBeCloseTo(50, 5)
  })

  it('hebt den sich einstellenden paCO₂ mit steigender Opioidwirkung monoton an', () => {
    const werte = [0, 0.25, 0.5, 0.75, 1].map((opioid) => steadyStatePaco2(co2Response({ opioid })))
    for (let i = 1; i < werte.length; i++) expect(werte[i]).toBeGreaterThan(werte[i - 1])
  })

  it('senkt den paCO₂ durch einen Schmerzreiz und hebt ihn im Schlaf', () => {
    const basis = steadyStatePaco2(co2Response({ opioid: 0.5 }))
    expect(steadyStatePaco2(co2Response({ opioid: 0.5, pain: true }))).toBeLessThan(basis)
    expect(steadyStatePaco2(co2Response({ opioid: 0.5, asleep: true }))).toBeGreaterThan(basis)
  })

  it('bedeutet unterhalb der Apnoeschwelle Apnoe', () => {
    const r = co2Response({ opioid: 1 })
    expect(minuteVentilation(r.threshold - 5, r)).toBe(0)
  })
})

describe('Kontextsensitive Halbwertszeit', () => {
  it('bleibt bei Remifentanil unabhängig von der Infusionsdauer unter 5 min', () => {
    for (const t of [10, 60, 240, 480, 1200]) expect(contextSensitiveHalftime(CSHT.remifentanil, t)).toBeLessThanOrEqual(5)
  })

  it('steigt bei Fentanyl nach acht Stunden über vier Stunden', () => {
    expect(contextSensitiveHalftime(CSHT.fentanyl, 480)).toBeGreaterThan(240)
  })

  it('ordnet die Substanzen nach acht Stunden Infusion', () => {
    const t = 480
    const remi = contextSensitiveHalftime(CSHT.remifentanil, t)
    const sufenta = contextSensitiveHalftime(CSHT.sufentanil, t)
    const alfenta = contextSensitiveHalftime(CSHT.alfentanil, t)
    const fenta = contextSensitiveHalftime(CSHT.fentanyl, t)
    expect(remi).toBeLessThan(sufenta)
    expect(sufenta).toBeLessThan(alfenta)
    expect(alfenta).toBeLessThan(fenta)
  })

  it('wächst für jede Substanz monoton mit der Infusionsdauer', () => {
    for (const drug of Object.values(CSHT)) {
      let vorher = 0
      for (const t of [10, 30, 60, 120, 240, 480]) {
        const v = contextSensitiveHalftime(drug, t)
        expect(v).toBeGreaterThanOrEqual(vorher)
        vorher = v
      }
    }
  })
})

describe('Äquianalgetische Dosen', () => {
  it('rechnet Morphin i.v. auf oral im Verhältnis 1 zu 3 um', () => {
    expect(equianalgesicDose('morphin-iv', 10, 'morphin-po')).toBeCloseTo(30, 6)
  })

  it('setzt 0,1 mg Fentanyl mit 10 mg Morphin i.v. gleich', () => {
    expect(morphineEquivalent('fentanyl-iv', 0.1)).toBeCloseTo(10, 6)
  })

  it('ergibt für Sufentanil die zehnfache Potenz von Fentanyl', () => {
    expect(equianalgesicDose('fentanyl-iv', 0.1, 'sufentanil-iv')).toBeCloseTo(0.01, 6)
  })

  it('braucht von Piritramid mehr als von Morphin', () => {
    expect(equianalgesicDose('morphin-iv', 10, 'piritramid-iv')).toBeGreaterThan(10)
  })

  it('ist in beide Richtungen umkehrbar', () => {
    const hin = equianalgesicDose('morphin-po', 30, 'hydromorphon-po')
    expect(equianalgesicDose('hydromorphon-po', hin, 'morphin-po')).toBeCloseTo(30, 6)
  })

  it('mindert die Startdosis bei Rotation', () => {
    const equi = equianalgesicDose('morphin-iv', 10, 'hydromorphon-iv')
    expect(rotationDose('morphin-iv', 10, 'hydromorphon-iv', 0.3)).toBeCloseTo(equi * 0.7, 6)
  })

  it('kennt jede Substanz mit positiver Potenz und eindeutiger Id', () => {
    expect(new Set(POTENCIES.map((p) => p.id)).size).toBe(POTENCIES.length)
    for (const p of POTENCIES) expect(p.potency).toBeGreaterThan(0)
  })
})

describe('Dosis-Wirkungs-Kurven', () => {
  it('erreicht am halbmaximalen Punkt die Hälfte des Maximaleffekts', () => {
    expect(agonistEffect(1, { emax: 1, ec50: 1 })).toBeCloseTo(0.5, 6)
  })

  it('begrenzt den Partialagonisten auf seinen Maximaleffekt', () => {
    expect(agonistEffect(1000, { emax: 0.55, ec50: 0.3 })).toBeLessThanOrEqual(0.55)
    expect(agonistEffect(1000, { emax: 0.55, ec50: 0.3 })).toBeGreaterThan(0.5)
  })

  it('verschiebt die Kurve durch einen kompetitiven Antagonisten nach rechts, ohne das Maximum zu senken', () => {
    const ohne = agonistEffect(1, { emax: 1, ec50: 1 })
    const mit = agonistEffect(1, { emax: 1, ec50: 1 }, 9)
    expect(mit).toBeLessThan(ohne)
    expect(agonistEffect(1000, { emax: 1, ec50: 1 }, 9)).toBeGreaterThan(0.95)
    expect(doseRatio(9)).toBe(10)
    expect(agonistEffect(10, { emax: 1, ec50: 1 }, 9)).toBeCloseTo(ohne, 6)
  })
})

describe('Nichtopioidanalgetika', () => {
  it('ordnet ASS der COX-1 und Parecoxib der COX-2 zu', () => {
    expect(nonOpioidById('ass').cox).toBeLessThan(0)
    expect(nonOpioidById('parecoxib').cox).toBeGreaterThan(0.5)
  })

  it('hemmt nur bei ASS die Thrombozyten irreversibel', () => {
    expect(NON_OPIOIDS.filter((n) => n.platelets === 'irreversibel').map((n) => n.id)).toEqual(['ass'])
  })

  it('nennt Metamizol und Paracetamol ohne antiphlogistische Wirkung', () => {
    expect(nonOpioidById('metamizol').antiinflammatory).toBe(false)
    expect(nonOpioidById('paracetamol').antiinflammatory).toBe(false)
  })

  it('führt die Agranulozytose bei Metamizol und die Hepatotoxizität bei Paracetamol', () => {
    expect(nonOpioidById('metamizol').risks.join(' ')).toMatch(/Agranulozytose/)
    expect(nonOpioidById('paracetamol').risks.join(' ')).toMatch(/Hepatotox/)
  })
})

describe('Aktive Metaboliten und Nierenfunktion', () => {
  const byId = (id: string) => {
    const d = METABOLITES.find((m) => m.id === id)
    if (!d) throw new Error(`unbekannt: ${id}`)
    return d
  }

  it('Fentanyl reichert keine wirksamen Metaboliten an', () => {
    expect(metaboliteBurden(byId('fentanyl'), 10)).toBe(0)
    expect(metaboliteAccumulation(byId('fentanyl'), 10)).toBe(1)
  })

  it('Morphin trägt die höchste Metabolitenlast, Piritramid eine geringe', () => {
    const sorted = [...METABOLITES].sort((a, b) => metaboliteBurden(b, 20) - metaboliteBurden(a, 20))
    expect(sorted[0].id).toBe('morphin')
    expect(metaboliteBurden(byId('piritramid'), 20)).toBeLessThan(0.2)
  })

  it('die Last steigt mit fallender Filtrationsrate', () => {
    const morphin = byId('morphin')
    expect(metaboliteBurden(morphin, 20)).toBeGreaterThan(metaboliteBurden(morphin, 90))
    expect(metaboliteBurden(morphin, 20)).toBeGreaterThan(1)
  })

  it('bei normaler Nierenfunktion gibt es keine Anreicherung', () => {
    for (const drug of METABOLITES) expect(metaboliteAccumulation(drug, 90)).toBeCloseTo(1, 5)
  })
})
