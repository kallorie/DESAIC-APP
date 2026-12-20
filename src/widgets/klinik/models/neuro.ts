/**
 * Modelle für das Kapitel Neuroanästhesie: intrakranielle Druck-Volumen-
 * Beziehung, Regulation der Hirndurchblutung, Wirkung der Anästhetika und
 * Differenzialdiagnose der Natriumstörungen. Bewusst vereinfacht.
 */

/** ICP nach exponentieller Druck-Volumen-Kurve; pvi = Volumen, das den Druck verzehnfacht. */
export function icp(addedMl: number, pvi = 25, base = 8) {
  return base * 10 ** (Math.max(addedMl, 0) / pvi)
}

/** Zerebraler Perfusionsdruck; bei ZVD über ICP gilt der ZVD als Gegendruck. */
export const cpp = (map: number, icpValue: number, cvp = 0) => map - Math.max(icpValue, cvp)

/** Elastanz als Druckanstieg je ml an der Stelle der Kurve. */
export const elastance = (addedMl: number, pvi = 25, base = 8) => icp(addedMl + 1, pvi, base) - icp(addedMl, pvi, base)

export type IcpPhase = 'kompensiert' | 'grenzwertig' | 'dekompensiert'
export function icpPhase(value: number): IcpPhase {
  if (value < 15) return 'kompensiert'
  if (value < 22) return 'grenzwertig'
  return 'dekompensiert'
}

/** Hirndurchblutung in ml/100 g/min abhängig vom MAD (Autoregulation 60–150 mmHg, ggf. verschoben). */
export function cbfMap(map: number, lower = 60, upper = 150, plateau = 50) {
  if (map < lower) return Math.max(0, (plateau * map) / lower)
  if (map > upper) return plateau + (map - upper) * 0.6
  return plateau
}

/** Hirndurchblutung abhängig vom paCO₂: etwa linear 20–80 mmHg, rund 1,5 ml/100 g/min je mmHg. */
export function cbfCo2(paco2: number, reactivity = 1) {
  const p = Math.min(Math.max(paco2, 20), 80)
  return 50 + (p - 40) * 1.5 * reactivity
}

/** Hirndurchblutung abhängig vom paO₂: konstant bis etwa 50–60 mmHg, darunter steiler Anstieg. */
export function cbfO2(pao2: number) {
  if (pao2 >= 60) return 50
  const p = Math.max(pao2, 20)
  return 50 + ((60 - p) / 40) ** 1.6 * 70
}

export type Arrow = -2 | -1 | 0 | 1 | 2
export interface AgentEffect {
  id: string
  label: string
  cmro2: Arrow
  cbf: Arrow
  icp: Arrow
  co2: 'erhalten' | 'vermindert'
  autoreg: 'erhalten' | 'vermindert' | 'aufgehoben'
  note: string
}

export const AGENTS: AgentEffect[] = [
  {
    id: 'propofol',
    label: 'Propofol',
    cmro2: -2,
    cbf: -2,
    icp: -1,
    co2: 'erhalten',
    autoreg: 'erhalten',
    note: 'Gekoppelte Senkung von Stoffwechsel und Durchblutung; Blutdruckabfall kann den CPP senken.',
  },
  {
    id: 'thiopental',
    label: 'Thiopental',
    cmro2: -2,
    cbf: -2,
    icp: -2,
    co2: 'erhalten',
    autoreg: 'erhalten',
    note: 'Bis zur Burst Suppression um etwa die Hälfte; Bolus 250 mg bei akutem Hirndruck, verlängert das Aufwachen.',
  },
  {
    id: 'etomidat',
    label: 'Etomidat',
    cmro2: -2,
    cbf: -2,
    icp: -1,
    co2: 'erhalten',
    autoreg: 'erhalten',
    note: 'Kreislaufstabil, aber Nebennierensuppression und Myoklonien; kann Krampfpotenziale auslösen.',
  },
  {
    id: 'ketamin',
    label: 'Ketamin',
    cmro2: 1,
    cbf: 1,
    icp: 0,
    co2: 'erhalten',
    autoreg: 'erhalten',
    note: 'Allein Anstieg von CBF; bei Beatmung und mit GABAergen Substanzen kein relevanter ICP-Anstieg.',
  },
  {
    id: 'opioide',
    label: 'Opioide',
    cmro2: -1,
    cbf: -1,
    icp: 0,
    co2: 'erhalten',
    autoreg: 'erhalten',
    note: 'ICP-Anstiege nur durch Blutdruckabfall mit autoregulatorischer Vasodilatation; Hypoventilation vermeiden.',
  },
  {
    id: 'sevo-lo',
    label: 'Sevofluran < 1 MAC',
    cmro2: -2,
    cbf: -1,
    icp: 0,
    co2: 'erhalten',
    autoreg: 'erhalten',
    note: 'Stoffwechselsenkung überwiegt die Vasodilatation; volatiles Anästhetikum der Wahl in der Neuroanästhesie.',
  },
  {
    id: 'vol-hi',
    label: 'Volatila > 1,5 MAC',
    cmro2: -2,
    cbf: 2,
    icp: 2,
    co2: 'vermindert',
    autoreg: 'aufgehoben',
    note: 'Direkte Vasodilatation überwiegt: Entkopplung von Fluss und Stoffwechsel, mehr CBV und ICP; bei Desfluran am stärksten.',
  },
  {
    id: 'lachgas',
    label: 'Lachgas',
    cmro2: 1,
    cbf: 1,
    icp: 1,
    co2: 'erhalten',
    autoreg: 'erhalten',
    note: 'Steigert Stoffwechsel und Durchblutung, dehnt Pneumozephalus und Luftblasen aus; wird vermieden.',
  },
  {
    id: 'dex',
    label: 'Dexmedetomidin',
    cmro2: -1,
    cbf: -1,
    icp: 0,
    co2: 'erhalten',
    autoreg: 'erhalten',
    note: 'Sedierung ohne relevante Atemdepression; geeignet für Wachkraniotomie, verzögert aber das Aufwachen.',
  },
]

