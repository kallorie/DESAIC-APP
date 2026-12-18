/**
 * Rechenregeln der Kapitel „Präoperative Evaluation“ und „Aufwachraum“.
 *
 * Alle Funktionen bilden publizierte Scores oder Tabellenwerte ab und sind
 * Lernhilfen, keine klinischen Entscheidungsregeln. Quellen stehen jeweils
 * am Kopf der Funktion.
 */

export const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/* ------------------------------------------------------------------ */
/* Revised Cardiac Risk Index (Lee), Ereignisraten nach DGAI/DGCH/DGIM 2024, Tab. 5 */

export const RCRI_ITEMS = [
  'Hochrisikoeingriff (intraperitoneal, intrathorakal, suprainguinal vaskulär)',
  'Koronare Herzkrankheit',
  'Herzinsuffizienz',
  'Zerebrovaskuläre Erkrankung (Schlaganfall, TIA)',
  'Insulinpflichtiger Diabetes mellitus',
  'Serumkreatinin > 2 mg/dl (177 µmol/l)',
] as const

/** MACE-Risiko in Prozent für 0, 1, 2 und ≥ 3 Punkte. */
export function rcriRisk(points: number): number {
  if (points <= 0) return 0.4
  if (points === 1) return 0.9
  if (points === 2) return 6.6
  return 11
}

/* ------------------------------------------------------------------ */
/* STOP-BANG (Chung): 8 Fragen, je 1 Punkt */

export type OsaRisk = 'niedrig' | 'intermediär' | 'hoch'

/**
 * 0–2 Punkte niedriges, 3–4 intermediäres, 5–8 hohes Risiko für eine
 * mittel- bis schwergradige OSA. Bei 3–4 Punkten gilt das Risiko als hoch,
 * wenn ≥ 2 der vier STOP-Fragen positiv sind und zusätzlich männliches
 * Geschlecht, BMI > 35 kg/m² oder Halsumfang > 40 cm vorliegt.
 */
export function stopBangRisk(answers: boolean[]): OsaRisk {
  const total = answers.filter(Boolean).length
  if (total >= 5) return 'hoch'
  if (total <= 2) return 'niedrig'
  const stop = answers.slice(0, 4).filter(Boolean).length
  // Reihenfolge: S, T, O, P, B (BMI), A, N (Hals), G (männlich)
  if (stop >= 2 && (answers[4] || answers[6] || answers[7])) return 'hoch'
  return 'intermediär'
}

/* ------------------------------------------------------------------ */
/* DOAK-Pause vor elektiven Eingriffen, DGAI/DGCH/DGIM 2024, Tab. 10 */

export type Doak = 'dabigatran' | 'xa'
export type Bleeding = 'niedrig' | 'mittel' | 'hoch'

/**
 * Mindestabstand zwischen letzter Einnahme und Eingriff in Stunden.
 * Bei niedrigem Blutungsrisiko 12–24 h (je nach Einnahmefrequenz), hier 24 h.
 * `null`: nicht indiziert (Dabigatran bei GFR < 30 ml/min).
 */
export function doakPauseHours(drug: Doak, gfr: number, bleeding: Bleeding): number | null {
  if (gfr < 15) return null
  if (bleeding === 'niedrig') return 24
  const high = bleeding === 'hoch'
  if (drug === 'xa') {
    if (gfr >= 30) return high ? 48 : 24
    return high ? 48 : 36
  }
  if (gfr < 30) return null
  if (gfr >= 80) return high ? 48 : 24
  if (gfr >= 50) return high ? 72 : 36
  return high ? 96 : 48
}

/* ------------------------------------------------------------------ */
/* Apfel-Score für PONV beim Erwachsenen (Apfel 1999) */

const APFEL = [10, 21, 39, 61, 79]

/** Vorhergesagte PONV-Inzidenz in Prozent für 0–4 Risikofaktoren. */
export function apfelRisk(factors: number): number {
  return APFEL[Math.max(0, Math.min(4, Math.round(factors)))]
}

/**
 * Anzahl prophylaktischer Interventionen nach den Konsensus-Empfehlungen
 * (Gan et al. 2020): 1–2 Risikofaktoren zwei, > 2 Faktoren drei bis vier
 * Maßnahmen; ohne Risikofaktor keine oder eine.
 */
