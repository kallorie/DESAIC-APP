/**
 * Lehrmodell der neuromuskulären Blockade.
 *
 * Die Wirkstärke wird in Vielfachen der ED95 gerechnet (`u`): u = 1 bedeutet
 * eine Konzentration am Wirkort, die die Einzelzuckung um 95 % senkt. Aus u
 * folgen über zwei Hill-Kurven die Zuckungshöhe T1 und die TOF-Ratio; weil die
 * Ratio die flachere und empfindlichere Kurve hat, fällt sie früher ab und
 * kehrt später zurück. Das ist der Kern des Monitorings.
 *
 * Die Zeitverläufe stammen aus einem Zweiphasenmodell mit Effektkompartiment,
 * dessen Konstanten so gewählt sind, dass Anschlagzeit und klinische Wirkdauer
 * der Lehrbuchangaben getroffen werden. Es ist kein veröffentlichter
 * Parametersatz, sondern ein Modell zum Verstehen der Zusammenhänge.
 */

export type NmbClass = 'depolarisierend' | 'aminosteroid' | 'benzylisochinolin'

export interface NmbDrug {
  id: string
  name: string
  cls: NmbClass
  /** ED95 in mg/kg. */
  ed95: number
  /** Übliche Intubationsdosis in mg/kg. */
  intubation: number
  /** Geschwindigkeit des Ausgleichs zum Wirkort, 1/min. */
  ke0: number
  /** Anteil der schnellen Verteilungsphase. */
  fast: number
  /** Geschwindigkeit der Verteilungsphase, 1/min. */
  a: number
  /** Geschwindigkeit der Erholungsphase, 1/min. */
  b: number
  elimination: string
  note: string
}

export const NMB_DRUGS: NmbDrug[] = [
  {
    id: 'succinylcholin',
    name: 'Succinylcholin',
    cls: 'depolarisierend',
    ed95: 0.3,
    intubation: 1,
    ke0: 6.0,
    fast: 0.3,
    a: 0.6,
    b: 0.1969,
    elimination: 'Plasmacholinesterase',
    note: 'Einzige depolarisierende Substanz; schnellster Anschlag, kürzeste Wirkung.',
  },
  {
    id: 'rocuronium',
    name: 'Rocuronium',
    cls: 'aminosteroid',
    ed95: 0.3,
    intubation: 0.6,
    ke0: 2.894,
    fast: 0.35,
    a: 0.35,
    b: 0.0244,
    elimination: 'überwiegend biliär, zu etwa einem Drittel renal',
    note: 'Schneller Anschlag, mit Sugammadex aus jeder Tiefe aufhebbar.',
  },
  {
    id: 'vecuronium',
    name: 'Vecuronium',
    cls: 'aminosteroid',
    ed95: 0.05,
    intubation: 0.1,
    ke0: 1.209,
    fast: 0.35,
    a: 0.35,
    b: 0.0278,
    elimination: 'biliär und renal, aktiver Metabolit 3-Desacetylvecuronium',
    note: 'Beim Nierenversagen verlängert, besonders nach Dauergabe auf der Intensivstation.',
  },
  {
    id: 'pancuronium',
    name: 'Pancuronium',
    cls: 'aminosteroid',
    ed95: 0.07,
    intubation: 0.1,
    ke0: 1.022,
    fast: 0.35,
    a: 0.35,
    b: 0.0077,
    elimination: 'überwiegend renal',
    note: 'Lang wirksam, vagolytisch und damit tachykard; heute selten.',
  },
  {
    id: 'atracurium',
    name: 'Atracurium',
    cls: 'benzylisochinolin',
    ed95: 0.25,
    intubation: 0.5,
    ke0: 1.209,
    fast: 0.35,
    a: 0.35,
    b: 0.0278,
    elimination: 'Hofmann-Elimination und Esterhydrolyse, organunabhängig',
    note: 'Histaminfreisetzung bei schneller Gabe; Metabolit Laudanosin.',
  },
  {
    id: 'cisatracurium',
    name: 'Cisatracurium',
    cls: 'benzylisochinolin',
    ed95: 0.05,
    intubation: 0.15,
    ke0: 0.902,
    fast: 0.35,
    a: 0.35,
    b: 0.0321,
    elimination: 'Hofmann-Elimination, organunabhängig',
    note: 'Kein Histamin, kreislaufneutral; Mittel der Wahl bei Leber- und Nierenversagen.',
  },
  {
    id: 'mivacurium',
    name: 'Mivacurium',
    cls: 'benzylisochinolin',
    ed95: 0.08,
    intubation: 0.2,
    ke0: 0.979,
    fast: 0.35,
    a: 0.35,
    b: 0.0866,
    elimination: 'Plasmacholinesterase',
    note: 'Kürzeste nichtdepolarisierende Wirkdauer; beim Cholinesterasemangel stark verlängert.',
  },
]

