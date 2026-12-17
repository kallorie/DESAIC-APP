/**
 * Modelle zur Akutschmerztherapie: Reiz-Antwort-Kurven bei Sensibilisierung,
 * Interventionsgrenzen der Schmerzmessung und eine einfache Simulation der
 * patientenkontrollierten intravenösen Analgesie (PCIA). Didaktische Näherungen.
 */

export type SensState = 'normal' | 'peripher' | 'zentral'

/**
 * Schmerzintensität (0–10) für eine Reizstärke (0–10). Periphere Sensibilisierung
 * senkt die Schwelle (primäre Hyperalgesie), zentrale Sensibilisierung zusätzlich
 * die Steilheit und lässt schon schwache Reize schmerzen (Allodynie).
 */
export function painResponse(stimulus: number, s: SensState): number {
  const threshold = s === 'normal' ? 5 : s === 'peripher' ? 3.5 : 1.5
  const gain = s === 'zentral' ? 1.6 : 1.3
  return Math.max(0, Math.min(10, (stimulus - threshold) * gain))
}

/** Schwelle der Schmerzhaftigkeit: Reizstärke, ab der ein Schmerz empfunden wird. */
export function painThreshold(s: SensState): number {
  return s === 'normal' ? 5 : s === 'peripher' ? 3.5 : 1.5
}

/** Interventionsgrenze: in Ruhe über 3, unter Belastung über 5 auf der NRS behandlungsbedürftig. */
export function needsTreatment(nrs: number, load: boolean): boolean {
  return load ? nrs > 5 : nrs > 3
}

export interface PcaSettings {
  /** Bolus in mg. */
  bolus: number
  /** Sperrintervall in min. */
  lockout: number
  /** Basalrate in mg/h. */
  basal: number
  /** Initiale Titrationsdosis in mg. */
  loading: number
  /** Eliminationshalbwertszeit in min. */
  halfLife?: number
}

/** Schwellen der Opioidmenge im Körper (mg Piritramid-Äquivalent, schematisch). */
export const PCA_LEVELS = { meac: 6, sedation: 12, apnoea: 16 }

export interface PcaPoint {
  t: number
  amount: number
  bolus: boolean
}

/**
 * Simulation über `minutes` in 1-min-Schritten. Die Patientin fordert einen Bolus an,
 * sobald die Menge unter die minimale effektive Analgetikakonzentration fällt, sofern
 * das Sperrintervall abgelaufen ist und sie nicht sediert ist. Eine Basalrate läuft
 * unabhängig davon weiter: Hierin liegt das Risiko der Atemdepression.
 */
export function simulatePca(p: PcaSettings, minutes = 720): { points: PcaPoint[]; boluses: number; total: number; max: number } {
  const k = Math.LN2 / (p.halfLife ?? 240)
  let a = p.loading
  let last = -Infinity
  let boluses = 0
  let total = p.loading
  let max = a
  const points: PcaPoint[] = [{ t: 0, amount: a, bolus: false }]
  for (let t = 1; t <= minutes; t++) {
    a = a * Math.exp(-k) + p.basal / 60
    total += p.basal / 60
    let bolus = false
    if (a < PCA_LEVELS.meac && a < PCA_LEVELS.sedation && t - last >= p.lockout) {
      a += p.bolus
      total += p.bolus
      last = t
      boluses++
      bolus = true
    }
    max = Math.max(max, a)
    points.push({ t, amount: a, bolus })
  }
  return { points, boluses, total, max }
}

/* ---------------------------------------------------------------------------
 * Segmentale Periduralanalgesie
 * ------------------------------------------------------------------------- */

