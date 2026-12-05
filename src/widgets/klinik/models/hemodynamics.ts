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
