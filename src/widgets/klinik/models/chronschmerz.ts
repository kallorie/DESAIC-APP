/**
 * Modelle für das Kapitel Chronischer Schmerz: Budapest-Kriterien des CRPS,
 * Opioidumstellung über orale Morphinäquivalente und Zielorte der
 * Sympathikusblockaden. Bewusst vereinfacht, keine Dosierungsanweisung.
 */

export type CrpsCategory = 'sensorisch' | 'vasomotorisch' | 'sudomotorisch' | 'motorisch'

export const CRPS_CATEGORIES: { id: CrpsCategory; label: string; examples: string }[] = [
  { id: 'sensorisch', label: 'Sensorisch', examples: 'Hyperalgesie, Allodynie' },
  { id: 'vasomotorisch', label: 'Vasomotorisch', examples: 'Temperatur- oder Farbasymmetrie' },
  { id: 'sudomotorisch', label: 'Sudomotorisch, Ödem', examples: 'Schwitzasymmetrie, Schwellung' },
  { id: 'motorisch', label: 'Motorisch, trophisch', examples: 'Bewegungseinschränkung, Tremor, Haut, Haare, Nägel' },
]

export interface BudapestInput {
  /** Vom Patienten berichtete Symptome je Kategorie */
  symptoms: CrpsCategory[]
  /** Bei der Untersuchung beobachtete Befunde je Kategorie */
  signs: CrpsCategory[]
  /** Anhaltender Schmerz, unverhältnismäßig zum auslösenden Ereignis */
  disproportionate: boolean
  /** Keine andere Diagnose erklärt die Beschwerden besser */
  noOther: boolean
}

export function budapest(i: BudapestInput): { met: boolean; symptomsOk: boolean; signsOk: boolean } {
  const symptomsOk = new Set(i.symptoms).size >= 3
  const signsOk = new Set(i.signs).size >= 2
  return { met: symptomsOk && signsOk && i.disproportionate && i.noOther, symptomsOk, signsOk }
}

export interface Opioid {
  id: string
  label: string
  unit: string
  /** Faktor: Dosis × Faktor = orales Morphinäquivalent in mg/d */
  factor: number
  max: number
  step: number
}

/** Gerundete, in der Praxis übliche Umrechnungsfaktoren; die Literatur gibt Spannen an. */
export const OPIOIDS: Opioid[] = [
  { id: 'morphin-po', label: 'Morphin oral', unit: 'mg/d', factor: 1, max: 400, step: 10 },
  { id: 'morphin-iv', label: 'Morphin i.v.', unit: 'mg/d', factor: 3, max: 150, step: 5 },
  { id: 'hydromorphon', label: 'Hydromorphon oral', unit: 'mg/d', factor: 7.5, max: 64, step: 2 },
  { id: 'oxycodon', label: 'Oxycodon oral', unit: 'mg/d', factor: 1.5, max: 240, step: 10 },
  { id: 'tapentadol', label: 'Tapentadol oral', unit: 'mg/d', factor: 0.4, max: 500, step: 25 },
  { id: 'tramadol', label: 'Tramadol oral', unit: 'mg/d', factor: 0.1, max: 400, step: 25 },
  { id: 'fentanyl-td', label: 'Fentanyl transdermal', unit: 'µg/h', factor: 2.4, max: 150, step: 12.5 },
  { id: 'buprenorphin-td', label: 'Buprenorphin transdermal', unit: 'µg/h', factor: 1.8, max: 140, step: 5 },
]

export interface Rotation {
  ome: number
  /** Rechnerische Äquivalenzdosis */
  equivalent: number
  /** Startdosis nach Reduktion wegen inkompletter Kreuztoleranz */
  start: number
  /** Bedarfsdosis als Morphin oral, mg, etwa ein Sechstel der Tagesdosis */
  rescue: number
  highDose: boolean
}

export function opioidRotation(fromId: string, dose: number, toId: string, reduction: number): Rotation {
  const from = OPIOIDS.find((o) => o.id === fromId) ?? OPIOIDS[0]
  const to = OPIOIDS.find((o) => o.id === toId) ?? OPIOIDS[0]
  const ome = dose * from.factor
  const equivalent = ome / to.factor
  return { ome, equivalent, start: equivalent * (1 - reduction), rescue: (ome * (1 - reduction)) / 6, highDose: ome > 120 }
}

export interface SympBlock {
  id: string
  label: string
  /** Wirbelsegment (Index von C1 = 0 bis Steißbein) */
  level: number
  levelLabel: string
  indication: string
  risk: string
}

/** Segmentindex: C1–C7 = 0–6, Th1–Th12 = 7–18, L1–L5 = 19–23, Sakrum = 24, Steißbein = 25 */
export const SEG = { C: (n: number) => n - 1, T: (n: number) => 6 + n, L: (n: number) => 18 + n, S: 24, Co: 25 }

