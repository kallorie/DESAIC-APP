/**
 * Säure-Basen-Haushalt: Puffergleichungen, Kompensationsregeln,
 * Anionenlücke und der Stewart-Ansatz.
 *
 * Partialdrücke in kPa, Konzentrationen in mmol/l. Die Umrechnung auf mmHg
 * geschieht in den Abbildungen, nicht hier.
 */

/** pK' der Kohlensäure bei 37 °C. */
export const PK_CO2 = 6.1
/** Löslichkeitskoeffizient von CO₂ in Plasma: mmol/l je kPa. */
export const ALPHA_CO2 = 0.225

export const NORMAL = {
  ph: [7.35, 7.45],
  paco2: [4.7, 6.0],
  hco3: [22, 26],
  be: [-2, 2],
  anionGap: [8, 16],
  albumin: 40,
  sid: [38, 42],
} as const

/** pH aus Bikarbonat und CO₂-Partialdruck nach Henderson-Hasselbalch. */
export function ph(hco3: number, paco2: number) {
  return PK_CO2 + Math.log10(hco3 / (ALPHA_CO2 * paco2))
}

/** Bikarbonat aus pH und CO₂-Partialdruck. */
export function bicarbonate(phValue: number, paco2: number) {
  return ALPHA_CO2 * paco2 * 10 ** (phValue - PK_CO2)
}

/** Wasserstoffionenkonzentration in nmol/l; nahe 7,4 gilt näherungsweise 80 − 10 · (pH − 6,8) · 10. */
export function protons(phValue: number) {
  return 10 ** (9 - phValue)
}

/**
 * Basenabweichung nach Van Slyke, vereinfachte Form für Vollblut mit
 * einem Hämoglobin von 15 g/dl.
 */
export function baseExcess(phValue: number, hco3: number) {
  return 0.9287 * (hco3 - 24.4 + 14.83 * (phValue - 7.4))
}

/** Anionenlücke ohne Kalium: Na⁺ − (Cl⁻ + HCO₃⁻). */
export function anionGap(na: number, cl: number, hco3: number) {
  return na - (cl + hco3)
}

/** Albuminkorrektur: je 10 g/l Albumin unter 40 g/l steigt die Lücke um 2,5 mmol/l. */
export function correctedAnionGap(gap: number, albumin: number) {
  return gap + 0.25 * (NORMAL.albumin - albumin)
}

/**
 * Delta-Ratio: Zunahme der Anionenlücke geteilt durch den Abfall des
 * Bikarbonats. Unter 0,4 spricht für eine reine hyperchlorämische Azidose,
 * 1 bis 2 für eine reine Additionsazidose, über 2 für eine zusätzliche
 * metabolische Alkalose oder eine vorbestehende respiratorische Azidose.
 */
export function deltaRatio(gap: number, hco3: number) {
  const deltaGap = gap - 12
  const deltaHco3 = 24 - hco3
  if (deltaHco3 === 0) return Number.POSITIVE_INFINITY
  return deltaGap / deltaHco3
}

export type Disorder =
  | 'normal'
  | 'metabolische Azidose'
  | 'metabolische Alkalose'
  | 'respiratorische Azidose'
  | 'respiratorische Alkalose'

/** Primärstörung aus pH, CO₂ und Bikarbonat. */
export function primaryDisorder(phValue: number, paco2: number, hco3: number): Disorder {
  const acidotic = phValue < NORMAL.ph[0]
  const alkalotic = phValue > NORMAL.ph[1]
  if (!acidotic && !alkalotic) return 'normal'
  if (acidotic) {
    if (paco2 > NORMAL.paco2[1] && hco3 >= NORMAL.hco3[0]) return 'respiratorische Azidose'
    return 'metabolische Azidose'
  }
  if (paco2 < NORMAL.paco2[0] && hco3 <= NORMAL.hco3[1]) return 'respiratorische Alkalose'
  return 'metabolische Alkalose'
}

/**
 * Erwartete Kompensation. Rückgabe in der jeweils kompensierenden Größe:
 * bei metabolischen Störungen der erwartete PaCO₂ in kPa, bei
 * respiratorischen das erwartete Bikarbonat in mmol/l.
 */
export function expectedCompensation(disorder: Disorder, hco3: number, paco2: number, chronic = false) {
  switch (disorder) {
    // Winter: PaCO₂ [mmHg] = 1,5 · HCO₃⁻ + 8 ± 2, hier in kPa
    case 'metabolische Azidose':
      return ((1.5 * hco3 + 8) * 0.1333)
    // PaCO₂ [mmHg] = 0,7 · HCO₃⁻ + 20 ± 5
    case 'metabolische Alkalose':
      return ((0.7 * hco3 + 20) * 0.1333)
    // akut +1, chronisch +4 mmol/l HCO₃⁻ je 10 mmHg PaCO₂ über 40
    case 'respiratorische Azidose':
      return 24 + (chronic ? 4 : 1) * ((paco2 / 0.1333 - 40) / 10)
    // akut −2, chronisch −5 mmol/l HCO₃⁻ je 10 mmHg PaCO₂ unter 40
    case 'respiratorische Alkalose':
      return 24 - (chronic ? 5 : 2) * ((40 - paco2 / 0.1333) / 10)
    default:
      return Number.NaN
  }
}

/** Scheinbare starke Ionendifferenz nach Stewart: (Na⁺ + K⁺ + Ca²⁺ + Mg²⁺) − (Cl⁻ + Laktat). */
export function sidApparent(na: number, k: number, ca: number, mg: number, cl: number, lactate: number) {
  return na + k + 2 * ca + 2 * mg - cl - lactate
}

/** Effektive starke Ionendifferenz: Bikarbonat plus die Ladung der schwachen Säuren. */
export function sidEffective(hco3: number, albumin: number, phosphate: number, phValue: number) {
  return hco3 + albumin * (0.123 * phValue - 0.631) + phosphate * (0.309 * phValue - 0.469)
}

/** Lücke der starken Ionen: Differenz zwischen scheinbarer und effektiver SID, normal unter 2 mmol/l. */
export function strongIonGap(apparent: number, effective: number) {
  return apparent - effective
}

/** Chloridüberschuss relativ zum Natrium: korrigiertes Chlorid, normal 100 bis 110 mmol/l. */
export function correctedChloride(cl: number, na: number) {
  return (cl * 140) / na
}

/** Bikarbonatdefizit in mmol: 0,3 · Gewicht · negative Basenabweichung. */
export function bicarbonateDeficit(weightKg: number, be: number) {
  return 0.3 * weightKg * Math.abs(Math.min(0, be))
}
