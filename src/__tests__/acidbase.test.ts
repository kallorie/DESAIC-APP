import { ALKALOSIS_CAUSES, alkalosisType, chlorideDeficit, expectedPaco2Alkalosis } from '../widgets/physio/models/acidbase'
import { describe, expect, it } from 'vitest'
import {
  anionGap,
  baseExcess,
  bicarbonate,
  bicarbonateDeficit,
  correctedAnionGap,
  correctedChloride,
  deltaRatio,
  expectedCompensation,
  expectedCompensationSbe,
  imidazolePk,
  lactateSteadyState,
  paco2AtTemp,
  pao2AtTemp,
  ph,
  phAtTemp,
  primaryDisorder,
  sidApparent,
  sidEffective,
  strongIonGap,
  urinaryAnionGap,
  urinaryOsmolarGap,
} from '../widgets/physio/models/acidbase'

describe('Henderson-Hasselbalch', () => {
  it('ergibt für Normalwerte einen pH um 7,4', () => {
    expect(ph(24, 5.3)).toBeCloseTo(7.4, 1)
  })

  it('senkt den pH bei Hyperkapnie', () => {
    expect(ph(24, 8)).toBeLessThan(ph(24, 5.3))
  })

  it('ist zur Bikarbonatberechnung umkehrbar', () => {
    expect(bicarbonate(ph(24, 5.3), 5.3)).toBeCloseTo(24, 5)
  })
})

describe('Basenabweichung', () => {
  it('liegt bei Normalwerten nahe null', () => {
    expect(baseExcess(7.4, 24)).toBeCloseTo(0, 0)
  })

  it('ist bei metabolischer Azidose negativ', () => {
    expect(baseExcess(7.2, 14)).toBeLessThan(-8)
  })

  it('ist bei metabolischer Alkalose positiv', () => {
    expect(baseExcess(7.5, 34)).toBeGreaterThan(8)
  })
})

describe('Anionenlücke', () => {
  it('liegt beim Gesunden zwischen 8 und 16 mmol/l', () => {
    const gap = anionGap(140, 104, 24)
    expect(gap).toBe(12)
  })

  it('steigt bei der Ketoazidose', () => {
    expect(anionGap(136, 96, 8)).toBeGreaterThan(16)
  })

  it('bleibt bei der hyperchlorämischen Azidose normal', () => {
    expect(anionGap(140, 115, 13)).toBeLessThanOrEqual(16)
  })

  it('wird bei Hypalbuminämie nach oben korrigiert', () => {
    expect(correctedAnionGap(10, 20)).toBeCloseTo(15, 5)
  })
})

describe('Delta-Ratio', () => {
  it('liegt bei reiner Additionsazidose zwischen 1 und 2', () => {
    const ratio = deltaRatio(anionGap(140, 100, 14), 14)
    expect(ratio).toBeGreaterThan(1)
    expect(ratio).toBeLessThan(2)
  })

  it('liegt bei hyperchlorämischer Azidose unter 0,4', () => {
    const ratio = deltaRatio(anionGap(140, 115, 13), 13)
    expect(ratio).toBeLessThan(0.4)
  })
})

describe('Primärstörung', () => {
  it('erkennt die metabolische Azidose', () => {
    expect(primaryDisorder(7.2, 4.0, 14)).toBe('metabolische Azidose')
  })

  it('erkennt die respiratorische Azidose', () => {
    expect(primaryDisorder(7.28, 8.0, 27)).toBe('respiratorische Azidose')
  })

  it('erkennt die metabolische Alkalose', () => {
    expect(primaryDisorder(7.52, 6.0, 34)).toBe('metabolische Alkalose')
  })

  it('erkennt die respiratorische Alkalose', () => {
    expect(primaryDisorder(7.52, 3.5, 22)).toBe('respiratorische Alkalose')
  })

  it('nennt Normalwerte normal', () => {
    expect(primaryDisorder(7.4, 5.3, 24)).toBe('normal')
  })
})

