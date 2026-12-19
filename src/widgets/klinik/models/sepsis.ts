/**
 * Modelle zum Kapitel Sepsis: SOFA-Score, Zeitfenster der Erstbehandlung und
 * eine vereinfachte Ein-Kompartiment-Kinetik eines β-Laktam-Antibiotikums.
 */

export interface SofaOrgan {
  id: string
  name: string
  /** Beschriftung der Punktwerte 0 bis 4. */
  levels: [string, string, string, string, string]
}

export const SOFA_ORGANS: SofaOrgan[] = [
  { id: 'lunge', name: 'Lunge: PaO₂/FiO₂ [mmHg]', levels: ['≥ 400', '< 400', '< 300', '< 200 mit Beatmung', '< 100 mit Beatmung'] },
  { id: 'gerinnung', name: 'Gerinnung: Thrombozyten [/nl]', levels: ['≥ 150', '< 150', '< 100', '< 50', '< 20'] },
  { id: 'leber', name: 'Leber: Bilirubin [mg/dl]', levels: ['< 1,2', '1,2–1,9', '2,0–5,9', '6,0–11,9', '≥ 12'] },
  {
    id: 'kreislauf',
    name: 'Kreislauf',
    levels: ['MAP ≥ 70', 'MAP < 70', 'Dobutamin (jede Dosis)', 'NA ≤ 0,1 µg/kg/min', 'NA über 0,1 µg/kg/min'],
  },
  { id: 'zns', name: 'ZNS: Glasgow Coma Scale', levels: ['15', '13–14', '10–12', '6–9', '< 6'] },
  {
    id: 'niere',
    name: 'Niere: Kreatinin [mg/dl] oder Urin',
    levels: ['< 1,2', '1,2–1,9', '2,0–3,4', '3,5–4,9 oder < 500 ml/d', '≥ 5,0 oder < 200 ml/d'],
  },
]

export function sofaTotal(points: number[]): number {
  return points.reduce((a, p) => a + Math.max(0, Math.min(4, Math.round(p))), 0)
}

/** Sepsis-3: Infektion mit akutem Anstieg des SOFA um mindestens 2 Punkte. */
export function isSepsis(baseline: number, current: number, infection: boolean): boolean {
  return infection && current - baseline >= 2
}

/** Septischer Schock: Vasopressorbedarf für MAP ≥ 65 mmHg und Laktat über 2 mmol/l trotz Volumen. */
export function isSepticShock(sepsis: boolean, vasopressor: boolean, lactate: number): boolean {
  return sepsis && vasopressor && lactate > 2
}

/** Einfacher qSOFA (0–3): Atemfrequenz ≥ 22/min, Bewusstseinsänderung, systolisch ≤ 100 mmHg. */
export function qsofa(rr: number, alteredMentation: boolean, sbp: number): number {
  return (rr >= 22 ? 1 : 0) + (alteredMentation ? 1 : 0) + (sbp <= 100 ? 1 : 0)
}

export type SepsisScenario = 'schock' | 'wahrscheinlich' | 'moeglich' | 'unwahrscheinlich'

export interface BundleStep {
  label: string
  /** Zielzeit in Stunden ab Erkennen; null = kein festes Zeitziel. */
  hours: number | null
  note?: string
}

/** Zeitfenster der Erstbehandlung nach Szenario (SSC 2026, vereinfacht). */
export function bundle(s: SepsisScenario): BundleStep[] {
  const shock = s === 'schock'
  const abx: Record<SepsisScenario, number | null> = { schock: 1, wahrscheinlich: 1, moeglich: 3, unwahrscheinlich: null }
  return [
    { label: 'Laktat messen', hours: null, note: s === 'unwahrscheinlich' ? undefined : 'sofort bei Verdacht, bei Erhöhung wiederholen' },
    { label: 'Blutkulturen', hours: abx[s], note: 'vor dem Antibiotikum, ohne es zu verzögern' },
    {
      label: 'Antibiotikum',
      hours: abx[s],
      note:
        s === 'moeglich'
          ? 'nach zeitlich begrenzter Abklärung'
          : s === 'unwahrscheinlich'
            ? 'zurückstellen, engmaschig beobachten'
            : undefined,
    },
    { label: 'Kristalloid ≥ 30 ml/kg', hours: shock ? 3 : null, note: shock ? 'bei Hypoperfusion oder Schock' : undefined },
    { label: 'Vasopressor (MAP 65)', hours: null, note: shock ? 'sobald MAP trotz Volumen zu niedrig; peripher beginnen' : undefined },
    { label: 'Fokussanierung', hours: s === 'unwahrscheinlich' ? null : 6 },
  ]
}

export type InfusionMode = 'kurz' | 'verlaengert' | 'kontinuierlich'

/**
 * Plasmakonzentration (mg/l) eines β-Laktams im Ein-Kompartiment-Modell.
 * 2 g alle 8 h als Kurzinfusion (0,5 h) oder verlängert (3 h), oder 6 g/24 h
 * kontinuierlich nach 2 g Aufsättigung über 0,5 h.
 */
export const BL = { vd: 20, halfLife: 1.5 }

export function betaLactamConc(mode: InfusionMode, t: number, dt = 0.01): number {
  const k = Math.LN2 / BL.halfLife
  let c = 0
  for (let s = 0; s < t; s += dt) {
    let rate = 0
    if (mode === 'kontinuierlich') rate = (s < 0.5 ? 2000 / 0.5 : 0) + 6000 / 24
    else {
      const dur = mode === 'kurz' ? 0.5 : 3
      const ph = s % 8
      rate = ph < dur ? 2000 / dur : 0
    }
    c += (rate / BL.vd - k * c) * dt
  }
  return c
}