/** Segmentbezeichnungen von T1 bis S5, Index 0 entspricht T1. */
export const SEGMENTS: string[] = [
  ...Array.from({ length: 12 }, (_, i) => `T${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `L${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `S${i + 1}`),
]

export interface EpiduralProcedure {
  id: string
  label: string
  /** Benötigte Analgesieausbreitung als Indexbereich in `SEGMENTS`. */
  need: [number, number]
  /** Empfohlene Punktionshöhe als Index in `SEGMENTS`. */
  insertion: number
  note: string
}

/**
 * Typische Punktionshöhen und benötigte Segmentausbreitung. Der Katheter wird in
 * der Mitte des Operationsgebietes platziert, damit sich das Lokalanästhetikum
 * nach kranial und kaudal gleichmäßig verteilt.
 */
export const EPIDURAL_PROCEDURES: EpiduralProcedure[] = [
  { id: 'thorakotomie', label: 'Thorakotomie', need: [2, 8], insertion: 4, note: 'T3–T9, Punktion T5' },
  { id: 'oberbauch', label: 'Oberbaucheingriff', need: [5, 11], insertion: 7, note: 'T6–T12, Punktion T8' },
  { id: 'kolon', label: 'Kolonresektion', need: [7, 13], insertion: 9, note: 'T8–L2, Punktion T10' },
  { id: 'aorta', label: 'Aortenchirurgie abdominal', need: [5, 13], insertion: 8, note: 'T6–L2, Punktion T9' },
  { id: 'hueft-tep', label: 'Hüftendoprothese', need: [11, 16], insertion: 13, note: 'T12–L5, Punktion L2' },
]

/** Dosisbedarf je Segment: etwa 1,3 ml beim Erwachsenen, thorakal weniger als lumbal. */
export const ML_PER_SEGMENT = 1.3

/**
 * Ausbreitung der Periduralanalgesie um die Punktionshöhe. Das Volumen verteilt
 * sich näherungsweise gleichmäßig nach kranial und kaudal.
 */
export function epiduralSpread(insertion: number, volumeMl: number): [number, number] {
  const segments = volumeMl / ML_PER_SEGMENT
  const half = segments / 2
  const from = Math.max(0, Math.round(insertion - half + 0.5))
  const to = Math.min(SEGMENTS.length - 1, Math.round(insertion + half - 0.5))
  return [from, Math.max(from, to)]
}

/** Deckt die erreichte Ausbreitung das benötigte Segmentband vollständig ab? */
export function coversSegments(spread: [number, number], need: [number, number]): boolean {
  return spread[0] <= need[0] && spread[1] >= need[1]
}

/* ---------------------------------------------------------------------------
 * Schmerztherapie bei Kindern
 * ------------------------------------------------------------------------- */

export interface PaedAnalgesic {
  id: string
  name: string
  route: string
  /** Einzeldosis in mg/kg Körpergewicht. */
  perKg: number
  /** Dosisintervall in Stunden. */
  intervalH: number
  /** Tageshöchstdosis in mg/kg und Tag. */
  maxPerKgDay: number
  /** Absolute Tageshöchstdosis in mg, falls niedriger als die gewichtsbezogene. */
  capMg?: number
  note: string
}

/**
 * Gebräuchliche Analgetika im Kindesalter mit gewichtsbezogener Dosierung.
 * Die Werte gelten für Kinder jenseits der Neugeborenenperiode; Früh- und
 * Neugeborene brauchen deutlich niedrigere Dosen und längere Intervalle.
 */
export const PAED_ANALGESICS: PaedAnalgesic[] = [
  { id: 'paracetamol', name: 'Paracetamol', route: 'oral', perKg: 15, intervalH: 6, maxPerKgDay: 60, capMg: 4000, note: 'rektal langsam und unsicher resorbiert, Initialdosis 40 mg/kg' },
  { id: 'ibuprofen', name: 'Ibuprofen', route: 'oral', perKg: 10, intervalH: 8, maxPerKgDay: 30, capMg: 2400, note: 'ab 3 Monaten, nicht bei Dehydratation oder Niereninsuffizienz' },
  { id: 'metamizol', name: 'Metamizol', route: 'i.v. oder oral', perKg: 15, intervalH: 6, maxPerKgDay: 60, capMg: 5000, note: 'ab 3 Monaten zugelassen, langsam infundieren' },
  { id: 'piritramid', name: 'Piritramid', route: 'i.v.', perKg: 0.05, intervalH: 4, maxPerKgDay: 0.4, note: 'titriert in Schritten von 0,02 mg/kg bis zur Wirkung' },
  { id: 'morphin', name: 'Morphin', route: 'i.v.', perKg: 0.05, intervalH: 4, maxPerKgDay: 0.4, note: 'Säuglinge unter 3 Monaten: halbe Dosis und Überwachung der Atmung' },
]

export interface PaedDoseResult {
  single: number
  daily: number
  /** Tageshöchstdosis, bereits auf die absolute Grenze begrenzt. */
  maxDaily: number
  capped: boolean
}

/** Einzel- und Tagesdosis für ein Kind mit `weightKg` Körpergewicht. */
export function paedDose(drug: PaedAnalgesic, weightKg: number): PaedDoseResult {
  const byWeight = drug.maxPerKgDay * weightKg
  const maxDaily = drug.capMg !== undefined ? Math.min(byWeight, drug.capMg) : byWeight
  const single = drug.perKg * weightKg
  const perDay = 24 / drug.intervalH
  const daily = Math.min(single * perDay, maxDaily)
  return { single, daily, maxDaily, capped: drug.capMg !== undefined && byWeight > drug.capMg }
}
