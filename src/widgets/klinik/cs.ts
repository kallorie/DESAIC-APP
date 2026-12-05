/**
 * Rechenmodelle für das Kapitel Herz- und Gefäßchirurgie.
 * Lehrmodelle, keine Dosierungsvorgabe.
 */

/** ACT-Näherung: linearer Anstieg mit der Heparindosis. sensitivity in s pro IE/kg. */
export function act(heparinPerKg: number, baseline = 120, sensitivity = 1.1) {
  return baseline + sensitivity * heparinPerKg
}

/** Protamin in mg zur Antagonisierung einer Heparinmenge, Verhältnis 1 mg je 100 IE (Standard) oder kleiner. */
export const protamine = (heparinIE: number, mgPer100IE = 1) => (heparinIE / 100) * mgPer100IE

export type ClampLevel = 'infrarenal' | 'suprarenal' | 'supracoeliakal'

/**
 * Prozentuale Änderungen nach Abklemmen der Aorta in verschiedener Höhe,
 * klassische Messungen bei Patienten mit Aortenrekonstruktion (Roizen et al. 1984),
 * gerundet.
 */
export const CLAMP_EFFECTS: Record<ClampLevel, { map: number; pcwp: number; edArea: number; ef: number; wallMotion: number }> = {
  infrarenal: { map: 2, pcwp: 0, edArea: 9, ef: -3, wallMotion: 0 },
  suprarenal: { map: 5, pcwp: 13, edArea: 2, ef: -10, wallMotion: 33 },
  supracoeliakal: { map: 54, pcwp: 38, edArea: 28, ef: -38, wallMotion: 92 },
}

/** Spinaler Perfusionsdruck: MAP minus dem höheren der beiden Gegendrücke (Liquor, ZVD). */
export const spinalPerfusionPressure = (map: number, csf: number, cvp: number) => map - Math.max(csf, cvp)
