import { describe, expect, it } from 'vitest'
import { classifyQtc, classifySpirometry, COAG_PATTERNS, flowVolumeLoop, goldGrade, heartAxis, qtc, readBloodGas } from '../widgets/klinik/models/befund'
import {
  apgar,
  hypothermicArrestAdvice,
  nlsDoses,
  nlsSpo2Target,
  PAED_POSTARREST,
  PAED_SPECIAL_ARREST,
  plsDoses,
  weightFromAge,
} from '../widgets/klinik/models/neugeborene'
import {
  ariscat,
  ARISCAT_ITEMS,
  idealBodyWeight,
  LUNG_CONDITIONS,
  padss,
  ROBERTS,
  stepwiseInfusion,
  ventPressures,
} from '../widgets/klinik/models/narkosefuehrung'
import {
  asGrade,
  bernoulliGradient,
  leventhal,
  lightCriteria,
  PH_DEFINITION,
  PH_GROUPS,
  phRisk,
  PLEURAL_CONDITIONS,
  PVR_RAISERS,
  SAFE_DRAINAGE_ML,
  CARDIOMYOPATHIES,
  fixedStrokeOutput,
  MYOCARDITIS_FLAGS,
  PERICARDIAL_ENTITIES,
  ENZYME_INDUCERS,
  inducedRelaxantNeed,
  MITOCHONDRIAL_RULES,
  SEIZURE_DRUGS,
} from '../widgets/klinik/models/innere'

describe('Spirometrie', () => {
  it('erkennt Obstruktion und GOLD-Grad', () => {
    const r = classifySpirometry({ fev1: 1.6, fvc: 3.4, fev1Pred: 3.2, fvcPred: 4 })
    expect(r.ratio).toBeCloseTo(0.47, 2)
    expect(r.pattern).toBe('obstruktiv')
    expect(r.gold).toBe(2)
  })
  it('erkennt Restriktionsverdacht bei normalem Quotienten', () => {
    const r = classifySpirometry({ fev1: 2.2, fvc: 2.6, fev1Pred: 3.4, fvcPred: 4.2 })
    expect(r.pattern).toBe('restriktiv')
    expect(r.gold).toBeUndefined()
  })
  it('gibt normale Werte als normal aus', () => {
    expect(classifySpirometry({ fev1: 3.5, fvc: 4.4, fev1Pred: 3.6, fvcPred: 4.5 }).pattern).toBe('normal')
  })
  it('stuft GOLD nach FEV₁ % Soll', () => {
    expect([goldGrade(85), goldGrade(60), goldGrade(35), goldGrade(25)]).toEqual([1, 2, 3, 4])
  })
  it('zeichnet die Plateaus der Atemwegsstenosen', () => {
    const fix = flowVolumeLoop('fix')
    expect(Math.max(...fix.exp.map(([, f]) => f))).toBeCloseTo(3, 5)
    expect(Math.min(...fix.insp.map(([, f]) => f))).toBeCloseTo(-3, 5)
    const extra = flowVolumeLoop('extrathorakal')
    expect(Math.max(...extra.exp.map(([, f]) => f))).toBeGreaterThan(8)
    expect(Math.min(...extra.insp.map(([, f]) => f))).toBeCloseTo(-2.5, 5)
    expect(flowVolumeLoop('restriktiv').fvc).toBeLessThan(flowVolumeLoop('normal').fvc)
  })
})

describe('EKG', () => {
  it('korrigiert die QT-Zeit', () => {
    const r = qtc(400, 60)
    expect(r.bazett).toBeCloseTo(400)
    const t = qtc(360, 100)
    expect(t.bazett).toBeCloseTo(464.8, 0)
    expect(t.fridericia).toBeCloseTo(426.9, 0)
    expect(t.bazett).toBeGreaterThan(t.fridericia)
  })
  it('ordnet die QTc ein', () => {
    expect(classifyQtc(420, false)).toBe('normal')
    expect(classifyQtc(455, false)).toBe('verlängert')
    expect(classifyQtc(455, true)).toBe('grenzwertig')
    expect(classifyQtc(520, true)).toBe('stark verlängert')
  })
  it('bestimmt die Herzachse', () => {
    expect(heartAxis(5, 5)).toEqual({ deg: 45, type: 'Normaltyp' })
    expect(heartAxis(5, -8).type).toBe('überdrehter Linkstyp')
    expect(heartAxis(-3, 8).type).toBe('Rechtstyp')
    expect(heartAxis(6, 0).type).toBe('Linkstyp')
  })
})