export function drugById(id: string): NmbDrug {
  return NMB_DRUGS.find((d) => d.id === id) ?? NMB_DRUGS[0]
}

/* ---------- Wirkstärke und Messgrößen ---------- */

const GAMMA_T1 = 4.5
const U50_T1 = 0.52
const GAMMA_TOF = 2.8
const U50_TOF = 0.33

/** Höhe der ersten Zuckung T1, bezogen auf den Ausgangswert. */
export function twitch(u: number): number {
  if (u <= 0) return 1
  return 1 / (1 + Math.pow(u / U50_T1, GAMMA_T1))
}

/** TOF-Ratio T4/T1. Bei der depolarisierenden Blockade gibt es keinen Fade. */
export function tofRatio(u: number, cls: NmbClass = 'aminosteroid'): number {
  if (u <= 0) return 1
  if (cls === 'depolarisierend') return twitch(u) > 0 ? 1 : 1
  return 1 / (1 + Math.pow(u / U50_TOF, GAMMA_TOF))
}

/**
 * Rezeptorbesetzung, aus der Sicherheitsreserve der Endplatte abgeleitet:
 * Erst ab etwa 75 % besetzten Rezeptoren fällt die Zuckung, bei etwa 95 %
 * ist sie erloschen.
 */
export function occupancyFromTwitch(t1: number): number {
  return 0.95 - 0.2 * Math.min(Math.max(t1, 0), 1)
}

/** Zahl der sichtbaren TOF-Antworten. */
export function tofCount(u: number, cls: NmbClass = 'aminosteroid'): number {
  const t1 = twitch(u)
  if (cls === 'depolarisierend') return t1 > 0.02 ? 4 : 0
  if (t1 > 0.25) return 4
  if (t1 > 0.15) return 3
  if (t1 > 0.08) return 2
  if (t1 > 0.02) return 1
  return 0
}

/**
 * Post-Tetanic Count: zählt erst, wenn der TOF keine Antwort mehr zeigt.
 * Die Zahl steigt, je näher die erste TOF-Antwort rückt.
 */
export function postTetanicCount(u: number, cls: NmbClass = 'aminosteroid'): number | null {
  if (tofCount(u, cls) > 0) return null
  if (cls === 'depolarisierend') return 0
  const U_TOF1 = 1.24
  const U_PTC0 = 2.6
  if (u >= U_PTC0) return 0
  return Math.max(0, Math.round((15 * (U_PTC0 - u)) / (U_PTC0 - U_TOF1)))
}

/** Beschreibung der Blockadetiefe aus den Messgrößen. */
export function blockDepth(u: number, cls: NmbClass = 'aminosteroid'): string {
  const count = tofCount(u, cls)
  const ratio = tofRatio(u, cls)
  if (count === 0) return postTetanicCount(u, cls) === 0 ? 'intensiver Block' : 'tiefer Block'
  if (count < 4) return 'mäßiger Block'
  if (ratio < 0.9) return 'flacher Block mit Restblockade'
  return 'erholt'
}

/* ---------- Zeitverlauf ---------- */

export interface NmbPoint {
  t: number
  u: number
  t1: number
  ratio: number
}

interface CourseOptions {
  /** Dosis in mg/kg; ohne Angabe die Intubationsdosis. */
  dose?: number
  /** Dauer in Minuten. */
  minutes?: number
  dt?: number
  /** Faktor auf die Erholungsgeschwindigkeit, etwa 0,5 beim Nierenversagen. */
  slow?: number
}

/**
 * Verlauf der Blockade nach einem Bolus. Die Plasmakurve ist zweiphasig,
 * der Wirkort folgt mit ke0; die Kurve wird so normiert, dass der Höchstwert
 * der Wirkstärke dem Vielfachen der ED95 entspricht.
 */
