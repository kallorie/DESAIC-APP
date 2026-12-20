/**
 * Modelle für das Kapitel Thoraxanästhesie: Abschätzung der postoperativen
 * Lungenfunktion, Shunt unter Einlungenventilation und Lagekontrolle eines
 * links-endobronchialen Doppellumentubus. Bewusst vereinfacht.
 */
import { NORMAL, saturation } from '../../physio/models/physiology'

/** Funktionelle Segmente je Lappen (Lingula zum linken Oberlappen). */
export const SEGMENTS = { rul: 3, rml: 2, rll: 5, lul: 5, lll: 4 } as const
export const TOTAL_SEGMENTS = 19

export interface Resection {
  id: string
  label: string
  segments: number
}

export const RESECTIONS: Resection[] = [
  { id: 'rul', label: 'Oberlappen rechts', segments: SEGMENTS.rul },
  { id: 'rml', label: 'Mittellappen', segments: SEGMENTS.rml },
  { id: 'rll', label: 'Unterlappen rechts', segments: SEGMENTS.rll },
  { id: 'lul', label: 'Oberlappen links', segments: SEGMENTS.lul },
  { id: 'lll', label: 'Unterlappen links', segments: SEGMENTS.lll },
  { id: 'pn-r', label: 'Pneumonektomie rechts', segments: SEGMENTS.rul + SEGMENTS.rml + SEGMENTS.rll },
  { id: 'pn-l', label: 'Pneumonektomie links', segments: SEGMENTS.lul + SEGMENTS.lll },
]

/** Erwarteter postoperativer Wert: präoperativ × (1 − entfernte / alle funktionellen Segmente). */
export function ppo(pre: number, removed: number, total = TOTAL_SEGMENTS) {
  if (total <= 0) return 0
  const r = Math.min(Math.max(removed, 0), total)
  return Math.round(pre * (1 - r / total))
}

export type ResectionRisk = 'gering' | 'mittel' | 'hoch'

/** Einstufung nach ppoFEV1 und ppoDLCO in % des Solls (Grenzen 60 % und 30 %). */
export function resectionRisk(ppoFev1: number, ppoDlco: number): ResectionRisk {
  if (ppoFev1 < 30 || ppoDlco < 30) return 'hoch'
  if (ppoFev1 >= 60 && ppoDlco >= 60) return 'gering'
  return 'mittel'
}

export const NEXT_STEP: Record<ResectionRisk, string> = {
  gering: 'Resektion bis zur Pneumonektomie aus Sicht der Lungenfunktion möglich',
  mittel: 'Belastungstest: Treppensteigen oder Shuttle-Walk, bei schlechtem Ergebnis Spiroergometrie',
  hoch: 'Spiroergometrie (VO₂max); unter 10 ml/kg/min hohes Risiko, kleinere Resektion erwägen',
}

/** Anteil am Herzzeitvolumen in Rückenlage (rechte Lunge größer). */
export const LUNG_SHARE = { rechts: 55, links: 45 } as const
/** Schwerkraftbedingte Abnahme der Durchblutung der oben liegenden Lunge in Seitenlage, Prozentpunkte. */
export const GRAVITY_SHIFT = 10
/** Restshunt der beatmeten Lunge in Prozent. */
export const BASE_SHUNT = 5

export type Side = 'rechts' | 'links'

/** Durchblutung der oben liegenden, nicht beatmeten Lunge in Prozent des HZV. */
export function upperLungFlow(side: Side, hpv: number) {
  const reduction = Math.min(Math.max(hpv, 0), 0.6)
  return (LUNG_SHARE[side] - GRAVITY_SHIFT) * (1 - reduction)
}

/** Gesamter Shuntanteil in Prozent. */
export const shuntFraction = (side: Side, hpv: number) => upperLungFlow(side, hpv) + BASE_SHUNT

function content(po2: number, hb: number) {
  return 1.34 * hb * saturation(po2, NORMAL) + 0.003 * po2
}

/**
 * Arterieller pO₂ (mmHg) bei gegebenem Shunt (in Prozent), FiO₂ und
 * arteriovenöser Gehaltsdifferenz (ml/dl). Iso-Shunt-Modell.
 */
