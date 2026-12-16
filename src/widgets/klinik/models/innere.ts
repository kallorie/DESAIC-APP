/**
 * Modelle für die Kapitel zur Inneren Medizin: Schweregrad der Aortenstenose
 * und Leventhal-Score bei Myasthenia gravis.
 * Vereinfachte Lehrmodelle, keine Behandlungsanweisung.
 */

export type AsGrade = 'leicht' | 'mittelgradig' | 'hochgradig'

/**
 * Schweregrad der Aortenstenose aus Klappenöffnungsfläche (cm²), mittlerem Gradienten (mmHg)
 * und maximaler Flussgeschwindigkeit (m/s). Maßgeblich ist das ungünstigste Kriterium.
 */
export function asGrade(aoa: number, meanGradient: number, vmax: number): AsGrade {
  if (aoa < 1 || meanGradient >= 40 || vmax >= 4) return 'hochgradig'
  if (aoa <= 1.5 || meanGradient >= 20 || vmax >= 3) return 'mittelgradig'
  return 'leicht'
}

/** Vereinfachte Bernoulli-Gleichung: Druckgradient (mmHg) = 4 · v² (v in m/s). */
export function bernoulliGradient(v: number): number {
  return 4 * v * v
}

export interface LeventhalInput {
  /** Krankheitsdauer über 6 Jahre */
  dauer: boolean
  /** chronische Lungenerkrankung */
  copd: boolean
  /** Pyridostigmin-Tagesdosis über 750 mg */
  pyridostigmin: boolean
  /** Vitalkapazität unter 2,9 l */
  vk: boolean
}

/** Leventhal-Score: ab 34 Punkten ist eine postoperative Nachbeatmung wahrscheinlich. */
export function leventhal(i: LeventhalInput): { points: number; highRisk: boolean } {
  const points = (i.dauer ? 12 : 0) + (i.copd ? 10 : 0) + (i.pyridostigmin ? 8 : 0) + (i.vk ? 4 : 0)
  return { points, highRisk: points >= 34 }
}