export function nmbCourse(drug: NmbDrug, options: CourseOptions = {}): NmbPoint[] {
  const dose = options.dose ?? drug.intubation
  const minutes = options.minutes ?? 120
  const dt = options.dt ?? 0.05
  const slow = options.slow ?? 1
  const b = drug.b * slow
  // Der Faktor am Anfang bildet Kreislaufzeit und Durchmischung ab; ohne ihn
  // stünde die volle Konzentration im Augenblick der Injektion bereit.
  const RISE = 0.25
  const plasma = (t: number) =>
    (1 - Math.exp(-t / RISE)) * (drug.fast * Math.exp(-drug.a * t) + (1 - drug.fast) * Math.exp(-b * t))

  // Effektkompartiment, auf den eigenen Höchstwert normiert
  const steps = Math.round(minutes / dt)
  const raw: number[] = []
  let e = 0
  for (let i = 0; i <= steps; i++) {
    const t = i * dt
    e += drug.ke0 * (plasma(t) - e) * dt
    raw.push(e)
  }
  const peak = Math.max(...raw, 1e-9)
  const scale = dose / drug.ed95 / peak

  const out: NmbPoint[] = []
  for (let i = 0; i <= steps; i++) {
    const u = raw[i] * scale
    out.push({ t: i * dt, u, t1: twitch(u), ratio: tofRatio(u, drug.cls) })
  }
  return out
}

/** Anschlagzeit in Sekunden: Zeit bis zur tiefsten Blockade. */
export function onsetSeconds(drug: NmbDrug, dose = drug.intubation): number {
  const course = nmbCourse(drug, { dose, minutes: 20, dt: 0.02 })
  let best = course[0]
  for (const p of course) if (p.u > best.u) best = p
  return Math.round(best.t * 60)
}

/** Tiefe der Blockade zu einem frühen Zeitpunkt, als Anteil der Einzelzuckung. */
export function twitchAt(drug: NmbDrug, minutes: number, dose = drug.intubation): number {
  const p = nmbCourse(drug, { dose, minutes: minutes + 1, dt: 0.02 }).find((q) => q.t >= minutes)
  return p ? p.t1 : Number.NaN
}

/** Klinische Wirkdauer: Zeit bis zur Erholung der Einzelzuckung auf 25 %. */
export function clinicalDuration(drug: NmbDrug, dose = drug.intubation, slow = 1): number {
  const course = nmbCourse(drug, { dose, minutes: 600, dt: 0.1, slow })
  const peakIndex = course.reduce((best, p, i) => (p.u > course[best].u ? i : best), 0)
  const hit = course.slice(peakIndex).find((p) => p.t1 >= 0.25)
  return hit ? hit.t : Number.NaN
}

/** Zeit bis zur spontanen Erholung auf eine TOF-Ratio von 0,9. */
export function recoveryToRatio(drug: NmbDrug, dose = drug.intubation, ratio = 0.9, slow = 1): number {
  const course = nmbCourse(drug, { dose, minutes: 900, dt: 0.1, slow })
  const peakIndex = course.reduce((best, p, i) => (p.u > course[best].u ? i : best), 0)
  const hit = course.slice(peakIndex).find((p) => p.ratio >= ratio)
  return hit ? hit.t : Number.NaN
}

/** Zeit bis zur Erholung der Einzelzuckung auf einen Anteil des Ausgangswerts. */
export function recoveryToTwitch(drug: NmbDrug, dose = drug.intubation, level = 0.9, slow = 1): number {
  const course = nmbCourse(drug, { dose, minutes: 900, dt: 0.1, slow })
  const peakIndex = course.reduce((best, p, i) => (p.u > course[best].u ? i : best), 0)
  const hit = course.slice(peakIndex).find((p) => p.t1 >= level)
  return hit ? hit.t : Number.NaN
}

/* ---------- Antagonisierung ---------- */

export type Reversal = 'keine' | 'neostigmin' | 'sugammadex'

/** Molmassen in g/mol, für die Bindung von Sugammadex an das Aminosteroid. */
const MW = { sugammadex: 2178, rocuronium: 610, vecuronium: 638 }

/**
 * Bindungsreserve von Sugammadex, in Vielfachen der im Körper verbliebenen
 * Substanzmenge. Sugammadex bindet im Verhältnis 1:1; aus den Molmassen folgt,
 * dass 16 mg/kg die ganze Dosis von 1,2 mg/kg Rocuronium mit Überschuss binden.
 */
