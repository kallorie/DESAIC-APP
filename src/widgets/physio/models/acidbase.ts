/**
 * Säure-Basen-Haushalt: Puffergleichungen, Kompensationsregeln,
 * Anionenlücke und der Stewart-Ansatz.
 *
 * Partialdrücke in kPa, Konzentrationen in mmol/l. Die Umrechnung auf mmHg
 * geschieht in den Abbildungen, nicht hier.
 */

/** pK' der Kohlensäure bei 37 °C. */
export const PK_CO2 = 6.1
/** Löslichkeitskoeffizient von CO₂ in Plasma: mmol/l je kPa. */
export const ALPHA_CO2 = 0.225

export const NORMAL = {
  ph: [7.35, 7.45],
  paco2: [4.7, 6.0],
  hco3: [22, 26],
  be: [-2, 2],
  anionGap: [8, 16],
  albumin: 40,
  sid: [38, 42],
} as const

/** pH aus Bikarbonat und CO₂-Partialdruck nach Henderson-Hasselbalch. */
export function ph(hco3: number, paco2: number) {
  return PK_CO2 + Math.log10(hco3 / (ALPHA_CO2 * paco2))
}

/** Bikarbonat aus pH und CO₂-Partialdruck. */
export function bicarbonate(phValue: number, paco2: number) {
  return ALPHA_CO2 * paco2 * 10 ** (phValue - PK_CO2)
}

/** Wasserstoffionenkonzentration in nmol/l; nahe 7,4 gilt näherungsweise 80 − 10 · (pH − 6,8) · 10. */
export function protons(phValue: number) {
  return 10 ** (9 - phValue)
}

/**
 * Basenabweichung nach Van Slyke, vereinfachte Form für Vollblut mit
 * einem Hämoglobin von 15 g/dl.
 */
export function baseExcess(phValue: number, hco3: number) {
  return 0.9287 * (hco3 - 24.4 + 14.83 * (phValue - 7.4))
}

/** Anionenlücke ohne Kalium: Na⁺ − (Cl⁻ + HCO₃⁻). */
export function anionGap(na: number, cl: number, hco3: number) {
  return na - (cl + hco3)
}

/** Albuminkorrektur: je 10 g/l Albumin unter 40 g/l steigt die Lücke um 2,5 mmol/l. */
export function correctedAnionGap(gap: number, albumin: number) {
  return gap + 0.25 * (NORMAL.albumin - albumin)
}

/**
 * Delta-Ratio: Zunahme der Anionenlücke geteilt durch den Abfall des
 * Bikarbonats. Unter 0,4 spricht für eine reine hyperchlorämische Azidose,
 * 1 bis 2 für eine reine Additionsazidose, über 2 für eine zusätzliche
 * metabolische Alkalose oder eine vorbestehende respiratorische Azidose.
 */
export function deltaRatio(gap: number, hco3: number) {
  const deltaGap = gap - 12
  const deltaHco3 = 24 - hco3
  if (deltaHco3 === 0) return Number.POSITIVE_INFINITY
  return deltaGap / deltaHco3
}

export type Disorder =
  | 'normal'
  | 'metabolische Azidose'
  | 'metabolische Alkalose'
  | 'respiratorische Azidose'
  | 'respiratorische Alkalose'

/** Primärstörung aus pH, CO₂ und Bikarbonat. */
export function primaryDisorder(phValue: number, paco2: number, hco3: number): Disorder {
  const acidotic = phValue < NORMAL.ph[0]
  const alkalotic = phValue > NORMAL.ph[1]
  if (!acidotic && !alkalotic) return 'normal'
  if (acidotic) {
    if (paco2 > NORMAL.paco2[1] && hco3 >= NORMAL.hco3[0]) return 'respiratorische Azidose'
    return 'metabolische Azidose'
  }
  if (paco2 < NORMAL.paco2[0] && hco3 <= NORMAL.hco3[1]) return 'respiratorische Alkalose'
  return 'metabolische Alkalose'
}

/**
 * Erwartete Kompensation. Rückgabe in der jeweils kompensierenden Größe:
 * bei metabolischen Störungen der erwartete PaCO₂ in kPa, bei
 * respiratorischen das erwartete Bikarbonat in mmol/l.
 */
