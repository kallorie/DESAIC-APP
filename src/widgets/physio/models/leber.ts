/**
 * Rechenmodelle zur Physiologie der Leber und des Gastrointestinaltrakts.
 *
 * Die Funktionen bilden die Lehrbuchzusammenhänge nach: doppelte
 * Blutversorgung und hepatische arterielle Pufferantwort, hepatische
 * Clearance nach dem Well-stirred-Modell, Bilirubinstoffwechsel sowie
 * die Scores nach Child-Pugh und MELD. Alle Werte sind gerundete
 * Modellwerte, keine gemessenen Einzeldaten.
 */

// --- Leberdurchblutung und doppelte Blutversorgung -------------------------

/** Lebergesamtfluss als Anteil des Herzzeitvolumens (etwa ein Viertel). */
export const LIVER_FLOW_FRACTION = 0.25

/** Anteile am Lebergesamtfluss und am Sauerstoffangebot. */
export const LIVER_SUPPLY = {
  /** Pfortader: viel Fluss, wenig Sauerstoff. */
  portal: { flowShare: 0.7, oxygenShare: 0.5, label: 'Pfortader' },
  /** Leberarterie: wenig Fluss, viel Sauerstoff. */
  arterial: { flowShare: 0.3, oxygenShare: 0.5, label: 'Leberarterie' },
} as const

/** Gesamter Leberblutfluss in ml/min aus dem Herzzeitvolumen. */
export function totalHepaticFlow(coLperMin: number): number {
  return coLperMin * 1000 * LIVER_FLOW_FRACTION
}

/**
 * Hepatische arterielle Pufferantwort (HABR): Fällt der Pfortaderfluss,
 * steigt der arterielle Fluss gegenläufig, sodass der Gesamtfluss teilweise
 * stabil bleibt. Das Modell puffert etwa die Hälfte eines Pfortaderverlustes.
 */
export function arterialBufferFlow(portalFraction: number): number {
  const baselineArterial = LIVER_SUPPLY.arterial.flowShare
  const portalDeficit = LIVER_SUPPLY.portal.flowShare - portalFraction
  const compensation = Math.max(0, portalDeficit) * 0.5
  return Math.min(baselineArterial + compensation, 0.6)
}

// --- Hepatische Clearance (Well-stirred-Modell) ----------------------------

export interface ExtractionInput {
  /** Leberblutfluss in ml/min. */
  flow: number
  /** Intrinsische Clearance in ml/min. */
  intrinsic: number
  /** Freier, nicht proteingebundener Anteil (0 bis 1). */
  unbound: number
}

/** Extraktionsrate E nach dem Well-stirred-Modell (0 bis 1). */
export function extractionRatio({ flow, intrinsic, unbound }: ExtractionInput): number {
  const fuCl = unbound * intrinsic
  return fuCl / (flow + fuCl)
}

/** Hepatische Clearance CL_H = Q × E in ml/min. */
export function hepaticClearance(input: ExtractionInput): number {
  return input.flow * extractionRatio(input)
}

/** Einteilung des Flusstyps nach der Extraktionsrate. */
export function clearanceClass(e: number): 'fluss' | 'intermediär' | 'kapazität' {
  if (e >= 0.7) return 'fluss'
  if (e <= 0.3) return 'kapazität'
  return 'intermediär'
}

/** Beispielmedikamente nach hepatischer Extraktionsrate. */
export const EXTRACTION_DRUGS = [
  { name: 'Propofol', e: 0.9, typ: 'hoch' },
  { name: 'Lidocain', e: 0.75, typ: 'hoch' },
  { name: 'Morphin', e: 0.7, typ: 'hoch' },
  { name: 'Ketamin', e: 0.65, typ: 'intermediär' },
  { name: 'Midazolam', e: 0.45, typ: 'intermediär' },
  { name: 'Vecuronium', e: 0.4, typ: 'intermediär' },
  { name: 'Diazepam', e: 0.03, typ: 'niedrig' },
  { name: 'Phenytoin', e: 0.03, typ: 'niedrig' },
  { name: 'Warfarin', e: 0.02, typ: 'niedrig' },
] as const

// --- Biotransformation -----------------------------------------------------

export const BIOTRANSFORMATION = {
  phase1: {
    titel: 'Phase I: Funktionalisierung',
    reaktionen: ['Oxidation durch Cytochrom P450', 'Reduktion', 'Hydrolyse'],
    folge: 'führt eine reaktive Gruppe ein, oft entsteht ein aktiver Metabolit',
  },
  phase2: {
    titel: 'Phase II: Konjugation',
    reaktionen: ['Glucuronidierung', 'Sulfatierung', 'Acetylierung', 'Glutathionkopplung'],
    folge: 'macht das Molekül wasserlöslich und ausscheidbar',
  },
} as const

