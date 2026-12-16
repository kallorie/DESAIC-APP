/**
 * Modelle für das Kapitel Analgosedierung, Delir, Ernährung und Organversagen:
 * Richmond Agitation-Sedation Scale, CAM-ICU, Energie- und Proteinziel der
 * Ernährung sowie Graduierung der intraabdominellen Hypertension.
 * Bewusst vereinfacht, keine Behandlungsanweisung.
 */

export interface RassLevel {
  score: number
  label: string
  desc: string
}

export const RASS_LEVELS: RassLevel[] = [
  { score: 4, label: 'streitlustig', desc: 'offen aggressiv, Gefahr für das Personal' },
  { score: 3, label: 'sehr agitiert', desc: 'zieht an Tubus oder Kathetern, aggressiv' },
  { score: 2, label: 'agitiert', desc: 'häufige ungezielte Bewegungen, kämpft gegen das Beatmungsgerät' },
  { score: 1, label: 'unruhig', desc: 'ängstlich, Bewegungen nicht aggressiv' },
  { score: 0, label: 'wach und ruhig', desc: 'aufmerksam und ruhig' },
  { score: -1, label: 'schläfrig', desc: 'Augenöffnen und Blickkontakt auf Ansprache über 10 s' },
  { score: -2, label: 'leicht sediert', desc: 'Augenöffnen und Blickkontakt auf Ansprache unter 10 s' },
  { score: -3, label: 'mäßig sediert', desc: 'Bewegung oder Augenöffnen auf Ansprache, kein Blickkontakt' },
  { score: -4, label: 'tief sediert', desc: 'keine Reaktion auf Ansprache, Bewegung auf körperlichen Reiz' },
  { score: -5, label: 'nicht erweckbar', desc: 'keine Reaktion auf Ansprache oder körperlichen Reiz' },
]

export type RassZone = 'Ziel' | 'zu tief' | 'agitiert'

export function rassAssess(score: number): { level: RassLevel; zone: RassZone; camIcu: boolean } {
  const level = RASS_LEVELS.find((l) => l.score === Math.round(score)) ?? RASS_LEVELS[4]
  const zone: RassZone = score >= 1 ? 'agitiert' : score >= -1 ? 'Ziel' : 'zu tief'
  return { level, zone, camIcu: score >= -3 }
}

export interface CamInput {
  /** Merkmal 1: akuter Beginn oder fluktuierender Verlauf */
  acute: boolean
  /** Merkmal 2: Unaufmerksamkeit (mehr als 2 Fehler im Buchstabentest) */
  inattention: boolean
  /** RASS, ergibt Merkmal 3 (veränderte Bewusstseinslage bei RASS ungleich 0) */
  rass: number
  /** Merkmal 4: unorganisiertes Denken (mehr als 1 Fehler) */
  disorganized: boolean
}

export type CamResult = 'positiv' | 'negativ' | 'nicht beurteilbar'

export function camIcu(i: CamInput): { result: CamResult; feature3: boolean } {
  const feature3 = i.rass !== 0
  if (i.rass <= -4) return { result: 'nicht beurteilbar', feature3 }
  const pos = i.acute && i.inattention && (feature3 || i.disorganized)
  return { result: pos ? 'positiv' : 'negativ', feature3 }
}

export interface NutritionInput {
  weightKg: number
  heightCm: number
  /** Tag der Intensivbehandlung, ab 1 */
  day: number
  /** Risiko für ein Refeeding-Syndrom */
  refeeding: boolean
}

export interface NutritionPlan {
  bmi: number
  /** Bezugsgewicht für die Berechnung, kg */
  refWeight: number
  /** Energieziel der stabilen Phase, kcal/d */
  fullKcal: number
  /** Energiezufuhr am gewählten Tag, kcal/d */
  kcal: number
  /** Anteil am Vollziel */
  fraction: number
  /** Proteinziel, g/d */
  protein: number
  note: string
}

export const KCAL_PER_KG = 25
export const PROTEIN_PER_KG = 1.3