export function expectedCompensation(disorder: Disorder, hco3: number, paco2: number, chronic = false) {
  switch (disorder) {
    // Winter: PaCO₂ [mmHg] = 1,5 · HCO₃⁻ + 8 ± 2, hier in kPa
    case 'metabolische Azidose':
      return ((1.5 * hco3 + 8) * 0.1333)
    // PaCO₂ [mmHg] = 0,7 · HCO₃⁻ + 20 ± 5
    case 'metabolische Alkalose':
      return ((0.7 * hco3 + 20) * 0.1333)
    // akut +1, chronisch +4 mmol/l HCO₃⁻ je 10 mmHg PaCO₂ über 40
    case 'respiratorische Azidose':
      return 24 + (chronic ? 4 : 1) * ((paco2 / 0.1333 - 40) / 10)
    // akut −2, chronisch −5 mmol/l HCO₃⁻ je 10 mmHg PaCO₂ unter 40
    case 'respiratorische Alkalose':
      return 24 - (chronic ? 5 : 2) * ((40 - paco2 / 0.1333) / 10)
    default:
      return Number.NaN
  }
}

/** Scheinbare starke Ionendifferenz nach Stewart: (Na⁺ + K⁺ + Ca²⁺ + Mg²⁺) − (Cl⁻ + Laktat). */
export function sidApparent(na: number, k: number, ca: number, mg: number, cl: number, lactate: number) {
  return na + k + 2 * ca + 2 * mg - cl - lactate
}

/** Effektive starke Ionendifferenz: Bikarbonat plus die Ladung der schwachen Säuren. */
export function sidEffective(hco3: number, albumin: number, phosphate: number, phValue: number) {
  return hco3 + albumin * (0.123 * phValue - 0.631) + phosphate * (0.309 * phValue - 0.469)
}

/** Lücke der starken Ionen: Differenz zwischen scheinbarer und effektiver SID, normal unter 2 mmol/l. */
export function strongIonGap(apparent: number, effective: number) {
  return apparent - effective
}

/** Chloridüberschuss relativ zum Natrium: korrigiertes Chlorid, normal 100 bis 110 mmol/l. */
export function correctedChloride(cl: number, na: number) {
  return (cl * 140) / na
}

/** Bikarbonatdefizit in mmol: 0,3 · Gewicht · negative Basenabweichung. */
export function bicarbonateDeficit(weightKg: number, be: number) {
  return 0.3 * weightKg * Math.abs(Math.min(0, be))
}

/**
 * Erwartete Kompensation nach dem Kopenhagener Weg über den
 * Standard-Basenüberschuss (SBE) statt über das aktuelle Bikarbonat.
 * Rückgabe: erwarteter PaCO₂ in kPa bei metabolischen Störungen,
 * erwarteter SBE in mmol/l bei respiratorischen.
 *
 * Die beiden Wege werden nicht gemischt: Boston rechnet mit dem aktuellen
 * Bikarbonat, Kopenhagen mit dem auf 5,3 kPa bezogenen SBE.
 */
export function expectedCompensationSbe(disorder: Disorder, sbe: number, paco2: number, chronic = false) {
  const mmhg = paco2 / 0.1333
  switch (disorder) {
    // PaCO₂ [mmHg] = 40 + SBE
    case 'metabolische Azidose':
      return (40 + sbe) * 0.1333
    // PaCO₂ [mmHg] = 40 + 0,6 · SBE
    case 'metabolische Alkalose':
      return (40 + 0.6 * sbe) * 0.1333
    // akut bleibt der SBE unverändert, chronisch 0,4 · (PaCO₂ − 40)
    case 'respiratorische Azidose':
    case 'respiratorische Alkalose':
      return chronic ? 0.4 * (mmhg - 40) : 0
    default:
      return Number.NaN
  }
}

/** Urin-Anionenlücke: (Na⁺ + K⁺) − Cl⁻ im Urin, Näherung für das nicht gemessene Ammonium. */
export function urinaryAnionGap(na: number, k: number, cl: number) {
  return na + k - cl
}

/**
 * Osmolale Lücke im Urin: gemessene Osmolalität minus der berechneten.
 * Das geschätzte Ammonium entspricht etwa der Hälfte der Lücke, weil
 * NH₄⁺ zusammen mit seinem Anion osmotisch wirkt.
 */
export function urinaryOsmolarGap(measured: number, na: number, k: number, urea: number, glucose = 0) {
  return measured - (2 * (na + k) + urea + glucose)
}

/**
 * Temperaturkorrektur der Blutgase nach Severinghaus. Das Analysegerät
 * thermostatisiert die Probe auf 37 °C; die Werte beim gekühlten Patienten
 * weichen davon systematisch ab.
 */