export interface SodiumInput {
  /** Serumnatrium mmol/l */
  na: number
  /** Urinmenge ml/kg/h */
  urine: number
  /** Urinnatrium mmol/l */
  urineNa: number
  /** Volumenstatus */
  volume: 'hypo' | 'normo' | 'hyper'
}

export type SodiumDx = 'Diabetes insipidus' | 'SIADH' | 'Zerebrales Salzverlustsyndrom' | 'unklar'

/** Grobe Zuordnung neurochirurgischer Natriumstörungen. */
export function sodiumDx({ na, urine, urineNa, volume }: SodiumInput): SodiumDx {
  if (na > 145 && urine > 2) return 'Diabetes insipidus'
  if (na < 135 && urineNa > 30) return volume === 'hypo' ? 'Zerebrales Salzverlustsyndrom' : 'SIADH'
  return 'unklar'
}

export const SODIUM_THERAPY: Record<SodiumDx, string> = {
  'Diabetes insipidus':
    'Desmopressin 0,5–2 µg i.v., Verluste mit hypotoner Lösung ersetzen; Natrium langsam senken (höchstens 10–12 mmol/l pro Tag).',
  SIADH: 'Flüssigkeitsrestriktion; bei schwerer Hyponatriämie hypertone Kochsalzlösung, Korrektur höchstens 8–10 mmol/l pro Tag.',
  'Zerebrales Salzverlustsyndrom':
    'Volumen und Natrium ersetzen (isotone oder hypertone Kochsalzlösung); keine Restriktion, sonst droht nach SAB eine Ischämie.',
  unklar: 'Befunde passen zu keinem der drei Bilder; Osmolalitäten, Bilanz und Medikamente prüfen.',
}

/* --------------------------------------------------------------------------
 * Intraoperatives Neuromonitoring: motorisch evozierte Potenziale
 * ------------------------------------------------------------------------ */

export interface MepInput {
  /** Volatiles Anästhetikum in MAC. */
  mac: number
  /** Propofol-Effektkonzentration in µg/ml. */
  propofol: number
  /** Lachgas in Prozent der inspiratorischen Konzentration. */
  n2o: number
  /** Neuromuskuläre Blockade als Anteil blockierter Rezeptoren, 0 bis 1. */
  block: number
}

export interface MepResult {
  /** Amplitude relativ zum unbeeinflussten Ausgangswert, 0 bis 1. */
  amplitude: number
  /** Ob das Signal für eine Beurteilung ausreicht. */
  usable: boolean
  /** Der stärkste dämpfende Einfluss. */
  dominant: 'volatil' | 'propofol' | 'lachgas' | 'relaxans' | 'keiner'
}

/**
 * Dämpfung der MEP-Amplitude durch die Narkose. Volatile Anästhetika wirken
 * am stärksten auf die synaptische Übertragung im Vorderhorn, Lachgas
 * überproportional, Propofol deutlich schwächer; eine neuromuskuläre
 * Blockade dämpft die muskuläre Antwort unmittelbar. Ab etwa 30 Prozent der
 * Ausgangsamplitude gilt das Signal als nicht mehr sicher beurteilbar.
 */
