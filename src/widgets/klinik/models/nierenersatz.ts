/**
 * Modelle für das Kapitel Akutes Nierenversagen und Nierenersatzverfahren:
 * KDIGO-Stadium, Indikationen zur Nierenersatztherapie, Verfahren,
 * Dosis und Filtrationsfraktion sowie Kontrolle der Citratantikoagulation.
 * Bewusst vereinfacht.
 */

/** KDIGO-Stadium aus Kreatininverhältnis und Urinausscheidung (ml/kg/h über eine Dauer in h). */
export function kdigoStage(crBase: number, crNow: number, urine: number, hours: number, rrt = false): 0 | 1 | 2 | 3 {
  const ratio = crBase > 0 ? crNow / crBase : 1
  let cr: 0 | 1 | 2 | 3 = 0
  if (rrt || ratio >= 3 || crNow >= 4) cr = 3
  else if (ratio >= 2) cr = 2
  else if (ratio >= 1.5 || crNow - crBase >= 0.3) cr = 1
  let uo: 0 | 1 | 2 | 3 = 0
  if ((urine < 0.3 && hours >= 24) || (urine < 0.05 && hours >= 12)) uo = 3
  else if (urine < 0.5 && hours >= 12) uo = 2
  else if (urine < 0.5 && hours >= 6) uo = 1
  return Math.max(cr, uo) as 0 | 1 | 2 | 3
}

export interface RrtInput {
  ph: number
  k: number
  overload: boolean
  uremia: boolean
  intox: boolean
}

export interface RrtReason {
  id: 'A' | 'E' | 'I' | 'O' | 'U'
  label: string
  present: boolean
  detail: string
}

/** Notfallindikationen nach dem Merkwort AEIOU (Grenzen gerundet, klinisch therapierefraktär vorausgesetzt). */
export function rrtReasons(v: RrtInput): RrtReason[] {
  return [
    { id: 'A', label: 'Azidose', present: v.ph < 7.15, detail: 'pH unter 7,15, refraktär' },
    { id: 'E', label: 'Elektrolyte', present: v.k >= 6.5, detail: 'K⁺ ab 6,5 mmol/l oder EKG' },
    { id: 'I', label: 'Intoxikation', present: v.intox, detail: 'Lithium, Methanol, Glykol' },
    { id: 'O', label: 'Overload', present: v.overload, detail: 'Lungenödem, refraktär' },
    { id: 'U', label: 'Urämie', present: v.uremia, detail: 'Perikarditis, Enzephalopathie' },
  ]
}

export type Clearance = 'Diffusion' | 'Konvektion' | 'Diffusion + Konvektion'

export interface RrtMode {
  id: string
  name: string
  long: string
  principle: Clearance
  hours: string
  stable: number
  small: number
  middle: number
  note: string
}

/** Verfahren mit relativer Bewertung (0–3) für Kreislaufstabilität und Elimination kleiner und mittelgroßer Moleküle. */
export const RRT_MODES: RrtMode[] = [
  {
    id: 'cvvh',
    name: 'CVVH',
    long: 'kontinuierliche venovenöse Hämofiltration',
    principle: 'Konvektion',
    hours: '24 h',
    stable: 3,
    small: 2,
    middle: 3,
    note: 'Substitutionslösung prä- oder postdilutional',
  },
  {
    id: 'cvvhd',
    name: 'CVVHD',
    long: 'kontinuierliche venovenöse Hämodialyse',
    principle: 'Diffusion',
    hours: '24 h',
    stable: 3,
    small: 2,
    middle: 1,
    note: 'meist mit regionaler Citratantikoagulation',
  },
  {
    id: 'cvvhdf',
    name: 'CVVHDF',
    long: 'kontinuierliche venovenöse Hämodiafiltration',
    principle: 'Diffusion + Konvektion',
    hours: '24 h',
    stable: 3,
    small: 2,
    middle: 2,
    note: 'Dialysat und Substitution kombiniert',
  },
  {
    id: 'sled',
    name: 'SLED',
    long: 'verlängerte tägliche Dialyse (Hybridverfahren)',
    principle: 'Diffusion',
    hours: '8–16 h',
    stable: 2,
    small: 2,
    middle: 1,
    note: 'Kompromiss aus Stabilität und Mobilisation',
  },
  {
    id: 'ihd',
    name: 'IHD',
    long: 'intermittierende Hämodialyse',
    principle: 'Diffusion',
    hours: '4–6 h',
    stable: 1,
    small: 3,
    middle: 1,
    note: 'am schnellsten bei Hyperkaliämie und Intoxikation; nicht bei erhöhtem ICP',
  },
]

