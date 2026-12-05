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
