/**
 * Formeln der Erregungsphysiologie und der neuromuskulären Übertragung.
 *
 * Die Funktionen sind rein und durch Tests gegen bekannte Normwerte
 * abgesichert; die Widgets rechnen ausschließlich mit ihnen.
 */

/** Gaskonstante in J/(mol·K). */
export const R = 8.314
/** Faraday-Konstante in C/mol. */
export const F = 96485

export const kelvin = (tempC: number) => tempC + 273.15

/**
 * Gleichgewichtspotenzial eines Ions nach Nernst, in mV.
 *
 * @param outside Konzentration außen (mmol/l)
 * @param inside Konzentration innen (mmol/l)
 * @param valence Ladungszahl (K⁺ und Na⁺ +1, Ca²⁺ +2, Cl⁻ −1)
 */
export function nernst(outside: number, inside: number, valence = 1, tempC = 37) {
  return ((R * kelvin(tempC)) / (valence * F)) * Math.log(outside / inside) * 1000
}

export interface GoldmanInput {
  /** Permeabilitäten, relativ zueinander. */
  pK: number
  pNa: number
  pCl: number
  kOut: number
  kIn: number
  naOut: number
  naIn: number
  clOut: number
  clIn: number
  tempC?: number
}

/** Membranpotenzial nach Goldman, Hodgkin und Katz, in mV. Chlorid geht seitenverkehrt ein. */
export function goldman(i: GoldmanInput) {
  const num = i.pK * i.kOut + i.pNa * i.naOut + i.pCl * i.clIn
  const den = i.pK * i.kIn + i.pNa * i.naIn + i.pCl * i.clOut
  return ((R * kelvin(i.tempC ?? 37)) / F) * Math.log(num / den) * 1000
}

/** Normale intra- und extrazelluläre Konzentrationen (mmol/l) der Nervenzelle. */
export const IONS = {
  k: { out: 4.5, in: 140, valence: 1 },
  na: { out: 145, in: 15, valence: 1 },
  cl: { out: 110, in: 10, valence: -1 },
  ca: { out: 2.4, in: 0.0001, valence: 2 },
} as const

/** Ruhepermeabilitäten der Nervenzelle, relativ zu PK = 1. */
export const REST_PERM = { pK: 1, pNa: 0.04, pCl: 0.45 }

/**
 * Leitungsgeschwindigkeit in m/s, grob nach Fasertyp.
 *
 * Myelinisierte Fasern: etwa 6 × Durchmesser in µm; marklose Fasern wachsen
 * nur mit der Wurzel des Durchmessers.
 */
export function conductionVelocity(diameterUm: number, myelinated: boolean) {
  return myelinated ? 6 * diameterUm : 1.5 * Math.sqrt(diameterUm)
}

/**
 * Einzelzuckungshöhe bei nichtdepolarisierender Blockade, relativ zum
 * Ausgangswert.
 *
 * Die Endplatte hat eine große Sicherheitsreserve: Erst ab etwa 75 Prozent
 * besetzter Rezeptoren fällt die Antwort ab, bei 90 bis 95 Prozent erlischt
 * sie. Modelliert als Sigmoide über diesem Bereich.
 */
export function twitchHeight(occupancy: number) {
  const o = Math.min(1, Math.max(0, occupancy))
  if (o <= 0.75) return 1
  if (o >= 0.95) return 0
  const x = (o - 0.75) / 0.2
  return 1 - x ** 1.6
}

/**
 * Train-of-four: vier Reize mit 2 Hz. Bei nichtdepolarisierender Blockade
 * ermüdet die Antwort (Fade), weil präsynaptische Rezeptoren die
 * Transmitterfreisetzung drosseln; bei depolarisierender Blockade (Phase I)
 * sind alle vier Antworten gleich hoch.
 */
export function trainOfFour(occupancy: number, kind: 'nondepolarising' | 'depolarising' = 'nondepolarising') {
  const t1 = twitchHeight(occupancy)
  if (kind === 'depolarising') return [t1, t1, t1, t1]
  // Fade: nimmt mit der Blockadetiefe zu, T4/T1 fällt vor T1 selbst ab
  const fade = Math.min(1, Math.max(0, (occupancy - 0.5) / 0.4))
  return [1, 2, 3, 4].map((n) => t1 * (1 - fade * 0.28 * (n - 1)) ) .map((v) => Math.max(0, v))
}

/** TOF-Ratio T4/T1; 0, wenn keine erste Antwort mehr auftritt. */
export function tofRatio(twitches: number[]) {
  return twitches[0] > 0 ? twitches[3] / twitches[0] : 0
}

/** Zahl der sichtbaren Antworten: alles unter 10 Prozent der Ausgangshöhe gilt als nicht sichtbar. */
export function tofCount(twitches: number[]) {
  return twitches.filter((t) => t >= 0.1).length
}

/**
 * Räumliche und zeitliche Summation postsynaptischer Potenziale.
 * Jedes exzitatorische Potenzial klingt mit einer Zeitkonstante von etwa
 * 15 ms ab; erreicht die Summe die Schwelle, entsteht ein Aktionspotenzial.
 */
export const EPSP_TAU_MS = 15
export const EPSP_AMPLITUDE_MV = 1.8
export const IPSP_AMPLITUDE_MV = -1.4

export interface SummationResult {
  /** Membranpotenzial am Axonhügel, mV */
  potential: number
  fires: boolean
}

export function summation(
  inputs: number,
  intervalMs: number,
  inhibitory: number,
  restMv = -70,
  thresholdMv = -55,
): SummationResult {
  let sum = 0
  for (let i = 0; i < inputs; i++) sum += EPSP_AMPLITUDE_MV * Math.exp((-i * intervalMs) / EPSP_TAU_MS)
  sum += inhibitory * IPSP_AMPLITUDE_MV
  const potential = restMv + sum
  return { potential, fires: potential >= thresholdMv }
}

export interface FiberClass {
  name: string
  diameterUm: string
  velocity: string
  myelin: boolean
  funktion: string
  blockOrder: number
}

/** Fasertypen nach Erlanger und Gasser mit der Reihenfolge der Blockade durch Lokalanästhetika. */
export const FIBER_CLASSES: FiberClass[] = [
  { name: 'Aα', diameterUm: '12–20', velocity: '70–120 m/s', myelin: true, funktion: 'Motorik, Propriozeption', blockOrder: 5 },
  { name: 'Aβ', diameterUm: '5–12', velocity: '30–70 m/s', myelin: true, funktion: 'Berührung, Druck', blockOrder: 4 },
  { name: 'Aγ', diameterUm: '3–6', velocity: '15–30 m/s', myelin: true, funktion: 'Muskelspindeltonus', blockOrder: 3 },
  { name: 'Aδ', diameterUm: '2–5', velocity: '12–30 m/s', myelin: true, funktion: 'erster Schmerz, Kälte', blockOrder: 2 },
  { name: 'B', diameterUm: '< 3', velocity: '3–15 m/s', myelin: true, funktion: 'präganglionär sympathisch', blockOrder: 1 },
  { name: 'C', diameterUm: '0,4–1,2', velocity: '0,5–2 m/s', myelin: false, funktion: 'zweiter Schmerz, Wärme, postganglionär', blockOrder: 2 },
]
