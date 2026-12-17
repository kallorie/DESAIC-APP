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

/**
 * Mitteldruck im Mesotympanon unter und nach Lachgas, didaktisch vereinfacht.
 * Unter Lachgas steigt der Druck exponentiell gegen etwa 375 mmHg mit einer
 * Zeitkonstante von rund 15 Minuten; passive Entlüftung über die Tuba Eustachii
 * begrenzt ihn ab 200 bis 300 mmHg. Nach dem Abstellen fällt er innerhalb von
 * etwa 75 Minuten auf bis zu −285 mmHg.
 */
export interface MiddleEarResult {
  pressure: number
  vented: boolean
  risk: 'gering' | 'erhöht' | 'hoch'
}

export function middleEarPressure(minutes: number, n2oFraction: number, tubeOpen: boolean, stopAt?: number): MiddleEarResult {
  const peak = 375 * Math.min(Math.max(n2oFraction, 0), 0.7) / 0.7
  const t = stopAt !== undefined ? Math.min(minutes, stopAt) : minutes
  let p = peak * (1 - Math.exp(-t / 15))
  let vented = false
  if (tubeOpen && p > 250) {
    p = 250
    vented = true
  }
  if (stopAt !== undefined && minutes > stopAt) {
    const after = minutes - stopAt
    p = p - (p + 285) * Math.min(after / 75, 1)
  }
  const risk = Math.abs(p) > 250 ? 'hoch' : Math.abs(p) > 100 ? 'erhöht' : 'gering'
  return { pressure: p, vented, risk }
}