describe('Neugeborene und Kinder', () => {
  it('summiert den Apgar-Score', () => {
    expect(apgar({ puls: 2, atmung: 2, tonus: 2, reflexe: 2, aussehen: 1 })).toEqual({ total: 9, label: 'lebensfrisch' })
    expect(apgar({ puls: 1, atmung: 1, tonus: 1, reflexe: 1, aussehen: 0 }).label).toBe('mäßig deprimiert')
    expect(apgar({ puls: 1, atmung: 0, tonus: 0, reflexe: 0, aussehen: 0 }).label).toBe('schwer deprimiert')
  })
  it('liefert die Zielsättigung der ersten Minuten', () => {
    expect(nlsSpo2Target(3)).toEqual([70, 75])
    expect(nlsSpo2Target(5)).toEqual([80, 85])
    expect(nlsSpo2Target(10)).toEqual([85, 95])
    expect(nlsSpo2Target(4)[0]).toBeCloseTo(75)
  })
  it('rechnet die Dosen für Neugeborene', () => {
    const d = nlsDoses(3.5)
    expect(d.adrenalinIv).toBeCloseTo(70)
    expect(d.adrenalinEt).toBeCloseTo(350)
    expect(d.volumen).toBeCloseTo(35)
  })
  it('begrenzt Kinderdosen auf Erwachsenendosen', () => {
    expect(plsDoses(20)).toEqual({ adrenalin: 200, amiodaron: 100, schock: 80, bolus: 200 })
    const big = plsDoses(120)
    expect(big.adrenalin).toBe(1000)
    expect(big.amiodaron).toBe(300)
    expect(big.schock).toBe(200)
  })
  it('schätzt das Gewicht nach Alter', () => {
    expect(weightFromAge(5)).toBe(18)
    expect(weightFromAge(0)).toBeCloseTo(3.5)
  })
})

describe('Narkoseführung', () => {
  it('erreicht mit dem Schema nach Roberts eine annähernd stabile Konzentration um 3 µg/ml', () => {
    const sim = stepwiseInfusion(1, ROBERTS, 40)
    const at = (t: number) => sim[Math.round(t / 0.1)].cp
    expect(at(10)).toBeGreaterThan(2.5)
    expect(at(10)).toBeLessThan(4.5)
    expect(at(30)).toBeGreaterThan(2.5)
    expect(at(30)).toBeLessThan(4.5)
  })
  it('lässt die Konzentration bei konstanter Rate weiter ansteigen', () => {
    const sim = stepwiseInfusion(1, [{ from: 0, mgKgH: 10 }], 60)
    expect(sim[600].cp).toBeGreaterThan(sim[200].cp)
  })
  it('bewertet die Entlassung nach PADSS', () => {
    expect(padss({ vital: 2, gang: 2, ponv: 2, schmerz: 2, blutung: 1 })).toEqual({ total: 9, ready: true })
    expect(padss({ vital: 2, gang: 2, ponv: 1, schmerz: 1, blutung: 2 }).ready).toBe(false)
  })
})

describe('Innere Medizin', () => {
  it('graduiert die Aortenstenose', () => {
    expect(asGrade(0.8, 45, 4.3)).toBe('hochgradig')
    expect(asGrade(1.3, 25, 3.2)).toBe('mittelgradig')
    expect(asGrade(1.8, 15, 2.6)).toBe('leicht')
    expect(bernoulliGradient(4)).toBe(64)
  })
  it('berechnet den Leventhal-Score', () => {
    expect(leventhal({ dauer: true, copd: true, pyridostigmin: true, vk: true }).points).toBe(34)
    expect(leventhal({ dauer: true, copd: true, pyridostigmin: false, vk: true }).highRisk).toBe(false)
  })
})