export const TEMP_COEFF = { ph: -0.0147, paco2: 0.019, pao2: 0.031 } as const

/** pH bei der Temperatur des Patienten, aus dem bei 37 °C gemessenen Wert. */
export function phAtTemp(ph37: number, tempC: number) {
  return ph37 + TEMP_COEFF.ph * (tempC - 37)
}

/** PaCO₂ bei der Temperatur des Patienten; log₁₀ ändert sich um 0,019 je °C. */
export function paco2AtTemp(paco237: number, tempC: number) {
  return paco237 * 10 ** (TEMP_COEFF.paco2 * (tempC - 37))
}

/** PaO₂ bei der Temperatur des Patienten; log₁₀ ändert sich um etwa 0,031 je °C. */
export function pao2AtTemp(pao237: number, tempC: number) {
  return pao237 * 10 ** (TEMP_COEFF.pao2 * (tempC - 37))
}

/**
 * pK′ der Imidazolgruppe des Histidins, dem Träger des Alpha-stat-Arguments:
 * Er verschiebt sich mit der Temperatur um etwa −0,018 je °C und damit fast
 * parallel zum pH des Blutes. Der Ladungszustand der Proteine bleibt deshalb
 * erhalten, wenn man die Werte auf 37 °C bezieht.
 */
export function imidazolePk(tempC: number) {
  return 6.8 - 0.018 * (tempC - 37)
}

/**
 * Abstand pH − pK′(Imidazol) bei der Temperatur des Patienten. Er bleibt
 * nahezu konstant, solange der auf 37 °C bezogene pH bei 7,4 liegt
 * (Alpha-stat), und wandert, sobald man den pH am Patienten auf 7,4
 * titriert (pH-stat).
 */
export function alphaOffset(ph37: number, tempC: number, strategy: 'alpha' | 'phstat' = 'alpha') {
  const ph = strategy === 'alpha' ? phAtTemp(ph37, tempC) : 7.4
  return ph - imidazolePk(tempC)
}

/**
 * Laktatumsatz als Näherung. Grundumsatz etwa 20 mmol je kg und Tag, also
 * rund 1300 mmol beim Erwachsenen; abgebaut wird überwiegend in Leber und
 * Niere. Die Faktoren beschreiben Mehrproduktion und Clearance relativ zur
 * Norm, die Konzentration folgt im Gleichgewicht aus beiden.
 */
export const LACTATE_BASE = { production: 1300, clearanceLiver: 0.6, clearanceKidney: 0.3, clearanceOther: 0.1 } as const

export function lactateSteadyState(productionFactor: number, clearanceFactor: number, baseline = 1) {
  if (clearanceFactor <= 0) return Number.POSITIVE_INFINITY
  return (baseline * productionFactor) / clearanceFactor
}

export type LactateScenario = 'ruhe' | 'hypoperfusion' | 'sepsis' | 'beta2' | 'leberversagen'

/**
 * Typische Konstellationen der Hyperlaktatämie als Näherung, beschrieben
 * über Mehrproduktion und Clearance relativ zur Norm. Die Einordnung folgt
 * der Unterscheidung von Cohen und Woods in Typ A (Minderperfusion) und
 * Typ B (bei erhaltener Perfusion).
 */
export const LACTATE_SCENARIOS: Record<LactateScenario, { production: number; clearance: number; typ: string; grund: string }> = {
  ruhe: { production: 1, clearance: 1, typ: '—', grund: 'Grundumsatz etwa 20 mmol je kg und Tag, vollständig abgebaut' },
  hypoperfusion: {
    production: 3.5,
    clearance: 0.8,
    typ: 'Typ A',
    grund: 'anaerobe Glykolyse bei Sauerstoffmangel, zusätzlich verminderte Clearance der minderperfundierten Leber',
  },
  sepsis: {
    production: 2.5,
    clearance: 0.9,
    typ: 'Typ A und B1',
    grund: 'gehemmte Pyruvatdehydrogenase und hohe glykolytische Flussrate, auch ohne nachweisbaren Sauerstoffmangel',
  },
  beta2: {
    production: 1.8,
    clearance: 1,
    typ: 'Typ B2',
    grund: 'β₂-Stimulation durch Adrenalin oder Salbutamol steigert Glykogenolyse und Na⁺/K⁺-ATPase-Aktivität',
  },
  leberversagen: {
    production: 1,
    clearance: 0.35,
    typ: 'Typ B1',
    grund: 'die Leber baut rund 60 % des Laktats ab; fällt sie aus, steigt der Spiegel ohne Mehrproduktion',
  },
}

