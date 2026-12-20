/**
 * Näherungsmodelle für das Kapitel „Geriatrische Patienten“.
 * Alle Funktionen sind didaktische Vereinfachungen, keine Dosierungsrechner.
 */

/** MAC in Abhängigkeit vom Alter nach Mapleson: Abnahme um etwa 6 % je Lebensjahrzehnt. */
export function macForAge(mac40: number, age: number) {
  return mac40 * Math.pow(10, -0.00269 * (age - 40))
}

/** Anteil am Wert eines 40-Jährigen. */
export const macFactor = (age: number) => macForAge(1, age)

/** Arterieller O2-Partialdruck in Raumluft, liegend, nach Sorbini [mmHg]. */
export const pao2ForAge = (age: number) => 109 - 0.43 * age

/** Maximale Herzfrequenz nach der Faustregel 220 − Alter [1/min]. */
export const hrMaxForAge = (age: number) => 220 - age

/** GFR [ml/min/1,73 m²]: etwa 120 bis 40 Jahre, danach rund 1 ml/min pro Jahr weniger. */
export const gfrForAge = (age: number) => 120 - Math.max(0, age - 40)

/** Relative Organfunktion gegenüber einem 30-Jährigen, 1 = 100 %. */
export function organReserve(age: number) {
  const d = Math.max(0, age - 30)
  return {
    hrMax: hrMaxForAge(age) / hrMaxForAge(30),
    vo2max: Math.max(0.3, 1 - 0.01 * d),
    vc: Math.max(0.4, 1 - 0.005 * d),
    pao2: pao2ForAge(age) / pao2ForAge(30),
    gfr: gfrForAge(age) / gfrForAge(30),
    liver: Math.max(0.4, 1 - 0.008 * d),
    tbw: 1 - 0.0025 * d,
  }
}

/**
 * Zerebrale Autoregulation als geglättete Plateaukurve: Durchfluss in % des
 * Normalwerts in Abhängigkeit vom MAP. lower/upper: Grenzen des Plateaus.
 */
export function autoregFlow(map: number, lower = 60, upper = 150) {
  if (map <= lower) return Math.max(0, (100 * map) / lower)
  if (map >= upper) return 100 + (map - upper) * 0.9
  return 100
}

/* --------------------------------------------------------------------------
 * Sturzrisiko und sturzbegünstigende Medikamente
 * ------------------------------------------------------------------------ */

export interface FallFactor {
  id: string
  label: string
  /** Gewicht des Faktors im Modell. */
  weight: number
  group: 'person' | 'medikament' | 'umgebung'
}

/**
 * Sturzrisikofaktoren, wie sie in geriatrischen Assessments geführt werden.
 * Die Gewichte sind eine didaktische Rangfolge, kein validierter Score.
 */
export const FALL_FACTORS: FallFactor[] = [
  { id: 'sturz_anamnese', label: 'Sturz im letzten Jahr', weight: 3, group: 'person' },
  { id: 'gang', label: 'Gang- oder Gleichgewichtsstörung', weight: 3, group: 'person' },
  { id: 'sarkopenie', label: 'Sarkopenie, Handkraft vermindert', weight: 2, group: 'person' },
  { id: 'kognition', label: 'kognitive Einschränkung oder Delir', weight: 3, group: 'person' },
  { id: 'sehen', label: 'Sehstörung', weight: 1, group: 'person' },
  { id: 'orthostase', label: 'orthostatische Hypotonie', weight: 2, group: 'person' },
  { id: 'benzo', label: 'Benzodiazepine oder Z-Substanzen', weight: 3, group: 'medikament' },
  { id: 'antipsych', label: 'Antipsychotika oder Antidepressiva', weight: 2, group: 'medikament' },
  { id: 'opioid', label: 'Opioide', weight: 2, group: 'medikament' },
  { id: 'antihypertensiva', label: 'Antihypertensiva oder Diuretika', weight: 1, group: 'medikament' },
  { id: 'polypharmazie', label: 'fünf oder mehr Dauermedikamente', weight: 2, group: 'medikament' },
  { id: 'katheter', label: 'Harnwegskatheter oder Infusionsständer', weight: 1, group: 'umgebung' },
  { id: 'block', label: 'Blockade mit Quadrizepsschwäche', weight: 2, group: 'umgebung' },
  { id: 'hilfsmittel', label: 'Gehhilfe nicht in Reichweite', weight: 1, group: 'umgebung' },
]

export interface FallRisk {
  score: number
  max: number
  group: 'niedrig' | 'mittel' | 'hoch'
  /** Anteil der Punkte, die auf Medikamente entfallen. */
  drugShare: number
}

/**
 * Summiert die gewählten Risikofaktoren. Ab 4 Punkten gilt das Risiko als
 * mittel, ab 8 als hoch; der Medikamentenanteil zeigt, wie viel davon
 * unmittelbar beeinflussbar ist.
 */
export function fallRisk(selected: string[]): FallRisk {
  const chosen = FALL_FACTORS.filter((f) => selected.includes(f.id))
  const score = chosen.reduce((a, f) => a + f.weight, 0)
  const drug = chosen.filter((f) => f.group === 'medikament').reduce((a, f) => a + f.weight, 0)
  const max = FALL_FACTORS.reduce((a, f) => a + f.weight, 0)
  const group = score >= 8 ? 'hoch' : score >= 4 ? 'mittel' : 'niedrig'
  return { score, max, group, drugShare: score > 0 ? drug / score : 0 }
}

/* --------------------------------------------------------------------------
 * Einwilligungsfähigkeit
 * ------------------------------------------------------------------------ */

export interface CapacityCriterion {
  id: string
  label: string
  question: string
}

/** Die vier Teilfähigkeiten, aus denen sich die Einwilligungsfähigkeit zusammensetzt. */
export const CAPACITY_CRITERIA: CapacityCriterion[] = [
  {
    id: 'verstehen',
    label: 'Verstehen',
    question: 'Kann der Patient die Informationen über Eingriff, Alternativen und Risiken in eigenen Worten wiedergeben?',
  },
  {
    id: 'verarbeiten',
    label: 'Verarbeiten',
    question: 'Kann er sie auf die eigene Lage beziehen und benennen, was sie für ihn bedeuten?',
  },
  {
    id: 'bewerten',
    label: 'Bewerten',
    question: 'Kann er Nutzen und Risiken gegeneinander abwägen und seine Abwägung begründen?',
  },
  {
    id: 'aeussern',
    label: 'Äußern',
    question: 'Kann er eine Entscheidung treffen und sie mitteilen, und bleibt sie über das Gespräch hinweg stabil?',
  },
]