export function sugammadexCapacity(doseMgPerKg: number, drug: NmbDrug): number {
  const mw = drug.id === 'vecuronium' ? MW.vecuronium : MW.rocuronium
  const sug = doseMgPerKg / MW.sugammadex
  // Die Bindung ist ein Gleichgewicht: Erst ein Überschuss hält die freie
  // Konzentration tief genug, deshalb der Faktor unter eins.
  return 0.55 * sug * mw // in mg/kg des Relaxans, die gebunden werden können
}

/** Noch im Körper befindliche Menge in mg/kg, grob nach der Erholungsphase. */
export function bodyAmount(drug: NmbDrug, dose: number, minutes: number): number {
  return dose * Math.exp(-drug.b * minutes)
}

/** Verstärkungsfaktor des Acetylcholinangebots durch Neostigmin, mit Obergrenze. */
export function neostigmineFactor(doseMicrogramPerKg: number): number {
  const max = 3.2
  return 1 + (max - 1) * (1 - Math.exp(-doseMicrogramPerKg / 18))
}

export interface ReversalOptions {
  /** Zeitpunkt der Antagonisierung, Minuten nach dem Bolus. */
  at: number
  agent: Reversal
  /** Neostigmin in µg/kg, Sugammadex in mg/kg. */
  dose: number
  nmbDose?: number
  minutes?: number
}

/**
 * Verlauf mit Antagonisierung. Neostigmin verschiebt die Dosis-Wirkungs-Kurve,
 * indem es das Angebot an Acetylcholin erhöht; der Effekt baut sich über etwa
 * drei Minuten auf und hat eine Obergrenze. Sugammadex bindet die Substanz
 * selbst und entfernt sie damit aus der Wirkung, solange die Bindungsreserve
 * reicht.
 */
export function reversalCourse(drug: NmbDrug, options: ReversalOptions): NmbPoint[] {
  const minutes = options.minutes ?? 120
  const dose = options.nmbDose ?? drug.intubation
  const base = nmbCourse(drug, { dose, minutes, dt: 0.05 })
  const capacity = options.agent === 'sugammadex' ? sugammadexCapacity(options.dose, drug) : 0
  const factorMax = options.agent === 'neostigmin' ? neostigmineFactor(options.dose) : 1
  const binds = drug.cls === 'aminosteroid'

  return base.map((p) => {
    if (p.t < options.at || options.agent === 'keine') return p
    const since = p.t - options.at
    let u = p.u
    if (options.agent === 'neostigmin') {
      const factor = 1 + (factorMax - 1) * (1 - Math.exp(-since / 1.2))
      u = p.u / factor
    } else if (options.agent === 'sugammadex' && binds) {
      const remaining = bodyAmount(drug, dose, p.t)
      const free = Math.max(0, remaining - capacity)
      const bound = remaining > 0 ? free / remaining : 0
      const speed = 1 - Math.exp(-since / 0.6)
      u = p.u * (bound + (1 - bound) * (1 - speed))
    }
    return { t: p.t, u, t1: twitch(u), ratio: tofRatio(u, drug.cls) }
  })
}

/** Zeit von der Antagonisierung bis zur TOF-Ratio 0,9, in Minuten. */
export function timeToRecovery(drug: NmbDrug, options: ReversalOptions): number {
  const course = reversalCourse(drug, { ...options, minutes: options.minutes ?? 240 })
  const hit = course.find((p) => p.t >= options.at && p.ratio >= 0.9)
  return hit ? hit.t - options.at : Number.NaN
}

/** Zugelassene Dosierungen von Sugammadex nach Blockadetiefe. */
export const SUGAMMADEX_DOSES = [
  { id: 'flach', label: 'TOF-Count 2 bis Ratio unter 0,9', dose: 2 },
  { id: 'tief', label: 'Post-Tetanic Count 1 bis TOF-Count 1', dose: 4 },
  { id: 'sofort', label: 'sofortige Aufhebung nach 1,2 mg/kg Rocuronium', dose: 16 },
]

/* ---------- Plasmacholinesterase ---------- */

export interface CholinesteraseGenotype {
  id: string
  label: string
  dibucaine: string
  frequency: string
  /** Faktor auf die Wirkdauer von Succinylcholin. */
  factor: number
}