/** Geschätzter Laktatspiegel der Konstellation in mmol/l, ausgehend von 1,0 mmol/l in Ruhe. */
export function lactateFor(scenario: LactateScenario, baseline = 1) {
  const s = LACTATE_SCENARIOS[scenario]
  return lactateSteadyState(s.production, s.clearance, baseline)
}

/* ---------------------------------------------------------------------------
 * Metabolische Alkalose: Entstehung, Unterhaltung, Einordnung
 * ------------------------------------------------------------------------ */

export type AlkalosisType = 'chloridsensibel' | 'chloridresistent'

export interface AlkalosisCause {
  id: string
  label: string
  type: AlkalosisType
  /** Typisches Urinchlorid in mmol/l. */
  urineChloride: number
  mechanism: string
  therapy: string
}

export const ALKALOSIS_CAUSES: AlkalosisCause[] = [
  {
    id: 'erbrechen',
    label: 'Erbrechen, Magensonde',
    type: 'chloridsensibel',
    urineChloride: 8,
    mechanism: 'Verlust von Salzsäure, dazu Volumen- und Kaliumverlust',
    therapy: 'NaCl 0,9 % und Kalium, Protonenpumpenhemmer',
  },
  {
    id: 'diuretika',
    label: 'Schleifendiuretika oder Thiazide',
    type: 'chloridsensibel',
    urineChloride: 30,
    mechanism: 'Chlorid- und Kaliumverlust, Kontraktion des Extrazellulärraums; unter laufender Therapie ist das Urinchlorid trotzdem hoch',
    therapy: 'Dosis senken, Chlorid und Kalium ersetzen, Acetazolamid erwägen',
  },
  {
    id: 'posthyperkapnisch',
    label: 'Posthyperkapnische Alkalose',
    type: 'chloridsensibel',
    urineChloride: 10,
    mechanism: 'renal angehobenes Bikarbonat bleibt nach rascher Senkung des PaCO₂ bestehen',
    therapy: 'auf den gewohnten PaCO₂ beatmen, Chlorid ersetzen',
  },
  {
    id: 'hyperaldosteronismus',
    label: 'Hyperaldosteronismus',
    type: 'chloridresistent',
    urineChloride: 40,
    mechanism: 'gesteigerte Protonen- und Kaliumsekretion im Sammelrohr bei eher vermehrtem Volumen',
    therapy: 'Aldosteronantagonist, Ursache klären; Kochsalz nützt nicht',
  },
  {
    id: 'hypokaliaemie',
    label: 'Schwere Hypokaliämie',
    type: 'chloridresistent',
    urineChloride: 35,
    mechanism: 'Verschiebung von Protonen nach intrazellulär und gesteigerte renale Protonensekretion',
    therapy: 'Kalium und Magnesium ersetzen',
  },
  {
    id: 'zitrat',
    label: 'Zitrat aus Transfusion oder Nierenersatzverfahren',
    type: 'chloridresistent',
    urineChloride: 30,
    mechanism: 'Zitrat wird in der Leber zu Bikarbonat verstoffwechselt',
    therapy: 'Zufuhr begrenzen, Leberfunktion beachten',
  },
]

/** Einordnung nach Urinchlorid: unter 20 mmol/l chloridsensibel. */
export function alkalosisType(urineChloride: number): AlkalosisType {
  return urineChloride < 20 ? 'chloridsensibel' : 'chloridresistent'
}

/**
 * Chloriddefizit in mmol: 0,2 · Körpergewicht entspricht dem
 * Extrazellulärvolumen, multipliziert mit der Differenz zum Zielchlorid.
 */
export function chlorideDeficit(weightKg: number, chloride: number, target = 100) {
  return Math.max(0, 0.2 * weightKg * (target - chloride))
}

/**
 * Erwarteter PaCO₂ in kPa bei metabolischer Alkalose: Je 1 mmol/l Bikarbonat
 * über der Norm steigt der PaCO₂ um etwa 0,09 kPa (0,7 mmHg). Die Kompensation
 * ist begrenzt, weil Hypoxie die Hypoventilation bremst.
 */
export function expectedPaco2Alkalosis(hco3: number) {
  const rise = Math.max(0, hco3 - 24) * 0.09
  return Math.min(5.3 + rise, 7.5)
}
