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