export const CHOLINESTERASE_GENOTYPES: CholinesteraseGenotype[] = [
  { id: 'normal', label: 'homozygot typisch', dibucaine: '70 bis 80', frequency: 'etwa 96 %', factor: 1 },
  { id: 'hetero', label: 'heterozygot atypisch', dibucaine: '50 bis 60', frequency: 'etwa 1 von 25', factor: 2.5 },
  { id: 'homo', label: 'homozygot atypisch', dibucaine: '20 bis 30', frequency: 'etwa 1 von 3000', factor: 30 },
]

/** Wirkdauer von Succinylcholin in Minuten für einen Genotyp. */
export function suxDuration(genotype: CholinesteraseGenotype, baseline = 8): number {
  return baseline * genotype.factor
}

/* ---------- Besondere Situationen ---------- */

export interface Modifier {
  id: string
  label: string
  /** Faktor auf die Erholungsgeschwindigkeit: unter 1 bedeutet längere Wirkung. */
  slow: number
  affects: string
  reason: string
}

export const NMB_MODIFIERS: Modifier[] = [
  {
    id: 'niere',
    label: 'Nierenversagen',
    slow: 0.6,
    affects: 'Pancuronium, Vecuronium, Rocuronium',
    reason: 'Die renale Ausscheidung fällt weg; Cisatracurium und Atracurium bleiben unbeeinflusst.',
  },
  {
    id: 'leber',
    label: 'Leberversagen',
    slow: 0.7,
    affects: 'Rocuronium, Vecuronium',
    reason: 'Die biliäre Ausscheidung ist verzögert; das Verteilungsvolumen ist zugleich größer.',
  },
  {
    id: 'magnesium',
    label: 'Magnesium',
    slow: 0.6,
    affects: 'alle nichtdepolarisierenden Substanzen',
    reason: 'Magnesium hemmt den präsynaptischen Kalziumeinstrom und damit die Freisetzung von Acetylcholin.',
  },
  {
    id: 'aminoglykosid',
    label: 'Aminoglykoside',
    slow: 0.75,
    affects: 'alle nichtdepolarisierenden Substanzen',
    reason: 'Hemmung der präsynaptischen Freisetzung und der postsynaptischen Empfindlichkeit.',
  },
  {
    id: 'hypothermie',
    label: 'Hypothermie',
    slow: 0.6,
    affects: 'alle Substanzen',
    reason: 'Abbau und Ausscheidung verlangsamen sich; die Hofmann-Elimination ist temperaturabhängig.',
  },
  {
    id: 'azidose',
    label: 'respiratorische Azidose',
    slow: 0.8,
    affects: 'alle nichtdepolarisierenden Substanzen',
    reason: 'Die Blockade verstärkt sich und die Antagonisierung gelingt schlechter.',
  },
  {
    id: 'myasthenie',
    label: 'Myasthenia gravis',
    slow: 0.45,
    affects: 'nichtdepolarisierende Substanzen, stark empfindlich',
    reason: 'Die Zahl der Rezeptoren ist vermindert, die Sicherheitsreserve damit aufgebraucht.',
  },
]

/* ---------- Restblockade ---------- */

export interface ResidualGroup {
  id: string
  label: string
  rate: number
  n: number
}

/**
 * Häufigkeit einer TOF-Ratio unter 0,9 bei Ankunft im Aufwachraum,
 * aus einer prospektiven Kohorte von 216 Patienten.
 */
export const RESIDUAL_BLOCK: ResidualGroup[] = [
  { id: 'gesamt', label: 'alle Patienten', rate: 0.218, n: 216 },
  { id: 'ohne', label: 'ohne quantitatives Monitoring', rate: 0.275, n: 138 },
  { id: 'mit', label: 'mit quantitativem Monitoring', rate: 0.115, n: 78 },
  { id: 'neostigmin', label: 'Neostigmin', rate: 0.259, n: 174 },
  { id: 'sugammadex', label: 'Sugammadex', rate: 0.048, n: 42 },
]

export const RESIDUAL_CONSEQUENCES = [
  'abgeschwächte Schluck- und Schutzreflexe mit Aspirationsgefahr',
  'gedämpfte hypoxische Atemantwort über die Glomera carotica',
  'obere Atemwegsobstruktion durch schwache Pharynxmuskulatur',
  'Atelektasen und Pneumonie als pulmonale Folgekomplikationen',
  'subjektive Schwäche, Doppelbilder und Angst beim wachen Patienten',
]
