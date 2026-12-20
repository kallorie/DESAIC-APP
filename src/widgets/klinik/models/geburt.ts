/**
 * Modelle zur geburtshilflichen Anästhesie: Ionenfalle an der Plazenta,
 * plazentarer Übergang der Opioide, Blutdruckverlauf nach Spinalanästhesie
 * zur Sectio und Magnesiumspiegel. Didaktische Näherungen.
 */

/**
 * Verhältnis der Gesamtkonzentration fetal/maternal einer schwachen Base im
 * Gleichgewicht: Nur die nichtionisierte Form passiert die Plazenta, ihre
 * Konzentration gleicht sich an; der ionisierte Anteil wächst mit sinkendem pH.
 */
export function ionTrappingRatio(pKa: number, pHFetal: number, pHMaternal = 7.4): number {
  return (1 + 10 ** (pKa - pHFetal)) / (1 + 10 ** (pKa - pHMaternal))
}

export const LA_PKA = [
  { id: 'lido', name: 'Lidocain', pKa: 7.9 },
  { id: 'bupi', name: 'Bupivacain', pKa: 8.1 },
  { id: 'ropi', name: 'Ropivacain', pKa: 8.1 },
]

/** Verhältnis fetaler zu mütterlicher Plasmakonzentration (F/M-Ratio) systemischer Opioide. */
export const OPIOID_FM = [
  { name: 'Pethidin', fm: 1.0 },
  { name: 'Nalbuphin', fm: 0.97 },
  { name: 'Morphin', fm: 0.92 },
  { name: 'Remifentanil', fm: 0.88 },
  { name: 'Sufentanil', fm: 0.81 },
  { name: 'Fentanyl', fm: 0.57 },
  { name: 'Alfentanil', fm: 0.3 },
]

export type BpStrategy = 'keine' | 'kohydratation' | 'phenylephrin'

/** Maximaler relativer Abfall des systolischen Drucks nach Spinalanästhesie (schematisch). */
const DEPTH: Record<BpStrategy, number> = { keine: 0.34, kohydratation: 0.26, phenylephrin: 0.07 }

/** Systolischer Druck (mmHg) t Minuten nach spinaler Injektion; Abfall mit Zeitkonstante 3 min. */
export function spinalSbp(baseline: number, tMin: number, s: BpStrategy): number {
  if (tMin <= 0) return baseline
  return baseline * (1 - DEPTH[s] * (1 - Math.exp(-tMin / 3)))
}

/** Behandlungsbedürftige Hypotonie: Abfall um mehr als 20 % oder unter 100 mmHg systolisch. */
export function isTreatableHypotension(baseline: number, sbp: number): boolean {
  return sbp < 0.8 * baseline || sbp < 100
}

export interface MgZone {
  from: number
  to: number
  label: string
  tone: 'ok' | 'warn' | 'bad' | 'neutral'
}

/** Serummagnesium (mmol/l) und klinische Zeichen; Richtwerte. */
export const MG_ZONES: MgZone[] = [
  { from: 0, to: 2, label: 'unterhalb des therapeutischen Bereichs', tone: 'neutral' },
  { from: 2, to: 3.5, label: 'therapeutischer Bereich zur Anfallsprophylaxe', tone: 'ok' },
  { from: 3.5, to: 5, label: 'Muskeleigenreflexe abgeschwächt bis erloschen', tone: 'warn' },
  { from: 5, to: 7.5, label: 'Atemdepression bis Atemlähmung', tone: 'bad' },
  { from: 7.5, to: 12.5, label: 'Bradykardie, Überleitungsstörungen', tone: 'bad' },
  { from: 12.5, to: 99, label: 'Herzstillstand', tone: 'bad' },
]

export function mgZone(mmol: number): MgZone {
  return MG_ZONES.find((z) => mmol >= z.from && mmol < z.to) ?? MG_ZONES[MG_ZONES.length - 1]
}