/** Plasmafluss aus Blutfluss und Hämatokrit (ml/min). */
export const plasmaFlow = (qb: number, hct: number) => qb * (1 - hct)

/**
 * Filtrationsfraktion bei Hämofiltration: Ultrafiltrat (Substitution plus Netto-Entzug)
 * bezogen auf den Plasmafluss plus Prädilution. Ziel unter etwa 20–25 %.
 */
export function filtrationFraction(qbMlMin: number, hct: number, preMlH: number, postMlH: number, netMlH = 0) {
  const qp = plasmaFlow(qbMlMin, hct) * 60
  const quf = preMlH + postMlH + netMlH
  return quf / (qp + preMlH)
}

/** Verdünnungsfaktor der Prädilution: Anteil der Plasmakonzentration, die den Filter erreicht. */
export function predilutionFactor(qbMlMin: number, hct: number, preMlH: number) {
  const qp = plasmaFlow(qbMlMin, hct) * 60
  return qp / (qp + preMlH)
}

/** Tatsächlich erreichte Effluentdosis in ml/kg/h nach Prädilution und Ausfallzeit. */
export function deliveredDose(kg: number, qbMlMin: number, hct: number, preMlH: number, postMlH: number, netMlH = 0, downtimeH = 0) {
  const effluent = preMlH + postMlH + netMlH
  const raw = effluent / kg
  return (raw * predilutionFactor(qbMlMin, hct, preMlH) * (24 - Math.min(Math.max(downtimeH, 0), 24))) / 24
}

export interface CitrateInput {
  postFilterCa: number
  systemicCa: number
  totalCa: number
}

/** Bewertung der Citratantikoagulation: Postfilter-Ca²⁺ 0,25–0,35, systemisch 1,0–1,2 mmol/l, Ca-Ratio unter 2,5. */
export function citrateCheck(v: CitrateInput) {
  const ratio = v.systemicCa > 0 ? v.totalCa / v.systemicCa : Infinity
  const filter = v.postFilterCa > 0.4 ? 'zu wenig Citrat' : v.postFilterCa < 0.25 ? 'mehr Citrat als nötig' : 'im Ziel'
  const systemic = v.systemicCa < 1.0 ? 'zu niedrig' : v.systemicCa > 1.2 ? 'zu hoch' : 'im Ziel'
  const accumulation = ratio >= 2.5
  return { ratio, filter, systemic, accumulation }
}

/* --------------------------------------------------------------------------
 * Hepatorenales Syndrom
 * ------------------------------------------------------------------------ */

export interface AkiPattern {
  id: string
  label: string
  /** Natrium im Urin in mmol/l. */
  urineNa: string
  /** Fraktionelle Natriumausscheidung. */
  feNa: string
  sediment: string
  volumeResponse: string
  note: string
}

/**
 * Unterscheidung der drei Muster des akuten Nierenversagens bei
 * Leberzirrhose. Das hepatorenale Syndrom teilt die Laborwerte mit der
 * prärenalen Form, spricht aber nicht auf Volumen an.
 */
export const AKI_PATTERNS: AkiPattern[] = [
  {
    id: 'praerenal',
    label: 'prärenal (Hypovolämie)',
    urineNa: 'unter 20 mmol/l',
    feNa: 'unter 1 %',
    sediment: 'unauffällig',
    volumeResponse: 'Kreatinin fällt',
    note: 'Blutung, Diuretika, Diarrhoe nach Laktulose, große Parazentese ohne Albuminersatz.',
  },
  {
    id: 'hrs',
    label: 'hepatorenales Syndrom',
    urineNa: 'unter 20 mmol/l',
    feNa: 'unter 1 %',
    sediment: 'unauffällig',
    volumeResponse: 'keine Besserung',
    note: 'Funktionelles Versagen bei splanchnischer Vasodilatation und renaler Vasokonstriktion; die Niere ist morphologisch gesund.',
  },
  {
    id: 'atn',
    label: 'akute Tubulusnekrose',
    urineNa: 'über 40 mmol/l',
    feNa: 'über 2 %',
    sediment: 'granulierte Zylinder',
    volumeResponse: 'keine Besserung',
    note: 'Nach Schock, Sepsis oder nephrotoxischer Substanz; häufigste Ursache bei der dekompensierten Zirrhose.',
  },
]

