/**
 * Modelle zum Kapitel Perioperative Komplikationen.
 */

/* ------------------------------------------------------------------ */
/* Intraoperative Hypotension */

export type HypoRisk = 'gering' | 'erhöht' | 'hoch'

/**
 * Expositionsfläche unter einer Schwelle [mmHg · min] bei einem
 * konstanten mittleren arteriellen Druck über `minutes`.
 */
export function exposure(map: number, minutes: number, threshold = 65): number {
  return Math.max(0, threshold - map) * Math.max(0, minutes)
}

/**
 * Schematische Risikoeinteilung nach Beobachtungsdaten: Organschäden
 * (Niere, Myokard) häufen sich ab einem MAD unter 65 mmHg über mehr als
 * etwa 10 min und bereits bei kurzen Phasen unter 55 mmHg.
 */
export function hypotensionRisk(map: number, minutes: number): HypoRisk {
  if (minutes <= 0 || map >= 65) return 'gering'
  if (map < 55 && minutes >= 5) return 'hoch'
  if (exposure(map, minutes) >= 300) return 'hoch'
  if (map < 55 || minutes >= 10) return 'erhöht'
  return 'gering'
}

/** Relativer Abfall gegenüber dem Ausgangswert in Prozent (positiv = Abfall). */
export function relativeDrop(baseline: number, current: number): number {
  if (baseline <= 0) return 0
  return ((baseline - current) / baseline) * 100
}

/* ------------------------------------------------------------------ */
/* Kapnographie: Muster und Differenzialdiagnosen */

export interface CapnoPattern {
  id: string
  label: string
  /** etCO₂ [mmHg] über 0–60 s */
  curve: (t: number) => number
  causes: string[]
}

export const CAPNO_PATTERNS: CapnoPattern[] = [
  {
    id: 'null',
    label: 'plötzlich null',
    curve: (t) => (t < 20 ? 38 : 0),
    causes: ['Diskonnektion', 'Tubusdislokation, ösophageale Lage', 'Ausfall des Beatmungsgeräts', 'Kreislaufstillstand'],
  },
  {
    id: 'abfall',
    label: 'rascher Abfall',
    curve: (t) => (t < 20 ? 38 : 38 - 20 * (1 - Math.exp(-(t - 20) / 6))),
    causes: ['Lungenembolie, Luftembolie', 'schwere Hypotension, Low Output', 'Leckage, Teilobstruktion des Tubus'],
  },
  {
    id: 'anstieg',
    label: 'allmählicher Anstieg',
    curve: (t) => (t < 20 ? 38 : 38 + 14 * (1 - Math.exp(-(t - 20) / 20))),
    causes: ['Hypoventilation', 'CO₂-Insufflation (Laparoskopie)', 'Fieber, maligne Hyperthermie', 'flache Narkose, Schmerz'],
  },
  {
    id: 'basislinie',
    label: 'Basislinie über null',
    curve: (t) => (t < 20 ? 38 : 42),
    causes: ['Rückatmung', 'erschöpfter CO₂-Absorber', 'defektes Exspirationsventil'],
  },
]

/* ------------------------------------------------------------------ */
/* Venöse Thromboembolie: Risikogruppen (Zwißler Kap. 36, Tab. 1) */

export interface VteGroup {
  id: 'niedrig' | 'mittel' | 'hoch'
  examples: string
  distal: string
  proximal: string
  pe: string
  measures: string
}

export const VTE_GROUPS: VteGroup[] = [
  {
    id: 'niedrig',
    examples: 'kleiner Weichteileingriff ohne Disposition',
    distal: 'unter 10 %',
    proximal: 'unter 1 %',
    pe: 'unter 0,1 %',
    measures: 'Frühmobilisation, Bewegungsübungen; Medikamente nicht routinemäßig',
  },
  {
    id: 'mittel',
    examples: 'längerer Eingriff, Gipsverband am Bein, kleiner Eingriff mit Disposition',
    distal: '10–40 %',
    proximal: '1–10 %',
    pe: '0,1–1 %',
    measures: 'zusätzlich medikamentöse Prophylaxe, z. B. NMH in Prophylaxedosis',
  },
  {
    id: 'hoch',
    examples: 'Hüft- und Knieendoprothetik, Polytrauma, große Tumorchirurgie',
    distal: '40–80 %',
    proximal: '10–30 %',
    pe: 'über 1 %',
    measures: 'medikamentöse Prophylaxe in Hochrisikodosis, ergänzend mechanisch; verlängerte Dauer',
  },
]

/** Additive Zuordnung: Expositionsrisiko des Eingriffs plus dispositionelle Faktoren. */
export function vteGroup(procedure: 0 | 1 | 2, dispositionFactors: number): VteGroup['id'] {
  const score = procedure + (dispositionFactors >= 2 ? 2 : dispositionFactors)
  if (procedure === 2 || score >= 3) return 'hoch'
  if (score >= 1) return 'mittel'
  return 'niedrig'
}

/* ------------------------------------------------------------------ */
/* Lagerung: gefährdete Strukturen je Position */

export type SiteId = 'auge' | 'plexus' | 'ulnaris' | 'radialis' | 'ischiadicus' | 'peronaeus' | 'femoralis' | 'haut'

export const SITES: Record<SiteId, string> = {
  auge: 'Augen (Kornea, Optikus)',
  plexus: 'Plexus brachialis',
  ulnaris: 'N. ulnaris am Ellenbogen',
  radialis: 'N. radialis am Oberarm',
  ischiadicus: 'N. ischiadicus',
  peronaeus: 'N. peronaeus am Fibulaköpfchen',
  femoralis: 'N. femoralis in der Leiste',
  haut: 'Haut über Knochenvorsprüngen',
}

export const POSITIONS: { id: string; label: string; sites: SiteId[]; note: string }[] = [
  { id: 'rueckenlage', label: 'Rückenlage', sites: ['ulnaris', 'plexus', 'radialis', 'haut'], note: 'Arm höchstens 90° abduziert, Unterarm supiniert, Ellenbogen gepolstert.' },
  { id: 'steinschnitt', label: 'Steinschnitt', sites: ['peronaeus', 'ischiadicus', 'femoralis', 'haut'], note: 'Keine Beinschale am Fibulaköpfchen, Hüfte nicht überbeugen, Dauer begrenzen.' },
  { id: 'seitenlage', label: 'Seitenlage', sites: ['plexus', 'peronaeus', 'auge', 'haut'], note: 'Thoraxrolle kaudal der Axilla, unteres Bein gepolstert, Kopf neutral.' },
  { id: 'bauchlage', label: 'Bauchlage', sites: ['auge', 'plexus', 'femoralis', 'haut'], note: 'Kein Druck auf den Bulbus, Abdomen frei, Arme nicht über 90°.' },
  { id: 'beachchair', label: 'Beach-Chair', sites: ['ischiadicus', 'ulnaris', 'plexus'], note: 'Zerebrale Perfusion: Blutdruck auf Höhe des Kopfes beziehen; Hüfte nicht überbeugen.' },
]

export function sitesFor(position: string): SiteId[] {
  return POSITIONS.find((p) => p.id === position)?.sites ?? []
}
