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
