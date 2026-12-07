/**
 * Modelle zur Akutschmerztherapie: Reiz-Antwort-Kurven bei Sensibilisierung,
 * Interventionsgrenzen der Schmerzmessung und eine einfache Simulation der
 * patientenkontrollierten intravenösen Analgesie (PCIA). Didaktische Näherungen.
 */

export type SensState = 'normal' | 'peripher' | 'zentral'

/**
 * Schmerzintensität (0–10) für eine Reizstärke (0–10). Periphere Sensibilisierung
 * senkt die Schwelle (primäre Hyperalgesie), zentrale Sensibilisierung zusätzlich
 * die Steilheit und lässt schon schwache Reize schmerzen (Allodynie).
 */
export function painResponse(stimulus: number, s: SensState): number {
  const threshold = s === 'normal' ? 5 : s === 'peripher' ? 3.5 : 1.5
  const gain = s === 'zentral' ? 1.6 : 1.3
  return Math.max(0, Math.min(10, (stimulus - threshold) * gain))
}

/** Schwelle der Schmerzhaftigkeit: Reizstärke, ab der ein Schmerz empfunden wird. */
export function painThreshold(s: SensState): number {
  return s === 'normal' ? 5 : s === 'peripher' ? 3.5 : 1.5
}

/** Interventionsgrenze: in Ruhe über 3, unter Belastung über 5 auf der NRS behandlungsbedürftig. */
export function needsTreatment(nrs: number, load: boolean): boolean {
  return load ? nrs > 5 : nrs > 3
}

export interface PcaSettings {
  /** Bolus in mg. */
  bolus: number
  /** Sperrintervall in min. */
  lockout: number
  /** Basalrate in mg/h. */
  basal: number
  /** Initiale Titrationsdosis in mg. */
  loading: number
  /** Eliminationshalbwertszeit in min. */
  halfLife?: number
}

/** Schwellen der Opioidmenge im Körper (mg Piritramid-Äquivalent, schematisch). */
export const PCA_LEVELS = { meac: 6, sedation: 12, apnoea: 16 }

export interface PcaPoint {
  t: number
  amount: number
  bolus: boolean
}

/**
 * Simulation über `minutes` in 1-min-Schritten. Die Patientin fordert einen Bolus an,
 * sobald die Menge unter die minimale effektive Analgetikakonzentration fällt, sofern
 * das Sperrintervall abgelaufen ist und sie nicht sediert ist. Eine Basalrate läuft
 * unabhängig davon weiter: Hierin liegt das Risiko der Atemdepression.
 */
export function simulatePca(p: PcaSettings, minutes = 720): { points: PcaPoint[]; boluses: number; total: number; max: number } {
  const k = Math.LN2 / (p.halfLife ?? 240)
  let a = p.loading
  let last = -Infinity
  let boluses = 0
  let total = p.loading
  let max = a
  const points: PcaPoint[] = [{ t: 0, amount: a, bolus: false }]
  for (let t = 1; t <= minutes; t++) {
    a = a * Math.exp(-k) + p.basal / 60
    total += p.basal / 60
    let bolus = false
    if (a < PCA_LEVELS.meac && a < PCA_LEVELS.sedation && t - last >= p.lockout) {
      a += p.bolus
      total += p.bolus
      last = t
      boluses++
      bolus = true
    }
    max = Math.max(max, a)
    points.push({ t, amount: a, bolus })
  }
  return { points, boluses, total, max }
}
