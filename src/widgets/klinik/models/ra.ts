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

/* ------------------------------------------------------------------ *
 * Blockaden an Kopf und Hals
 * ------------------------------------------------------------------ */

export interface HeadNeckNerve {
  id: string
  label: string
  origin: string
  /** Versorgungsgebiet. */
  area: string
  /** Orientierungspunkt für die Injektion. */
  landmark: string
}

export const HEAD_NECK_NERVES: HeadNeckNerve[] = [
  {
    id: 'supraorbitalis',
    label: 'N. supraorbitalis',
    origin: 'V1',
    area: 'Stirn und vorderer Scheitel',
    landmark: 'Incisura supraorbitalis in der Pupillarlinie am Orbitarand',
  },
  {
    id: 'supratrochlearis',
    label: 'N. supratrochlearis',
    origin: 'V1',
    area: 'mediale Stirn und Nasenwurzel',
    landmark: 'etwa 1 cm medial des N. supraorbitalis',
  },
  {
    id: 'zygomaticotemporalis',
    label: 'N. zygomaticotemporalis',
    origin: 'V2',
    area: 'Schläfe über dem Jochbein',
    landmark: 'lateraler Orbitarand, Infiltration bis zum Jochbogen',
  },
  {
    id: 'auriculotemporalis',
    label: 'N. auriculotemporalis',
    origin: 'V3',
    area: 'Schläfe vor dem Ohr und vorderer Gehörgang',
    landmark: 'etwa 1 cm ventral des Tragus, oberhalb der A. temporalis superficialis',
  },
  {
    id: 'occipitalis-major',
    label: 'N. occipitalis major',
    origin: 'C2',
    area: 'Hinterkopf bis zum Scheitel',
    landmark: 'medial der A. occipitalis auf der Linie zwischen Protuberantia occipitalis und Mastoid',
  },
  {
    id: 'occipitalis-minor',
    label: 'N. occipitalis minor',
    origin: 'Plexus cervicalis C2–C3',
    area: 'seitlicher Hinterkopf hinter dem Ohr',
    landmark: 'Hinterrand des M. sternocleidomastoideus, laterales Drittel der Mastoidlinie',
  },
  {
    id: 'auricularis-magnus',
    label: 'N. auricularis magnus',
    origin: 'Plexus cervicalis C2–C3',
    area: 'Ohrmuschel, Kieferwinkel, Haut über der Parotis',
    landmark: 'Punctum nervosum in der Mitte des Hinterrands des M. sternocleidomastoideus',
  },
  {
    id: 'transversus-colli',
    label: 'N. transversus colli',
    origin: 'Plexus cervicalis C2–C3',
    area: 'vordere Halsregion',
    landmark: 'vom Punctum nervosum nach ventral infiltriert',
  },
  {
    id: 'supraclaviculares',
    label: 'Nn. supraclaviculares',
    origin: 'Plexus cervicalis C3–C4',
    area: 'untere Halsregion und Schulterkappe',
    landmark: 'vom Punctum nervosum nach kaudal infiltriert',
  },
  {
    id: 'infraorbitalis',
    label: 'N. infraorbitalis',
    origin: 'V2',
    area: 'Unterlid, Nasenflügel, Oberlippe',
    landmark: 'Foramen infraorbitale etwa 1 cm unter dem Orbitarand in der Pupillarlinie',
  },
  {
    id: 'mentalis',
    label: 'N. mentalis',
    origin: 'V3',
    area: 'Unterlippe und Kinn',
    landmark: 'Foramen mentale in der Pupillarlinie zwischen den Prämolaren',
  },
]

export interface HeadNeckProcedure {
  id: string
  label: string
  nerves: string[]
  /** Was bei diesem Eingriff zusätzlich bedacht werden muss. */
  caution: string
}

export const HEAD_NECK_PROCEDURES: HeadNeckProcedure[] = [
  {
    id: 'karotis',
    label: 'Karotisendarteriektomie wach',
    nerves: ['occipitalis-minor', 'auricularis-magnus', 'transversus-colli', 'supraclaviculares'],
    caution:
      'Der oberflächliche oder intermediäre Block genügt; der tiefe Block erhöht Phrenikusparese, Rekurrensparese und das Risiko einer Injektion in die A. vertebralis oder den Duralsack. Der Operateur ergänzt die Karotisgabel mit Lokalanästhetikum.',
  },
  {
    id: 'wachkraniotomie',
    label: 'Wachkraniotomie, Skalpblock',
    nerves: [
      'supraorbitalis',
      'supratrochlearis',
      'zygomaticotemporalis',
      'auriculotemporalis',
      'occipitalis-major',
      'occipitalis-minor',
    ],
    caution:
      'Sechs Nerven beidseits, dazu die Infiltration der Pinstellen. Hohe Resorption aus der gut durchbluteten Kopfhaut: Gesamtdosis berechnen und Adrenalin zusetzen.',
  },
  {
    id: 'ohr',
    label: 'Ohrchirurgie',
    nerves: ['auriculotemporalis', 'auricularis-magnus', 'occipitalis-minor'],
    caution:
      'Der Gehörgang wird zusätzlich vom N. vagus (Ramus auricularis) versorgt; dort kann ein Vagusreflex mit Bradykardie auftreten.',
  },
  {
    id: 'gesicht',
    label: 'Lippen-, Nasen- und Kinnchirurgie',
    nerves: ['supraorbitalis', 'supratrochlearis', 'infraorbitalis', 'mentalis'],
    caution:
      'Die Austrittspunkte liegen auf einer senkrechten Linie durch die Pupille. Kleine Volumina von 1 bis 2 ml je Nerv genügen; mehr verzieht das Gewebe und stört den Operateur.',
  },
]