/** Anteil des Energieziels an einem Tag; die Akutphase wird langsam aufgebaut. */
export function nutritionFraction(day: number, refeeding: boolean): number {
  if (refeeding) {
    // etwa 10 kcal/kg/d an den Tagen 1–3, dann bis Tag 7 schrittweise auf das Ziel
    if (day <= 3) return 10 / KCAL_PER_KG
    return Math.min(1, 10 / KCAL_PER_KG + ((day - 3) / 4) * (1 - 10 / KCAL_PER_KG))
  }
  if (day <= 1) return 0.3
  if (day === 2) return 0.5
  if (day === 3) return 0.7
  return 1
}

export function nutritionPlan(i: NutritionInput): NutritionPlan {
  const m = i.heightCm / 100
  const bmi = i.weightKg / (m * m)
  // Bei Adipositas: Sollgewicht nach Broca plus ein Drittel des Übergewichts
  const ideal = i.heightCm - 100
  const refWeight = bmi >= 30 ? ideal + (i.weightKg - ideal) / 3 : i.weightKg
  const fullKcal = refWeight * KCAL_PER_KG
  const fraction = nutritionFraction(i.day, i.refeeding)
  const note = i.refeeding
    ? i.day <= 3
      ? 'Refeeding-Risiko: etwa 10 kcal/kg/d, Thiamin vor Beginn, Phosphat, Kalium und Magnesium täglich kontrollieren und ersetzen.'
      : 'Refeeding-Risiko: schrittweise Steigerung bis etwa Tag 7, Elektrolyte weiter engmaschig.'
    : fraction < 1
      ? 'Akutphase: endogene Glukoseproduktion deckt einen Teil des Bedarfs, daher Aufbau über 3 Tage, um Überernährung zu vermeiden.'
      : 'Stabile Phase: Vollziel enteral; reicht die enterale Zufuhr nicht, ergänzend parenteral.'
  return { bmi, refWeight, fullKcal, kcal: fullKcal * fraction, fraction, protein: refWeight * PROTEIN_PER_KG, note }
}

export interface IapResult {
  grade: 0 | 1 | 2 | 3 | 4
  label: string
  /** Abdominelles Kompartmentsyndrom */
  acs: boolean
  /** Abdomineller Perfusionsdruck, mmHg */
  app: number
}

export function iapGrade(iap: number, map: number, newOrganDysfunction: boolean): IapResult {
  const grade = iap < 12 ? 0 : iap <= 15 ? 1 : iap <= 20 ? 2 : iap <= 25 ? 3 : 4
  const acs = iap > 20 && newOrganDysfunction
  const label = acs ? 'abdominelles Kompartmentsyndrom' : grade === 0 ? 'normal' : `IAH Grad ${['I', 'II', 'III', 'IV'][grade - 1]}`
  return { grade, label, acs, app: map - iap }
}

/**
 * Standardisierte Mortalitätsrate (SMR) einer Intensivstation: beobachtete durch
 * erwartete Todesfälle, die erwarteten als Summe der vorhergesagten Sterbe-
 * wahrscheinlichkeiten (z. B. aus SAPS II oder APACHE II). 95-%-Konfidenzintervall
 * nach der Näherung von Byar für Poisson-verteilte Zählwerte.
 */
export function smr(observed: number, expected: number): { smr: number; lower: number; upper: number } {
  if (expected <= 0) return { smr: NaN, lower: NaN, upper: NaN }
  const z = 1.96
  const lower = observed > 0 ? (observed * Math.pow(1 - 1 / (9 * observed) - z / (3 * Math.sqrt(observed)), 3)) / expected : 0
  const o1 = observed + 1
  const upper = (o1 * Math.pow(1 - 1 / (9 * o1) + z / (3 * Math.sqrt(o1)), 3)) / expected
  return { smr: observed / expected, lower, upper }
}

export type PancreatitisSeverity = 'leicht' | 'mittelschwer' | 'schwer'

/** Schweregrad der akuten Pankreatitis nach der revidierten Atlanta-Klassifikation (2012). */
export function atlanta(organFailureHours: number, localComplications: boolean): PancreatitisSeverity {
  if (organFailureHours > 48) return 'schwer'
  if (organFailureHours > 0 || localComplications) return 'mittelschwer'
  return 'leicht'
}