export const SYMP_BLOCKS: SympBlock[] = [
  {
    id: 'stellatum',
    label: 'Ganglion stellatum',
    level: SEG.C(6.5),
    levelLabel: 'C6/C7',
    indication: 'CRPS und Durchblutungsstörung von Arm, Kopf und Hals',
    risk: 'Horner-Syndrom als Erfolgszeichen; intravasale Injektion, Rekurrensparese, Pneumothorax',
  },
  {
    id: 'thorakal',
    label: 'Thorakaler Grenzstrang',
    level: SEG.T(3),
    levelLabel: 'Th2–Th3',
    indication: 'Hyperhidrose, CRPS der oberen Extremität',
    risk: 'Pneumothorax',
  },
  {
    id: 'coeliacus',
    label: 'Plexus coeliacus',
    level: SEG.L(1) - 0.5,
    levelLabel: 'Th12–L1',
    indication: 'Oberbauchtumoren, vor allem Pankreaskarzinom; Neurolyse mit Alkohol',
    risk: 'Hypotonie, Durchfall; selten Paraplegie',
  },
  {
    id: 'lumbal',
    label: 'Lumbaler Grenzstrang',
    level: SEG.L(2.5),
    levelLabel: 'L2–L3',
    indication: 'CRPS und Durchblutungsstörung der unteren Extremität',
    risk: 'Genitofemoralisneuralgie, Hypotonie',
  },
  {
    id: 'hypogastricus',
    label: 'Plexus hypogastricus superior',
    level: SEG.L(5) + 0.5,
    levelLabel: 'L5/S1',
    indication: 'Beckentumoren, viszeraler Beckenschmerz',
    risk: 'intravasale Injektion (Iliakalgefäße)',
  },
  {
    id: 'impar',
    label: 'Ganglion impar',
    level: SEG.Co,
    levelLabel: 'sakrokokzygeal',
    indication: 'Perineal- und Steißbeinschmerz',
    risk: 'Rektumperforation',
  },
]

/**
 * Number needed to treat aus Ansprechraten unter Verum und Placebo:
 * NNT = 1 / (p_Verum − p_Placebo). Ohne Vorteil des Verums ist die NNT unendlich.
 */
export function nnt(pVerum: number, pPlacebo: number): number {
  const arr = pVerum - pPlacebo
  return arr > 0 ? 1 / arr : Infinity
}

export interface NeuropathicDrug {
  id: string
  label: string
  /** gepoolte NNT für 50 % Schmerzreduktion (Finnerup 2015, gerundet); Infinity = nicht berechenbar */
  nnt: number
  /** gepoolte NNH für Studienabbruch wegen Nebenwirkungen (gerundet); Infinity = nicht berechenbar */
  nnh: number
  line: 1 | 2 | 3
  dose: string
}

export const NEUROPATHIC_DRUGS: NeuropathicDrug[] = [
  { id: 'tca', label: 'Trizyklika', nnt: 3.6, nnh: 13.4, line: 1, dose: 'Amitriptylin 10–25 mg zur Nacht, bis 75 mg' },
  { id: 'snri', label: 'SNRI (Duloxetin)', nnt: 6.4, nnh: 11.8, line: 1, dose: 'Duloxetin 30 mg, Ziel 60–120 mg/d' },
  { id: 'pgb', label: 'Pregabalin', nnt: 7.7, nnh: 13.9, line: 1, dose: '2 × 75 mg, Ziel 300–600 mg/d' },
  { id: 'gbp', label: 'Gabapentin', nnt: 6.3, nnh: 25.6, line: 1, dose: '3 × 100–300 mg, Ziel 1.200–3.600 mg/d' },
  { id: 'lido', label: 'Lidocain-Pflaster', nnt: Infinity, nnh: Infinity, line: 2, dose: 'bis 3 Pflaster für 12 h' },
  { id: 'caps', label: 'Capsaicin 8 %', nnt: 10.6, nnh: Infinity, line: 2, dose: 'einmalig 30–60 min, Wiederholung nach 3 Monaten' },
  { id: 'tram', label: 'Tramadol', nnt: 4.7, nnh: 12.6, line: 2, dose: '50–400 mg/d' },
  { id: 'opioid', label: 'Starke Opioide', nnt: 4.3, nnh: 11.7, line: 3, dose: 'nur mit Therapieziel, unter 120 mg MME/d' },
  { id: 'botox', label: 'Botulinumtoxin A', nnt: 1.9, nnh: Infinity, line: 3, dose: 'subkutan im Schmerzareal, spezialisiert' },
]
