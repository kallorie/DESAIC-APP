/**
 * Rechenmodelle für das Kapitel Neuroanästhesie. Lehrmodelle mit gerundeten Lehrbuchwerten.
 */

/** Intrakranieller Druck (mmHg) nach Zugabe eines Volumens (ml): flacher Kompensationsbereich, dann exponentiell (Langfitt-Kurve). */
export function icp(addedVolume: number, baseline = 8) {
  return Math.min(120, baseline + 2 * (Math.exp(addedVolume / 12) - 1))
}

/** Intrakranielle Compliance dV/dP in ml/mmHg an diesem Punkt der Kurve. */
export const intracranialCompliance = (addedVolume: number) => 6 / Math.exp(addedVolume / 12)

export const cpp = (map: number, icpValue: number, cvp = 0) => map - Math.max(icpValue, cvp)

export interface CbfInput {
  map: number
  paco2: number
  pao2?: number
  /** Rechtsverschiebung der Autoregulation bei chronischer Hypertonie. */
  chronicHypertension?: boolean
  /** Volatiles Anästhetikum in MAC; ab etwa 1 MAC wird die Autoregulation zunehmend aufgehoben. */
  volatileMac?: number
}

export function autoregulationLimits(chronicHypertension = false) {
  return chronicHypertension ? { lower: 80, upper: 170 } : { lower: 60, upper: 150 }
}

/** Zerebraler Blutfluss in ml/100 g/min (Normwert 50). */
export function cbf({ map, paco2, pao2 = 100, chronicHypertension = false, volatileMac = 0 }: CbfInput) {
  const { lower, upper } = autoregulationLimits(chronicHypertension)
  const auto = map < lower ? (50 * map) / lower : map > upper ? 50 * (1 + (map - upper) / 60) : 50
  // druckpassiver Fluss bei aufgehobener Autoregulation, bei normalem MAP gleich 50
  const passive = (50 * map) / 90
  const w = Math.min(1, Math.max(0, volatileMac - 0.5))
  const pressure = (1 - w) * auto + w * passive
  const co2 = 1 + 0.03 * (Math.min(80, Math.max(20, paco2)) - 40)
  const o2 = pao2 < 50 ? 1 + (50 - pao2) / 50 : 1
  const vasodilation = 1 + 0.1 * volatileMac
  return Math.max(0, pressure * co2 * o2 * vasodilation)
}
