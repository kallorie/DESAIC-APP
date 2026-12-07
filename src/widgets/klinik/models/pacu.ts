/**
 * Modelle zum Kapitel Aufwachraum und postoperative Versorgung.
 * Apfel-Score, Sauerstoffgabe, Aldrete-Score (fünf Kategorien) und
 * Remorphinisierung liegen bereits in ./prepacu und werden dort genutzt.
 */

/* ------------------------------------------------------------------ */
/* PONV: Koivuranta-Score (fünf Faktoren), Werte nach Zwißler Kap. 71, Tab. 2 */

const KOIVURANTA = [18, 20, 40, 55, 75, 90]

/** Vorhergesagte PONV-Inzidenz in Prozent für 0–5 Faktoren nach Koivuranta. */
export function koivurantaRisk(factors: number): number {
  return KOIVURANTA[Math.max(0, Math.min(5, Math.round(factors)))]
}

/* ------------------------------------------------------------------ */
/* Kreislauf: relative Abweichung vom präoperativen Ausgangswert */

/** Abweichung des aktuellen vom Ausgangsdruck in Prozent (negativ = Abfall). */
export function pressureDeviation(baseline: number, current: number): number {
  if (baseline <= 0) return 0
  return ((current - baseline) / baseline) * 100
}

export type PressureState = 'Hypotension' | 'Hypertension' | 'im Zielbereich'

/** Therapiebedürftig ist eine Abweichung um mehr als 20 % vom Ausgangswert. */
export function pressureState(baseline: number, current: number): PressureState {
  const d = pressureDeviation(baseline, current)
  if (d < -20) return 'Hypotension'
  if (d > 20) return 'Hypertension'
  return 'im Zielbereich'
}

/* ------------------------------------------------------------------ */
/* Verlegungs- und Entlassungsscores */

export interface ScoreItem {
  name: string
  levels: readonly [string, string, string]
}

export interface DischargeScore {
  id: 'aldrete' | 'erweitert' | 'padss'
  label: string
  items: readonly ScoreItem[]
  threshold: number
  noZero: boolean
  goal: string
}

/** Erweiterter Aldrete-Score mit sieben Kategorien (Zwißler Kap. 71, Tab. 11). */
export const ALDRETE_EXT: DischargeScore = {
  id: 'erweitert',
  label: 'erweiterter Aldrete-Score',
  threshold: 12,
  noZero: true,
  goal: 'Verlegung auf die Normalstation',
  items: [
    { name: 'Bewusstsein', levels: ['nur durch Rütteln erweckbar', 'durch leichte Reize erweckbar', 'wach und orientiert'] },
    { name: 'Motorik', levels: ['keine Bewegung', 'eingeschränkt', 'alle Extremitäten frei'] },
    { name: 'Kreislauf', levels: ['RR über 30 % abweichend', 'RR 15–30 % abweichend', 'RR unter 15 % abweichend'] },
    { name: 'Atmung', levels: ['Dyspnoe, schwacher Husten', 'Tachypnoe, Husten gut', 'tiefe Atemzüge möglich'] },
    { name: 'Sättigung', levels: ['unter 90 % trotz O₂', 'braucht O₂', 'über 90 % mit Raumluft'] },
    { name: 'Schmerz', levels: ['anhaltend stark', 'mit i.v.-Analgetika beherrscht', 'keiner oder leicht'] },
    { name: 'Übelkeit', levels: ['anhaltendes Erbrechen', 'vorübergehende Übelkeit', 'keine oder leichte Übelkeit'] },
  ],
}

/** Klassischer modifizierter Aldrete-Score mit fünf Kategorien, Verlegung ab 9 Punkten. */
export const ALDRETE_5: DischargeScore = {
  id: 'aldrete',
  label: 'Aldrete-Score',
  threshold: 9,
  noZero: true,
  goal: 'Verlegung aus dem Aufwachraum',
  items: [
    { name: 'Aktivität', levels: ['keine Extremität', 'zwei Extremitäten', 'alle vier Extremitäten'] },
    { name: 'Atmung', levels: ['Apnoe', 'Dyspnoe, flache Atmung', 'tiefe Atmung, Husten'] },
    { name: 'Kreislauf', levels: ['RR über 50 % abweichend', 'RR 20–50 % abweichend', 'RR unter 20 % abweichend'] },
    { name: 'Bewusstsein', levels: ['nicht erweckbar', 'auf Ansprache erweckbar', 'wach und orientiert'] },
    { name: 'Sättigung', levels: ['unter 90 % trotz O₂', 'braucht O₂', 'über 92 % mit Raumluft'] },
  ],
}

/** Postanesthetic Discharge Scoring System für die Entlassung ambulanter Patienten nach Hause. */
export const PADSS: DischargeScore = {
  id: 'padss',
  label: 'PADSS',
  threshold: 9,
  noZero: false,
  goal: 'Entlassung nach Hause (ambulant)',
  items: [
    { name: 'Vitalzeichen', levels: ['über 40 % abweichend', '20–40 % abweichend', 'unter 20 % abweichend'] },
    { name: 'Gehfähigkeit', levels: ['nicht möglich, Schwindel', 'nur mit Hilfe', 'sicher, kein Schwindel'] },
    { name: 'Übelkeit', levels: ['stark', 'mäßig', 'minimal'] },
    { name: 'Schmerz', levels: ['stark', 'mäßig', 'gering, oral beherrschbar'] },
    { name: 'Blutung', levels: ['stark', 'mäßig', 'minimal'] },
  ],
}

export const DISCHARGE_SCORES = [ALDRETE_5, ALDRETE_EXT, PADSS] as const

export function scoreTotal(values: number[]): number {
  return values.reduce((a, b) => a + b, 0)
}

export function scoreMax(score: DischargeScore): number {
  return score.items.length * 2
}

/** Erfüllt die Punktzahl das Kriterium? Bei noZero darf keine Kategorie 0 Punkte haben. */
export function scoreReady(score: DischargeScore, values: number[]): boolean {
  if (values.length !== score.items.length) return false
  if (score.noZero && values.some((v) => v === 0)) return false
  return scoreTotal(values) >= score.threshold
}

/* ------------------------------------------------------------------ */
/* Bromage-Score nach rückenmarknaher Anästhesie */

export const BROMAGE = [
  'Bromage 0: freie Beugung in Hüfte, Knie und Fuß',
  'Bromage I: Knie und Fuß beweglich, Bein nicht gestreckt anhebbar',
  'Bromage II: nur der Fuß beweglich',
  'Bromage III: komplette motorische Blockade',
] as const

/** Verlegung nach Regionalanästhesie erst bei rückläufiger Blockade unter Bromage II. */
export function bromageReady(grade: number): boolean {
  return grade < 2
}
