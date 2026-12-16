/**
 * Modelle für das Kapitel Präklinische und innerklinische Notfälle:
 * Risikostratifizierung der Lungenembolie, Zuordnung von Toxidromen und
 * Stadien der akzidentellen Hypothermie.
 * Bewusst vereinfacht, keine Behandlungsanweisung.
 */

export interface PeInput {
  /** Schock oder anhaltende Hypotonie */
  shock: boolean
  /** sPESI mindestens 1 Punkt */
  spesi: boolean
  /** Rechtsherzbelastung in Echo oder CT */
  rv: boolean
  /** Erhöhtes Troponin */
  troponin: boolean
}

export type PeRisk = 'hoch' | 'intermediär-hoch' | 'intermediär-niedrig' | 'niedrig'

export function peRisk(i: PeInput): { risk: PeRisk; therapy: string } {
  if (i.shock)
    return { risk: 'hoch', therapy: 'Systemische Thrombolyse, bei Kontraindikation Katheter- oder chirurgische Embolektomie; Heparin' }
  if (i.spesi || i.rv || i.troponin) {
    if (i.rv && i.troponin)
      return { risk: 'intermediär-hoch', therapy: 'Antikoagulation, Monitoring; Rescue-Lyse bei hämodynamischer Verschlechterung' }
    return { risk: 'intermediär-niedrig', therapy: 'Antikoagulation stationär' }
  }
  return { risk: 'niedrig', therapy: 'Antikoagulation, frühe Entlassung oder ambulante Behandlung möglich' }
}

export type Pupils = 'eng' | 'normal' | 'weit'
export type Level = 'niedrig' | 'normal' | 'hoch'
export type Skin = 'trocken' | 'normal' | 'feucht'

export interface ToxSigns {
  pupils: Pupils
  /** Bewusstsein: niedrig = somnolent bis komatös, hoch = agitiert */
  mental: Level
  hr: Level
  /** Atemfrequenz */
  rr: Level
  skin: Skin
  /** Darmgeräusche */
  bowel: Level
}

export interface Toxidrome {
  id: string
  label: string
  examples: string
  antidote: string
  pattern: Partial<ToxSigns>
}

export const TOXIDROMES: Toxidrome[] = [
  {
    id: 'opioid',
    label: 'Opioid',
    examples: 'Heroin, Fentanyl, Methadon',
    antidote: 'Naloxon titriert',
    pattern: { pupils: 'eng', mental: 'niedrig', rr: 'niedrig', bowel: 'niedrig', hr: 'niedrig' },
  },
  {
    id: 'sedativ',
    label: 'Sedativ-hypnotisch',
    examples: 'Benzodiazepine, Alkohol, Z-Substanzen',
    antidote: 'supportiv; Flumazenil nur ausnahmsweise',
    pattern: { pupils: 'normal', mental: 'niedrig', rr: 'niedrig', hr: 'normal', skin: 'normal' },
  },
  {
    id: 'sympathomimetisch',
    label: 'Sympathomimetisch',
    examples: 'Kokain, Amphetamine, MDMA',
    antidote: 'Benzodiazepine, Kühlung',
    pattern: { pupils: 'weit', mental: 'hoch', hr: 'hoch', rr: 'hoch', skin: 'feucht', bowel: 'normal' },
  },
  {
    id: 'anticholinerg',
    label: 'Anticholinerg',
    examples: 'Atropin, Antihistaminika, trizyklische Antidepressiva',
    antidote: 'Physostigmin (nicht bei TCA)',
    pattern: { pupils: 'weit', mental: 'hoch', hr: 'hoch', skin: 'trocken', bowel: 'niedrig' },
  },
  {
    id: 'cholinerg',
    label: 'Cholinerg',
    examples: 'Organophosphate, Carbamate',
    antidote: 'Atropin hochdosiert, Obidoxim',
    pattern: { pupils: 'eng', hr: 'niedrig', skin: 'feucht', bowel: 'hoch', mental: 'niedrig' },
  },
]

