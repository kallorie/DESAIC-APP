/**
 * Modelle für das Kapitel Urologie, Orthopädie und Laparoskopie:
 * Kapnoperitoneum, Verdünnungshyponatriämie beim TUR-Syndrom und
 * hydrostatischer Druckunterschied in Beach-Chair-Lagerung.
 * Bewusst vereinfacht, keine Behandlungsanweisung.
 */

export type Position = 'flach' | 'kopftief' | 'kopfhoch'

export interface PneumoResult {
  /** Venöser Rückstrom relativ zum Ausgang, 1 = unverändert */
  venousReturn: number
  /** Systemischer Gefäßwiderstand relativ */
  svr: number
  /** Abnahme der Compliance in Prozent */
  complianceLoss: number
  /** Zusätzliche CO₂-Elimination, Prozent */
  co2Load: number
  notes: string[]
}

export function pneumoperitoneum(iap: number, pos: Position): PneumoResult {
  // Unter etwa 10 mmHg steigert die Kompression der Splanchnikusvenen den Rückstrom, darüber sinkt er.
  let vr = iap <= 10 ? 1 + iap * 0.01 : 1.1 - (iap - 10) * 0.025
  if (pos === 'kopftief') vr += 0.1
  if (pos === 'kopfhoch') vr -= 0.15
  const svr = 1 + Math.min(iap, 20) * 0.03
  let complianceLoss = Math.min(iap * 2.5, 50)
  if (pos === 'kopftief') complianceLoss += 10
  const co2Load = iap > 0 ? Math.min(15 + iap, 40) : 0
  const notes: string[] = []
  if (iap > 15) notes.push('IAP über 15 mmHg: Rückstrom und Nierenperfusion sinken deutlich')
  if (pos === 'kopftief') notes.push('Kopftief: Hirn- und Augeninnendruck steigen, Tubus kann endobronchial rutschen')
  if (pos === 'kopfhoch') notes.push('Kopfhoch: venöses Pooling in den Beinen, Hypotonie')
  if (!notes.length) notes.push('Moderate Drücke werden meist gut toleriert')
  return { venousReturn: Math.max(vr, 0.5), svr, complianceLoss, co2Load, notes }
}

export interface TurResult {
  /** Natrium nach Einschwemmung, mmol/l */
  na: number
  severity: 'keine' | 'leicht' | 'mittel' | 'schwer'
}

/** Verdünnung des Gesamtkörperwassers (60 % des Körpergewichts) durch natriumfreie Spüllösung. */
export function turSodium(naStart: number, weightKg: number, absorbedL: number): TurResult {
  const tbw = 0.6 * weightKg
  const na = (naStart * tbw) / (tbw + absorbedL)
  const severity = na >= 130 ? 'keine' : na >= 125 ? 'leicht' : na >= 120 ? 'mittel' : 'schwer'
  return { na, severity }
}

/** Hydrostatischer Druckunterschied: 1 cm Wassersäule ≈ 0,74 mmHg. */
export const MMHG_PER_CM = 0.74

export function brainPressure(mapCuff: number, heightCm: number): number {
  return mapCuff - heightCm * MMHG_PER_CM
}
