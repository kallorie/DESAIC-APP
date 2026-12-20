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

/* --------------------------------------------------------------------------
 * Medikationsfehler
 * ------------------------------------------------------------------------ */

export interface MedicationErrorType {
  id: string
  label: string
  /** Anteil an allen gemeldeten Fehlern in Prozent. */
  share: number
  example: string
}

/** Die gebräuchliche Einteilung der Medikationsfehler nach gemeldeten Ereignissen. */
export const MEDICATION_ERROR_TYPES: MedicationErrorType[] = [
  { id: 'dosis', label: 'falsche Dosis', share: 30, example: 'Zehnfache Dosis durch Verwechslung von Konzentrationen, etwa Adrenalin 1 : 1000 statt 1 : 10 000.' },
  { id: 'substanz', label: 'falsche Substanz', share: 25, example: 'Spritzenverwechslung, am häufigsten zwischen Relaxans und Antagonist oder Antibiotikum.' },
  { id: 'auslassung', label: 'Auslassung', share: 15, example: 'Vergessene Antibiotikaprophylaxe oder vergessene Nachdosierung bei langem Eingriff.' },
  { id: 'wiederholung', label: 'unbeabsichtigte Wiederholung', share: 12, example: 'Doppelte Gabe, weil die erste nicht dokumentiert war.' },
  { id: 'weg', label: 'falscher Applikationsweg', share: 8, example: 'Intrathekale statt intravenöser Gabe; die gefährlichste Form, oft tödlich.' },
  { id: 'patient', label: 'falscher Patient oder Zeitpunkt', share: 10, example: 'Gabe an den Nachbarpatienten im Aufwachraum oder vor der Identitätsprüfung.' },
]

export interface SyringeLabel {
  id: string
  group: string
  colour: string
  /** Hex-Farbe nach ISO 26825 für die Darstellung. */
  hex: string
  examples: string
}

/** Farbcode der Spritzenetiketten nach ISO 26825. */
export const SYRINGE_LABELS: SyringeLabel[] = [
  { id: 'hypnotika', group: 'Hypnotika', colour: 'gelb', hex: '#f2c230', examples: 'Propofol, Thiopental, Etomidat, Midazolam' },
  { id: 'opioide', group: 'Opioide', colour: 'blau', hex: '#4a7fb5', examples: 'Fentanyl, Sufentanil, Remifentanil, Morphin' },
  { id: 'relaxanzien', group: 'Muskelrelaxanzien', colour: 'rot', hex: '#c0392b', examples: 'Rocuronium, Succinylcholin, Atracurium' },
  { id: 'antagonisten', group: 'Relaxansantagonisten', colour: 'rot gestreift', hex: '#e08a80', examples: 'Neostigmin, Sugammadex' },
  { id: 'vasopressoren', group: 'Vasopressoren', colour: 'violett', hex: '#8e6bb5', examples: 'Noradrenalin, Phenylephrin, Adrenalin' },
  { id: 'lokalanaesthetika', group: 'Lokalanästhetika', colour: 'grau', hex: '#9aa5ad', examples: 'Lidocain, Ropivacain, Bupivacain' },
  { id: 'anticholinergika', group: 'Anticholinergika', colour: 'grün', hex: '#4b8f5a', examples: 'Atropin, Glykopyrronium' },
]

export interface ErrorBarrier {
  id: string
  label: string
  /** Anteil der Fehler, die diese Schranke abfängt, 0 bis 1. */
  caught: number
  note: string
}

/** Die Schranken, die zwischen Verordnung und Gabe eingezogen werden können. */
export const ERROR_BARRIERS: ErrorBarrier[] = [
  { id: 'etikett', label: 'genormte Etiketten', caught: 0.3, note: 'Farbcode nach ISO 26825 mit Name und Konzentration in Druckschrift, nicht handgeschrieben.' },
  { id: 'fertigspritze', label: 'Fertigspritzen', caught: 0.4, note: 'Industriell gefüllt und beschriftet; beseitigt den Aufzieh- und Verdünnungsschritt.' },
  { id: 'doppelkontrolle', label: 'Doppelkontrolle', caught: 0.35, note: 'Zweite Person liest Ampulle und Etikett vor der Gabe laut mit; wirksam vor allem bei Hochrisikosubstanzen.' },
  { id: 'barcode', label: 'Barcode vor der Gabe', caught: 0.5, note: 'Scannen der Ampulle mit akustischer Rückmeldung; senkt Substanz- und Dosisfehler am stärksten.' },
  { id: 'trennung', label: 'räumliche Trennung', caught: 0.25, note: 'Hochrisikosubstanzen und Infusionen für den rückenmarknahen Weg getrennt lagern und nur mit eigenen Ansätzen verwenden.' },
]

