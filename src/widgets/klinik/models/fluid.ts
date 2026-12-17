/**
 * Modelle zum Kapitel Flüssigkeitstherapie, Transfusion und Patient Blood
 * Management. Alle Werte sind didaktische Näherungen für Erwachsene.
 */

/* ------------------------------------------------------------------ */
/* Verteilung von Infusionslösungen */

export type Solution = 'glukose' | 'kristalloid' | 'kolloid'
export type VolumeState = 'hypovolaem' | 'normovolaem'

export interface Distribution {
  intravasal: number
  interstitiell: number
  intrazellulaer: number
}

/**
 * Verteilung eines Infusionsvolumens [ml] auf die Kompartimente:
 * freies Wasser (Glukose 5 %) verteilt sich auf das Gesamtkörperwasser
 * (zwei Drittel intrazellulär, etwa 1/12 intravasal), isotone Kristalloide
 * auf den Extrazellulärraum (etwa ein Fünftel intravasal), isoonkotische
 * Kolloide bleiben bei Hypovolämie nahezu vollständig intravasal, bei
 * Normo- oder Hypervolämie verlassen etwa 60 % das Gefäßsystem.
 */
export function distribute(solution: Solution, volume: number, state: VolumeState): Distribution {
  if (solution === 'glukose') {
    const ic = (volume * 2) / 3
    const iv = volume / 12
    return { intravasal: iv, interstitiell: volume - ic - iv, intrazellulaer: ic }
  }
  if (solution === 'kristalloid') return { intravasal: volume * 0.2, interstitiell: volume * 0.8, intrazellulaer: 0 }
  const fraction = state === 'hypovolaem' ? 0.9 : 0.4
  return { intravasal: volume * fraction, interstitiell: volume * (1 - fraction), intrazellulaer: 0 }
}

/* ------------------------------------------------------------------ */
/* Blutvolumen und tolerabler Blutverlust */

export type Group = 'mann' | 'frau' | 'kind'

const EBV_PER_KG: Record<Group, number> = { mann: 70, frau: 65, kind: 80 }

/** Geschätztes Blutvolumen [ml]. */
export function bloodVolume(weight: number, group: Group): number {
  return weight * EBV_PER_KG[group]
}

/**
 * Tolerabler Blutverlust [ml] bei normovolämer Hämodilution
 * (exponentielle Verdünnung): EBV · ln(Hb0 / Hbmin).
 */
export function allowableLoss(ebv: number, hb0: number, hbMin: number): number {
  if (hbMin <= 0 || hb0 <= hbMin) return 0
  return ebv * Math.log(hb0 / hbMin)
}

/** Lineare Näherung (Gross): EBV · (Hb0 − Hbmin) / Mittelwert. */
export function allowableLossLinear(ebv: number, hb0: number, hbMin: number): number {
  if (hb0 <= hbMin) return 0
  return (ebv * (hb0 - hbMin)) / ((hb0 + hbMin) / 2)
}

/** Hb [g/dl] nach Verlust von `loss` ml bei vollständigem Volumenersatz. */
export function hbAfterLoss(hb0: number, ebv: number, loss: number): number {
  return hb0 * Math.exp(-loss / ebv)
}

/* ------------------------------------------------------------------ */
/* Sauerstoffangebot */

/** DO₂ [ml/min] = HZV [l/min] · (1,34 · Hb · SaO₂ + 0,003 · paO₂[mmHg]) · 10. */
export function oxygenDelivery(co: number, hb: number, sao2: number, pao2 = 95): number {
  return co * (1.34 * hb * sao2 + 0.003 * pao2) * 10
}

/* ------------------------------------------------------------------ */
/* Transfusionstrigger nach den Querschnitts-Leitlinien der BÄK */

export type Indication = 'ja' | 'individuell' | 'nein'

export interface TriggerInput {
  hb: number
  /** eingeschränkte Kompensation oder kardiovaskuläre Risikofaktoren */
  risk: boolean
  /** Hinweise auf anämische Hypoxie (physiologische Transfusionstrigger) */
  hypoxia: boolean
}

export function transfusionIndication({ hb, risk, hypoxia }: TriggerInput): Indication {
  if (hb < 6) return 'ja'
  if (hb < 8) return risk || hypoxia ? 'ja' : 'nein'
  if (hb <= 10) return hypoxia ? 'individuell' : 'nein'
  return 'nein'
}

/* ------------------------------------------------------------------ */
/* Verdünnungskoagulopathie */

export const COAG = {
  fibrinogen: { start: 3, critical: 1.5, unit: 'g/l' },
  quick: { start: 100, critical: 40, unit: '%' },
  platelets: { start: 250, critical: 50, unit: '/nl' },
} as const

export type CoagKey = keyof typeof COAG

/** Restkonzentration nach Ersatz von `replaced` Blutvolumina (Auswaschmodell). */
export function coagLevel(key: CoagKey, replaced: number): number {
  return COAG[key].start * Math.exp(-replaced)
}

/** Ersetzte Blutvolumina, bei denen die kritische Schwelle erreicht wird. */
export function coagCriticalAt(key: CoagKey): number {
  return Math.log(COAG[key].start / COAG[key].critical)
}

