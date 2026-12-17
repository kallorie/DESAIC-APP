/**
 * Rechenregeln der Kinderanästhesie. Es handelt sich um etablierte
 * Faustregeln (APLS, Cole, Motoyama, Holliday-Segar); sie ersetzen weder
 * das Wiegen noch die Kontrolle der Tubuslage.
 */

/** Gewichtsschätzung nach APLS [kg]; Alter in Jahren (Bruchteile für Säuglinge). */
export function estimateWeight(ageYears: number): number {
  if (ageYears < 1) return Math.round((ageYears * 12) / 2 + 4)
  if (ageYears <= 5) return Math.round(2 * ageYears + 8)
  return Math.round(3 * ageYears + 7)
}

const roundHalf = (v: number) => Math.round(v * 2) / 2

/** Innendurchmesser eines geblockten Tubus [mm] (Motoyama, ab 2 Jahren). */
export function cuffedTubeId(ageYears: number): number {
  if (ageYears < 1) return 3.0
  if (ageYears < 2) return 3.5
  return roundHalf(ageYears / 4 + 3.5)
}

/** Innendurchmesser eines ungeblockten Tubus [mm] (Cole, ab 2 Jahren). */
export function uncuffedTubeId(ageYears: number): number {
  if (ageYears < 1) return 3.5
  if (ageYears < 2) return 4.0
  return roundHalf(ageYears / 4 + 4)
}

/** Orale Einführtiefe ab Zahnreihe [cm]: unter 2 Jahren Gewicht + 6, sonst Alter/2 + 12. */
export function oralTubeDepth(ageYears: number, weightKg: number): number {
  if (ageYears < 2) return Math.round(weightKg + 6)
  return Math.round(ageYears / 2 + 12)
}

/** Blutvolumen [ml/kg] nach Altersgruppe. */
export function bloodVolumePerKg(ageYears: number, preterm = false): number {
  if (preterm) return 95
  if (ageYears < 1 / 12) return 85
  if (ageYears < 1) return 80
  if (ageYears < 12) return 75
  return 70
}

/** Erhaltungsbedarf nach Holliday und Segar (4-2-1-Regel) [ml/h]. */
export function maintenance421(weightKg: number): number {
  const a = Math.min(weightKg, 10) * 4
  const b = Math.max(0, Math.min(weightKg, 20) - 10) * 2
  const c = Math.max(0, weightKg - 20) * 1
  return a + b + c
}

/** Maximal tolerabler Blutverlust [ml] bis zum Ziel-Hämatokrit (vereinfachte lineare Formel). */
export function maxAllowableBloodLoss(ebvMl: number, hktStart: number, hktMin: number): number {
  if (hktStart <= hktMin) return 0
  return (ebvMl * (hktStart - hktMin)) / hktStart
}

/* ---------------------------------------------------------------------------
 * Shuntvitien und die Geschwindigkeit der Narkoseeinleitung
 * ------------------------------------------------------------------------ */

export type ShuntDirection = 'keiner' | 'links-rechts' | 'rechts-links'

export interface ShuntLesion {
  id: ShuntDirection
  label: string
  example: string
  /** Anteil des Herzzeitvolumens, der die Lunge umgeht beziehungsweise sie doppelt durchströmt. */
  fraction: number
}

export const SHUNT_LESIONS: ShuntLesion[] = [
  { id: 'keiner', label: 'kein Shunt', example: 'herzgesundes Kind', fraction: 0 },
  { id: 'links-rechts', label: 'Links-rechts-Shunt', example: 'Ventrikelseptumdefekt, offener Ductus', fraction: 0.4 },
  { id: 'rechts-links', label: 'Rechts-links-Shunt', example: 'Fallot-Tetralogie, Eisenmenger-Reaktion', fraction: 0.35 },
]

/**
 * Relative Anflutungsgeschwindigkeit, bezogen auf das herzgesunde Kind.
 * Ein Rechts-links-Shunt verzögert die inhalative und beschleunigt die
 * intravenöse Einleitung; ein Links-rechts-Shunt wirkt kaum.
 */
export function inductionSpeed(lesion: ShuntLesion, route: 'inhalativ' | 'intravenös'): number {
  if (lesion.id === 'rechts-links') return route === 'inhalativ' ? 1 - lesion.fraction * 0.8 : 1 + lesion.fraction * 0.9
  if (lesion.id === 'links-rechts') return route === 'inhalativ' ? 1 - lesion.fraction * 0.05 : 1 - lesion.fraction * 0.05
  return 1
}

/**
 * Wirkung einer Maßnahme auf den Rechts-links-Shunt: Ein Abfall des
 * systemischen Widerstands verstärkt ihn, ein Anstieg vermindert ihn.
 */
export function shuntChange(systemicResistanceChange: number, pulmonaryResistanceChange: number): number {
  return pulmonaryResistanceChange - systemicResistanceChange
}
