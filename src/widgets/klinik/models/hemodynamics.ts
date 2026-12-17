/**
 * Hämodynamik für die Schockkapitel: Frank-Starling-Kurve mit
 * atemabhängiger Vorlastschwankung (Pulsdruckvariation) und Kreislaufgrößen.
 */

/** Schlagvolumen in ml bei gegebener Vorlast (enddiastolischer Druck, mmHg) und Kontraktilität (0,3 bis 1,2). */
export function strokeVolume(preload: number, contractility = 1) {
  const svMax = 100 * contractility
  return svMax * (1 - Math.exp(-Math.max(0, preload) / 6))
}

/**
 * Pulsdruckvariation in Prozent, wenn die Beatmung die Vorlast um ±swing mmHg
 * schwanken lässt. Der Pulsdruck wird proportional zum Schlagvolumen angenommen.
 */
export function pulsePressureVariation(preload: number, contractility = 1, swing = 0.6) {
  const max = strokeVolume(preload + swing, contractility)
  const min = strokeVolume(preload - swing, contractility)
  return (100 * (max - min)) / ((max + min) / 2)
}

/** Mittlerer arterieller Druck aus systolischem und diastolischem Druck (Näherung). */
export function meanArterialPressure(sys: number, dia: number) {
  return dia + (sys - dia) / 3
}

/** Systemischer Gefäßwiderstand in dyn·s·cm⁻⁵ aus MAP, ZVD (mmHg) und HZV (l/min). */
export function systemicVascularResistance(map: number, cvp: number, co: number) {
  return (80 * (map - cvp)) / co
}

/** Schockindex: Herzfrequenz geteilt durch systolischen Blutdruck. */
export function shockIndex(hr: number, sys: number) {
  return hr / sys
}

export type ShockType = 'hypovolaem' | 'kardiogen' | 'distributiv' | 'obstruktiv'

/** Typisches hämodynamisches Muster: −1 erniedrigt, 0 normal, +1 erhöht. */
export const SHOCK_PROFILES: Record<ShockType, { label: string; co: number; svr: number; cvp: number; paop: number; svo2: number }> = {
  hypovolaem: { label: 'hypovolämisch', co: -1, svr: 1, cvp: -1, paop: -1, svo2: -1 },
  kardiogen: { label: 'kardiogen', co: -1, svr: 1, cvp: 1, paop: 1, svo2: -1 },
  distributiv: { label: 'distributiv (septisch, nach Volumen)', co: 1, svr: -1, cvp: -1, paop: -1, svo2: 1 },
  obstruktiv: { label: 'obstruktiv (Lungenembolie, Tamponade)', co: -1, svr: 1, cvp: 1, paop: -1, svo2: -1 },
}

/**
 * Gemischtvenöse Sättigung aus dem Fick-Prinzip. Die zentralvenöse Sättigung liegt
 * im Schock meist etwa 5 Prozentpunkte darüber, weil das Blut des Sinus coronarius fehlt. Der Sauerstoffverbrauch VO₂ wird in
 * ml/min angegeben, das Herzzeitvolumen in l/min, Hb in g/dl, Sättigungen als Anteil.
 * Der gelöste Anteil wird vernachlässigt, weil er bei normalem Hb unter 2 % beiträgt.
 */
export function venousSaturation(co: number, hb: number, vo2: number, sao2 = 0.98, huefner = 1.34) {
  if (co <= 0 || hb <= 0) return 0
  const extracted = vo2 / (co * 10 * huefner * hb)
  return Math.max(0, Math.min(1, sao2 - extracted))
}

/** Sauerstoffextraktionsrate aus arterieller und venöser Sättigung. */
export const oxygenExtraction = (sao2: number, svo2: number) => (sao2 <= 0 ? 0 : (sao2 - svo2) / sao2)

/** Sauerstoffangebot in ml/min: Herzzeitvolumen in l/min, Hb in g/dl. */
export const do2 = (co: number, hb: number, sao2 = 0.98, huefner = 1.34) => co * 10 * huefner * hb * sao2

/**
 * Venoarterielle CO₂-Differenz nach dem Fick-Prinzip für CO₂. Über die näherungsweise
 * lineare Beziehung zwischen CO₂-Gehalt und Partialdruck ergibt sich
 * ΔPCO₂ ≈ k · VCO₂ / HZV. Der Faktor k ist so gewählt, dass bei einem Herzzeitvolumen
 * von 5 l/min und einem VCO₂ von 200 ml/min eine Differenz von etwa 5 mmHg entsteht.
 */
export const CO2_GAP_K = 25
export const CO2_GAP_THRESHOLD = 6
export function co2Gap(co: number, vco2 = 200) {
  if (co <= 0) return Infinity
  return (CO2_GAP_K * (vco2 / 200)) / co
}

