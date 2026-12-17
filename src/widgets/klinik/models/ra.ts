/**
 * Rechenhilfen der rückenmarknahen und peripheren Regionalanästhesie.
 *
 * Alle Modelle sind didaktische Näherungen: Die Ausbreitung einer
 * Spinalanästhesie streut interindividuell um mehrere Segmente, und
 * Grenzdosen von Lokalanästhetika schützen nicht sicher vor einer
 * Intoxikation. Die Werte dienen dem Verständnis, nicht der Dosierung.
 */

/** Segmente als fortlaufender Index: 1 = Th1 … 12 = Th12, 13 = L1 … 17 = L5, 18 = S1 … 22 = S5. Werte < 1 sind zervikal (0 = C8). */
export function segmentName(index: number): string {
  const i = Math.round(index)
  if (i <= 0) return `C${8 + i}`
  if (i <= 12) return `Th${i}`
  if (i <= 17) return `L${i - 12}`
  return `S${Math.min(i - 17, 5)}`
}

export type Baricity = 'hyperbar' | 'isobar' | 'hypobar'
export type Position = 'rueckenlage' | 'sitzend' | 'kopftief' | 'seitenlage'

export interface SpinalInput {
  /** Bupivacain 0,5 % in mg. */
  doseMg: number
  baricity: Baricity
  position: Position
  /** Verminderter lumbaler Liquor (Schwangerschaft, Adipositas, Aszites). */
  reducedCsf: boolean
}

export interface SpinalResult {
  /** Erwartete sensible Blockadehöhe als Segmentindex (Mittelwert). */
  level: number
  /** Streuung in Segmenten (±). */
  spread: number
  /** Kurzer Hinweis zur Lagerung. */
  note: string
}

/**
 * Erwartete obere sensible Ausbreitung von Bupivacain 0,5 % nach Injektion bei L3/4.
 *
 * Grundlage: Hyperbares Bupivacain in Rückenlage erreicht mit 7,5 mg etwa Th10, mit 15 mg
 * etwa Th4. Isobares Bupivacain breitet sich weniger weit und weniger lageabhängig, aber
 * unberechenbarer aus. Hypobare Lösungen steigen gegen die Schwerkraft auf.
 */
export function spinalLevel({ doseMg, baricity, position, reducedCsf }: SpinalInput): SpinalResult {
  let level: number
  let spread: number
  let note: string
  if (baricity === 'hyperbar') {
    level = 16 - 0.8 * doseMg
    spread = 2
    note = 'Folgt der Schwerkraft und sammelt sich in Rückenlage in der Brustkyphose um Th5.'
    if (position === 'sitzend') {
      // Sattelblock: Die Lösung bleibt kaudal, solange die Patientin sitzt
      level = Math.max(level + 8, 17)
      note = 'Sitzend belassen: Die Lösung sinkt nach sakral, es entsteht ein Sattelblock.'
    } else if (position === 'kopftief') {
      level -= 2
      note = 'Kopftieflage lässt die hyperbare Lösung weiter nach kranial laufen.'
    } else if (position === 'seitenlage') {
      note = 'Seitenlage betont die unten liegende Seite (unilaterale Spinalanästhesie).'
    }
  } else if (baricity === 'isobar') {
    level = 15.5 - 0.45 * doseMg
    spread = 3
    note = 'Wenig lageabhängig, aber mit größerer interindividueller Streuung; oft längere Wirkdauer.'
  } else {
    level = 15 - 0.6 * doseMg
    spread = 3
    note = 'Steigt gegen die Schwerkraft; Anwendung in Bauch- oder Klappmesserlage (z. B. proktologisch).'
    if (position === 'sitzend') {
      level -= 3
      note = 'Sitzend steigt eine hypobare Lösung nach kranial: Gefahr einer zu hohen Ausbreitung.'
    } else if (position === 'kopftief') {
      level += 3
      note = 'Kopftieflage hält eine hypobare Lösung kaudal.'
    }
  }
  if (reducedCsf) level -= 2
  level = Math.min(20, Math.max(-1, level))
  return { level, spread, note }
}

export interface LocalAnaesthetic {
  id: string
  name: string
  /** Grenzdosis ohne Adrenalin, mg/kg. */
  mgKg: number
  /** Grenzdosis mit Adrenalin, mg/kg. */
  mgKgEpi: number
  /** Übliche Konzentrationen in Prozent. */
  concentrations: number[]
}