describe('Intraoperative Beatmung', () => {
  it('rechnet das Idealgewicht nach ARDSnet', () => {
    expect(idealBodyWeight(175, false)).toBeCloseTo(70.57, 2)
    expect(idealBodyWeight(165, true)).toBeCloseTo(56.97, 2)
  })

  it('bildet den Driving Pressure als VT durch Compliance ab', () => {
    const normal = LUNG_CONDITIONS[0]
    const r = ventPressures(70, 7, 5, 12, normal)
    expect(r.vt).toBeCloseTo(490, 6)
    expect(r.driving).toBeCloseTo(490 / normal.compliance, 6)
    expect(r.plateau).toBeCloseTo(5 + r.driving, 6)
    expect(r.peak).toBeGreaterThan(r.plateau)
  })

  it('lässt den Plateaudruck mit sinkender Compliance steigen', () => {
    const vals = LUNG_CONDITIONS.map((c) => ventPressures(70, 7, 5, 12, c).plateau)
    for (let i = 1; i < vals.length; i += 1) expect(vals[i]).toBeGreaterThan(vals[i - 1])
  })

  it('überschreitet die Grenze des Driving Pressure bei großem Tidalvolumen', () => {
    const stiff = LUNG_CONDITIONS[3]
    expect(ventPressures(70, 6, 5, 12, stiff).driving).toBeLessThan(25)
    expect(ventPressures(70, 12, 5, 12, stiff).driving).toBeGreaterThan(15)
  })

  it('erhöht die Mechanical Power mit Frequenz und Volumen', () => {
    const c = LUNG_CONDITIONS[0]
    expect(ventPressures(70, 7, 5, 18, c).power).toBeGreaterThan(ventPressures(70, 7, 5, 12, c).power)
    expect(ventPressures(70, 10, 5, 12, c).power).toBeGreaterThan(ventPressures(70, 7, 5, 12, c).power)
  })

  it('beschreibt jede Ausgangslage vollständig', () => {
    expect(LUNG_CONDITIONS).toHaveLength(4)
    for (const c of LUNG_CONDITIONS) {
      expect(c.compliance).toBeGreaterThan(0)
      expect(c.resistance).toBeGreaterThan(0)
      expect(c.note.length).toBeGreaterThan(20)
    }
  })
})

describe('ARISCAT', () => {
  it('summiert die gewählten Punkte', () => {
    expect(ariscat(['alter51', 'dauer2']).score).toBe(19)
    expect(ariscat([]).score).toBe(0)
  })

  it('teilt in die drei Risikoklassen ein', () => {
    expect(ariscat([]).group).toBe('niedrig')
    expect(ariscat([]).risk).toBeCloseTo(1.6, 2)
    expect(ariscat(['alter51', 'dauer2', 'notfall']).group).toBe('mittel')
    expect(ariscat(['alter80', 'thorax', 'dauer3']).group).toBe('hoch')
    expect(ariscat(['alter80', 'thorax', 'dauer3']).risk).toBeCloseTo(42.1, 2)
  })

  it('setzt die Grenzen bei 26 und 45 Punkten', () => {
    // Oberbauch (15) + Anämie (11) = 26
    expect(ariscat(['oberbauch', 'anaemie']).score).toBe(26)
    expect(ariscat(['oberbauch', 'anaemie']).group).toBe('mittel')
    // Thorax (24) + Infekt (17) + Notfall (8) = 49
    expect(ariscat(['thorax', 'infekt', 'notfall']).group).toBe('hoch')
  })

  it('gewichtet Sättigung und Thoraxeingriff am stärksten', () => {
    const max = Math.max(...ARISCAT_ITEMS.map((i) => i.points))
    const strongest = ARISCAT_ITEMS.filter((i) => i.points === max).map((i) => i.id)
    expect(max).toBe(24)
    expect(strongest.sort()).toEqual(['spo2_90', 'thorax'])
  })

  it('ignoriert unbekannte Kennungen', () => {
    expect(ariscat(['gibtesnicht']).score).toBe(0)
  })
})