export function shuntPaO2(shuntPct: number, fio2: number, hb = 13, avd = 5, paco2 = 40) {
  const s = Math.min(Math.max(shuntPct / 100, 0), 0.95)
  const pAO2 = Math.max(fio2 * (760 - 47) - paco2 / 0.8, 1)
  const cc = content(pAO2, hb)
  const ca = cc - (s * avd) / (1 - s)
  if (ca <= content(1, hb)) return 1
  let lo = 1
  let hi = pAO2
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (content(mid, hb) < ca) lo = mid
    else hi = mid
  }
  return Math.round((lo + hi) / 2)
}

export type Sound = 'gut' | 'vermindert' | 'fehlt'
export type Test = 'beide' | 'tracheal-zu' | 'bronchial-zu'

export interface DltPosition {
  id: string
  label: string
  /** Lage der Tubusspitze: Hauptbronchus und Tiefe ab der Carina (0–1). */
  bronchus: Side
  depth: number
  /** Atemgeräusch für rechte Lunge, linken Oberlappen, linken Unterlappen je Test. */
  sounds: Record<Test, { r: Sound; lul: Sound; lll: Sound }>
  hint: string
}

export const DLT_POSITIONS: DltPosition[] = [
  {
    id: 'korrekt',
    label: 'korrekt links',
    bronchus: 'links',
    depth: 0.38,
    sounds: {
      beide: { r: 'gut', lul: 'gut', lll: 'gut' },
      'tracheal-zu': { r: 'fehlt', lul: 'gut', lll: 'gut' },
      'bronchial-zu': { r: 'gut', lul: 'fehlt', lll: 'fehlt' },
    },
    hint: 'Bronchialer Cuff knapp unterhalb der Carina im linken Hauptbronchus; jede Lunge lässt sich getrennt beatmen.',
  },
  {
    id: 'flach',
    label: 'zu flach',
    bronchus: 'links',
    depth: -0.02,
    sounds: {
      beide: { r: 'vermindert', lul: 'gut', lll: 'gut' },
      'tracheal-zu': { r: 'vermindert', lul: 'gut', lll: 'gut' },
      'bronchial-zu': { r: 'fehlt', lul: 'fehlt', lll: 'fehlt' },
    },
    hint: 'Der bronchiale Cuff liegt auf der Carina und verlegt den rechten Hauptbronchus; über das bronchiale Lumen werden beide Seiten beatmet. Tubus vorschieben.',
  },
  {
    id: 'tief',
    label: 'zu tief',
    bronchus: 'links',
    depth: 0.78,
    sounds: {
      beide: { r: 'gut', lul: 'fehlt', lll: 'gut' },
      'tracheal-zu': { r: 'fehlt', lul: 'fehlt', lll: 'gut' },
      'bronchial-zu': { r: 'vermindert', lul: 'fehlt', lll: 'fehlt' },
    },
    hint: 'Die Spitze liegt hinter dem Abgang des linken Oberlappens und verlegt ihn. Tubus zurückziehen.',
  },
  {
    id: 'rechts',
    label: 'falscher Bronchus',
    bronchus: 'rechts',
    depth: 0.5,
    sounds: {
      beide: { r: 'vermindert', lul: 'gut', lll: 'gut' },
      'tracheal-zu': { r: 'vermindert', lul: 'fehlt', lll: 'fehlt' },
      'bronchial-zu': { r: 'fehlt', lul: 'gut', lll: 'gut' },
    },
    hint: 'Der linksläufige Tubus liegt rechts; die falsche Lunge wird ausgeschaltet, der rechte Oberlappen ist oft verlegt. Bis in die Trachea zurückziehen und unter Bronchoskopie neu platzieren.',
  },
]

/** Prüft, ob mit dieser Lage eine seitengetrennte Beatmung möglich ist. */
export function isolationWorks(p: DltPosition) {
  const t = p.sounds['tracheal-zu']
  const b = p.sounds['bronchial-zu']
  return t.r === 'fehlt' && t.lul === 'gut' && t.lll === 'gut' && b.r === 'gut' && b.lul === 'fehlt' && b.lll === 'fehlt'
}

