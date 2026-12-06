/** Formeln der Herz-Kreislauf-Physiologie für die interaktiven Grafiken (unit-getestet). */

export interface VentricleInput {
  /** Enddiastolisches Volumen in ml, steht für die Vorlast. */
  edv: number
  /** Endsystolische Elastance Ees in mmHg/ml, steht für die Kontraktilität. */
  ees: number
  /** Arterielle Elastance Ea in mmHg/ml, steht für die Nachlast. */
  ea: number
  /** Herzfrequenz in /min. */
  hr: number
}

/** Volumenachsenabschnitt der endsystolischen Druck-Volumen-Beziehung (ESPVR). */
export const V0 = 10
/** Parameter der enddiastolischen Druck-Volumen-Beziehung (EDPVR), exponentiell. */
const EDPVR = { v0: 5, a: 0.8, b: 0.022 }

/** Enddiastolischer Druck bei gegebenem Volumen, in mmHg. */
export function edPressure(volume: number) {
  return EDPVR.a * (Math.exp(EDPVR.b * Math.max(0, volume - EDPVR.v0)) - 1)
}

/** Endsystolischer Druck der ESPVR bei gegebenem Volumen, in mmHg. */
export const esPressure = (volume: number, ees: number) => Math.max(0, ees * (volume - V0))

export interface LoopResult {
  edv: number
  esv: number
  /** Schlagvolumen in ml. */
  sv: number
  /** Auswurffraktion 0..1. */
  ef: number
  /** Endsystolischer Druck in mmHg, entspricht etwa dem systolischen Druck. */
  pes: number
  /** Enddiastolischer Druck in mmHg. */
  ped: number
  /** Herzzeitvolumen in l/min. */
  co: number
  /** Schlagarbeit in mmHg·ml (Fläche der Schleife, hier als Rechteck genähert). */
  strokeWork: number
  /** Druck-Frequenz-Produkt als grobes Maß des myokardialen O₂-Verbrauchs. */
  ratePressureProduct: number
}

/**
 * Kopplung von Ventrikel und Gefäßsystem: Der Arbeitspunkt liegt dort, wo die
 * endsystolische Druck-Volumen-Beziehung die arterielle Elastance-Gerade schneidet.
 */
export function pvLoop({ edv, ees, ea, hr }: VentricleInput): LoopResult {
  const esv = (ees * V0 + ea * edv) / (ees + ea)
  const sv = Math.max(0, edv - esv)
  const pes = esPressure(esv, ees)
  const ped = edPressure(edv)
  return {
    edv,
    esv,
    sv,
    ef: edv > 0 ? sv / edv : 0,
    pes,
    ped,
    co: (sv * hr) / 1000,
    strokeWork: sv * pes,
    ratePressureProduct: hr * pes,
  }
}

/** Systemischer Gefäßwiderstand in dyn·s·cm⁻⁵ aus MAP, ZVD (mmHg) und HZV (l/min). */
export const svr = (map: number, cvp: number, co: number) => ((map - cvp) * 80) / co

/** Mittlerer arterieller Druck aus systolischem und diastolischem Wert. */
export const map = (sys: number, dia: number) => dia + (sys - dia) / 3

/**
 * Koronarperfusionsdruck des linken Ventrikels in mmHg: Er entsteht in der Diastole,
 * aus der Differenz von diastolischem Aortendruck und linksventrikulärem enddiastolischem Druck.
 */
export const coronaryPerfusionPressure = (aorticDiastolic: number, lvedp: number) => aorticDiastolic - lvedp

/** Dauer der Diastole in Sekunden; die Systole dauert etwa 0,3 s und verkürzt sich kaum. */
export function diastolicTime(hr: number, systoleSeconds = 0.3) {
  return Math.max(0.05, 60 / hr - systoleSeconds)
}

/** Anteil der Diastole am Herzzyklus, 0..1. */
export const diastolicFraction = (hr: number) => diastolicTime(hr) / (60 / hr)

/** Wandspannung nach Laplace für eine Kugel: T = P · r / (2 · h). */
export const wallTension = (pressure: number, radius: number, thickness: number) =>
  (pressure * radius) / (2 * thickness)

/**
 * Venöser Rückstrom und Herzfunktion nach Guyton.
 *
 * Beide Kurven werden über demselben rechtsatrialen Druck (mmHg)
 * aufgetragen; der Schnittpunkt ist der Arbeitspunkt, an dem
 * Herzzeitvolumen und venöser Rückstrom gleich sind. Flüsse in l/min,
 * Widerstände in mmHg je l/min.
 */

/** Mittlerer systemischer Füllungsdruck beim Menschen, etwa 8 bis 12 mmHg. */
export const PMSF_NORMAL = 8
/** Widerstand des venösen Rückstroms, normal etwa 1,2 mmHg je l/min. */
export const VENOUS_RESISTANCE = 1.2
/** Druck, unterhalb dessen die großen Venen am Thoraxeingang kollabieren. */
export const COLLAPSE_PRESSURE = 0

/**
 * Venöser Rückstrom: (P_msf − RAP) / R_venös. Unterhalb des
 * Kollapsdrucks steigt der Fluss nicht weiter, weil die großen Venen
 * zusammenfallen statt sich aufzusaugen.
 */
export function venousReturn(rap: number, pmsf = PMSF_NORMAL, rvr = VENOUS_RESISTANCE, collapse = COLLAPSE_PRESSURE) {
  const effective = Math.max(rap, collapse)
  return Math.max(0, (pmsf - effective) / rvr)
}

/**
 * Herzfunktionskurve als sättigende Näherung: Bei normaler Kontraktilität
 * und einem rechtsatrialen Druck von 2 mmHg ergeben sich 5 l/min.
 * `pPleural` verschiebt die Kurve nach rechts, weil für die Füllung der
 * transmurale und nicht der gemessene Druck zählt.
 */
export const CARDIAC_X0 = -2
export const CARDIAC_MAX = 6.8
export const CARDIAC_LAMBDA = 3

export function cardiacFunction(rap: number, contractility = 1, pPleural = 0) {
  const transmural = rap - pPleural
  if (transmural <= CARDIAC_X0) return 0
  return CARDIAC_MAX * contractility * (1 - Math.exp(-(transmural - CARDIAC_X0) / CARDIAC_LAMBDA))
}

/**
 * Arbeitspunkt: der rechtsatriale Druck, bei dem beide Kurven gleich
 * sind. Bestimmt durch Intervallhalbierung.
 */
export function operatingPoint(pmsf = PMSF_NORMAL, rvr = VENOUS_RESISTANCE, contractility = 1, pPleural = 0) {
  let lo = CARDIAC_X0 + pPleural
  let hi = pmsf
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (cardiacFunction(mid, contractility, pPleural) < venousReturn(mid, pmsf, rvr)) lo = mid
    else hi = mid
  }
  const rap = (lo + hi) / 2
  return { rap, flow: venousReturn(rap, pmsf, rvr) }
}

/** Anteil des gespannten Volumens am Blutvolumen: etwa 15 %. */
export const STRESSED_FRACTION = 0.15