export function toxidromeMatch(s: ToxSigns): { tox: Toxidrome; score: number }[] {
  return TOXIDROMES.map((t) => {
    const keys = Object.keys(t.pattern) as (keyof ToxSigns)[]
    const hits = keys.filter((k) => t.pattern[k] === s[k]).length
    return { tox: t, score: hits / keys.length }
  }).sort((a, b) => b.score - a.score)
}

export interface HypoInput {
  /** Körperkerntemperatur, °C */
  temp: number
  /** Kreislaufstillstand */
  arrest: boolean
  /** Kreislaufinstabilität: systolisch unter 90 mmHg oder ventrikuläre Rhythmusstörungen */
  unstable: boolean
}

export interface HypoStage {
  stage: 'mild' | 'mittel' | 'schwer' | 'Kreislaufstillstand'
  clinic: string
  warming: string
  ecls: boolean
}

export function hypothermiaStage(i: HypoInput): HypoStage {
  if (i.arrest)
    return {
      stage: 'Kreislaufstillstand',
      clinic: 'keine Lebenszeichen',
      warming:
        i.temp < 30
          ? 'CPR; unter 30 °C höchstens 3 Defibrillationen, Adrenalin zurückhalten; Wiedererwärmung mit ECLS'
          : 'CPR; 30–35 °C Adrenalin-Intervalle verdoppeln; Wiedererwärmung mit ECLS',
      ecls: true,
    }
  const ecls = i.unstable || i.temp < 30
  if (i.temp >= 32)
    return { stage: 'mild', clinic: 'wach, Kältezittern', warming: 'Wärmeerhalt, aktive externe Erwärmung, warme Getränke', ecls }
  if (i.temp >= 28)
    return {
      stage: 'mittel',
      clinic: 'getrübt, kein Kältezittern',
      warming: 'aktive externe und minimalinvasive Erwärmung, schonende Lagerung',
      ecls,
    }
  return { stage: 'schwer', clinic: 'bewusstlos, Arrhythmiegefahr', warming: 'schonende Rettung, Zentrum mit ECLS-Möglichkeit', ecls }
}

/** Luftdruck in kPa in der Höhe h (m) nach der internationalen Standardatmosphäre. */
export function barometricKPa(heightM: number): number {
  return 101.325 * Math.pow(1 - 2.25577e-5 * Math.max(heightM, 0), 5.25588)
}

/** Ausdehnung eines eingeschlossenen Gasvolumens bei Aufstieg von Meereshöhe (Boyle-Mariotte, isotherm). */
export function gasExpansion(heightM: number): number {
  return 101.325 / barometricKPa(heightM)
}

/** Inspiratorischer O₂-Partialdruck (kPa) bei gegebener FiO₂ in der Höhe, abzüglich Wasserdampf 6,3 kPa. */
export function inspiredPO2(heightM: number, fio2: number): number {
  return (barometricKPa(heightM) - 6.3) * fio2
}

export type VentDrive = 'turbine' | 'pneumatisch'

/**
 * Sauerstoffverbrauch eines Transportbeatmungsgeräts in l/min, vereinfacht:
 * Der O₂-Anteil oberhalb der Raumluft wird aus der Flasche gedeckt; pneumatisch
 * angetriebene Geräte verbrauchen zusätzlich etwa 1 l/min Treibgas.
 */
export function ventO2Consumption(minuteVolume: number, fio2: number, drive: VentDrive): number {
  const fromCylinder = (minuteVolume * (Math.min(Math.max(fio2, 0.21), 1) - 0.21)) / 0.79
  return fromCylinder + (drive === 'pneumatisch' ? 1 : 0)
}

/** Sauerstoffvorrat einer Flasche (l) und Reichweite (min) bei gegebenem Verbrauch. */
export function o2Supply(cylinderL: number, pressureBar: number, consumptionLMin: number) {
  const litres = cylinderL * pressureBar
  const minutes = consumptionLMin > 0 ? litres / consumptionLMin : Infinity
  return { litres, minutes }
}