/** Die Kriterien des HRS-AKI nach den Definitionen des Club International Ascites. */
export const HRS_CRITERIA = [
  'Zirrhose mit Aszites und ein akutes Nierenversagen nach KDIGO',
  'Kein Ansprechen auf zwei Tage Diuretikapause und Albumin 1 g/kg/d',
  'Kein Schock',
  'Keine nephrotoxische Substanz in den letzten Tagen',
  'Keine strukturelle Schädigung: Proteinurie unter 500 mg/d, keine Mikrohämaturie, unauffällige Sonographie',
]

export interface HrsTherapy {
  id: string
  label: string
  dose: string
  effect: string
  caution: string
}

/** Behandlung des hepatorenalen Syndroms, nach Stellenwert geordnet. */
export const HRS_THERAPY: HrsTherapy[] = [
  {
    id: 'albumin',
    label: 'Albumin',
    dose: '1 g/kg am ersten Tag, danach 20 bis 40 g täglich',
    effect: 'füllt das effektive Volumen auf und bindet Vasodilatatoren; Grundlage jeder Behandlung und zugleich diagnostischer Test',
    caution: 'bei Lungenödem oder hohem zentralem Druck zurückhaltend dosieren',
  },
  {
    id: 'terlipressin',
    label: 'Terlipressin',
    dose: '1 mg alle 4 bis 6 h oder 2 bis 12 mg/d als Infusion, stets mit Albumin',
    effect: 'verengt das splanchnische Strombett, hebt den effektiven Blutdruck und kehrt das Nierenversagen in etwa 40 Prozent der Fälle um',
    caution: 'Ischämie an Haut, Darm und Herz; die Infusion ist dabei verträglicher als der Bolus',
  },
  {
    id: 'noradrenalin',
    label: 'Noradrenalin',
    dose: '0,5 bis 3 mg/h, Ziel ein um 10 mmHg höherer arterieller Mitteldruck',
    effect: 'gleichwertige Alternative auf der Intensivstation, wo ein arterieller Zugang und eine Überwachung vorhanden sind',
    caution: 'braucht einen zentralvenösen Zugang und eine Intensivstation',
  },
  {
    id: 'tips',
    label: 'TIPS',
    dose: 'in ausgewählten Fällen',
    effect: 'senkt den Pfortaderdruck und bessert die Nierenfunktion bei einem Teil der Patienten',
    caution: 'nicht bei fortgeschrittener Enzephalopathie, hohem Bilirubin oder Rechtsherzbelastung',
  },
  {
    id: 'transplantation',
    label: 'Lebertransplantation',
    dose: 'einzige kausale Behandlung',
    effect: 'behebt die Ursache; die Nierenfunktion erholt sich bei den meisten Empfängern',
    caution: 'bei langer Dialysedauer vor der Transplantation wird kombiniert transplantiert',
  },
]

/* --------------------------------------------------------------------------
 * Arzneimitteldosierung unter Nierenersatztherapie
 * ------------------------------------------------------------------------ */

export interface RrtDrug {
  id: string
  label: string
  /** Anteil, der an Eiweiß gebunden ist, 0 bis 1. */
  bound: number
  /** Verteilungsvolumen in l/kg. */
  vd: number
  /** Übliche Dosis ohne Nierenersatz. */
  standard: string
  /** Dosisempfehlung unter kontinuierlicher Nierenersatztherapie. */
  crrt: string
  note: string
}

/**
 * Antiinfektiva, die unter kontinuierlicher Nierenersatztherapie regelmäßig
 * falsch dosiert werden. Der Siebkoeffizient entspricht näherungsweise dem
 * ungebundenen Anteil.
 */
