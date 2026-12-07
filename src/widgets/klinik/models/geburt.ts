/**
 * Modelle zur geburtshilflichen Anästhesie: Ionenfalle an der Plazenta,
 * plazentarer Übergang der Opioide, Blutdruckverlauf nach Spinalanästhesie
 * zur Sectio und Magnesiumspiegel. Didaktische Näherungen.
 */

/**
 * Verhältnis der Gesamtkonzentration fetal/maternal einer schwachen Base im
 * Gleichgewicht: Nur die nichtionisierte Form passiert die Plazenta, ihre
 * Konzentration gleicht sich an; der ionisierte Anteil wächst mit sinkendem pH.
 */
export function ionTrappingRatio(pKa: number, pHFetal: number, pHMaternal = 7.4): number {
  return (1 + 10 ** (pKa - pHFetal)) / (1 + 10 ** (pKa - pHMaternal))
}

export const LA_PKA = [
  { id: 'lido', name: 'Lidocain', pKa: 7.9 },
  { id: 'bupi', name: 'Bupivacain', pKa: 8.1 },
  { id: 'ropi', name: 'Ropivacain', pKa: 8.1 },
]

/** Verhältnis fetaler zu mütterlicher Plasmakonzentration (F/M-Ratio) systemischer Opioide. */
export const OPIOID_FM = [
  { name: 'Pethidin', fm: 1.0 },
  { name: 'Nalbuphin', fm: 0.97 },
  { name: 'Morphin', fm: 0.92 },
  { name: 'Remifentanil', fm: 0.88 },
  { name: 'Sufentanil', fm: 0.81 },
  { name: 'Fentanyl', fm: 0.57 },
  { name: 'Alfentanil', fm: 0.3 },
]

export type BpStrategy = 'keine' | 'kohydratation' | 'phenylephrin'

/** Maximaler relativer Abfall des systolischen Drucks nach Spinalanästhesie (schematisch). */
const DEPTH: Record<BpStrategy, number> = { keine: 0.34, kohydratation: 0.26, phenylephrin: 0.07 }

/** Systolischer Druck (mmHg) t Minuten nach spinaler Injektion; Abfall mit Zeitkonstante 3 min. */
export function spinalSbp(baseline: number, tMin: number, s: BpStrategy): number {
  if (tMin <= 0) return baseline
  return baseline * (1 - DEPTH[s] * (1 - Math.exp(-tMin / 3)))
}

/** Behandlungsbedürftige Hypotonie: Abfall um mehr als 20 % oder unter 100 mmHg systolisch. */
export function isTreatableHypotension(baseline: number, sbp: number): boolean {
  return sbp < 0.8 * baseline || sbp < 100
}

export interface MgZone {
  from: number
  to: number
  label: string
  tone: 'ok' | 'warn' | 'bad' | 'neutral'
}

/** Serummagnesium (mmol/l) und klinische Zeichen; Richtwerte. */
export const MG_ZONES: MgZone[] = [
  { from: 0, to: 2, label: 'unterhalb des therapeutischen Bereichs', tone: 'neutral' },
  { from: 2, to: 3.5, label: 'therapeutischer Bereich zur Anfallsprophylaxe', tone: 'ok' },
  { from: 3.5, to: 5, label: 'Muskeleigenreflexe abgeschwächt bis erloschen', tone: 'warn' },
  { from: 5, to: 7.5, label: 'Atemdepression bis Atemlähmung', tone: 'bad' },
  { from: 7.5, to: 12.5, label: 'Bradykardie, Überleitungsstörungen', tone: 'bad' },
  { from: 12.5, to: 99, label: 'Herzstillstand', tone: 'bad' },
]

export function mgZone(mmol: number): MgZone {
  return MG_ZONES.find((z) => mmol >= z.from && mmol < z.to) ?? MG_ZONES[MG_ZONES.length - 1]
}

/** Postpartale Hämorrhagie nach Entbindungsmodus. */
export function pphGrade(lossMl: number, mode: 'vaginal' | 'sectio'): 'keine' | 'PPH' | 'schwere PPH' {
  const [pph, severe] = mode === 'vaginal' ? [500, 1000] : [1000, 1500]
  if (lossMl > severe) return 'schwere PPH'
  if (lossMl > pph) return 'PPH'
  return 'keine'
}
