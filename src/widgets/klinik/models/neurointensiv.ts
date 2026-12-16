/**
 * Modelle für das Kapitel Neurointensivmedizin: Rekanalisation beim
 * ischämischen Schlaganfall, Stufentherapie des Status epilepticus,
 * respiratorische Gefährdung bei neuromuskulären Erkrankungen und
 * Beobachtungszeiten beim irreversiblen Hirnfunktionsausfall.
 * Bewusst vereinfacht, keine Behandlungsanweisung.
 */

export interface StrokeInput {
  /** Zeit seit Symptombeginn bzw. zuletzt gesund gesehen, h */
  hours: number
  sbp: number
  dbp: number
  /** Verschluss einer großen proximalen Arterie in der CT-Angiographie */
  lvo: boolean
  /** Bildgebend rettbares Gewebe (Mismatch) */
  mismatch: boolean
  /** Wirksame Antikoagulation */
  anticoag: boolean
  /** Blutung in der Bildgebung */
  bleed: boolean
}

export interface StrokeDecision {
  lysis: 'ja' | 'nein' | 'nach Blutdrucksenkung'
  lysisWhy: string
  mt: 'ja' | 'nein' | 'erwägen'
  mtWhy: string
  bpTarget: string
}

export function strokeDecision(v: StrokeInput): StrokeDecision {
  if (v.bleed)
    return {
      lysis: 'nein',
      lysisWhy: 'Blutung: intrazerebrale Blutung behandeln',
      mt: 'nein',
      mtWhy: 'kein ischämischer Infarkt',
      bpTarget: 'systolisch etwa 140 mmHg, nicht unter 110 mmHg',
    }
  const bpHigh = v.sbp > 185 || v.dbp > 110
  let lysis: StrokeDecision['lysis'] = 'ja'
  let lysisWhy = 'innerhalb von 4,5 h, keine Kontraindikation'
  if (v.hours > 4.5) {
    lysis = v.mismatch && v.hours <= 9 ? 'ja' : 'nein'
    lysisWhy = lysis === 'ja' ? 'erweitertes Zeitfenster nur mit Mismatch-Bildgebung' : 'außerhalb des Zeitfensters'
  }
  if (lysis !== 'nein' && v.anticoag) {
    lysis = 'nein'
    lysisWhy = 'wirksame Antikoagulation'
  }
  if (lysis === 'ja' && bpHigh) {
    lysis = 'nach Blutdrucksenkung'
    lysisWhy = 'erst unter 185/110 mmHg'
  }
  let mt: StrokeDecision['mt'] = 'nein'
  let mtWhy = 'kein Verschluss einer großen Arterie'
  if (v.lvo) {
    if (v.hours <= 6) {
      mt = 'ja'
      mtWhy = 'Großgefäßverschluss innerhalb von 6 h'
    } else if (v.hours <= 24 && v.mismatch) {
      mt = 'ja'
      mtWhy = 'bis 24 h bei Mismatch in der Bildgebung'
    } else {
      mt = 'erwägen'
      mtWhy = 'spät oder ohne Mismatch: Einzelfallentscheidung'
    }
  }
  const lysed = lysis !== 'nein'
  const bpTarget =
    lysed || mt === 'ja' ? 'vor Lyse unter 185/110, danach 24 h unter 180/105 mmHg' : 'Hypertonie bis 220/120 mmHg tolerieren'
  return { lysis, lysisWhy, mt, mtWhy, bpTarget }
}

export interface SeStage {
  stage: 0 | 1 | 2 | 3 | 4
  label: string
  drugs: string
}

/** Stufentherapie des konvulsiven Status epilepticus nach Anfallsdauer (min). */
export const SE_STAGES: (SeStage & { from: number })[] = [
  { from: 0, stage: 0, label: 'Anfall', drugs: 'Schutz, Sauerstoff, Blutzucker; meist Selbstlimitierung' },
  { from: 5, stage: 1, label: 'Status epilepticus', drugs: 'Benzodiazepin: Lorazepam 0,1 mg/kg i.v., Midazolam 10 mg i.m. oder Diazepam' },
  { from: 15, stage: 2, label: 'benzodiazepinrefraktär', drugs: 'Levetiracetam 60 mg/kg, Valproat 40 mg/kg oder Fosphenytoin 20 mg PE/kg' },
  { from: 40, stage: 3, label: 'refraktär', drugs: 'Narkose: Midazolam, Propofol oder Thiopental; Intubation, EEG-Monitoring' },
  { from: 24 * 60, stage: 4, label: 'superrefraktär', drugs: 'über 24 h trotz Narkose: Ketamin, Ursachen erneut suchen' },
]