/** Postpartale Hämorrhagie nach Entbindungsmodus. */
export function pphGrade(lossMl: number, mode: 'vaginal' | 'sectio'): 'keine' | 'PPH' | 'schwere PPH' {
  const [pph, severe] = mode === 'vaginal' ? [500, 1000] : [1000, 1500]
  if (lossMl > severe) return 'schwere PPH'
  if (lossMl > pph) return 'PPH'
  return 'keine'
}

/* ------------------------------------------------------------------ *
 * Fetale Überwachung und intrauterine Reanimation
 * ------------------------------------------------------------------ */

export interface CtgInput {
  /** Basisfrequenz in Schlägen je Minute. */
  baseline: number
  /** Bandbreite der Variabilität in Schlägen je Minute. */
  variability: number
  /** Art der Dezelerationen. */
  decelerations: 'keine' | 'früh' | 'variabel' | 'spät'
}

export type CtgCategory = 'normal' | 'suspekt' | 'pathologisch'

export interface CtgResult {
  category: CtgCategory
  reasons: string[]
  action: string
}

/**
 * Einordnung eines Kardiotokogramms nach den drei Kategorien der FIGO:
 * Basisfrequenz, Variabilität und Dezelerationen. Vereinfachte Fassung der
 * Leitlinienkriterien; sie ersetzt keine geburtshilfliche Beurteilung.
 */
export function ctgCategory({ baseline, variability, decelerations }: CtgInput): CtgResult {
  const reasons: string[] = []
  const levels: (1 | 2)[] = []
  const worsen = (level: 1 | 2, why: string) => {
    reasons.push(why)
    levels.push(level)
  }
  if (baseline < 100) worsen(2, 'Basisfrequenz unter 100/min')
  else if (baseline < 110) worsen(1, 'Basisfrequenz 100 bis 110/min')
  else if (baseline > 180) worsen(2, 'Basisfrequenz über 180/min')
  else if (baseline > 160) worsen(1, 'Basisfrequenz 160 bis 180/min')

  if (variability < 5) worsen(2, 'Variabilität unter 5/min über mehr als 50 min')
  else if (variability > 25) worsen(1, 'saltatorisches Muster über 25/min')

  if (decelerations === 'spät') worsen(2, 'späte Dezelerationen')
  else if (decelerations === 'variabel') worsen(1, 'variable Dezelerationen')

  const score = levels.length > 0 ? Math.max(...levels) : 0
  const category: CtgCategory = score === 2 ? 'pathologisch' : score === 1 ? 'suspekt' : 'normal'
  const action =
    category === 'pathologisch'
      ? 'Sofort intrauterin reanimieren, geburtshilfliche Entscheidung über die Entbindung; Anästhesieteam informieren.'
      : category === 'suspekt'
        ? 'Ursache suchen und beheben, Maßnahmen der intrauterinen Reanimation beginnen, engmaschig weiter beobachten.'
        : 'Keine besondere Maßnahme; regelhafte Überwachung fortführen.'
  if (reasons.length === 0) reasons.push('Basisfrequenz, Variabilität und Dezelerationen unauffällig')
  return { category, reasons, action }
}

/** Maßnahmen der intrauterinen Reanimation, in der Reihenfolge der Durchführung. */
export const INTRAUTERINE_RESUSCITATION = [
  'Linksseitenlage, Uterus manuell nach links verlagern',
  'Oxytocin stoppen, bei Überstimulation Tokolyse erwägen',
  'Mütterliche Hypotonie beheben: Vasopressor und Volumen',
  'Vaginale Untersuchung: Nabelschnurvorfall ausschließen',
  'Sauerstoff nur bei mütterlicher Hypoxämie, nicht routinemäßig',
  'Entscheidung über die Entbindung, Dringlichkeitskategorie festlegen',
]

export interface DeliveryCategory {
  grade: 1 | 2 | 3 | 4
  label: string
  target: string
  anaesthesia: string
}

