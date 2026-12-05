/**
 * Rechenmodelle für das Kapitel „Trauma und Verbrennungen“.
 * Didaktische Näherungen, keine Handlungsanweisung.
 */

/* ------------------------------------------------------------------ */
/* Hämorrhagischer Schock                                              */
/* ------------------------------------------------------------------ */

export interface ShockState {
  /** Blutverlust in Prozent des Blutvolumens. */
  lossPct: number
  klass: 'I' | 'II' | 'III' | 'IV'
  hr: number
  sbp: number
  shockIndex: number
  baseDeficit: string
}

/** Schockklassen nach ATLS mit modellhaften Kreislaufwerten eines jungen Erwachsenen. */
export function shockState(lossPct: number): ShockState {
  const l = Math.max(0, Math.min(50, lossPct))
  const klass = l < 15 ? 'I' : l <= 30 ? 'II' : l <= 40 ? 'III' : 'IV'
  // Herzfrequenz steigt früh, der Blutdruck bleibt bis etwa 30 % kompensiert.
  const hr = 75 + 1.2 * l + (l > 30 ? 2.5 * (l - 30) : 0)
  const sbp = l <= 30 ? 120 - 0.33 * l : 110 - 3 * (l - 30)
  const baseDeficit = klass === 'I' ? '0 bis −2' : klass === 'II' ? '−2 bis −6' : klass === 'III' ? '−6 bis −10' : 'unter −10'
  return { lossPct: l, klass, hr, sbp, shockIndex: hr / sbp, baseDeficit }
}

/* ------------------------------------------------------------------ */
/* Tranexamsäure                                                       */
/* ------------------------------------------------------------------ */

/**
 * Relativer Nutzen der Tranexamsäure in Abhängigkeit von der Zeit seit dem
 * Trauma [min], normiert auf die sofortige Gabe. Lineare Näherung an die
 * gepoolte Analyse der CRASH-2- und WOMAN-Daten: Der Überlebensvorteil
 * nimmt je 15 min Verzögerung um etwa 10 % ab und ist nach 3 h aufgehoben.
 */
export const txaBenefit = (minutes: number) => Math.max(0, 1 - minutes / 180)

/* ------------------------------------------------------------------ */
/* Schädel-Hirn-Trauma                                                 */
/* ------------------------------------------------------------------ */

/** Zerebraler Perfusionsdruck: MAP minus den höheren Wert von ICP und ZVD. */
export const cpp = (map: number, icp: number, cvp = 0) => map - Math.max(icp, cvp)

/* ------------------------------------------------------------------ */
/* Verbrennungen                                                       */
/* ------------------------------------------------------------------ */

export type BodyRegion =
  | 'kopfV'
  | 'kopfR'
  | 'rumpfV'
  | 'rumpfR'
  | 'armLV'
  | 'armLR'
  | 'armRV'
  | 'armRR'
  | 'beinLV'
  | 'beinLR'
  | 'beinRV'
  | 'beinRR'
  | 'genital'

/** Neunerregel nach Wallace: Erwachsene und, vereinfacht, Säuglinge (Kopf 18 %, Beine je 14 %). */
export function regionPercent(region: BodyRegion, child: boolean): number {
  if (region === 'genital') return 1
  if (region.startsWith('kopf')) return child ? 9 : 4.5
  if (region.startsWith('rumpf')) return 18
  if (region.startsWith('arm')) return 4.5
  return child ? 7 : 9
}

export const burnedArea = (regions: Iterable<BodyRegion>, child: boolean) => {
  let sum = 0
  for (const r of regions) sum += regionPercent(r, child)
  return Math.min(100, sum)
}

/**
 * Parkland-Formel: 4 ml · kg · %VKOF in 24 h, die Hälfte in den ersten 8 h ab
 * dem Unfallzeitpunkt. Die aktuellen Empfehlungen beginnen mit 2–4 ml und
 * titrieren nach der Urinausscheidung.
 */
export function parkland(weightKg: number, tbsaPct: number, mlPerKgPct = 4) {
  const total = mlPerKgPct * weightKg * tbsaPct
  return { total, first8h: total / 2, ratePerHourFirst8h: total / 16, next16h: total / 2 }
}

/* ------------------------------------------------------------------ */
/* Kohlenmonoxid                                                       */
/* ------------------------------------------------------------------ */

const HILL_N = 2.7

/** O₂-Sättigung des nicht CO-gebundenen Hämoglobins; CO verschiebt die Kurve nach links. */
export function o2SatWithCo(po2mmHg: number, cohbFraction: number) {
  const p50 = 26.8 * (1 - 0.85 * cohbFraction)
  const x = Math.pow(po2mmHg / p50, HILL_N)
  return x / (1 + x)
}

/** Arterieller O₂-Gehalt [ml/dl] mit CO-Hb-Anteil. */
export function o2ContentWithCo(po2mmHg: number, hb: number, cohbFraction: number) {
  return 1.34 * hb * (1 - cohbFraction) * o2SatWithCo(po2mmHg, cohbFraction) + 0.003 * po2mmHg
}

/** Zwei-Wellenlängen-Pulsoxymeter: CO-Hb wird nahezu wie O₂-Hb gewertet. */
export const pulseOximeterReading = (po2mmHg: number, cohbFraction: number) =>
  Math.min(1, (1 - cohbFraction) * o2SatWithCo(po2mmHg, cohbFraction) + cohbFraction)