/** Empfohlene Grenzdosen als Lernwerte (Literaturangaben schwanken). */
export const LOCAL_ANAESTHETICS: LocalAnaesthetic[] = [
  { id: 'lido', name: 'Lidocain', mgKg: 4.5, mgKgEpi: 7, concentrations: [1, 2] },
  { id: 'mepi', name: 'Mepivacain', mgKg: 4.5, mgKgEpi: 7, concentrations: [1, 1.5] },
  { id: 'prilo', name: 'Prilocain', mgKg: 8, mgKgEpi: 8, concentrations: [1] },
  { id: 'bupi', name: 'Bupivacain', mgKg: 2, mgKgEpi: 2.5, concentrations: [0.25, 0.5] },
  { id: 'ropi', name: 'Ropivacain', mgKg: 3, mgKgEpi: 3, concentrations: [0.2, 0.375, 0.5, 0.75] },
]

/** Milligramm je Milliliter einer prozentualen Lösung: 1 % = 10 mg/ml. */
export const mgPerMl = (percent: number) => percent * 10

/** Grenzdosis in mg und das entsprechende Volumen in ml. */
export function maxDose(la: LocalAnaesthetic, weightKg: number, epinephrine: boolean, percent: number) {
  const mg = (epinephrine ? la.mgKgEpi : la.mgKg) * weightKg
  return { mg, ml: mg / mgPerMl(percent) }
}

/** Lipidemulsion 20 % bei LAST: Bolus 1,5 ml/kg, Infusion 0,25 ml/kg/min, Obergrenze 12 ml/kg. */
export function lipidRescue(weightKg: number) {
  return { bolusMl: 1.5 * weightKg, infusionMlMin: 0.25 * weightKg, maxMl: 12 * weightKg }
}

/**
 * Reizschwelle eines Nervs nach Lapicque/Weiss: I = Rheobase · (1 + Chronaxie / Impulsbreite).
 * Bei einer Impulsbreite gleich der Chronaxie ist die doppelte Rheobase nötig.
 */
export function stimulationThreshold(pulseMs: number, chronaxieMs: number, rheobaseMa: number) {
  return rheobaseMa * (1 + chronaxieMs / pulseMs)
}

/** Ladung in Nanocoulomb: mA · ms = µC; ×1000 für nC. */
export const chargeNc = (currentMa: number, pulseMs: number) => currentMa * pulseMs * 1000

/* ---------------------------------------------------------------------------
 * Kaudalanästhesie beim Kind
 * ------------------------------------------------------------------------ */

export interface CaudalTarget {
  id: 'sakral' | 'lumbal' | 'thorakal'
  label: string
  /** Volumen je Kilogramm nach Armitage. */
  mlPerKg: number
  /** Oberstes erreichtes Segment als Index (18 = S1, 13 = L1, 10 = Th10). */
  topSegment: number
  example: string
}

export const CAUDAL_TARGETS: CaudalTarget[] = [
  { id: 'sakral', label: 'sakrale Blockade', mlPerKg: 0.5, topSegment: 18, example: 'Zirkumzision, Analatresie' },
  { id: 'lumbal', label: 'untere thorakale bis lumbale Blockade', mlPerKg: 1, topSegment: 13, example: 'Leistenhernie, Hodenhochstand' },
  { id: 'thorakal', label: 'mittlere thorakale Blockade', mlPerKg: 1.25, topSegment: 10, example: 'Unterbaucheingriffe' },
]

/** Volumen in ml für ein Kind von weightKg Kilogramm; über 25 ml wird nicht gegeben. */
export function caudalVolume(target: CaudalTarget, weightKg: number): { volume: number; capped: boolean } {
  const raw = target.mlPerKg * weightKg
  return { volume: Math.min(raw, 25), capped: raw > 25 }
}

/** Erreichtes oberstes Segment; bei gedeckeltem Volumen entsprechend tiefer. */
export function caudalTopSegment(target: CaudalTarget, weightKg: number): number {
  const { volume } = caudalVolume(target, weightKg)
  const needed = target.mlPerKg * weightKg
  if (volume >= needed) return target.topSegment
  // Je 1,3 ml fehlendem Volumen ein Segment weniger.
  return Math.min(22, target.topSegment + (needed - volume) / 1.3)
}

/** Höchstdosis Bupivacain 0,25 % in ml/kg; 2 mg/kg entsprechen 0,8 ml/kg. */
export const CAUDAL_MAX_ML_PER_KG = 0.8

/** Höchste Bupivacainkonzentration in Prozent, die bei diesem Volumen 2 mg/kg einhält. */
export function caudalMaxPercent(mlPerKg: number): number {
  return Math.min(0.25, 0.2 / mlPerKg)
}