/** Wichtige Induktoren und Hemmer des Cytochrom-P450-Systems. */
export const CYP_MODULATORS = {
  induktoren: ['Rifampicin', 'Phenytoin', 'Carbamazepin', 'Johanniskraut', 'chronischer Alkohol'],
  hemmer: ['Erythromycin', 'Ciprofloxacin', 'Fluconazol', 'Grapefruitsaft', 'akuter Alkohol'],
} as const

/**
 * Enzyminduktion und -hemmung über die Zeit, als Modell der relativen
 * Enzymaktivität. Die Hemmung wirkt innerhalb von Stunden, die Induktion
 * braucht Tage für die Neusynthese.
 */
export function enzymeActivity(kind: 'induktion' | 'hemmung', days: number): number {
  if (kind === 'hemmung') return 1 - 0.7 * (1 - Math.exp(-days * 6))
  return 1 + 1.5 * (1 - Math.exp(-days / 4))
}

// --- Bilirubin und Ikterus -------------------------------------------------

export const BILIRUBIN_NORMAL = 1.0 // mg/dl gesamt

/** Schwellen des sichtbaren Ikterus. */
export const ICTERUS_THRESHOLD = {
  skleren: 2.0,
  haut: 3.0,
} as const

export const ICTERUS_TYPES = [
  {
    id: 'praehepatisch',
    label: 'prähepatisch',
    ursache: 'Hämolyse, ineffektive Erythropoese',
    bilirubin: 'indirekt erhöht',
    urin: 'Urobilinogen hoch, Bilirubin negativ',
    stuhl: 'dunkel',
  },
  {
    id: 'intrahepatisch',
    label: 'intrahepatisch',
    ursache: 'Hepatitis, Zirrhose, Medikamente',
    bilirubin: 'gemischt',
    urin: 'Bilirubin positiv',
    stuhl: 'normal bis hell',
  },
  {
    id: 'posthepatisch',
    label: 'posthepatisch',
    ursache: 'Cholestase, Stein, Tumor',
    bilirubin: 'direkt erhöht',
    urin: 'Bilirubin positiv, Urobilinogen fehlt',
    stuhl: 'entfärbt (acholisch)',
  },
] as const

// --- Splanchnikuskreislauf -------------------------------------------------

export const SPLANCHNIC = {
  /** Anteil am Herzzeitvolumen in Ruhe. */
  flowShare: 0.25,
  /** Anteil am gesamten Sauerstoffverbrauch. */
  oxygenShare: 0.2,
  /** Anteil des Blutvolumens, das als Reservoir mobilisierbar ist. */
  volumeReservoir: 0.2,
} as const

// --- Child-Pugh-Score ------------------------------------------------------

export interface ChildPughInput {
  bilirubin: number // mg/dl
  albumin: number // g/dl
  inr: number
  ascites: 'keine' | 'mild' | 'ausgeprägt'
  enzephalopathie: 0 | 1 | 2 | 3 | 4 // Grad
}

function pointsBilirubin(b: number): number {
  if (b < 2) return 1
  if (b <= 3) return 2
  return 3
}
function pointsAlbumin(a: number): number {
  if (a > 3.5) return 1
  if (a >= 2.8) return 2
  return 3
}
function pointsInr(i: number): number {
  if (i < 1.7) return 1
  if (i <= 2.3) return 2
  return 3
}
function pointsAscites(a: ChildPughInput['ascites']): number {
  return a === 'keine' ? 1 : a === 'mild' ? 2 : 3
}
function pointsEnceph(g: ChildPughInput['enzephalopathie']): number {
  if (g === 0) return 1
  if (g <= 2) return 2
  return 3
}

/** Gesamtpunktzahl nach Child-Pugh, von 5 bis 15. */
export function childPughScore(i: ChildPughInput): number {
  return (
    pointsBilirubin(i.bilirubin) +
    pointsAlbumin(i.albumin) +
    pointsInr(i.inr) +
    pointsAscites(i.ascites) +
    pointsEnceph(i.enzephalopathie)
  )
}