export interface LateralState {
  id: string
  label: string
  /** Anteil an Ventilation und Perfusion der oben liegenden Lunge in Prozent. */
  upperV: number
  upperQ: number
  note: string
}

/** Schematische Verteilung in Seitenlage (oben liegende Lunge). */
export const LATERAL_STATES: LateralState[] = [
  {
    id: 'wach',
    label: 'wach, spontan',
    upperV: 40,
    upperQ: 40,
    note: 'Die unten liegende Lunge erhält mehr Perfusion und, über das wirksamere Zwerchfell, auch mehr Ventilation: gutes Verhältnis.',
  },
  {
    id: 'narkose',
    label: 'Narkose, Beatmung',
    upperV: 55,
    upperQ: 40,
    note: 'Mit der FRC-Abnahme rückt die obere Lunge auf den steileren Teil der Compliancekurve; die Ventilation verschiebt sich nach oben, die Perfusion bleibt unten.',
  },
  {
    id: 'offen',
    label: 'offener Thorax, relaxiert',
    upperV: 62,
    upperQ: 40,
    note: 'Relaxierung und Abdominalorgane drücken das untere Zwerchfell hoch, der offene Thorax entlastet die obere Lunge: Mismatch nimmt zu.',
  },
  {
    id: 'elv',
    label: 'Einlungenventilation',
    upperV: 0,
    upperQ: 22,
    note: 'Die obere Lunge ist nicht belüftet; ihre Restdurchblutung ist Shunt. Die HPV halbiert sie etwa.',
  },
]

/* --------------------------------------------------------------------------
 * Interventionelle Bronchoskopie und Atemwegsbrand
 * ------------------------------------------------------------------------ */

export interface RigidMode {
  id: string
  label: string
  pro: string
  con: string
}

/** Beatmungsformen bei der starren Bronchoskopie. */
export const RIGID_MODES: RigidMode[] = [
  {
    id: 'apnoe',
    label: 'Apnoeoxygenierung',
    pro: 'völlig ruhiges Operationsfeld, kein Gerät im Weg',
    con: 'begrenzt durch den CO₂-Anstieg von etwa 3 bis 6 mmHg je Minute; nur für kurze Abschnitte',
  },
  {
    id: 'jet',
    label: 'Jet-Ventilation',
    pro: 'offenes System, freie Sicht, kleine Katheter',
    con: 'Barotrauma bei behindertem Ausstrom, unsichere CO₂-Elimination, kein verlässliches Monitoring der Tidalvolumina',
  },
  {
    id: 'spontan',
    label: 'erhaltene Spontanatmung',
    pro: 'Mittel der Wahl bei Stenose und beim vorderen Mediastinaltumor, weil der Atemweg offen gehalten wird',
    con: 'braucht eine tiefe Narkose ohne Relaxans, Husten und Bewegung stören',
  },
  {
    id: 'kontrolliert',
    label: 'kontrollierte Beatmung über das Bronchoskop',
    pro: 'sichere Ventilation und Kapnographie',
    con: 'Leckage am offenen Instrument, Unterbrechung bei jeder Manipulation',
  },
]

export interface FireRisk {
  score: number
  band: 'gering' | 'erhöht' | 'hoch'
  advice: string
}

/**
 * Brandrisiko im Atemweg. Sauerstoff und Lachgas unterhalten die Verbrennung,
 * Laser oder Elektrokauter sind die Zündquelle, Tubus und Gewebe der Brennstoff.
 */
export function airwayFireRisk(fio2: number, nitrousOxide: boolean, ignition: boolean, laserTube: boolean): FireRisk {
  let score = 0
  if (fio2 > 0.3) score += 2
  if (fio2 > 0.5) score += 2
  if (nitrousOxide) score += 2
  if (ignition) score += 2
  if (!laserTube && ignition) score += 2
  const band: FireRisk['band'] = score >= 6 ? 'hoch' : score >= 3 ? 'erhöht' : 'gering'
  const advice =
    band === 'hoch'
      ? 'FiO₂ unter 0,3 senken, Lachgas abstellen, laserfesten Tubus verwenden, Cuff mit gefärbter Kochsalzlösung füllen und erst dann schneiden.'
      : band === 'erhöht'
        ? 'FiO₂ so weit senken, wie die Sättigung es erlaubt, und vor jeder Aktivierung der Zündquelle eine Pause von etwa einer Minute einhalten.'
        : 'Brandrisiko gering; Spülflüssigkeit und feuchte Kompressen bleiben dennoch bereit.'
  return { score, band, advice }
}