describe('Pulmonale Hypertonie', () => {
  it('kennt fünf Gruppen in aufsteigender Reihenfolge', () => {
    expect(PH_GROUPS).toHaveLength(5)
    expect(PH_GROUPS.map((g) => g.group)).toEqual([1, 2, 3, 4, 5])
    for (const g of PH_GROUPS) {
      expect(g.label.length).toBeGreaterThan(5)
      expect(g.examples.length).toBeGreaterThan(5)
      expect(g.treatment.length).toBeGreaterThan(5)
    }
  })

  it('warnt bei Gruppe 2 vor der gezielten Therapie', () => {
    const g2 = PH_GROUPS.find((g) => g.group === 2)
    expect(g2?.treatment).toMatch(/nicht angezeigt/)
  })

  it('nennt die hämodynamische Definition seit 2022', () => {
    expect(PH_DEFINITION.mpap).toBe(20)
    expect(PH_DEFINITION.pvrWoodUnits).toBe(2)
    expect(PH_DEFINITION.wedge).toBe(15)
  })

  it('stuft das perioperative Risiko nach Funktionsklasse und Eingriff', () => {
    const klein = phRisk({ whoClass: 1, rvFailure: false, surgery: 'klein', emergency: false })
    expect(klein.score).toBe(0)
    expect(klein.band).toBe('erhöht')

    const mittel = phRisk({ whoClass: 3, rvFailure: false, surgery: 'mittel', emergency: false })
    expect(mittel.score).toBe(3)
    expect(mittel.band).toBe('hoch')

    const schwer = phRisk({ whoClass: 4, rvFailure: true, surgery: 'gross', emergency: true })
    expect(schwer.score).toBe(9)
    expect(schwer.band).toBe('sehr hoch')
    expect(schwer.advice).toMatch(/Zentrum/)
  })

  it('zählt Hypoxie als stärksten Reiz für den Gefäßwiderstand', () => {
    expect(PVR_RAISERS[0]).toMatch(/Hypoxie/)
    expect(PVR_RAISERS.length).toBeGreaterThanOrEqual(5)
  })
})

describe('Pleuraerguss', () => {
  it('erkennt ein Exsudat, wenn ein Kriterium erfüllt ist', () => {
    const r = lightCriteria({ proteinRatio: 0.62, ldhRatio: 0.4, effusionLdh: 120, serumLdhUpperLimit: 250 })
    expect(r.exudate).toBe(true)
    expect(r.met).toHaveLength(1)
  })

  it('erkennt ein Transsudat, wenn kein Kriterium erfüllt ist', () => {
    const r = lightCriteria({ proteinRatio: 0.3, ldhRatio: 0.4, effusionLdh: 100, serumLdhUpperLimit: 250 })
    expect(r.exudate).toBe(false)
    expect(r.met).toEqual([])
  })

  it('erfüllt alle drei Kriterien beim ausgeprägten Exsudat', () => {
    const r = lightCriteria({ proteinRatio: 0.8, ldhRatio: 0.9, effusionLdh: 400, serumLdhUpperLimit: 250 })
    expect(r.met).toHaveLength(3)
  })

  it('führt Spannungspneumothorax mit sofortiger Entlastung', () => {
    const sp = PLEURAL_CONDITIONS.find((c) => c.id === 'spannung')
    expect(sp?.action).toMatch(/sofortige Entlastung/)
    expect(PLEURAL_CONDITIONS.map((c) => c.id)).toContain('empyem')
  })

  it('begrenzt die Entlastung auf 1,5 Liter je Sitzung', () => {
    expect(SAFE_DRAINAGE_ML).toBe(1500)
  })
})

describe('Kardiomyopathien', () => {
  it('führt die fünf Formen mit vollständigen Angaben', () => {
    expect(CARDIOMYOPATHIES).toHaveLength(5)
    for (const c of CARDIOMYOPATHIES) {
      expect(c.hallmark.length).toBeGreaterThan(10)
      expect(c.pitfall.length).toBeGreaterThan(10)
      expect(['niedrig', 'normal', 'hoch']).toContain(c.preload)
      expect(['niedrig', 'normal', 'hoch']).toContain(c.afterload)
      expect(['niedrig', 'normal', 'hoch']).toContain(c.rate)
    }
  })

  it('stellt dilatative und hypertrophe Form gegensätzlich ein', () => {
    const dcm = CARDIOMYOPATHIES.find((c) => c.id === 'dcm')
    const hcm = CARDIOMYOPATHIES.find((c) => c.id === 'hcm')
    expect(dcm?.afterload).toBe('niedrig')
    expect(hcm?.afterload).toBe('hoch')
    expect(hcm?.preload).toBe('hoch')
    expect(hcm?.rate).toBe('niedrig')
  })

  it('verlangt bei der restriktiven Form eine hohe Vorlast', () => {
    expect(CARDIOMYOPATHIES.find((c) => c.id === 'rcm')?.preload).toBe('hoch')
  })

  it('nennt Warnzeichen der Myokarditis', () => {
    expect(MYOCARDITIS_FLAGS.length).toBeGreaterThanOrEqual(4)
    expect(MYOCARDITIS_FLAGS.join(' ')).toMatch(/Troponin/)
  })
})