/** Anteil der Zeit über der MHK im zweiten Dosierintervall (8–16 h). */
export function fTimeAboveMic(mode: InfusionMode, mic: number): number {
  const dt = 0.02
  const k = Math.LN2 / BL.halfLife
  let c = 0
  let above = 0
  let n = 0
  for (let s = 0; s < 16; s += dt) {
    let rate = 0
    if (mode === 'kontinuierlich') rate = (s < 0.5 ? 2000 / 0.5 : 0) + 6000 / 24
    else {
      const dur = mode === 'kurz' ? 0.5 : 3
      rate = s % 8 < dur ? 2000 / dur : 0
    }
    c += (rate / BL.vd - k * c) * dt
    if (s >= 8) {
      n++
      if (c > mic) above++
    }
  }
  return above / n
}

/* --------------------------------------------------------------------------
 * Invasive Candidainfektion
 * ------------------------------------------------------------------------ */

export interface CandidaItem {
  id: string
  label: string
  points: number
}

/**
 * Candida-Score nach León: ab 3 Punkten steigt die Wahrscheinlichkeit einer
 * invasiven Candidainfektion so weit, dass eine antimykotische Therapie
 * erwogen wird.
 */
export const CANDIDA_SCORE_ITEMS: CandidaItem[] = [
  { id: 'kolonisation', label: 'Candidakolonisation an mehreren Orten', points: 1 },
  { id: 'op', label: 'Operation bei Aufnahme auf die Intensivstation', points: 1 },
  { id: 'tpn', label: 'parenterale Ernährung', points: 1 },
  { id: 'schock', label: 'schwere Sepsis oder septischer Schock', points: 2 },
]

export interface CandidaResult {
  score: number
  /** Schwelle des Originalscores. */
  treat: boolean
  /** Ungefähre Wahrscheinlichkeit einer invasiven Infektion in Prozent. */
  probability: number
}

/**
 * Summe des Candida-Scores mit der Empfehlung, eine antimykotische Therapie
 * zu erwägen. Die Wahrscheinlichkeiten folgen der Originalkohorte: unter
 * 3 Punkten etwa 2,3 %, ab 3 Punkten etwa 13,8 %, bei 5 Punkten über 25 %.
 */
export function candidaScore(selected: string[]): CandidaResult {
  const score = CANDIDA_SCORE_ITEMS.filter((i) => selected.includes(i.id)).reduce((a, i) => a + i.points, 0)
  const probability = score < 3 ? 2.3 : score < 5 ? 13.8 : 26
  return { score, treat: score >= 3, probability }
}

/* --------------------------------------------------------------------------
 * Multiresistente Erreger
 * ------------------------------------------------------------------------ */

export interface ResistantOrganism {
  id: string
  label: string
  /** Was die Resistenz ausmacht. */
  mechanism: string
  /** Mittel der Wahl. */
  therapy: string
  /** Maßnahme über die Standardhygiene hinaus. */
  hygiene: string
}

export const RESISTANT_ORGANISMS: ResistantOrganism[] = [
  {
    id: 'mrsa',
    label: 'MRSA',
    mechanism: 'verändertes Penicillin-bindendes Protein PBP2a: alle β-Laktame unwirksam, Cephalosporine eingeschlossen',
    therapy: 'Vancomycin, Linezolid, Daptomycin (nicht bei Pneumonie, da es durch Surfactant inaktiviert wird)',
    hygiene: 'Einzelzimmer oder Kohortierung, Kittel und Handschuhe, Sanierung von Nase und Haut',
  },
  {
    id: 'vre',
    label: 'VRE',
    mechanism: 'vanA- oder vanB-Gen verändert die Zielstruktur der Zellwandsynthese',
    therapy: 'Linezolid, Tigecyclin, Daptomycin in Kombination',
    hygiene: 'Einzelzimmer, Flächendesinfektion, da Enterokokken auf Oberflächen lange überleben',
  },
  {
    id: 'mrgn3',
    label: '3MRGN',
    mechanism: 'meist ESBL: unwirksam gegen Acylureidopenicilline, Cephalosporine der 3. und 4. Gruppe und Fluorchinolone',
    therapy: 'Carbapeneme; bei Harnwegsinfekt auch Fosfomycin oder Nitrofurantoin',
    hygiene: 'Einzelzimmer auf der Intensivstation, Handschuhe und Kittel, Screening bei Risiko',
  },
  {
    id: 'mrgn4',
    label: '4MRGN',
    mechanism: 'zusätzlich Carbapenemasen (KPC, OXA-48, NDM, VIM)',
    therapy: 'Ceftazidim-Avibactam, Meropenem-Vaborbactam, Cefiderocol, je nach Carbapenemase',
    hygiene: 'immer Einzelzimmer, eigenes Personal nach Möglichkeit, Meldung und Ausbruchsmanagement',
  },
  {
    id: 'cdiff',
    label: 'Clostridioides difficile',
    mechanism: 'Toxin A und B nach Störung der Darmflora durch Antibiotika',
    therapy: 'Vancomycin oral oder Fidaxomicin; Metronidazol nur als Ausweichmittel',
    hygiene: 'Händewaschen mit Wasser und Seife, weil Sporen alkoholfest sind, Flächendesinfektion mit sporoziden Mitteln',
  },
]