export type CervicalPlexusDepth = 'oberflaechlich' | 'intermediaer' | 'tief'

export interface CervicalPlexusLevel {
  id: CervicalPlexusDepth
  label: string
  target: string
  use: string
  risk: string
}

export const CERVICAL_PLEXUS_LEVELS: CervicalPlexusLevel[] = [
  {
    id: 'oberflaechlich',
    label: 'oberflächlich',
    target: 'subkutan am Punctum nervosum, Hinterrand des M. sternocleidomastoideus',
    use: 'Standard für die Karotischirurgie und oberflächliche Eingriffe am Hals',
    risk: 'sehr gering; keine Phrenikusparese zu erwarten',
  },
  {
    id: 'intermediaer',
    label: 'intermediär',
    target: 'unter die Lamina superficialis der Halsfaszie, oberhalb der Lamina prevertebralis',
    use: 'wirksamer als der oberflächliche Block bei gleicher Sicherheit',
    risk: 'gering; gelegentlich Mitbetäubung des N. accessorius',
  },
  {
    id: 'tief',
    label: 'tief',
    target: 'an die Querfortsätze von C2 bis C4, hinter der Lamina prevertebralis',
    use: 'heute selten, weil er keinen klaren Vorteil bringt',
    risk: 'Phrenikusparese fast regelhaft, Rekurrensparese, Injektion in die A. vertebralis, hohe Spinalanästhesie',
  },
]

/* ------------------------------------------------------------------ *
 * Die unvollständige Blockade
 * ------------------------------------------------------------------ */

export interface BlockFailureCause {
  id: string
  label: string
  sign: string
  remedy: string
}

export const BLOCK_FAILURE_CAUSES: BlockFailureCause[] = [
  {
    id: 'zeit',
    label: 'zu früh geprüft',
    sign: 'die Blockade breitet sich noch aus, einzelne Gebiete sind bereits warm',
    remedy: 'abwarten: Mepivacain braucht 10 bis 15, Ropivacain 20 bis 30 Minuten bis zur vollen Wirkung',
  },
  {
    id: 'mantel',
    label: 'Kern-Mantel-Anordnung',
    sign: 'proximale Gebiete sind blockiert, distale nicht, oder umgekehrt',
    remedy: 'Die äußeren Faszikel werden zuerst erreicht; am Plexus brachialis liegen die distalen Fasern außen. Zeit oder gezielte Nachinjektion.',
  },
  {
    id: 'ausgespart',
    label: 'regelhaft ausgespartes Gebiet',
    sign: 'axillär der N. musculocutaneus, interskalenär das Ulnarisgebiet, popliteal der N. saphenus',
    remedy: 'den fehlenden Nerv gezielt ergänzen, statt die Hauptblockade zu wiederholen',
  },
  {
    id: 'verteilung',
    label: 'Lokalanästhetikum am falschen Ort',
    sign: 'im Ultraschall keine Umspülung des Nervs, Ausbreitung in den Muskel oder subkutan',
    remedy: 'Nadel neu platzieren und unter Sicht nachinjizieren; die Gesamtdosis mitrechnen',
  },
  {
    id: 'differenziell',
    label: 'differenzielle Blockade',
    sign: 'kalt und warm werden nicht mehr unterschieden, Berührung und Motorik bleiben erhalten',
    remedy: 'Sympathikus und dünne Fasern fallen zuerst aus; für den Hautschnitt ist die Kältetestung allein nicht ausreichend',
  },
]

export interface RescueInput {
  /** Minuten seit der Injektion. */
  minutes: number
  /** Nur ein einzelnes Nervengebiet betroffen. */
  singleTerritory: boolean
  /** Anteil der Höchstdosis, der bereits gegeben wurde. */
  doseUsed: number
}

export type RescuePlan = 'abwarten' | 'ergaenzen' | 'infiltration' | 'allgemeinanaesthesie'

export interface RescueResult {
  plan: RescuePlan
  advice: string
}

/**
 * Vorgehen bei unvollständiger Blockade: zuerst Zeit, dann die gezielte
 * Ergänzung des fehlenden Nervs, und erst wenn die Höchstdosis erreicht ist,
 * die Allgemeinanästhesie.
 */
export function rescuePlan({ minutes, singleTerritory, doseUsed }: RescueInput): RescueResult {
  if (minutes < 20) {
    return {
      plan: 'abwarten',
      advice: 'Die Blockade ist noch nicht ausgereift. Vor der 20. Minute wird nicht nachinjiziert, sondern geprüft und gewartet.',
    }
  }
  if (doseUsed >= 0.9) {
    return {
      plan: 'allgemeinanaesthesie',
      advice:
        'Die Höchstdosis ist nahezu ausgeschöpft. Jede weitere Gabe erhöht das Risiko einer systemischen Toxizität; der Eingriff wird in Allgemeinanästhesie fortgeführt.',
    }
  }
  if (singleTerritory) {
    return {
      plan: 'ergaenzen',
      advice: 'Nur ein Gebiet fehlt: den betreffenden Nerv gezielt und unter Sicht mit kleinem Volumen ergänzen.',
    }
  }
  return {
    plan: 'infiltration',
    advice:
      'Mehrere Gebiete sind unvollständig: Infiltration durch den Operateur, Analgosedierung oder der Wechsel auf die Allgemeinanästhesie, je nach Eingriff und Restdosis.',
  }
}