describe('Perikarderkrankungen', () => {
  it('unterscheidet Tamponade und Konstriktion an der Venendruckkurve', () => {
    const t = PERICARDIAL_ENTITIES.find((e) => e.id === 'tamponade')
    const k = PERICARDIAL_ENTITIES.find((e) => e.id === 'konstriktion')
    expect(t?.venousWave).toMatch(/y-Senke fehlt/)
    expect(k?.venousWave).toMatch(/steile y-Senke/)
    expect(t?.pulsusParadoxus).toMatch(/ausgeprägt/)
    expect(k?.pulsusParadoxus).toMatch(/gering|fehlend/)
  })

  it('rechnet das Herzzeitvolumen bei festem Schlagvolumen aus der Frequenz', () => {
    expect(fixedStrokeOutput(34, 110)).toBeCloseTo(3.74, 2)
    expect(fixedStrokeOutput(34, 55)).toBeCloseTo(1.87, 2)
  })
})

describe('Epilepsie und Narkose', () => {
  it('ordnet die Anästhetika der Krampfschwelle zu', () => {
    const by = (id: string) => SEIZURE_DRUGS.find((d) => d.id === id)
    expect(by('propofol')?.effect).toBe('hebt die Schwelle')
    expect(by('sevofluran')?.effect).toBe('senkt die Schwelle')
    expect(by('etomidat')?.effect).toBe('senkt die Schwelle')
    expect(by('ketamin')?.effect).toBe('neutral')
    expect(by('la')?.effect).toBe('senkt die Schwelle')
  })

  it('gibt zu jeder Substanz eine Begründung', () => {
    for (const d of SEIZURE_DRUGS) expect(d.note.length).toBeGreaterThan(15)
  })

  it('nennt die vier enzyminduzierenden Antiepileptika', () => {
    expect(ENZYME_INDUCERS).toEqual(['Carbamazepin', 'Phenytoin', 'Phenobarbital', 'Primidon'])
  })

  it('erhöht den Relaxanzienbedarf unter Enzyminduktion und deckelt ihn', () => {
    expect(inducedRelaxantNeed(0.6, 0)).toBe(0.6)
    expect(inducedRelaxantNeed(0.6, 1)).toBeCloseTo(0.8, 1)
    expect(inducedRelaxantNeed(0.6, 5)).toBeCloseTo(1.2, 1)
  })
})

describe('Mitochondriale Erkrankungen', () => {
  it('nennt die Regeln zu Nüchternheit, Laktat und Propofol', () => {
    const ids = MITOCHONDRIAL_RULES.map((r) => r.id)
    expect(ids).toContain('fasten')
    expect(ids).toContain('laktat')
    expect(ids).toContain('propofol')
    expect(MITOCHONDRIAL_RULES.find((r) => r.id === 'laktat')?.rule).toMatch(/Ringer-Laktat/)
    expect(MITOCHONDRIAL_RULES.find((r) => r.id === 'volatile')?.rule).toMatch(/keine erhöhte Neigung/)
  })
})

