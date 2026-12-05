/**
 * Rechenmodelle für das Kapitel Atemwegsmanagement (unit-getestet).
 */
import { severinghaus } from '../physiology'

export interface ApnoeaInput {
  /** Funktionelle Residualkapazität in ml. */
  frc: number
  /** Sauerstoffverbrauch in ml/min. */
  vo2: number
  /** Endexspiratorische (≈ alveoläre) O₂-Fraktion zu Beginn der Apnoe, 0,15 (Raumluft) bis 0,95. */
  feo2: number
  /** Körpergewicht in kg, für den Sauerstoffspeicher des Blutes. */
  weight: number
  /** Hämoglobin in g/dl. */
  hb?: number
}

/** Barometerdruck minus Wasserdampfdruck in mmHg. */
const PDRY = 713

/**
 * Sauerstoffvorrat eines Patienten in Apnoe bei gegebenem alveolärem PO₂ (mmHg):
 * Gas in der FRC plus an Hämoglobin gebundener Sauerstoff im Blut. Das Blut wird
 * vereinfachend als ein Kompartiment mit arterieller Sättigung behandelt.
 */
export function oxygenStore(pao2: number, { frc, weight, hb = 14 }: Pick<ApnoeaInput, 'frc' | 'weight' | 'hb'>) {
  const lung = (frc * pao2) / PDRY
  const bloodCapacity = weight * 0.07 * 10 * hb * 1.34 // 70 ml Blut/kg, ml O₂ bei voller Sättigung
  return lung + bloodCapacity * severinghaus(pao2)
}

/**
 * Verlauf der Sättigung in Apnoe ohne apnoeische Oxygenierung.
 * Ausgangspunkt ist der alveoläre PO₂ = FetO₂ · (PB − PH₂O).
 * Der Vorrat nimmt linear mit dem O₂-Verbrauch ab; der PO₂ wird je Schritt aus dem
 * verbleibenden Vorrat zurückgerechnet. Rückgabe: Punkte [Minuten, SpO₂ 0..1].
 */
export function desaturationCurve(input: ApnoeaInput, tMax = 12, dt = 0.05) {
  const p0 = input.feo2 * PDRY
  const s0 = oxygenStore(p0, input)
  const points: [number, number][] = []
  for (let t = 0; t <= tMax + 1e-9; t += dt) {
    const store = s0 - input.vo2 * t
    const p = invertStore(store, input)
    points.push([t, severinghaus(p)])
  }
  return points
}

function invertStore(store: number, input: ApnoeaInput) {
  if (store <= 0) return 0
  let lo = 0
  let hi = 760
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (oxygenStore(mid, input) > store) hi = mid
    else lo = mid
  }
  return (lo + hi) / 2
}

/** Zeit in Minuten, bis die Sättigung unter einen Schwellenwert fällt. */
export function timeToSat(input: ApnoeaInput, threshold = 0.9) {
  const curve = desaturationCurve(input, 20, 0.02)
  const hit = curve.find(([, s]) => s < threshold)
  return hit ? hit[0] : Infinity
}

export const APNOEA_PRESETS = {
  erwachsen: { label: 'Erwachsene, normalgewichtig', frc: 2500, vo2: 250, weight: 70 },
  adipoes: { label: 'Adipositas (BMI 45)', frc: 1200, vo2: 350, weight: 127 },
  schwanger: { label: 'Schwangere am Termin', frc: 1800, vo2: 330, weight: 75 },
  kind: { label: 'Kleinkind, 10 kg', frc: 250, vo2: 65, weight: 10 },
} as const