describe('Kompensation', () => {
  it('erwartet nach Winter bei HCO₃⁻ 14 einen PaCO₂ um 3,9 kPa', () => {
    expect(expectedCompensation('metabolische Azidose', 14, 4.0)).toBeCloseTo(3.87, 1)
  })

  it('erwartet bei metabolischer Alkalose eine Hypoventilation', () => {
    expect(expectedCompensation('metabolische Alkalose', 34, 6.0)).toBeGreaterThan(5.3)
  })

  it('unterscheidet akute und chronische respiratorische Azidose', () => {
    const akut = expectedCompensation('respiratorische Azidose', 24, 8.0)
    const chronisch = expectedCompensation('respiratorische Azidose', 24, 8.0, true)
    expect(chronisch).toBeGreaterThan(akut)
    expect(akut).toBeCloseTo(26, 0)
  })

  it('senkt das Bikarbonat bei respiratorischer Alkalose', () => {
    expect(expectedCompensation('respiratorische Alkalose', 24, 3.5)).toBeLessThan(24)
  })
})

describe('Stewart', () => {
  it('ergibt beim Gesunden eine SID um 40 mmol/l', () => {
    expect(sidApparent(140, 4.0, 1.2, 0.8, 104, 1)).toBeCloseTo(43, 0)
  })

  it('ergibt eine kleine Lücke der starken Ionen', () => {
    const apparent = sidApparent(140, 4.0, 1.2, 0.8, 104, 1)
    const effective = sidEffective(24, 40, 1.2, 7.4)
    expect(Math.abs(strongIonGap(apparent, effective))).toBeLessThan(10)
  })

  it('zeigt den Chloridüberschuss nach Kochsalzinfusion', () => {
    expect(correctedChloride(112, 138)).toBeGreaterThan(110)
  })
})

describe('Bikarbonatdefizit', () => {
  it('beträgt bei 70 kg und BE −10 etwa 210 mmol', () => {
    expect(bicarbonateDeficit(70, -10)).toBeCloseTo(210, 0)
  })

  it('ist bei positivem Basenüberschuss null', () => {
    expect(bicarbonateDeficit(70, 5)).toBe(0)
  })
})

describe('Kopenhagener Kompensationsregeln', () => {
  it('erwartet bei metabolischer Azidose einen PaCO₂ von 40 + SBE in mmHg', () => {
    // SBE −10 → 30 mmHg → 4,0 kPa
    expect(expectedCompensationSbe('metabolische Azidose', -10, 4) / 0.1333).toBeCloseTo(30, 0)
  })

  it('erwartet bei metabolischer Alkalose 40 + 0,6 · SBE', () => {
    expect(expectedCompensationSbe('metabolische Alkalose', 10, 6) / 0.1333).toBeCloseTo(46, 0)
  })

  it('lässt den SBE bei akuten respiratorischen Störungen unverändert', () => {
    expect(expectedCompensationSbe('respiratorische Azidose', 0, 8)).toBe(0)
    expect(expectedCompensationSbe('respiratorische Alkalose', 0, 3)).toBe(0)
  })

  it('erwartet chronisch 0,4 mmol/l SBE je mmHg PaCO₂-Abweichung', () => {
    // 60 mmHg = 8,0 kPa → +8 mmol/l
    expect(expectedCompensationSbe('respiratorische Azidose', 0, 60 * 0.1333, true)).toBeCloseTo(8, 1)
  })

  it('kommt bei reiner metabolischer Azidose auf dieselbe Richtung wie Winter', () => {
    const boston = expectedCompensation('metabolische Azidose', 14, 4)
    const kopenhagen = expectedCompensationSbe('metabolische Azidose', -10, 4)
    expect(Math.abs(boston - kopenhagen)).toBeLessThan(0.5)
  })
})

describe('Urin-Anionenlücke', () => {
  it('ist bei erhaltener Ammoniumausscheidung negativ', () => {
    // Diarrhö: viel NH₄⁺ und Cl⁻ im Urin
    expect(urinaryAnionGap(30, 20, 80)).toBeLessThan(0)
  })

  it('ist bei distaler renal tubulärer Azidose positiv', () => {
    expect(urinaryAnionGap(60, 25, 50)).toBeGreaterThan(0)
  })

  it('schätzt das Ammonium über die osmolale Lücke', () => {
    // 600 − (2 · 60 + 300) = 180 mosmol/kg → etwa 90 mmol/l NH₄⁺
    expect(urinaryOsmolarGap(600, 40, 20, 300)).toBeCloseTo(180, 0)
  })

  it('rechnet Glukose nur mit, wenn sie angegeben wird', () => {
    expect(urinaryOsmolarGap(600, 40, 20, 300, 50)).toBeCloseTo(130, 0)
  })
})