describe('Blutgasanalyse strukturiert befunden', () => {
  const base = { natrium: 140, chlorid: 104, albumin: 40 }

  it('erkennt die metabolische Azidose mit passender Kompensation', () => {
    const r = readBloodGas({ ...base, ph: 7.12, pco2: 17, hco3: 6 })
    expect(r.primary).toBe('metabolische Azidose')
    expect(r.expected).toBeCloseTo(17, 0)
    expect(r.compensation).toBe('passend')
  })

  it('erkennt die unzureichende Kompensation als zweite Störung', () => {
    const r = readBloodGas({ ...base, ph: 7.05, pco2: 40, hco3: 10 })
    expect(r.primary).toBe('metabolische Azidose')
    expect(r.compensation).toBe('unzureichend')
    expect(r.steps.join(' ')).toMatch(/gemischte Störung/)
  })

  it('erkennt die chronisch kompensierte respiratorische Azidose', () => {
    const r = readBloodGas({ ...base, ph: 7.32, pco2: 70, hco3: 35 })
    expect(r.primary).toBe('respiratorische Azidose')
    expect(r.compensation).toBe('passend')
    expect(r.steps.join(' ')).toMatch(/chronischer Störung/)
  })

  it('erkennt die akute respiratorische Azidose', () => {
    const r = readBloodGas({ ...base, ph: 7.2, pco2: 70, hco3: 26 })
    expect(r.primary).toBe('respiratorische Azidose')
    expect(r.steps.join(' ')).toMatch(/akuter Störung/)
  })

  it('erkennt die metabolische Alkalose beim Erbrechen', () => {
    const r = readBloodGas({ ...base, chlorid: 92, ph: 7.52, pco2: 46, hco3: 37 })
    expect(r.primary).toBe('metabolische Alkalose')
  })

  it('korrigiert die Anionenlücke um das Albumin', () => {
    const r = readBloodGas({ natrium: 139, chlorid: 103, albumin: 20, ph: 7.3, pco2: 30, hco3: 14 })
    expect(r.anionGap).toBe(22)
    expect(r.correctedAnionGap).toBeCloseTo(27, 0)
    expect(r.steps.join(' ')).toMatch(/erhöhte Lücke/)
  })
})

describe('Gerinnungsbefunde', () => {
  it('ordnet jeder Konstellation Ursachen und nächsten Schritt zu', () => {
    expect(COAG_PATTERNS).toHaveLength(5)
    for (const p of COAG_PATTERNS) {
      expect(p.causes.length).toBeGreaterThan(20)
      expect(p.action.length).toBeGreaterThan(10)
    }
  })

  it('trennt das INR-Muster vom aPTT-Muster', () => {
    const vka = COAG_PATTERNS.find((p) => p.id === 'vka')
    const hep = COAG_PATTERNS.find((p) => p.id === 'heparin')
    expect(vka?.pt).toBe('verlängert')
    expect(vka?.aptt).toBe('normal')
    expect(hep?.pt).toBe('normal')
    expect(hep?.aptt).toBe('verlängert')
    expect(hep?.causes).toMatch(/Lupusantikoagulans/)
  })

  it('nennt bei unauffälligen Globaltests die gezielten Messungen', () => {
    expect(COAG_PATTERNS.find((p) => p.id === 'doak')?.action).toMatch(/Anti-Xa/)
  })
})

describe('Kinderreanimation unter besonderen Umständen', () => {
  it('führt sieben Umstände mit Mechanismus, Abweichung und Kennzahl', () => {
    expect(PAED_SPECIAL_ARREST).toHaveLength(7)
    for (const c of PAED_SPECIAL_ARREST) {
      expect(c.mechanism.length).toBeGreaterThan(20)
      expect(c.change.length).toBeGreaterThan(20)
      expect(c.key.length).toBeGreaterThan(10)
    }
  })

  it('beginnt beim Ertrinken mit Beatmungen und gibt bei Intoxikation Lipid', () => {
    expect(PAED_SPECIAL_ARREST.find((c) => c.id === 'ertrinken')?.change).toMatch(/fünf Beatmungen/)
    expect(PAED_SPECIAL_ARREST.find((c) => c.id === 'last')?.key).toMatch(/1,5 ml\/kg/)
  })

  it('schränkt unter 30 Grad Schocks und Medikamente ein', () => {
    const kalt = hypothermicArrestAdvice(27)
    expect(kalt.shocks).toBe(3)
    expect(kalt.drugs).toBe(false)

    const mittel = hypothermicArrestAdvice(32)
    expect(mittel.shocks).toBe('unbegrenzt')
    expect(mittel.drugs).toBe(true)
    expect(mittel.note).toMatch(/doppelten Abstand/)

    const warm = hypothermicArrestAdvice(36)
    expect(warm.note).toMatch(/ohne Einschränkung/)
  })
})

describe('Nach der Reanimation beim Kind', () => {
  it('nennt Zielwerte, Temperatur und die Regel zur Prognose', () => {
    expect(PAED_POSTARREST.oxygenation).toMatch(/94 bis 98/)
    expect(PAED_POSTARREST.temperature).toMatch(/Fieber/)
    expect(PAED_POSTARREST.prognosis).toMatch(/72 Stunden/)
    expect(PAED_POSTARREST.family).toMatch(/Eltern/)
  })
})
