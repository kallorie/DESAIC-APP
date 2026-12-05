/**
 * Näherungsmodelle für das Kapitel „Geriatrische Patienten“.
 * Alle Funktionen sind didaktische Vereinfachungen, keine Dosierungsrechner.
 */

/** MAC in Abhängigkeit vom Alter nach Mapleson: Abnahme um etwa 6 % je Lebensjahrzehnt. */
export function macForAge(mac40: number, age: number) {
  return mac40 * Math.pow(10, -0.00269 * (age - 40))
}

/** Anteil am Wert eines 40-Jährigen. */
export const macFactor = (age: number) => macForAge(1, age)

/** Arterieller O2-Partialdruck in Raumluft, liegend, nach Sorbini [mmHg]. */
export const pao2ForAge = (age: number) => 109 - 0.43 * age

/** Maximale Herzfrequenz nach der Faustregel 220 − Alter [1/min]. */
export const hrMaxForAge = (age: number) => 220 - age

/** GFR [ml/min/1,73 m²]: etwa 120 bis 40 Jahre, danach rund 1 ml/min pro Jahr weniger. */
export const gfrForAge = (age: number) => 120 - Math.max(0, age - 40)

/** Relative Organfunktion gegenüber einem 30-Jährigen, 1 = 100 %. */
export function organReserve(age: number) {
  const d = Math.max(0, age - 30)
  return {
    hrMax: hrMaxForAge(age) / hrMaxForAge(30),
    vo2max: Math.max(0.3, 1 - 0.01 * d),
    vc: Math.max(0.4, 1 - 0.005 * d),
    pao2: pao2ForAge(age) / pao2ForAge(30),
    gfr: gfrForAge(age) / gfrForAge(30),
    liver: Math.max(0.4, 1 - 0.008 * d),
    tbw: 1 - 0.0025 * d,
  }
}

/**
 * Zerebrale Autoregulation als geglättete Plateaukurve: Durchfluss in % des
 * Normalwerts in Abhängigkeit vom MAP. lower/upper: Grenzen des Plateaus.
 */
export function autoregFlow(map: number, lower = 60, upper = 150) {
  if (map <= lower) return Math.max(0, (100 * map) / lower)
  if (map >= upper) return 100 + (map - upper) * 0.9
  return 100
}