/** Die vier Schritte beim Atemwegsbrand, in dieser Reihenfolge. */
export const FIRE_STEPS = [
  'Beatmung sofort trennen und alle Gase abstellen',
  'Tubus entfernen und brennendes Material aus dem Atemweg nehmen',
  'Kochsalzlösung in den Atemweg geben, dann mit Raumluft beatmen',
  'Bronchoskopie zur Beurteilung des Schadens, Reintubation und Verlegung auf die Intensivstation',
]

/* --------------------------------------------------------------------------
 * Ösophagusresektion
 * ------------------------------------------------------------------------ */

export interface EsophagectomyApproach {
  id: string
  label: string
  access: string
  anaesthesia: string
  risk: string
}

/** Die gebräuchlichen Zugangswege zur Ösophagusresektion. */
export const ESOPHAGECTOMY_APPROACHES: EsophagectomyApproach[] = [
  {
    id: 'ivor-lewis',
    label: 'Ivor Lewis (zwei Höhlen)',
    access: 'Laparotomie und rechte Thorakotomie, intrathorakale Anastomose',
    anaesthesia: 'Einlungenventilation, thorakaler Periduralkatheter, Umlagerung während des Eingriffs',
    risk: 'Insuffizienz der Anastomose im Thorax mit Mediastinitis',
  },
  {
    id: 'mckeown',
    label: 'McKeown (drei Höhlen)',
    access: 'Thorax, Abdomen und Hals, zervikale Anastomose',
    anaesthesia: 'wie Ivor Lewis, zusätzlich Halszugang',
    risk: 'Rekurrensparese und zervikale Insuffizienz, die sich leichter beherrschen lässt',
  },
  {
    id: 'transhiatal',
    label: 'transhiatal',
    access: 'Abdomen und Hals, stumpfe Präparation durch den Hiatus',
    anaesthesia: 'keine Einlungenventilation nötig, aber Kreislaufeinbrüche bei der Präparation am Herzen',
    risk: 'Rhythmusstörungen und Blutung ohne direkte Sicht',
  },
  {
    id: 'mie',
    label: 'minimalinvasiv',
    access: 'Thorakoskopie und Laparoskopie, oft in Bauchlage',
    anaesthesia: 'Einlungenventilation oder Kapnothorax, längere Operationszeit',
    risk: 'weniger pulmonale Komplikationen, gleiche onkologische Ergebnisse',
  },
]

export interface ConduitInput {
  /** Arterieller Mitteldruck in mmHg. */
  map: number
  /** Noradrenalin in µg/kg/min. */
  noradrenaline: number
  /** Positive Volumenbilanz in Litern. */
  balance: number
}

/**
 * Durchblutung des Magenhochzugs, als Anteil des Ausgangswerts. Der Schlauch
 * wird nur noch von submukösen Gefäßen versorgt: Zu niedriger Druck, zu viel
 * Vasopressor und eine Überwässerung gefährden ihn gleichermaßen.
 */
export function conduitPerfusion({ map, noradrenaline, balance }: ConduitInput) {
  const pressure = Math.min(1, Math.max(0, (map - 50) / 30))
  const vasoconstriction = Math.max(0.5, 1 - 1.2 * noradrenaline)
  const oedema = Math.max(0.5, 1 - 0.09 * Math.max(0, balance - 2))
  const perfusion = pressure * vasoconstriction * oedema
  const band = perfusion >= 0.8 ? 'gut' : perfusion >= 0.6 ? 'grenzwertig' : 'gefährdet'
  return { perfusion, pressure, vasoconstriction, oedema, band }
}
