/**
 * Modelle für das Kapitel HNO, Mund-Kiefer-Gesicht und Augenheilkunde:
 * Risiko eines Atemwegsbrands, Einflüsse auf den Augeninnendruck und
 * Ausdehnung intraokularer Gasblasen unter Lachgas.
 * Bewusst vereinfacht, keine Behandlungsanweisung.
 */

export interface FireInput {
  /** Inspiratorische O₂-Fraktion, 0,21–1 */
  fio2: number
  /** Lachgas im Gasgemisch */
  n2o: boolean
  /** Laserschutztubus (metallummantelt oder laserresistent) */
  laserTube: boolean
  /** Cuff mit Kochsalz (gefärbt) statt Luft geblockt */
  salineCuff: boolean
}

export function airwayFireRisk(i: FireInput): { score: number; level: 'niedrig' | 'erhöht' | 'hoch'; advice: string[] } {
  let score = 0
  if (i.fio2 > 0.3) score += i.fio2 > 0.5 ? 2 : 1
  if (i.n2o) score += 2
  if (!i.laserTube) score += 2
  if (!i.salineCuff) score += 1
  const advice: string[] = []
  if (i.fio2 > 0.3) advice.push('FiO₂ auf höchstens 0,3 senken')
  if (i.n2o) advice.push('Lachgas meiden: unterhält die Verbrennung')
  if (!i.laserTube) advice.push('Laserschutztubus verwenden')
  if (!i.salineCuff) advice.push('Cuff mit gefärbter Kochsalzlösung blocken')
  if (!advice.length) advice.push('Bedingungen erfüllt; feuchte Kompressen im Operationsfeld')
  return { score, level: score >= 4 ? 'hoch' : score >= 2 ? 'erhöht' : 'niedrig', advice }
}

export interface IopFactor {
  id: string
  label: string
  /** Änderung des Augeninnendrucks, mmHg (illustrativ) */
  delta: number
}

export const IOP_FACTORS: IopFactor[] = [
  { id: 'husten', label: 'Husten, Pressen', delta: 30 },
  { id: 'laryngoskopie', label: 'Laryngoskopie', delta: 10 },
  { id: 'succinyl', label: 'Succinylcholin', delta: 8 },
  { id: 'hyperkapnie', label: 'Hyperkapnie', delta: 5 },
  { id: 'kopftief', label: 'Kopftieflage', delta: 5 },
  { id: 'propofol', label: 'Propofol, Volatila', delta: -5 },
  { id: 'hypokapnie', label: 'milde Hypokapnie', delta: -3 },
  { id: 'acetazolamid', label: 'Acetazolamid, Mannit', delta: -6 },
]

export function intraocularPressure(base: number, active: string[]): number {
  return Math.max(5, base + IOP_FACTORS.filter((f) => active.includes(f.id)).reduce((s, f) => s + f.delta, 0))
}

export interface EyeGas {
  id: string
  label: string
  /** Mindestabstand zu Lachgas, Tage */
  days: number
}

export const EYE_GASES: EyeGas[] = [
  { id: 'luft', label: 'Luft', days: 5 },
  { id: 'sf6', label: 'SF₆', days: 14 },
  { id: 'c3f8', label: 'C₃F₈', days: 56 },
]

/**
 * Lachgas diffundiert etwa 30-mal schneller in die Blase als Stickstoff heraus.
 * Näherung: Volumenzunahme bis zum Gleichgewicht = Lachgasanteil / (1 − Lachgasanteil).
 */
export function bubbleExpansion(n2oFraction: number): number {
  const f = Math.min(Math.max(n2oFraction, 0), 0.75)
  return f / (1 - f)
}