export function ponvProphylaxis(factors: number): string {
  if (factors <= 0) return 'keine Routineprophylaxe, allenfalls eine Maßnahme'
  if (factors <= 2) return 'zwei Maßnahmen (z. B. Dexamethason und 5-HT₃-Antagonist)'
  return 'drei bis vier Maßnahmen, zusätzlich TIVA mit Propofol und Opioidreduktion'
}

/* ------------------------------------------------------------------ */
/* Sauerstoffgabe: Näherung der FiO₂ nach Zwißler Kap. 71, Tab. 4 */

/** Nasensonde: ungefähr 20 % + 4 % je l/min, sinnvoll bis 6 l/min. */
export function fio2Nasal(flow: number): number {
  return Math.min(44, 20 + 4 * flow)
}

/** Einfache Gesichtsmaske: ab 5 l/min, ungefähr 20 % + 4 % je l/min bis 10 l/min. */
export function fio2Mask(flow: number): number {
  if (flow < 5) return NaN
  return Math.min(60, 20 + 4 * flow)
}

/* ------------------------------------------------------------------ */
/* Modifizierter Aldrete-Score: fünf Kategorien à 0–2 Punkte, Verlegung ab 9 */

export const ALDRETE = [
  { name: 'Aktivität', levels: ['bewegt keine Extremität', 'bewegt zwei Extremitäten', 'bewegt alle vier Extremitäten'] },
  { name: 'Atmung', levels: ['Apnoe', 'Dyspnoe oder flache Atmung', 'atmet tief durch und hustet'] },
  { name: 'Kreislauf', levels: ['RR ± > 50 % vom Ausgangswert', 'RR ± 20–50 %', 'RR ± < 20 %'] },
  { name: 'Bewusstsein', levels: ['nicht erweckbar', 'durch Ansprache erweckbar', 'wach und orientiert'] },
  { name: 'Sauerstoffsättigung', levels: ['SpO₂ < 90 % trotz O₂', 'braucht O₂ für SpO₂ > 90 %', 'SpO₂ > 92 % unter Raumluft'] },
] as const

export function aldreteTotal(scores: number[]): number {
  return scores.reduce((a, b) => a + b, 0)
}

export function aldreteReady(scores: number[]): boolean {
  return aldreteTotal(scores) >= 9 && scores.every((s) => s > 0)
}

/* ------------------------------------------------------------------ */
/* Perioperative Hypothermie: dreiphasiger Verlauf der Kerntemperatur */

/**
 * Kerntemperatur [°C] t Minuten nach Einleitung einer Allgemeinanästhesie
 * ohne aktive Wärmung. Phase 1: Umverteilung (etwa 1–1,5 °C in der ersten
 * Stunde), Phase 2: lineare Abnahme durch Wärmeverlust > Produktion,
 * Phase 3: Plateau durch periphere Vasokonstriktion bei etwa 34,5 °C.
 * Prewarming verkleinert die Umverteilung, aktive Wärmung flacht Phase 2 ab.
 */
export function coreTemp(t: number, opts: { prewarm: boolean; activeWarming: boolean; start?: number }): number {
  const start = opts.start ?? 36.8
  const redistrib = opts.prewarm ? 0.4 : 1.3
  const phase1 = redistrib * (1 - Math.exp(-t / 22))
  const slope = opts.activeWarming ? 0.05 : 0.5 // °C pro Stunde nach der ersten Stunde
  const phase2 = t > 60 ? (slope * (t - 60)) / 60 : 0
  const floor = opts.activeWarming ? start - redistrib - 0.3 : 34.5
  return Math.max(floor, start - phase1 - phase2)
}

/* ------------------------------------------------------------------ */
/* Remorphinisierung: Opioidwirkung und Naloxonantagonismus */

/** Relative Opioidwirkung (0–1) nach Einmalgabe mit Halbwertszeit hl [min]. */
export function opioidEffect(t: number, halfLife: number): number {
  return Math.exp((-Math.LN2 * t) / halfLife)
}