/**
 * Restrisiko nach dem Käsescheibenmodell: Jede Schranke fängt einen Anteil
 * der Fehler ab, die Lücken multiplizieren sich.
 */
export function residualErrorRisk(baseline: number, selected: string[]): number {
  let risk = baseline
  for (const id of selected) {
    const b = ERROR_BARRIERS.find((x) => x.id === id)
    if (b) risk *= 1 - b.caught
  }
  return risk
}

/* --------------------------------------------------------------------------
 * Zahn- und Weichteilschäden
 * ------------------------------------------------------------------------ */

export interface DentalRiskFactor {
  id: string
  label: string
  points: number
  group: 'gebiss' | 'atemweg' | 'vorgehen'
}

/** Risikofaktoren für einen Zahnschaden bei der Atemwegssicherung. */
export const DENTAL_RISK_FACTORS: DentalRiskFactor[] = [
  { id: 'parodontitis', label: 'Parodontitis mit Lockerung', points: 3, group: 'gebiss' },
  { id: 'krone', label: 'Krone, Brücke oder Implantat vorn', points: 2, group: 'gebiss' },
  { id: 'wurzelbehandlung', label: 'wurzelbehandelter Frontzahn', points: 2, group: 'gebiss' },
  { id: 'einzelzahn', label: 'einzelstehende Frontzähne', points: 2, group: 'gebiss' },
  { id: 'kariös', label: 'kariöse oder abgebrochene Zähne', points: 1, group: 'gebiss' },
  { id: 'mallampati', label: 'Mallampati III oder IV', points: 2, group: 'atemweg' },
  { id: 'mundoeffnung', label: 'Mundöffnung unter 3 cm', points: 2, group: 'atemweg' },
  { id: 'overbite', label: 'vorstehende Oberkieferfront', points: 1, group: 'atemweg' },
  { id: 'halsbeweglichkeit', label: 'eingeschränkte Halsbeweglichkeit', points: 1, group: 'atemweg' },
  { id: 'notfall', label: 'Notfall oder Blitzeinleitung', points: 2, group: 'vorgehen' },
  { id: 'unerfahren', label: 'unerfahrener Untersucher', points: 2, group: 'vorgehen' },
  { id: 'mehrfach', label: 'mehrfache Intubationsversuche', points: 3, group: 'vorgehen' },
]

export interface DentalRisk {
  points: number
  band: 'niedrig' | 'erhöht' | 'hoch'
  advice: string
}

/** Einschätzung des Zahnschadenrisikos aus den gewählten Faktoren. */
export function dentalRisk(selected: string[]): DentalRisk {
  const points = DENTAL_RISK_FACTORS.filter((f) => selected.includes(f.id)).reduce((s, f) => s + f.points, 0)
  if (points >= 7) {
    return {
      points,
      band: 'hoch',
      advice: 'Befund und Aufklärung dokumentieren, Zahnschutz verwenden, Videolaryngoskop als erstes Mittel, erfahrene Hand, Larynxmaske erwägen.',
    }
  }
  if (points >= 4) {
    return { points, band: 'erhöht', advice: 'Befund dokumentieren, gezielt aufklären, Zahnschutz bereithalten, Hebelwirkung am Oberkiefer vermeiden.' }
  }
  return { points, band: 'niedrig', advice: 'Übliche Sorgfalt: Laryngoskop nicht abstützen, Zahnstatus im Protokoll vermerken.' }
}

/** Was nach einem Zahnschaden zu tun ist. */
export const DENTAL_STEPS = [
  { t: 'Zahn oder Fragment suchen', d: 'Mund, Rachen und Tubus absuchen; fehlt das Stück, Röntgen von Thorax und Hals, weil Aspiration und Verschlucken möglich sind.' },
  { t: 'Aspiration ausschließen', d: 'Bei Verdacht Bronchoskopie noch in Narkose; ein aspiriertes Fragment muss entfernt werden.' },
  { t: 'Zahn aufbewahren', d: 'Vollständig avulsierter Zahn in Zahnrettungsbox, Milch oder steriler Kochsalzlösung; eine Replantation ist binnen Stunden möglich.' },
  { t: 'Zahnärztliche Vorstellung', d: 'Noch am selben Tag veranlassen und im Protokoll festhalten.' },
  { t: 'Offen informieren', d: 'Den Patienten im Aufwachraum informieren, den Vorgang dokumentieren und dem Haftpflichtversicherer melden.' },
]