/** Herzzeitvolumen, bei dem die CO₂-Differenz die Schwelle von 6 mmHg erreicht. */
export const co2GapCriticalCo = (vco2 = 200, threshold = CO2_GAP_THRESHOLD) => (CO2_GAP_K * (vco2 / 200)) / threshold

export type PerfusionPattern = 'normal' | 'lowFlow' | 'anaemia' | 'hypermetabolism' | 'cytopathic'

export interface PerfusionCase {
  key: PerfusionPattern
  label: string
  co: number
  hb: number
  vo2: number
  sao2: number
  /** Laktat in mmol/l; bei der zytopathischen Form trotz hoher Sättigung erhöht. */
  lactate: number
  hint: string
}

export const PERFUSION_CASES: PerfusionCase[] = [
  { key: 'normal', label: 'normal', co: 5, hb: 13, vo2: 250, sao2: 0.98, lactate: 1, hint: 'Angebot und Verbrauch passen zueinander.' },
  { key: 'lowFlow', label: 'niedriges HZV', co: 2.5, hb: 13, vo2: 250, sao2: 0.98, lactate: 4.5, hint: 'Kardiogener oder hypovolämer Schock: Extraktion steigt, Sättigung fällt, CO₂-Differenz steigt.' },
  { key: 'anaemia', label: 'Anämie', co: 6.5, hb: 6, vo2: 250, sao2: 0.98, lactate: 2.5, hint: 'Das Herzzeitvolumen steigt kompensatorisch, der Gehalt bleibt niedrig.' },
  { key: 'hypermetabolism', label: 'erhöhter Verbrauch', co: 6, hb: 12, vo2: 450, sao2: 0.98, lactate: 2, hint: 'Fieber, Agitation, Atemarbeit: Der Verbrauch übersteigt die Steigerung des Angebots.' },
  { key: 'cytopathic', label: 'Sepsis, gestörte Verwertung', co: 7.5, hb: 10, vo2: 160, sao2: 0.98, lactate: 5, hint: 'Hohe Sättigung trotz hohem Laktat: Der Sauerstoff kommt an, wird aber nicht genutzt.' },
]

/* ---------------------------------------------------------------------------
 * Echokardiographische Bestimmung des Herzzeitvolumens
 * ------------------------------------------------------------------------ */

/** Querschnitt des linksventrikulären Ausflusstrakts in cm², aus dem Durchmesser in cm. */
export function lvotArea(diameterCm: number): number {
  return Math.PI * (diameterCm / 2) ** 2
}

/** Schlagvolumen in ml aus Querschnitt (cm²) und Geschwindigkeits-Zeit-Integral (cm). */
export function echoStrokeVolume(diameterCm: number, vtiCm: number): number {
  return lvotArea(diameterCm) * vtiCm
}

/** Herzzeitvolumen in l/min. */
export function echoCardiacOutput(diameterCm: number, vtiCm: number, heartRate: number): number {
  return (echoStrokeVolume(diameterCm, vtiCm) * heartRate) / 1000
}

/** Herzindex in l/min/m². */
export function echoCardiacIndex(diameterCm: number, vtiCm: number, heartRate: number, bsa: number): number {
  return echoCardiacOutput(diameterCm, vtiCm, heartRate) / bsa
}

/**
 * Relativer Fehler des Herzzeitvolumens bei fehlerhaft gemessenem Durchmesser.
 * Weil der Durchmesser quadratisch eingeht, verdoppelt sich ein Messfehler.
 */
export function diameterErrorEffect(trueDiameter: number, measuredDiameter: number): number {
  return lvotArea(measuredDiameter) / lvotArea(trueDiameter) - 1
}

export interface SupportDevice {
  id: 'iabp' | 'impella' | 'va-ecmo' | 'lvad'
  label: string
  /** Zusätzlicher Fluss in l/min, obere Grenze der gebräuchlichen Größen. */
  flow: number
  /** Wirkung auf die linksventrikuläre Nachlast: negativ entlastet, positiv belastet. */
  afterload: number
}

export const SUPPORT_DEVICES: SupportDevice[] = [
  { id: 'iabp', label: 'Intraaortale Ballonpumpe', flow: 0.5, afterload: -1 },
  { id: 'impella', label: 'Mikroaxialpumpe', flow: 5, afterload: -2 },
  { id: 'va-ecmo', label: 'Veno-arterielle ECMO', flow: 6, afterload: 2 },
  { id: 'lvad', label: 'Implantierbares Linksherzunterstützungssystem', flow: 8, afterload: -2 },
]