export const RRT_DRUGS: RrtDrug[] = [
  {
    id: 'meropenem',
    label: 'Meropenem',
    bound: 0.02,
    vd: 0.25,
    standard: '1 g alle 8 h',
    crrt: '1 g alle 8 h, bei hoher Effluentdosis als verlängerte Infusion über 3 h',
    note: 'Kaum eiweißgebunden und gut filtrierbar; die häufigste Fehldosierung ist die Reduktion wie bei der chronischen Niereninsuffizienz.',
  },
  {
    id: 'piperacillin',
    label: 'Piperacillin-Tazobactam',
    bound: 0.3,
    vd: 0.25,
    standard: '4,5 g alle 6 bis 8 h',
    crrt: '4,5 g alle 8 h, möglichst als verlängerte Infusion über 4 h',
    note: 'Zeitabhängige Wirkung: Die Zeit über der minimalen Hemmkonzentration entscheidet, nicht der Spitzenspiegel.',
  },
  {
    id: 'vancomycin',
    label: 'Vancomycin',
    bound: 0.5,
    vd: 0.7,
    standard: '15 bis 20 mg/kg alle 12 h',
    crrt: 'Ladedosis 25 mg/kg, danach nach Spiegel, meist 15 mg/kg alle 24 h',
    note: 'Die Ladedosis richtet sich nach dem Verteilungsvolumen und wird nie reduziert; die Erhaltungsdosis folgt dem Talspiegel.',
  },
  {
    id: 'ciprofloxacin',
    label: 'Ciprofloxacin',
    bound: 0.3,
    vd: 2.5,
    standard: '400 mg alle 8 bis 12 h',
    crrt: '400 mg alle 12 h',
    note: 'Großes Verteilungsvolumen: Der extrakorporale Anteil an der Gesamtelimination bleibt klein.',
  },
  {
    id: 'fluconazol',
    label: 'Fluconazol',
    bound: 0.11,
    vd: 0.7,
    standard: '400 mg täglich',
    crrt: 'Ladedosis 800 mg, danach 400 bis 800 mg täglich',
    note: 'Wird gut filtriert; unter hoher Effluentdosis ist die volle Dosis nötig.',
  },
  {
    id: 'linezolid',
    label: 'Linezolid',
    bound: 0.31,
    vd: 0.6,
    standard: '600 mg alle 12 h',
    crrt: '600 mg alle 12 h, keine Anpassung',
    note: 'Überwiegend nichtrenale Elimination; die Nierenersatztherapie ändert die Dosis nicht.',
  },
]

/** Siebkoeffizient: näherungsweise der ungebundene Anteil der Substanz. */
export function sievingCoefficient(drug: RrtDrug): number {
  return 1 - drug.bound
}

/**
 * Extrakorporale Clearance in ml/min aus Effluentdosis, Gewicht und
 * Eiweißbindung, und ihr Anteil an der Gesamtclearance des Patienten.
 */
export function extracorporealClearance(drug: RrtDrug, effluentMlKgH: number, kg: number, residualMlMin = 0) {
  const effluentMlMin = (effluentMlKgH * kg) / 60
  const crrt = effluentMlMin * sievingCoefficient(drug)
  const nonRenal = nonRenalClearance(drug, kg)
  const total = crrt + residualMlMin + nonRenal
  return { crrt, nonRenal, total, share: total > 0 ? crrt / total : 0 }
}

/** Grobe nichtrenale Clearance in ml/min, als Anhalt für den Anteil des Verfahrens. */
export function nonRenalClearance(drug: RrtDrug, kg: number): number {
  const perKg: Record<string, number> = {
    meropenem: 0.5,
    piperacillin: 0.5,
    vancomycin: 0.1,
    ciprofloxacin: 2.5,
    fluconazol: 0.2,
    linezolid: 1.6,
  }
  return (perKg[drug.id] ?? 0.5) * kg
}

/** Einordnung, ob das Verfahren die Dosis überhaupt wesentlich beeinflusst. */
export function dosingRelevance(share: number): 'gering' | 'mäßig' | 'bestimmend' {
  if (share < 0.25) return 'gering'
  if (share < 0.5) return 'mäßig'
  return 'bestimmend'
}