/** Dringlichkeitskategorien der Sectio nach Lucas. */
export const DELIVERY_CATEGORIES: DeliveryCategory[] = [
  {
    grade: 1,
    label: 'unmittelbare Lebensgefahr für Mutter oder Kind',
    target: 'Entschluss-Entwicklungs-Zeit etwa 15 min',
    anaesthesia: 'liegender Katheter aufspritzen oder Allgemeinanästhesie; die Spinalanästhesie nur, wenn sie das Kind nicht verzögert',
  },
  {
    grade: 2,
    label: 'Gefährdung ohne unmittelbare Lebensgefahr',
    target: 'in der Regel innerhalb von 30 bis 75 min',
    anaesthesia: 'rückenmarknahes Verfahren ist meist möglich und bevorzugt',
  },
  {
    grade: 3,
    label: 'frühe Entbindung nötig, aber kein akuter Notfall',
    target: 'nach Absprache im Team',
    anaesthesia: 'Spinalanästhesie oder Aufspritzen des Periduralkatheters in Ruhe',
  },
  {
    grade: 4,
    label: 'geplante Sectio zum vereinbarten Termin',
    target: 'elektiv',
    anaesthesia: 'Spinalanästhesie als Standard',
  },
]

/* ------------------------------------------------------------------ *
 * Tokolyse und Lungenreife
 * ------------------------------------------------------------------ */

export interface Tocolytic {
  key: string
  name: string
  mechanism: string
  dose: string
  /** Bedeutung für die Anästhesie. */
  anaesthesia: string
}

export const TOCOLYTICS: Tocolytic[] = [
  {
    key: 'atosiban',
    name: 'Atosiban',
    mechanism: 'Oxytocinrezeptor-Antagonist',
    dose: 'Bolus 6,75 mg, dann 18 mg/h für 3 h, danach 6 mg/h',
    anaesthesia: 'kaum kreislaufwirksam; Mittel der Wahl bei Herzerkrankung der Mutter',
  },
  {
    key: 'nifedipin',
    name: 'Nifedipin',
    mechanism: 'Kalziumkanalblocker',
    dose: 'oral, einschleichend nach Schema',
    anaesthesia: 'Hypotonie und Reflextachykardie; verstärkt die Wirkung von Magnesium und von Anästhetika',
  },
  {
    key: 'indometacin',
    name: 'Indometacin',
    mechanism: 'Hemmung der Prostaglandinsynthese',
    dose: 'kurzfristig, nur vor der 32. Woche',
    anaesthesia: 'vorzeitiger Verschluss des Ductus arteriosus und Oligohydramnion beim Kind',
  },
  {
    key: 'fenoterol',
    name: 'Fenoterol und andere β₂-Mimetika',
    mechanism: 'β₂-Stimulation des Myometriums',
    dose: 'heute Reserve',
    anaesthesia: 'Tachykardie, Hyperglykämie, Hypokaliämie und als gefürchtete Komplikation das Lungenödem',
  },
]

/** Magnesiumsulfat zur Neuroprotektion des Frühgeborenen. */
export const MG_NEUROPROTECTION = {
  before: 32,
  dose: 'Bolus 4 g über 20 bis 30 min, dann 1 g/h bis zur Geburt, höchstens 24 h',
  effect: 'senkt die Rate einer Zerebralparese beim Frühgeborenen',
  caution: 'verstärkt nichtdepolarisierende Relaxanzien und senkt den Blutdruck',
}

/** Antenatale Kortikosteroide zur Lungenreife. */
export const LUNG_MATURATION = {
  window: 'zwischen der 24. und der 34. Woche',
  dose: 'Betamethason 2-mal 12 mg im Abstand von 24 h',
  effect: 'senkt Atemnotsyndrom, Hirnblutung und Sterblichkeit des Frühgeborenen',
  caution: 'steigert den Blutzucker der Mutter, besonders bei Gestationsdiabetes',
}