/** Child-Pugh-Klasse und grobe Einjahresüberlebensrate. */
export function childPughClass(score: number): { klasse: 'A' | 'B' | 'C'; survival: number } {
  if (score <= 6) return { klasse: 'A', survival: 100 }
  if (score <= 9) return { klasse: 'B', survival: 80 }
  return { klasse: 'C', survival: 45 }
}

// --- MELD-Score ------------------------------------------------------------

export interface MeldInput {
  bilirubin: number // mg/dl
  inr: number
  kreatinin: number // mg/dl
}

/**
 * MELD-Score nach der ursprünglichen Formel. Einzelwerte unter 1,0 werden
 * auf 1,0 angehoben, das Kreatinin bei 4,0 gedeckelt. Das Ergebnis wird auf
 * ganze Zahlen gerundet und auf 6 bis 40 begrenzt.
 */
export function meldScore({ bilirubin, inr, kreatinin }: MeldInput): number {
  const b = Math.max(bilirubin, 1)
  const i = Math.max(inr, 1)
  const c = Math.min(Math.max(kreatinin, 1), 4)
  const raw = 3.78 * Math.log(b) + 11.2 * Math.log(i) + 9.57 * Math.log(c) + 6.43
  return Math.min(40, Math.max(6, Math.round(raw)))
}

/** Grobe perioperative Risikozuordnung nach dem MELD-Score. */
export function meldRisk(score: number): 'niedrig' | 'mittel' | 'hoch' {
  if (score < 10) return 'niedrig'
  if (score < 15) return 'mittel'
  return 'hoch'
}

// --- Enterohepatischer Kreislauf -------------------------------------------

export const ENTEROHEPATIC = {
  /** Täglich sezernierte Gallensäuren in Gramm. */
  dailySecretion: 30,
  /** Rückresorption im terminalen Ileum. */
  reabsorption: 0.95,
  /** Gesamtpool an Gallensäuren in Gramm. */
  pool: 3,
  /** Kreisläufe pro Mahlzeit. */
  cyclesPerMeal: 2,
} as const

/* --------------------------------------------------------------------------
 * Portale Hypertension
 * ------------------------------------------------------------------------ */

/** Schwellen des Lebervenenverschlussdruckgradienten (HVPG) in mmHg. */
export const HVPG = { normal: 5, klinisch: 10, blutung: 12 }

export interface PortalStage {
  id: string
  label: string
  hvpg: string
  features: string
}

/** Stadien der portalen Hypertension nach dem Druckgradienten. */
export const PORTAL_STAGES: PortalStage[] = [
  { id: 'normal', label: 'normal', hvpg: '1 bis 5 mmHg', features: 'keine Folgen' },
  { id: 'subklinisch', label: 'subklinisch', hvpg: '6 bis 9 mmHg', features: 'messbar erhöht, noch ohne Komplikationen' },
  { id: 'klinisch', label: 'klinisch bedeutsam', hvpg: 'ab 10 mmHg', features: 'Varizen und Aszites werden möglich, Dekompensation droht' },
  { id: 'blutung', label: 'Blutungsschwelle', hvpg: 'ab 12 mmHg', features: 'Varizenblutung möglich; Ziel jeder Senkung ist ein Wert darunter' },
]

/** Einordnung eines gemessenen Gradienten. */
export function portalStage(hvpg: number): PortalStage {
  if (hvpg >= HVPG.blutung) return PORTAL_STAGES[3]
  if (hvpg >= HVPG.klinisch) return PORTAL_STAGES[2]
  if (hvpg > HVPG.normal) return PORTAL_STAGES[1]
  return PORTAL_STAGES[0]
}

/**
 * Serum-Aszites-Albumin-Gradient in g/dl. Ab 1,1 g/dl liegt eine portale
 * Hypertension zugrunde, darunter eine andere Ursache.
 */
export function saag(serumAlbumin: number, ascitesAlbumin: number) {
  const value = serumAlbumin - ascitesAlbumin
  return {
    value,
    portal: value >= 1.1,
    hint: value >= 1.1 ? 'portale Hypertension: Zirrhose, Rechtsherzinsuffizienz, Budd-Chiari' : 'andere Ursache: Peritonealkarzinose, Tuberkulose, Pankreatitis, nephrotisches Syndrom',
  }
}

/** Albumin in Gramm, das nach einer großvolumigen Parazentese zu ersetzen ist. */
export function paracentesisAlbumin(litres: number): number {
  return litres > 5 ? Math.round(litres * 8) : 0
}

/** Spontan bakterielle Peritonitis: Diagnose ab 250 neutrophilen Granulozyten je µl. */
export const SBP_THRESHOLD = 250

