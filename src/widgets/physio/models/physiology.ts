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

/**
 * Totraum und alveoläre Ventilation.
 *
 * Volumina in ml, Frequenz je Minute, Partialdrücke in kPa.
 */

/** Anatomischer Totraum als Näherung: etwa 2 ml je kg Idealgewicht. */
export const anatomicalDeadSpace = (idealWeightKg: number) => 2 * idealWeightKg

/** Totraumanteil am Atemzugvolumen. */
export function deadSpaceFraction(deadSpace: number, tidalVolume: number) {
  if (tidalVolume <= 0) return Number.NaN
  return deadSpace / tidalVolume
}

/** Alveoläre Minutenventilation: Frequenz · (Atemzugvolumen − Totraum). */
export function alveolarVentilation(tidalVolume: number, deadSpace: number, rate: number) {
  return Math.max(0, tidalVolume - deadSpace) * rate
}

/**
 * Bohr-Gleichung: Totraumanteil aus alveolärem und gemischt-exspiratorischem
 * CO₂. Enghoff ersetzt den alveolären durch den arteriellen Wert, der am
 * Patienten messbar ist, und erfasst damit zusätzlich die Shuntwirkung.
 */
export function bohrDeadSpace(pAco2: number, peco2: number) {
  if (pAco2 <= 0) return Number.NaN
  return (pAco2 - peco2) / pAco2
}

export const enghoffDeadSpace = (paco2: number, peco2: number) => bohrDeadSpace(paco2, peco2)

/**
 * PaCO₂ im Gleichgewicht: proportional zur CO₂-Produktion und umgekehrt
 * proportional zur alveolären Ventilation. Bezug ist ein PaCO₂ von 5,3 kPa
 * bei 4200 ml/min alveolärer Ventilation und normaler CO₂-Produktion.
 */
export function paco2From(alveolarVentilationMl: number, vco2Factor = 1, reference = 4200) {
  if (alveolarVentilationMl <= 0) return Number.POSITIVE_INFINITY
  return (5.3 * vco2Factor * reference) / alveolarVentilationMl
}

/**
 * West-Zonen der Lunge aus dem Verhältnis von Alveolardruck, arteriellem und
 * venösem Druck auf der jeweiligen Höhe. Alle Drücke in cmH₂O.
 */
export type WestZone = 1 | 2 | 3
export function westZone(alveolar: number, arterial: number, venous: number): WestZone {
  if (alveolar > arterial) return 1
  if (alveolar > venous) return 2
  return 3
}

/**
 * Druck in einem Gefäß auf einer Höhe über dem Herzen: je cm Höhe fällt der
 * Druck um 1 cmH₂O (etwa 0,74 mmHg).
 */
export const pressureAtHeight = (pressureAtHeart: number, heightCm: number) => pressureAtHeart - heightCm

/**
 * CO₂-Transportformen im Blut. Rückgabe in mmol/l nach den von Geers und
 * Gros zusammengestellten Werten: gelöst, Bikarbonat und Carbamat.
 */
export const CO2_CONTENT = {
  arterial: { dissolved: 1.08, bicarbonate: 18.53, carbamate: 1.05 },
  venous: { dissolved: 1.24, bicarbonate: 19.97, carbamate: 1.14 },
} as const

export function co2Content(side: 'arterial' | 'venous') {
  const c = CO2_CONTENT[side]
  return { ...c, total: c.dissolved + c.bicarbonate + c.carbamate }
}

/** Anteile der drei Formen am Transport, also an der arteriovenösen Differenz. */
export function co2TransportShares() {
  const a = CO2_CONTENT.arterial
  const v = CO2_CONTENT.venous
  const d = { dissolved: v.dissolved - a.dissolved, bicarbonate: v.bicarbonate - a.bicarbonate, carbamate: v.carbamate - a.carbamate }
  const total = d.dissolved + d.bicarbonate + d.carbamate
  return { ...d, total, share: { dissolved: d.dissolved / total, bicarbonate: d.bicarbonate / total, carbamate: d.carbamate / total } }
}

/* ---------------------------------------------------------------------------
 * Atemmechanik: Compliance, Resistance, Zeitkonstante und Atemarbeit
 * ------------------------------------------------------------------------ */

/** Transmuraler Druck einer Alveole nach Laplace: P = 2 · γ / r. */
export function laplacePressure(surfaceTension: number, radiusM: number) {
  return (2 * surfaceTension) / radiusM
}

/**
 * Zeitkonstante in Sekunden: τ = R · C. Nach einer Zeitkonstante sind 63 %
 * des Volumenausgleichs erfolgt, nach drei 95 %, nach vier 98 %.
 * Resistance in mbar · s/l, Compliance in l/mbar.
 */
export function timeConstant(resistance: number, complianceLPerMbar: number) {
  return resistance * complianceLPerMbar
}

/** Anteil des ausgeglichenen Volumens nach n Zeitkonstanten. */
export function equilibrated(tau: number, seconds: number) {
  return 1 - Math.exp(-seconds / tau)
}

export interface WorkInput {
  /** Alveoläre Ventilation in Litern je Minute; sie wird konstant gehalten. */
  alveolarVentilation: number
  /** Compliance des Atemapparats in l/mbar. */
  compliance: number
  /** Resistance in mbar · s/l. */
  resistance: number
  /** Totraum in Litern. */
  deadSpace: number
}

export interface WorkResult {
  elastic: number
  resistive: number
  total: number
  tidalVolume: number
  minuteVolume: number
}

/**
 * Atemarbeit je Minute nach dem Ansatz von Otis, bei konstanter alveolärer
 * Ventilation. Die elastische Arbeit fällt mit steigender Frequenz, weil das
 * Atemzugvolumen kleiner wird; die resistive steigt, weil mehr Totraum
 * bewegt und schneller geströmt wird. Dazwischen liegt das Minimum, das der
 * Körper selbst wählt.
 */
export function breathingWork(rate: number, input: WorkInput): WorkResult {
  const f = Math.max(1, rate)
  const tidalVolume = input.alveolarVentilation / f + input.deadSpace
  const minuteVolume = tidalVolume * f
  const elastic = (f * tidalVolume * tidalVolume) / (2 * input.compliance)
  const resistive = ((Math.PI * Math.PI) / 2) * input.resistance * minuteVolume * minuteVolume * (f / 60)
  return { elastic, resistive, total: elastic + resistive, tidalVolume, minuteVolume }
}

/** Atemfrequenz mit der geringsten Gesamtarbeit, in Schritten von 1/min. */
export function optimalRate(input: WorkInput, min = 5, max = 40) {
  let best = min
  let bestWork = Infinity
  for (let f = min; f <= max; f++) {
    const w = breathingWork(f, input).total
    if (w < bestWork) {
      bestWork = w
      best = f
    }
  }
  return best
}