export function mepAmplitude(i: MepInput): MepResult {
  const fVolatile = Math.exp(-1.8 * i.mac)
  const fPropofol = Math.exp(-0.12 * i.propofol)
  const fN2o = Math.exp(-2.4 * (i.n2o / 100))
  const fBlock = Math.max(0, 1 - i.block)
  const amplitude = fVolatile * fPropofol * fN2o * fBlock
  const factors: [MepResult['dominant'], number][] = [
    ['volatil', fVolatile],
    ['propofol', fPropofol],
    ['lachgas', fN2o],
    ['relaxans', fBlock],
  ]
  const weakest = factors.reduce((a, b) => (b[1] < a[1] ? b : a))
  return { amplitude, usable: amplitude >= 0.3, dominant: weakest[1] > 0.95 ? 'keiner' : weakest[0] }
}

/* --------------------------------------------------------------------------
 * Akute Rückenmarkverletzung
 * ------------------------------------------------------------------------ */

export interface CordInjuryFeature {
  id: string
  label: string
  /** Spinaler Schock: Verlust der Reflexe unmittelbar nach dem Trauma. */
  spinalerSchock: boolean
  /** Neurogener Schock: Verlust des Sympathikotonus oberhalb von Th6. */
  neurogenerSchock: boolean
}

export const CORD_INJURY_FEATURES: CordInjuryFeature[] = [
  { id: 'areflexie', label: 'schlaffe Lähmung und Areflexie', spinalerSchock: true, neurogenerSchock: false },
  { id: 'bulbocavernosus', label: 'erloschener Bulbocavernosus-Reflex', spinalerSchock: true, neurogenerSchock: false },
  { id: 'hypotonie', label: 'Hypotonie mit warmer Peripherie', spinalerSchock: false, neurogenerSchock: true },
  { id: 'bradykardie', label: 'Bradykardie trotz Hypotonie', spinalerSchock: false, neurogenerSchock: true },
  { id: 'poikilothermie', label: 'Poikilothermie', spinalerSchock: false, neurogenerSchock: true },
]

/**
 * Risiko einer bedrohlichen Hyperkaliämie nach Succinylcholin bei
 * Denervierung: Die Hochregulation extrajunktionaler Rezeptoren beginnt etwa
 * 24 bis 48 Stunden nach dem Ereignis, ist nach einer Woche voll ausgeprägt
 * und bleibt Monate bestehen.
 */
export function succinylcholineRisk(hoursSinceInjury: number): 'sicher' | 'Übergangsbereich' | 'kontraindiziert' {
  if (hoursSinceInjury < 24) return 'sicher'
  if (hoursSinceInjury < 48) return 'Übergangsbereich'
  return 'kontraindiziert'
}

/* --------------------------------------------------------------------------
 * Antiepileptika und Muskelrelaxanzien
 * ------------------------------------------------------------------------ */

export interface AedProfile {
  id: string
  label: string
  /** Enzyminduktion am Cytochrom P450. */
  inducer: boolean
  /** Faktor, um den sich die Wirkdauer von Rocuronium ändert. */
  rocuroniumFactor: number
  note: string
}

export const AED_PROFILES: AedProfile[] = [
  {
    id: 'keine',
    label: 'keine Dauertherapie',
    inducer: false,
    rocuroniumFactor: 1,
    note: 'Normale Wirkdauer; Dosierung nach Relaxometrie',
  },
  {
    id: 'phenytoin',
    label: 'Phenytoin oder Carbamazepin',
    inducer: true,
    rocuroniumFactor: 0.45,
    note: 'Enzyminduktion und Hochregulation der Acetylcholinrezeptoren: Resistenz gegen nichtdepolarisierende Relaxanzien',
  },
  {
    id: 'valproat',
    label: 'Valproat',
    inducer: false,
    rocuroniumFactor: 1,
    note: 'Keine Induktion; Hemmung der Thrombozytenfunktion und des Harnstoffzyklus beachten',
  },
  {
    id: 'levetiracetam',
    label: 'Levetiracetam',
    inducer: false,
    rocuroniumFactor: 1,
    note: 'Keine relevanten Interaktionen; daher perioperativ bevorzugt',
  },
]

/** Erwartete Wirkdauer von Rocuronium unter einer antiepileptischen Dauertherapie. */
export function rocuroniumDuration(baselineMin: number, profile: AedProfile) {
  return baselineMin * profile.rocuroniumFactor
}