/* --------------------------------------------------------------------------
 * Akutes Leberversagen und Enzephalopathie
 * ------------------------------------------------------------------------ */

export interface HeGrade {
  grade: number
  label: string
  signs: string
  arousal: string
}

/** Stadien der hepatischen Enzephalopathie nach West Haven. */
export const HE_GRADES: HeGrade[] = [
  { grade: 1, label: 'Grad I', signs: 'Umkehr des Schlaf-Wach-Rhythmus, Konzentrationsstörung, Euphorie oder Reizbarkeit', arousal: 'wach' },
  { grade: 2, label: 'Grad II', signs: 'Lethargie, Desorientiertheit zur Zeit, Asterixis, verwaschene Sprache', arousal: 'wach, aber verlangsamt' },
  { grade: 3, label: 'Grad III', signs: 'Somnolenz bis Stupor, Verwirrtheit, grobe Desorientiertheit', arousal: 'auf Ansprache erweckbar' },
  { grade: 4, label: 'Grad IV', signs: 'Koma, bei akutem Leberversagen Hirnödem mit Einklemmungsgefahr', arousal: 'nicht erweckbar' },
]

/** Ab Grad III wird der Atemweg gesichert. */
export function airwayNeeded(grade: number): boolean {
  return grade >= 3
}

export interface AlfFeature {
  id: string
  label: string
  detail: string
}

/** Merkmale und Behandlung des akuten Leberversagens. */
export const ALF_FEATURES: AlfFeature[] = [
  { id: 'definition', label: 'Definition', detail: 'Ikterus, INR über 1,5 und Enzephalopathie bei vorher gesunder Leber, binnen 26 Wochen; hyperakut unter 7 Tagen, akut 1 bis 4 Wochen, subakut darüber.' },
  { id: 'ursachen', label: 'Ursachen', detail: 'In Europa Paracetamol und andere Medikamente, Virushepatitiden, Autoimmunhepatitis, Budd-Chiari, Morbus Wilson, Schwangerschaftsfettleber.' },
  { id: 'hirnoedem', label: 'Hirnödem', detail: 'Ammoniak wird in Astrozyten zu Glutamin, das osmotisch Wasser bindet; ab etwa 150 bis 200 µmol/l steigt das Risiko, beim hyperakuten Verlauf am höchsten.' },
  { id: 'gerinnung', label: 'Gerinnung', detail: 'INR ist Prognosemarker, nicht Blutungsmaß: Pro- und antikoagulatorische Faktoren fallen gemeinsam. Plasma nur bei Blutung, nicht zur Korrektur des Werts.' },
  { id: 'nac', label: 'N-Acetylcystein', detail: 'Bei Paracetamolvergiftung kausal und ohne Zeitfenster zu beginnen; auch beim nicht durch Paracetamol bedingten Versagen wird es gegeben.' },
  { id: 'transplantation', label: 'Transplantation', detail: 'Die King’s-College-Kriterien zeigen an, wann die Erholung unwahrscheinlich ist: bei Paracetamol pH unter 7,3 oder die Trias aus INR über 6,5, Kreatinin über 3,4 mg/dl und Enzephalopathie Grad III bis IV.' },
]

export interface KingsInput {
  paracetamol: boolean
  ph?: number
  inr: number
  creatinine: number
  heGrade: number
}

/**
 * King’s-College-Kriterien für die Listung zur Transplantation beim akuten
 * Leberversagen, vereinfacht.
 */
export function kingsCollege(i: KingsInput): { listing: boolean; reason: string } {
  if (i.paracetamol) {
    if (i.ph !== undefined && i.ph < 7.3) return { listing: true, reason: 'pH unter 7,3 nach Volumengabe' }
    if (i.inr > 6.5 && i.creatinine > 3.4 && i.heGrade >= 3) {
      return { listing: true, reason: 'INR über 6,5, Kreatinin über 3,4 mg/dl und Enzephalopathie Grad III bis IV' }
    }
    return { listing: false, reason: 'Kriterien nicht erfüllt; engmaschig weiter beobachten' }
  }
  if (i.inr > 6.5) return { listing: true, reason: 'INR über 6,5 unabhängig vom Stadium der Enzephalopathie' }
  if (i.inr > 3.5 && i.heGrade >= 1) return { listing: true, reason: 'INR über 3,5 mit Enzephalopathie' }
  return { listing: false, reason: 'Kriterien nicht erfüllt; engmaschig weiter beobachten' }
}
