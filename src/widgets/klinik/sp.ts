/** Näherungsmodelle für das Kapitel „Weitere Fachgebiete“. */

/**
 * Serumnatrium nach Einschwemmung natriumfreier Spüllösung, reines
 * Verdünnungsmodell: Natrium verteilt sich im Gesamtkörperwasser.
 * kg Körpergewicht, absorbiert in Litern, tbwFraction Anteil des Körperwassers.
 */
export function turSodium(na0: number, kg: number, absorbedL: number, tbwFraction = 0.5) {
  const tbw = kg * tbwFraction
  return (na0 * tbw) / (tbw + absorbedL)
}

export type PadssKey = 'vital' | 'activity' | 'nausea' | 'pain' | 'bleeding'

/** Modifizierter PADSS: fünf Kategorien mit 0–2 Punkten (Schmerz 1–2), Entlassung ab 9 Punkten. */
export function padss(scores: Record<PadssKey, number>) {
  const sum = Object.values(scores).reduce((a, b) => a + b, 0)
  return { sum, discharge: sum >= 9 }
}
