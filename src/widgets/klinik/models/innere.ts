/**
 * Modelle für die Kapitel zur Inneren Medizin: Blutdruckschwellen vor elektiven
 * Eingriffen, Schweregrad der Aortenstenose, Leventhal-Score bei Myasthenia gravis
 * und Steroidsubstitution. Vereinfachte Lehrmodelle, keine Behandlungsanweisung.
 */

export type BpDecision = 'normal' | 'erhöht, operabel' | 'Grad 3: Verschieben prüfen'

/** Blutdruck vor elektivem Eingriff; ab 180/110 mmHg wird der Aufschub erwogen. */
export function bpDecision(sys: number, dia: number): BpDecision {
  if (sys >= 180 || dia >= 110) return 'Grad 3: Verschieben prüfen'
  if (sys >= 140 || dia >= 90) return 'erhöht, operabel'
  return 'normal'
}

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

export type StressLevel = 'klein' | 'mittel' | 'groß'

/**
 * Perioperative Hydrocortisongabe bei Nebennierensuppression (mg in 24 h am OP-Tag),
 * vereinfacht nach den gängigen Empfehlungen: kleiner Eingriff Dauerdosis,
 * mittlerer Eingriff 50–75 mg, großer Eingriff 100 mg plus 200 mg/24 h.
 */
export function hydrocortisone(level: StressLevel): { bolus: number; per24h: number } {
  if (level === 'klein') return { bolus: 0, per24h: 0 }
  if (level === 'mittel') return { bolus: 50, per24h: 75 }
  return { bolus: 100, per24h: 200 }
}
