/** Formeln für die Abbildungen des Kapitels „Herzfunktion (Sonnet-Version)“. Unit-getestet. */

/** Volumenachsenabschnitt V0 der endsystolischen Druck-Volumen-Beziehung [ml]. */
export const V0 = 10

/** Enddiastolische Druck-Volumen-Beziehung (EDPVR), exponentiell genähert: P = a·(exp(b·(V−v0))−1) [mmHg]. */
export function edpvr(volume: number, stiffness = 1) {
  const a = 0.8 * stiffness
  const b = 0.022
  return a * (Math.exp(b * Math.max(0, volume - 5)) - 1)
}

/** Umkehrfunktion der EDPVR: Volumen [ml], das bei gegebenem Druck [mmHg] erreicht wird. */
export function edvAtPressure(pressure: number, stiffness = 1) {
  const a = 0.8 * stiffness
  return 5 + Math.log(pressure / a + 1) / 0.022
}

export interface Coupling {
  esv: number
  sv: number
  ef: number
  /** Endsystolischer Druck [mmHg], näherungsweise systolischer Druck. */
  pes: number
  /** Herzzeitvolumen [l/min]. */
  co: number
}

/**
 * Ventrikel-Gefäß-Kopplung: Arbeitspunkt am Schnittpunkt von ESPVR (Steigung Ees) und
 * arterieller Elastance Ea (Gerade durch den Punkt EDV, Druck 0).
 * Aus Ees·(ESV−V0) = Ea·(EDV−ESV) folgt ESV = (Ees·V0 + Ea·EDV)/(Ees+Ea).
 */
export function couple(edv: number, ees: number, ea: number, hr: number): Coupling {
  const esv = (ees * V0 + ea * edv) / (ees + ea)
  const sv = Math.max(0, edv - esv)
  return { esv, sv, ef: edv > 0 ? sv / edv : 0, pes: ees * (esv - V0), co: (sv * hr) / 1000 }
}

/** Wandspannung nach Laplace für eine Kugel: T = P·r / (2·h). Druck in kPa, Längen in cm → kPa·cm/cm = kPa. */
export const laplaceTension = (pressure: number, radius: number, thickness: number) => (pressure * radius) / (2 * thickness)

/** Systemischer Gefäßwiderstand [dyn·s·cm⁻⁵] aus MAP, ZVD [mmHg] und HZV [l/min]. */
export const svr = (map: number, cvp: number, co: number) => ((map - cvp) / co) * 80
/** Pulmonaler Gefäßwiderstand [dyn·s·cm⁻⁵] aus mittlerem PAP, LAP [mmHg] und HZV [l/min]. */
export const pvr = (mpap: number, lap: number, co: number) => ((mpap - lap) / co) * 80

/** Systolendauer [s] in Abhängigkeit von der Herzfrequenz: lineare Näherung an übliche Lehrbuchwerte. */
export const systoleSeconds = (hr: number) => 0.42 - 0.0014 * hr
/** Diastolendauer pro Herzschlag [s]. */
export const diastoleSeconds = (hr: number) => 60 / hr - systoleSeconds(hr)

/** Koronarer Perfusionsdruck des linken Ventrikels [mmHg]: diastolischer Aortendruck − LVEDP. */
export const coronaryPerfusionPressure = (aorticDiastolic: number, lvedp: number) => aorticDiastolic - lvedp

/** Fick-Prinzip: HZV [l/min] aus VO₂ [ml/min] und arteriovenöser Gehaltsdifferenz [ml/dl]. */
export const fickCardiacOutput = (vo2: number, avDiff: number) => (vo2 / avDiff) / 10