describe('Temperaturkorrektur der Blutgase', () => {
  it('lässt den pH beim gekühlten Patienten steigen', () => {
    // 10 °C Kühlung → etwa +0,15 pH-Einheiten
    expect(phAtTemp(7.4, 27)).toBeCloseTo(7.547, 2)
  })

  it('lässt PaCO₂ und PaO₂ beim gekühlten Patienten fallen', () => {
    expect(paco2AtTemp(5.3, 27)).toBeLessThan(5.3)
    expect(pao2AtTemp(13.3, 27)).toBeLessThan(13.3)
    // der Sauerstoffpartialdruck fällt stärker als der CO₂-Partialdruck
    expect(pao2AtTemp(13.3, 27) / 13.3).toBeLessThan(paco2AtTemp(5.3, 27) / 5.3)
  })

  it('verändert bei 37 °C nichts', () => {
    expect(phAtTemp(7.4, 37)).toBeCloseTo(7.4, 6)
    expect(paco2AtTemp(5.3, 37)).toBeCloseTo(5.3, 6)
    expect(pao2AtTemp(13.3, 37)).toBeCloseTo(13.3, 6)
  })

  it('verschiebt den pK′ des Imidazols fast parallel zum pH', () => {
    const dPh = phAtTemp(7.4, 27) - 7.4
    const dPk = imidazolePk(27) - imidazolePk(37)
    expect(Math.abs(dPh - dPk)).toBeLessThan(0.05)
  })
})

describe('Laktatumsatz', () => {
  it('verdoppelt die Konzentration bei doppelter Produktion', () => {
    expect(lactateSteadyState(2, 1, 1)).toBeCloseTo(2, 6)
  })

  it('verdoppelt die Konzentration bei halbierter Clearance', () => {
    expect(lactateSteadyState(1, 0.5, 1)).toBeCloseTo(2, 6)
  })

  it('kennt bei fehlender Clearance kein Gleichgewicht', () => {
    expect(lactateSteadyState(1, 0, 1)).toBe(Number.POSITIVE_INFINITY)
  })
})

describe('Metabolische Alkalose', () => {
  it('trennt nach dem Urinchlorid bei 20 mmol/l', () => {
    expect(alkalosisType(10)).toBe('chloridsensibel')
    expect(alkalosisType(19.9)).toBe('chloridsensibel')
    expect(alkalosisType(20)).toBe('chloridresistent')
    expect(alkalosisType(45)).toBe('chloridresistent')
  })

  it('ordnet jeder Ursache Mechanismus und Behandlung zu', () => {
    expect(ALKALOSIS_CAUSES.length).toBeGreaterThanOrEqual(5)
    for (const c of ALKALOSIS_CAUSES) {
      // Unter laufender Diuretikatherapie ist das Urinchlorid hoch, obwohl die
      // Alkalose chloridsensibel ist; das ist die bekannte Ausnahme der Regel.
      if (c.id !== 'diuretika') expect(alkalosisType(c.urineChloride)).toBe(c.type)
      expect(c.mechanism.length).toBeGreaterThan(10)
      expect(c.therapy.length).toBeGreaterThan(10)
    }
  })

  it('erwartet bei steigendem Bikarbonat einen höheren PaCO₂', () => {
    expect(expectedPaco2Alkalosis(24)).toBeCloseTo(5.3, 2)
    expect(expectedPaco2Alkalosis(36)).toBeGreaterThan(expectedPaco2Alkalosis(30))
  })

  it('begrenzt die Kompensation nach oben', () => {
    expect(expectedPaco2Alkalosis(60)).toBeLessThanOrEqual(7.5)
    expect(expectedPaco2Alkalosis(80)).toBeLessThanOrEqual(7.5)
  })

  it('berechnet das Chloriddefizit aus dem Extrazellulärvolumen', () => {
    expect(chlorideDeficit(70, 100)).toBe(0)
    expect(chlorideDeficit(70, 85)).toBeCloseTo(210, 0)
  })
})