/** Fibrinogendosis [g] für einen Anstieg um `delta` g/l (Plasmavolumen etwa 40 ml/kg). */
export function fibrinogenDose(weight: number, delta: number): number {
  return Math.max(0, delta) * weight * 0.04
}

/* ---------------------------------------------------------------------------
 * Zusammensetzung der Infusionslösungen
 * ------------------------------------------------------------------------- */

export interface InfusionSolution {
  id: string
  name: string
  /** Konzentrationen in mmol/l. */
  na: number
  k: number
  ca: number
  mg: number
  cl: number
  /** Metabolisierbare Anionen in mmol/l, nach Art aufgeschlüsselt. */
  acetate: number
  lactate: number
  malate: number
  gluconate: number
  /** Theoretische Osmolarität in mosmol/l. */
  osmolarity: number
  note: string
}

/**
 * Zusammensetzung gebräuchlicher Lösungen im Vergleich zum Plasma. Die Werte
 * sind Herstellerangaben gerundet; geringe Abweichungen zwischen Präparaten
 * desselben Typs sind klinisch bedeutungslos.
 */
export const INFUSION_SOLUTIONS: InfusionSolution[] = [
  {
    id: 'plasma',
    name: 'Plasma',
    na: 142, k: 4.5, ca: 1.2, mg: 0.5, cl: 106,
    acetate: 0, lactate: 1, malate: 0, gluconate: 0,
    osmolarity: 291,
    note: 'Bezugsgröße mit ionisiertem Kalzium und Magnesium; die SID von etwa 40 mmol/l wird von Albumin und Phosphat gepuffert, sodass 24 mmol/l Bikarbonat übrig bleiben',
  },
  {
    id: 'nacl',
    name: 'NaCl 0,9 %',
    na: 154, k: 0, ca: 0, mg: 0, cl: 154,
    acetate: 0, lactate: 0, malate: 0, gluconate: 0,
    osmolarity: 308,
    note: 'weder physiologisch noch balanciert: 50 mmol/l Chlorid über Plasmaniveau',
  },
  {
    id: 'ringer-laktat',
    name: 'Ringer-Laktat',
    na: 130, k: 4, ca: 1.5, mg: 0, cl: 109,
    acetate: 0, lactate: 28, malate: 0, gluconate: 0,
    osmolarity: 273,
    note: 'leicht hypoton: beim Schädel-Hirn-Trauma ungünstig; Laktat wird in der Leber verstoffwechselt',
  },
  {
    id: 'ringer-acetat',
    name: 'Ringer-Acetat',
    na: 140, k: 5, ca: 2.5, mg: 1, cl: 127,
    acetate: 24, lactate: 0, malate: 0, gluconate: 0,
    osmolarity: 301,
    note: 'Acetat wird in allen Geweben verstoffwechselt, auch bei Leberinsuffizienz',
  },
  {
    id: 'balanciert-malat',
    name: 'Balanciert mit Malat',
    na: 140, k: 4, ca: 2.5, mg: 1, cl: 127,
    acetate: 24, lactate: 0, malate: 5, gluconate: 0,
    osmolarity: 304,
    note: 'Acetat und Malat ergeben zusammen eine der Plasma-SID nahe Lösung',
  },
  {
    id: 'plasmalyte',
    name: 'Balanciert mit Gluconat',
    na: 140, k: 5, ca: 0, mg: 1.5, cl: 98,
    acetate: 27, lactate: 0, malate: 0, gluconate: 23,
    osmolarity: 295,
    note: 'kalziumfrei und deshalb mit Erythrozytenkonzentraten verträglich',
  },
]

/**
 * Differenz der starken Ionen in mmol/l (Stewart): Summe der starken Kationen
 * minus Chlorid. Eine Lösung mit einer SID von 0 (wie NaCl 0,9 %) senkt die
 * SID des Plasmas und erzeugt dadurch eine Azidose; eine Lösung mit einer SID
 * um 24 mmol/l hält sie konstant.
 */
export function strongIonDifference(s: InfusionSolution): number {
  return s.na + s.k + 2 * s.ca + 2 * s.mg - s.cl
}

/** Summe der metabolisierbaren Anionen, die zu Bikarbonat verstoffwechselt werden. */
export function metabolisableAnions(s: InfusionSolution): number {
  return s.acetate + s.lactate + s.malate + s.gluconate
}

/**
 * Erwartete Richtung der Säure-Basen-Wirkung einer größeren Infusionsmenge:
 * Eine SID unter etwa 20 mmol/l azidifiziert, eine deutlich darüber alkalisiert.
 */
export function acidBaseEffect(s: InfusionSolution): 'azidotisch' | 'neutral' | 'alkalotisch' {
  const sid = strongIonDifference(s)
  if (sid < 20) return 'azidotisch'
  if (sid > 32) return 'alkalotisch'
  return 'neutral'
}

/**
 * Säure-Basen-neutral ist eine Infusionslösung bei einer SID um 24 mmol/l, dem
 * Bikarbonatwert des Plasmas: Sie enthält keine schwachen Säuren, die wie
 * Albumin und Phosphat einen Teil der Plasma-SID abpuffern.
 */
export const NEUTRAL_SID = 24