/**
 * Antagonisierter Anteil (0–1) nach Naloxon-Bolus zum Zeitpunkt tn mit
 * einer Wirkdauer von etwa 30–45 min (Halbwertszeit ~ 30 min am Rezeptor).
 */
export function naloxoneBlock(t: number, tn: number): number {
  if (t < tn) return 0
  return Math.exp((-Math.LN2 * (t - tn)) / 30)
}

/** Netto-Atemdepression: Opioidwirkung, vermindert um den antagonisierten Anteil. */
export function netDepression(t: number, halfLife: number, tn: number): number {
  return opioidEffect(t, halfLife) * (1 - Math.min(1, 1.2 * naloxoneBlock(t, tn)))
}

/* ---------------------------------------------------------------------------
 * Risikomodifikation vor dem Eingriff
 * ------------------------------------------------------------------------ */

export interface CessationStep {
  weeks: number
  label: string
  detail: string
}

/** Was sich nach dem Rauchstopp in welcher Zeit ändert. */
export const CESSATION_STEPS: CessationStep[] = [
  { weeks: 0, label: 'nach 12 bis 24 Stunden', detail: 'Kohlenmonoxid und Nikotin sind eliminiert, das Sauerstoffangebot steigt' },
  { weeks: 1, label: 'nach 1 bis 2 Wochen', detail: 'Sekretproduktion und bronchiale Reagibilität nehmen vorübergehend zu' },
  { weeks: 4, label: 'nach 4 Wochen', detail: 'Zilienfunktion und Wundheilung bessern sich, die Komplikationsrate fällt messbar' },
  { weeks: 8, label: 'nach 8 Wochen und mehr', detail: 'das pulmonale Risiko nähert sich dem des Nichtrauchers' },
]

/**
 * Relatives Risiko pulmonaler Komplikationen nach Dauer der Nikotinkarenz,
 * bezogen auf den Nichtraucher (1,0). Der frühe, leicht ungünstige Verlauf in
 * den ersten Wochen bildet die vorübergehend vermehrte Sekretion ab.
 */
export function smokingPulmonaryRisk(weeksAbstinent: number): number {
  const start = 1.8
  if (weeksAbstinent <= 0) return start
  if (weeksAbstinent <= 2) return start + 0.1 * weeksAbstinent
  const fromTwo = weeksAbstinent - 2
  const risk = 1 + (start + 0.2 - 1) * Math.exp(-fromTwo / 5)
  return Math.max(1, risk)
}

/** Relatives Risiko von Wundheilungsstörungen nach Dauer der Karenz. */
export function smokingWoundRisk(weeksAbstinent: number): number {
  const start = 2.1
  return Math.max(1, 1 + (start - 1) * Math.exp(-Math.max(0, weeksAbstinent) / 4))
}

export interface ModificationMeasure {
  id: string
  label: string
  lead: string
  effect: string
}

/** Maßnahmen vor einem elektiven Eingriff, nach benötigtem Vorlauf geordnet. */
export const MODIFICATION_MEASURES: ModificationMeasure[] = [
  { id: 'anaemie', label: 'Anämie abklären und behandeln', lead: '4 Wochen', effect: 'intravenöses Eisen wirkt in 2 bis 3 Wochen; halbiert die Transfusionswahrscheinlichkeit' },
  { id: 'nikotin', label: 'Nikotinkarenz', lead: '4 bis 8 Wochen', effect: 'weniger pulmonale Komplikationen und Wundheilungsstörungen' },
  { id: 'alkohol', label: 'Alkoholkarenz', lead: '4 Wochen', effect: 'weniger Infektionen, Blutungen und kardiopulmonale Komplikationen' },
  { id: 'ernaehrung', label: 'Ernährungstherapie bei Mangelernährung', lead: '7 bis 14 Tage', effect: 'weniger Wundinfektionen und Anastomoseninsuffizienzen' },
  { id: 'training', label: 'Körperliches Training', lead: '2 bis 4 Wochen', effect: 'bessere Belastbarkeit, weniger pulmonale Komplikationen' },
  { id: 'diabetes', label: 'Blutzuckereinstellung prüfen', lead: '2 bis 4 Wochen', effect: 'HbA1c über 8,5 % spricht für eine Verschiebung bei elektiven Eingriffen' },
]
