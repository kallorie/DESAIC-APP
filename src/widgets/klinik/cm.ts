/** Rechenmodelle für das Kapitel „Patienten mit Begleiterkrankungen“. Lernhilfe, kein Dosierungsrechner. */

export type Sex = 'm' | 'w'

export const bmi = (kg: number, cm: number) => kg / (cm / 100) ** 2

/** Ideales Körpergewicht nach Devine [kg]. */
export const ibw = (cm: number, sex: Sex) => (sex === 'm' ? 50 : 45.5) + 0.91 * (cm - 152.4)

/** Fettfreie Masse (lean body weight) nach Janmahasatian [kg]. */
export function lbw(kg: number, cm: number, sex: Sex) {
  const b = bmi(kg, cm)
  return sex === 'm' ? (9270 * kg) / (6680 + 216 * b) : (9270 * kg) / (8780 + 244 * b)
}

/** Adjustiertes Körpergewicht: IBW + 0,4 · (TBW − IBW) [kg]. */
export const adjbw = (kg: number, cm: number, sex: Sex) => {
  const i = ibw(cm, sex)
  return kg > i ? i + 0.4 * (kg - i) : kg
}

/**
 * Passive Exspiration als Einkompartimentmodell mit Zeitkonstante tau [s].
 * Liefert das im Gleichgewicht gefangene Volumen und den intrinsischen PEEP.
 */
export function autoPeep(vtMl: number, rr: number, ieRatio: number, tau: number, complianceMlPerCm = 50) {
  const tCycle = 60 / rr
  const ti = tCycle / (1 + ieRatio)
  const te = tCycle - ti
  const k = Math.exp(-te / tau)
  const trapped = (vtMl * k) / (1 - k)
  return { ti, te, trapped, peepi: trapped / complianceMlPerCm, endExpFlow: trapped / tau }
}

export interface ChildPughInput {
  bilirubin: number // mg/dl
  albumin: number // g/dl
  inr: number
  ascites: 1 | 2 | 3 // keiner, gering, ausgeprägt
  encephalopathy: 1 | 2 | 3 // keine, Grad I–II, Grad III–IV
}

export function childPugh(x: ChildPughInput) {
  const bil = x.bilirubin < 2 ? 1 : x.bilirubin <= 3 ? 2 : 3
  const alb = x.albumin > 3.5 ? 1 : x.albumin >= 2.8 ? 2 : 3
  const inr = x.inr < 1.7 ? 1 : x.inr <= 2.3 ? 2 : 3
  const points = bil + alb + inr + x.ascites + x.encephalopathy
  const cls = points <= 6 ? 'A' : points <= 9 ? 'B' : 'C'
  return { points, cls: cls as 'A' | 'B' | 'C' }
}
