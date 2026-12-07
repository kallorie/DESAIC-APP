/**
 * Modelle zur peripheren Regionalanästhesie: Abstandsabhängigkeit der
 * Reizschwelle, Blockadeübersicht und Lokalanästhetika-Budget bei
 * kombinierten Blockaden.
 */
import { LOCAL_ANAESTHETICS, maxDose } from './ra'

/**
 * Reizschwelle in mA als Funktion des Nadel-Nerv-Abstands (mm), schematisch nach
 * dem Coulombschen Gesetz: Die nötige Stromstärke steigt mit dem Quadrat des Abstands.
 */
export function thresholdAtDistance(mm: number, contactMa = 0.2, k = 0.8): number {
  return contactMa + k * mm * mm
}

/** Abstand (mm), bei dem ein gegebener Strom gerade eine Antwort auslöst. */
export function distanceForCurrent(ma: number, contactMa = 0.2, k = 0.8): number {
  return ma <= contactMa ? 0 : Math.sqrt((ma - contactMa) / k)
}

export type Region = 'obere' | 'untere' | 'rumpf'

export interface Block {
  id: string
  name: string
  region: Region
  /** Zielstruktur. */
  ziel: string
  indikation: string
  cave: string
  /** Typisches Volumen in ml beim Erwachsenen. */
  ml: number
}

export const BLOCKS: Block[] = [
  {
    id: 'isb',
    name: 'interskalenär',
    region: 'obere',
    ziel: 'Wurzeln/Trunci C5–C7',
    indikation: 'Schulter, proximaler Humerus',
    cave: 'Phrenikusparese, Horner, Heiserkeit',
    ml: 10,
  },
  {
    id: 'scb',
    name: 'supraklavikulär',
    region: 'obere',
    ziel: 'Trunci/Divisionen',
    indikation: 'Oberarm bis Hand',
    cave: 'Pneumothorax, Phrenikusparese seltener',
    ml: 20,
  },
  {
    id: 'icb',
    name: 'infraklavikulär',
    region: 'obere',
    ziel: 'Fasciculi um A. axillaris',
    indikation: 'Ellenbogen bis Hand',
    cave: 'Gefäßpunktion, tiefe Lage',
    ml: 25,
  },
  {
    id: 'axb',
    name: 'axillär',
    region: 'obere',
    ziel: 'N. medianus, ulnaris, radialis, musculocutaneus',
    indikation: 'Unterarm und Hand',
    cave: 'N. musculocutaneus separat',
    ml: 20,
  },
  {
    id: 'fnb',
    name: 'N. femoralis',
    region: 'untere',
    ziel: 'unter Fascia iliaca lateral der Arterie',
    indikation: 'Femurschaft, Knie, Hüftfraktur',
    cave: 'Quadrizepsschwäche, Sturz',
    ml: 15,
  },
  {
    id: 'fib',
    name: 'Fascia-iliaca-Block',
    region: 'untere',
    ziel: 'Kompartiment unter Fascia iliaca',
    indikation: 'Hüftfraktur, präklinisch',
    cave: 'Volumenabhängig',
    ml: 30,
  },
  {
    id: 'peng',
    name: 'PENG',
    region: 'untere',
    ziel: 'Gelenkäste der Hüftkapsel',
    indikation: 'Hüftfraktur, Hüft-TEP',
    cave: 'kaum motorischer Block',
    ml: 20,
  },
  {
    id: 'acb',
    name: 'Adduktorenkanal',
    region: 'untere',
    ziel: 'N. saphenus, Äste zum Knie',
    indikation: 'Knie-TEP, Arthroskopie',
    cave: 'Quadrizeps weitgehend erhalten',
    ml: 15,
  },
  {
    id: 'pop',
    name: 'N. ischiadicus popliteal',
    region: 'untere',
    ziel: 'Teilungsstelle in Tibialis und Peroneus',
    indikation: 'Unterschenkel, Fuß, Sprunggelenk',
    cave: 'Fußheberschwäche, Sturz',
    ml: 20,
  },
  {
    id: 'tap',
    name: 'TAP-Block',
    region: 'rumpf',
    ziel: 'zwischen M. obliquus internus und transversus',
    indikation: 'Bauchwand, Sectio, Leistenhernie',
    cave: 'nur somatischer Schmerz',
    ml: 20,
  },
  {
    id: 'rsb',
    name: 'Rektusscheidenblock',
    region: 'rumpf',
    ziel: 'hinter M. rectus abdominis',
    indikation: 'mediane Laparotomie, Nabelhernie',
    cave: 'beidseits nötig',
    ml: 10,
  },
  {
    id: 'esp',
    name: 'Erector-spinae-Plane',
    region: 'rumpf',
    ziel: 'unter M. erector spinae am Querfortsatz',
    indikation: 'Thorax, Wirbelsäule, Rippenfrakturen',
    cave: 'Ausbreitung variabel',
    ml: 20,
  },
  {
    id: 'sap',
    name: 'Serratus-anterior-Plane',
    region: 'rumpf',
    ziel: 'oberhalb oder unterhalb M. serratus anterior',
    indikation: 'Thoraxwand, Rippenfrakturen, Mamma',
    cave: 'kein Sympathikusblock',
    ml: 25,
  },
  {
    id: 'pecs',
    name: 'PECS II (interpektoral + Serratus)',
    region: 'rumpf',
    ziel: 'zwischen den Pektoralismuskeln und über Serratus',
    indikation: 'Mammachirurgie',
    cave: 'zwei Injektionen',
    ml: 30,
  },
]

/** Summe der Dosis in mg für die gewählten Blockaden bei einer Konzentration in Prozent; doppelt genannte Blockaden (beidseits) zählen doppelt. */
export function laBudget(blockIds: string[], laId: string, percent: number, weightKg: number) {
  const la = LOCAL_ANAESTHETICS.find((l) => l.id === laId) ?? LOCAL_ANAESTHETICS[0]
  const ml = blockIds.reduce((a, id) => a + (BLOCKS.find((b) => b.id === id)?.ml ?? 0), 0)
  const mg = ml * percent * 10
  const max = maxDose(la, weightKg, false, percent)
  return { ml, mg, maxMg: max.mg, maxMl: max.ml, fraction: max.mg > 0 ? mg / max.mg : 0 }
}
