/** Pure physiology formulas used by the interactive widgets (unit-tested). */

export const MMHG_PER_KPA = 7.50062

/**
 * Severinghaus (1979) O2 dissociation curve.
 * po2 in mmHg, returns saturation 0..1.
 */
export function severinghaus(po2: number) {
  if (po2 <= 0) return 0
  return 1 / (23400 / (po2 ** 3 + 150 * po2) + 1)
}

export interface Conditions {
  pH: number
  tempC: number
  pco2: number // mmHg
  /** Multiplies P50 directly, e.g. for HbF (≈ 19/26.8). */
  p50Factor?: number
}

export const NORMAL: Conditions = { pH: 7.4, tempC: 37, pco2: 40 }

/** Severinghaus "virtual PO2" correction for temperature, pH and PCO2. */
export function virtualFactor({ pH, tempC, pco2, p50Factor = 1 }: Conditions) {
  const exp = 0.024 * (37 - tempC) + 0.4 * (pH - 7.4) + 0.06 * Math.log10(40 / pco2)
  return 10 ** exp / p50Factor
}

export function saturation(po2: number, c: Conditions) {
  return severinghaus(po2 * virtualFactor(c))
}

/** P50 in mmHg under the given conditions (bisection). */
export function p50(c: Conditions) {
  let lo = 1
  let hi = 150
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (saturation(mid, c) < 0.5) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Alveolar gas equation (simplified), all pressures in kPa. */
export function alveolarPO2({ fio2, pb, paco2, rq, ph2o = 6.3 }: { fio2: number; pb: number; paco2: number; rq: number; ph2o?: number }) {
  return fio2 * (pb - ph2o) - paco2 / rq
}

/** Arterial O2 content in ml/dl. hb in g/dl, sao2 0..1, pao2 in kPa. */
export function oxygenContent({ hb, sao2, pao2, huefner = 1.34 }: { hb: number; sao2: number; pao2: number; huefner?: number }) {
  const bound = huefner * hb * sao2
  const dissolved = 0.0225 * pao2 // ml/dl per kPa (= 0.003 ml/dl per mmHg)
  return { bound, dissolved, total: bound + dissolved }
}

/** O2 delivery in ml/min: cardiac output in l/min, content in ml/dl. */
export const oxygenDelivery = (co: number, cao2: number) => co * cao2 * 10

// ---------- Lung volumes (schematic teaching model) ----------

export interface FrcInput {
  age: number
  bmi: number
  supine: boolean
  anaesthesia: boolean
}

/**
 * Schematic FRC in litres for a 175 cm adult.
 * Upright ~3.0 l, independent of age; supine about −0.6 l;
 * general anaesthesia a further ~20 %; obesity lowers FRC roughly exponentially above BMI 25.
 */
export function frc({ bmi, supine, anaesthesia }: FrcInput) {
  let v = 3.0
  if (supine) v -= 0.6
  if (bmi > 25) v *= Math.exp(-0.035 * (bmi - 25))
  if (anaesthesia) v *= 0.8
  return v
}

/**
 * Schematic closing capacity in litres, rising linearly with age so that it
 * reaches supine FRC (2.4 l) at ~44 years and upright FRC (3.0 l) at ~66 years.
 * Obesity raises it slightly. Unaffected by posture.
 */
export function closingCapacity(age: number, bmi = 24) {
  const base = 2.4 + ((age - 44) * 0.6) / 22
  return Math.max(0.8, base + (bmi > 30 ? (bmi - 30) * 0.01 : 0))
}

/** Total respiratory compliance from lung and chest wall compliance (springs in series). */
export const totalCompliance = (cl: number, cw: number) => 1 / (1 / cl + 1 / cw)