export function seStage(minutes: number): SeStage {
  let s = SE_STAGES[0]
  for (const x of SE_STAGES) if (minutes >= x.from) s = x
  return s
}

/** Respiratorische Gefährdung bei Guillain-Barré-Syndrom oder Myasthenie: 20/30/40-Regel. */
export function respiratoryRisk(vcMlKg: number, nifCmH2O: number, pefCmH2O: number) {
  const flags = [
    { label: 'Vitalkapazität unter 20 ml/kg', hit: vcMlKg < 20 },
    { label: 'max. Inspirationsdruck schwächer als −30 cmH₂O', hit: nifCmH2O > -30 },
    { label: 'max. Exspirationsdruck unter 40 cmH₂O', hit: pefCmH2O < 40 },
  ]
  const n = flags.filter((f) => f.hit).length
  const level = n === 0 ? 'stabil' : n === 1 ? 'engmaschig überwachen' : 'Intubation erwägen'
  return { flags, n, level }
}

export type LesionType = 'supratentoriell' | 'infratentoriell' | 'sekundär'
export type AgeGroup = 'neugeboren' | 'kleinkind' | 'ab3'

/** Mindestbeobachtungszeit und apparative Diagnostik beim irreversiblen Hirnfunktionsausfall (deutsche Richtlinie). */
export function ihaRequirements(age: AgeGroup, lesion: LesionType) {
  if (age === 'neugeboren') return { hours: 72, apparative: 'obligat zu beiden Zeitpunkten', note: 'reife Neugeborene bis 28 Tage' }
  if (age === 'kleinkind') return { hours: 24, apparative: 'obligat zu beiden Zeitpunkten', note: 'ab 29. Tag bis 2 Jahre' }
  if (lesion === 'infratentoriell')
    return { hours: 0, apparative: 'obligat: EEG oder Perfusionsstillstand', note: 'Großhirn klinisch nicht beurteilbar' }
  if (lesion === 'sekundär') return { hours: 72, apparative: 'ersetzt die Wartezeit', note: 'z. B. hypoxisch nach Reanimation' }
  return { hours: 12, apparative: 'ersetzt die Wartezeit', note: 'z. B. Blutung, Trauma, Tumor' }
}

export interface TcdResult {
  /** Lindegaard-Index: mittlere Flussgeschwindigkeit A. cerebri media / extrakranielle A. carotis interna */
  ratio: number
  grade: 'normal' | 'Hyperämie' | 'leichter Vasospasmus' | 'mäßiger Vasospasmus' | 'schwerer Vasospasmus'
  note: string
}

/**
 * Transkranieller Doppler nach Subarachnoidalblutung: Einordnung der mittleren
 * Flussgeschwindigkeit in der A. cerebri media (cm/s) mit dem Lindegaard-Index.
 * Grenzwerte gerundet nach Morgan Kap. 27 und gängiger Praxis; vereinfacht.
 */
export function tcdSpasm(vMca: number, vIca: number): TcdResult {
  const ratio = vIca > 0 ? vMca / vIca : 0
  if (vMca < 120) return { ratio, grade: 'normal', note: 'unter 120 cm/s kein relevanter Spasmus' }
  if (ratio < 3) return { ratio, grade: 'Hyperämie', note: 'hoher Fluss ohne Engstellung, z. B. induzierte Hypertension, Anämie, Fieber' }
  if (vMca >= 200 || ratio >= 6) return { ratio, grade: 'schwerer Vasospasmus', note: 'über 200 cm/s oder Index ab 6: Klinik und Perfusion prüfen' }
  if (vMca >= 150 || ratio >= 4.5) return { ratio, grade: 'mäßiger Vasospasmus', note: 'Verlauf täglich, Perfusionsbildgebung erwägen' }
  return { ratio, grade: 'leichter Vasospasmus', note: '120–150 cm/s bei Index ab 3' }
}

export interface CsfInput {
  /** Leukozyten pro µl */
  cells: number
  /** Anteil Granulozyten, 0–1 */
  neutrophils: number
  /** Liquor-Serum-Glukosequotient */
  glucoseRatio: number
  /** Protein mg/dl */
  protein: number
}

/** Grobe Einordnung eines Liquorbefunds bei Verdacht auf ZNS-Infektion (Zwißler Kap. 147). */
export function csfPattern(v: CsfInput): 'unauffällig' | 'bakteriell' | 'viral' | 'tuberkulös oder Pilz' {
  if (v.cells <= 5 && v.protein <= 45) return 'unauffällig'
  if (v.neutrophils >= 0.6 && (v.cells >= 1000 || v.glucoseRatio < 0.4)) return 'bakteriell'
  if (v.glucoseRatio < 0.4 && v.protein > 100) return 'tuberkulös oder Pilz'
  return 'viral'
}
