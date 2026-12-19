/**
 * Rechenkern der Abbildungen zu Narkosetiefe und EEG.
 *
 * Alle Funktionen sind rein und deterministisch, damit die Abbildungen
 * reproduzierbar bleiben und sich testen lassen. Die EEG-Kurven sind
 * synthetisch: sie setzen die bekannten Bandamplituden eines Zustands zu
 * einem Signal zusammen und sind ein Lehrmodell, keine Patientenaufnahme.
 */

/* ------------------------------------------------------------------ */
/* Dosis-Wirkungs-Beziehungen                                          */
/* ------------------------------------------------------------------ */

/**
 * Hill-Gleichung für die Wahrscheinlichkeit einer Wirkung.
 * p = d^gamma / (d50^gamma + d^gamma)
 */
export function hill(dose: number, d50: number, gamma = 6): number {
  if (dose <= 0) return 0
  if (d50 <= 0) return 1
  const a = dose ** gamma
  return a / (d50 ** gamma + a)
}

export interface DepthEndpoint {
  id: string
  label: string
  /** MAC-Vielfaches, bei dem die Hälfte der Patienten den Endpunkt erreicht. */
  mac50: number
  /** Steilheit der Kurve. */
  gamma: number
  short: string
}

/**
 * Endpunkte der Narkosetiefe als MAC-Vielfache eines volatilen Anästhetikums
 * ohne Opioid. Die Werte sind die klinisch tradierten MAC-Abgeleiteten.
 */
export const DEPTH_ENDPOINTS: DepthEndpoint[] = [
  { id: 'awake', label: 'Bewusstseinsverlust (MAC-awake)', mac50: 0.34, gamma: 9, short: 'keine Reaktion auf Ansprache' },
  { id: 'immobility', label: 'Immobilität bei Hautschnitt (MAC)', mac50: 1, gamma: 8, short: 'keine Bewegung auf den Schnitt' },
  { id: 'bar', label: 'Blockade der vegetativen Reaktion (MAC-BAR)', mac50: 1.5, gamma: 7, short: 'kein Blutdruck- und Frequenzanstieg' },
  { id: 'suppression', label: 'Burst Suppression im EEG', mac50: 1.8, gamma: 5, short: 'Phasen elektrischer Stille' },
]

/* ------------------------------------------------------------------ */
/* Frequenzbänder und Zustandssignaturen                              */
/* ------------------------------------------------------------------ */

export type BandId = 'slow' | 'delta' | 'theta' | 'alpha' | 'beta' | 'gamma'

export interface Band {
  id: BandId
  name: string
  from: number
  to: number
}

/** Bandgrenzen nach der in der Anästhesie gebräuchlichen Einteilung. */
export const BANDS: Band[] = [
  { id: 'slow', name: 'Slow', from: 0.1, to: 1 },
  { id: 'delta', name: 'Delta', from: 1, to: 4 },
  { id: 'theta', name: 'Theta', from: 4, to: 8 },
  { id: 'alpha', name: 'Alpha', from: 8, to: 12 },
  { id: 'beta', name: 'Beta', from: 13, to: 25 },
  { id: 'gamma', name: 'Gamma', from: 25, to: 45 },
]

export type BandAmplitudes = Record<BandId, number>

export interface EegState {
  id: string
  label: string
  /** Typische Amplituden je Band in Mikrovolt (frontale Ableitung). */
  bands: BandAmplitudes
  /** Kennzeichnet Zustände mit intermittierenden Spindeln statt Dauer-Alpha. */
  spindles?: boolean
  note: string
}

const amp = (slow: number, delta: number, theta: number, alpha: number, beta: number, gamma: number): BandAmplitudes => ({
  slow,
  delta,
  theta,
  alpha,
  beta,
  gamma,
})

/** Zustände für die Gegenüberstellung von Rohsignal und Spektrum. */
export const EEG_STATES: EegState[] = [
  {
    id: 'wach',
    label: 'wach, Augen geschlossen',
    bands: amp(4, 5, 4, 8, 7, 4),
    note: 'niedrige Amplitude, Anteil im Beta- und Gammaband, okzipital betontes Alpha',
  },
  {
    id: 'sedierung',
    label: 'Propofol-Sedierung',
    bands: amp(22, 18, 6, 8, 16, 5),
    note: 'frontale Beta-Gamma-Aktivität über langsamen Wellen, Patient erweckbar',
  },
  {
    id: 'narkose',
    label: 'Propofol-Narkose',
    bands: amp(55, 42, 9, 30, 4, 2),
    note: 'Slow-Delta mit kohärentem frontalem Alpha, die Signatur der chirurgischen Narkose',
  },
  {
    id: 'tief',
    label: 'tiefe Narkose oder hohes Alter',
    bands: amp(45, 30, 10, 5, 2, 1),
    note: 'Slow-Delta ohne Alpha, Leistung insgesamt niedriger',
  },
]

/** Anästhetika-Signaturen für das synthetische Spektrogramm. */
export const AGENT_STATES: EegState[] = [
  {
    id: 'propofol',
    label: 'Propofol',
    bands: amp(55, 42, 9, 30, 4, 2),
    note: 'Slow-Delta und kohärentes frontales Alpha; GABA-A-vermittelt',
  },
  {
    id: 'sevo-sub',
    label: 'Sevofluran < 1 MAC',
    bands: amp(50, 40, 14, 28, 4, 2),
    note: 'dem Propofolmuster sehr ähnlich, nur mit etwas Theta',
  },
  {
    id: 'sevo-mac',
    label: 'Sevofluran ≥ 1 MAC',
    bands: amp(48, 42, 34, 30, 4, 2),
    note: 'Theta füllt die Lücke zwischen Delta und Alpha: gleichmäßige Leistung bis 12 Hz',
  },
  {
    id: 'ketamin',
    label: 'Ketamin',
    bands: amp(20, 14, 6, 6, 18, 14),
    note: 'schnelle Beta-Gamma-Oszillationen; NMDA-Blockade an inhibitorischen Interneuronen',
  },
  {
    id: 'dexmedetomidin',
    label: 'Dexmedetomidin',
    bands: amp(50, 32, 8, 18, 5, 2),
    spindles: true,
    note: 'Slow-Delta mit intermittierenden Spindeln, wie im NREM-Schlafstadium II',
  },
  {
    id: 'lachgas',
    label: 'Lachgas, hoher Anteil',
    bands: amp(12, 8, 4, 5, 15, 12),
    note: 'nach dem Umschalten kurz hohe Slow-Delta-Wellen, danach Beta-Gamma',
  },
]

/* ------------------------------------------------------------------ */
/* Synthetisches EEG                                                   */
/* ------------------------------------------------------------------ */

/** Deterministischer Zufallsgenerator (mulberry32), damit Abbildungen stabil bleiben. */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Je schmaler das Band, desto weniger Teilschwingungen — so entsteht ein erkennbarer Gipfel. */
export function componentsFor(band: Band): number {
  return Math.max(3, Math.min(12, Math.round(band.to - band.from)))
}

/**
 * Setzt eine EEG-Kurve aus den Bandamplituden zusammen: je Band mehrere
 * Sinusanteile mit zufälliger Frequenz und Phase, skaliert auf die
 * angegebene Amplitude. Rückgabe in Mikrovolt.
 */
export function synthEeg(state: EegState, seconds: number, fs = 100, seed = 1, noise?: number): number[] {
  const rand = rng(seed)
  // Der breitbandige Untergrund wächst mit der schnellen Aktivität des Zustands
  const floor = noise ?? 0.25 * (state.bands.beta + state.bands.gamma) + 0.2
  const parts: { f: number; a: number; phi: number; band: BandId }[] = []
  // Breitbandiger Untergrund mit 1/f-Charakteristik, wie ihn jedes echte EEG zeigt
  for (let f = 1; f <= 45; f++) parts.push({ f, a: floor / Math.sqrt(f), phi: rand() * 2 * Math.PI, band: 'slow' })
  for (const band of BANDS) {
    const target = state.bands[band.id]
    if (target <= 0) continue
    const n = componentsFor(band)
    const a = target / n
    for (let i = 0; i < n; i++) {
      parts.push({ f: band.from + rand() * (band.to - band.from), a, phi: rand() * 2 * Math.PI, band: band.id })
    }
  }
  const n = Math.round(seconds * fs)
  const out = new Array<number>(n)
  for (let i = 0; i < n; i++) {
    const t = i / fs
    let v = 0
    for (const p of parts) {
      // Spindeln: Alpha und Beta nur in kurzen Schüben
      const gate = state.spindles && (p.band === 'alpha' || p.band === 'beta') ? spindleGate(t) : 1
      v += gate * p.a * Math.sin(2 * Math.PI * p.f * t + p.phi)
    }
    out[i] = v
  }
  return out
}

/** Schüttet Spindeln im Abstand von etwa 6 s für je 1,5 s aus. */
export function spindleGate(t: number, period = 6, length = 1.5): number {
  const q = ((t % period) + period) % period
  if (q > length) return 0
  return Math.sin((Math.PI * q) / length)
}

/**
 * Leistungsspektrum einer Kurve über ganzzahlige Frequenzen bis maxHz,
 * als Dezibel (10 · log₁₀ der Leistung). Direkte diskrete Fouriertransformation,
 * ausreichend für kurze Lehrbeispiele.
 */
export function powerSpectrum(samples: number[], fs = 100, maxHz = 40): { f: number; db: number }[] {
  const n = samples.length
  const out: { f: number; db: number }[] = []
  for (let f = 1; f <= maxHz; f++) {
    let re = 0
    let im = 0
    for (let i = 0; i < n; i++) {
      const w = (2 * Math.PI * f * i) / fs
      re += samples[i] * Math.cos(w)
      im -= samples[i] * Math.sin(w)
    }
    const power = ((re * re + im * im) * 2) / (n * n)
    out.push({ f, db: 10 * Math.log10(Math.max(power, 1e-6)) })
  }
  return out
}

/**
 * Glatte Leistungsdichte eines Zustands bei einer Frequenz, in Dezibel.
 * Für das Spektrogramm, das keine Fouriertransformation je Spalte braucht.
 */
export function spectralDensity(state: EegState, f: number): number {
  let power = 0
  for (const band of BANDS) {
    const a = state.bands[band.id]
    if (a <= 0) continue
    const mid = (band.from + band.to) / 2
    const width = (band.to - band.from) / 2 + 0.6
    power += a * a * Math.exp(-(((f - mid) / width) ** 2))
  }
  return 10 * Math.log10(Math.max(power, 1e-3))
}

/**
 * Gewicht des Anästhetikums im Verlauf des Beispielfalls über zwölf Minuten:
 * wach, Einleitung, Erhaltung, Ausleitung.
 */
export function courseWeight(min: number): number {
  if (min < 2) return 0
  if (min < 3) return min - 2
  if (min < 9.5) return 1
  if (min < 11) return (11 - min) / 1.5
  return 0
}

/* ------------------------------------------------------------------ */
/* Farbskala des Spektrogramms                                         */
/* ------------------------------------------------------------------ */

/**
 * Farbskala der Dichtespektren, wie sie die Monitore verwenden: von Blau
 * über Cyan und Grün nach Gelb und Rot. Entspricht der klassischen
 * Jet-Skala. `t` läuft von 0 (wenig Leistung) bis 1 (viel Leistung).
 */
export function jetRgb(t: number): [number, number, number] {
  const x = Math.min(Math.max(t, 0), 1)
  const ramp = (c: number) => Math.round(255 * Math.min(Math.max(1.5 - Math.abs(4 * x - c), 0), 1))
  return [ramp(3), ramp(2), ramp(1)]
}

/** Dieselbe Skala als CSS-Farbe. */
export function jetColor(t: number): string {
  const [r, g, b] = jetRgb(t)
  return `rgb(${r} ${g} ${b})`
}

/** Normiert einen Dezibelwert auf 0 bis 1 für die Farbskala. */
export function dbToUnit(db: number, low: number, high: number): number {
  if (high <= low) return 0
  return Math.min(Math.max((db - low) / (high - low), 0), 1)
}

/* ------------------------------------------------------------------ */
/* Burst Suppression                                                   */
/* ------------------------------------------------------------------ */

/**
 * Burst-Suppression-Kurve: Bursts im Muster des Ausgangszustands,
 * dazwischen Phasen elektrischer Stille. `ratio` ist der angestrebte
 * Suppressionsanteil (0 bis 1).
 */
export function burstSuppressionTrace(state: EegState, ratio: number, seconds: number, fs = 100, seed = 7, period = 4): number[] {
  const r = Math.min(Math.max(ratio, 0), 0.98)
  const base = synthEeg(state, seconds, fs, seed)
  const n = base.length
  const out = new Array<number>(n)
  for (let i = 0; i < n; i++) {
    const t = i / fs
    const q = (t % period) / period
    // Erst der Burst, dann die Suppression; Übergänge weich über 0,1 s
    const edge = 0.1 / period
    let gate = 1
    if (q > 1 - r) gate = 0
    else if (q > 1 - r - edge) gate = (1 - r - q) / edge
    out[i] = gate * base[i]
  }
  return out
}

/**
 * Suppressionsanteil einer Kurve: Anteil der Fenster, in denen die
 * Spitze-zu-Spitze-Amplitude unter der Schwelle bleibt.
 */
export function suppressionRatio(samples: number[], fs = 100, thresholdUv = 5, windowS = 0.5): number {
  const w = Math.max(1, Math.round(windowS * fs))
  let windows = 0
  let suppressed = 0
  for (let i = 0; i + w <= samples.length; i += w) {
    let lo = Number.POSITIVE_INFINITY
    let hi = Number.NEGATIVE_INFINITY
    for (let j = i; j < i + w; j++) {
      if (samples[j] < lo) lo = samples[j]
      if (samples[j] > hi) hi = samples[j]
    }
    windows++
    if (hi - lo < 2 * thresholdUv) suppressed++
  }
  return windows ? suppressed / windows : 0
}

/**
 * Schematisches Stoffwechselmodell der Burst Suppression: solange das
 * Angebot an Energie den Bedarf der Hintergrundaktivität deckt, gibt es
 * keine Suppression; darunter wächst der suppressierte Anteil.
 * `supply` ist der gedeckte Anteil des Bedarfs (0 bis 1).
 */
export function suppressionFromSupply(supply: number, onset = 0.6): number {
  if (supply >= onset) return 0
  if (supply <= 0) return 1
  return (onset - supply) / onset
}

/* ------------------------------------------------------------------ */
/* Index-Monitore                                                      */
/* ------------------------------------------------------------------ */

export interface IndexCase {
  id: string
  label: string
  /** Angezeigter Indexwert zwischen 0 und 100. */
  index: number
  /** Der tatsächliche Zustand des Gehirns. */
  state: string
  /** Wohin der Index führt, wenn man ihm folgt. */
  risk: string
}

/** Zielbereich der gängigen Indexmonitore für die Allgemeinanästhesie. */
export const INDEX_TARGET = { low: 40, high: 60 }

/**
 * Situationen, in denen der Indexwert und der wirkliche Zustand auseinanderfallen.
 */
export const INDEX_CASES: IndexCase[] = [
  {
    id: 'propofol',
    label: 'Propofol, chirurgische Narkose',
    index: 45,
    state: 'bewusstlos, Slow-Delta mit frontalem Alpha',
    risk: 'Index und Zustand passen zusammen; hier ist der Monitor brauchbar',
  },
  {
    id: 'ketamin',
    label: 'Propofol plus Ketamin',
    index: 72,
    state: 'bewusstlos, aber Beta-Gamma-Oszillationen',
    risk: 'der hohe Wert verleitet zur Überdosierung des Hypnotikums',
  },
  {
    id: 'lachgas',
    label: 'Volatil plus Lachgas 70 %',
    index: 68,
    state: 'bewusstlos, Beta-Gamma durch Lachgas',
    risk: 'wie bei Ketamin: der Index steigt, ohne dass die Narkose flacher wird',
  },
  {
    id: 'dexmedetomidin',
    label: 'Dexmedetomidin-Sedierung',
    index: 38,
    state: 'sediert, aber auf Ansprache erweckbar',
    risk: 'der tiefe Wert lässt an eine Narkose glauben, die nicht besteht',
  },
  {
    id: 'emg',
    label: 'Muskelaktivität, kein Relaxans',
    index: 70,
    state: 'ausreichend tiefe Narkose, Artefakt im Beta-Band',
    risk: 'Artefakt wird als Wachheit gelesen und mit Hypnotikum behandelt',
  },
  {
    id: 'relaxans',
    label: 'nach Gabe eines Relaxans',
    index: 42,
    state: 'unverändert, nur ohne Muskelartefakt',
    risk: 'der Abfall des Index bedeutet keine tiefere Narkose',
  },
  {
    id: 'alt',
    label: '85-jährige Patientin, gleiche Dosis',
    index: 32,
    state: 'zu tief, Slow-Delta ohne Alpha, Burst Suppression droht',
    risk: 'das Alter senkt die Alpha-Leistung; der niedrige Wert erklärt sich daraus, nicht aus der Dosis',
  },
  {
    id: 'hypothermie',
    label: 'Hypothermie 32 °C',
    index: 30,
    state: 'Leistungsabfall durch gesenkten Stoffwechsel',
    risk: 'der Index misst hier Temperatur, nicht Hypnose',
  },
]

/* ------------------------------------------------------------------ */
/* Alter und Alpha-Leistung                                            */
/* ------------------------------------------------------------------ */

/**
 * Relative Leistung des frontalen Alphabandes unter GABAerger Narkose
 * über das Leben, auf das Maximum im Schulkindalter bezogen (0 bis 1).
 * Schematisch nach den beschriebenen Altersverläufen.
 */
export function alphaPowerForAge(years: number): number {
  const onset = 0.4
  const peak = 7
  if (years <= onset) return 0
  if (years < peak) return ((years - onset) / (peak - onset)) ** 0.6
  return Math.max(0.05, 1 - 0.0105 * (years - peak))
}

/* ------------------------------------------------------------------ */
/* Awareness                                                           */
/* ------------------------------------------------------------------ */

export interface AwarenessRate {
  id: string
  label: string
  /** Ein Fall auf so viele Narkosen. */
  oneIn: number
  note: string
}

/** Gemeldete Awareness nach dem fünften nationalen Audit (NAP5). */
export const AWARENESS_RATES: AwarenessRate[] = [
  { id: 'gesamt', label: 'alle Allgemeinanästhesien', oneIn: 19600, note: 'nur spontan gemeldete Fälle' },
  { id: 'nmba', label: 'mit Muskelrelaxans', oneIn: 8200, note: 'Warnzeichen Bewegung fehlt' },
  { id: 'ohne', label: 'ohne Muskelrelaxans', oneIn: 135900, note: 'Bewegung bleibt erhalten' },
  { id: 'sectio', label: 'Sectio caesarea', oneIn: 670, note: 'niedrige Dosis, RSI, Relaxans' },
]

/** Erwartete Zahl gemeldeter Fälle bei einer Zahl von Narkosen. */
export function expectedCases(anaesthetics: number, oneIn: number): number {
  if (oneIn <= 0) return 0
  return anaesthetics / oneIn
}

/* ---------------------------------------------------------------------------
 * Messung der Nozizeption
 * ------------------------------------------------------------------------ */

export interface NociceptionMonitor {
  id: string
  label: string
  signal: string
  range: string
  /** Was den Wert außerhalb der Nozizeption verändert. */
  stoerung: string
}

export const NOCICEPTION_MONITORS: NociceptionMonitor[] = [
  {
    id: 'pupille',
    label: 'Pupillometrie',
    signal: 'Dilatationsreflex der Pupille auf einen standardisierten Reiz',
    range: 'Zunahme des Durchmessers in Prozent',
    stoerung: 'Opioide verengen die Pupille, Anticholinergika und Katecholamine erweitern sie',
  },
  {
    id: 'ani',
    label: 'Analgesia Nociception Index',
    signal: 'respiratorische Schwankung der Herzfrequenz als Maß des Parasympathikotonus',
    range: '0 bis 100, Ziel 50 bis 70',
    stoerung: 'Vorhofflimmern, Schrittmacher, Atropin, Betablocker',
  },
  {
    id: 'spi',
    label: 'Surgical Pleth Index',
    signal: 'Pulswelle und Herzfrequenz aus der Plethysmographie',
    range: '0 bis 100, Ziel 20 bis 50',
    stoerung: 'Vasopressoren, Hypovolämie, Kälte, Lagerung der Hand',
  },
  {
    id: 'nol',
    label: 'Nociception Level Index',
    signal: 'mehrere Größen zusammengefasst: Pulswelle, Hautleitwert, Temperatur, Bewegung',
    range: '0 bis 100, Ziel unter 25',
    stoerung: 'Vasopressoren und Störungen einzelner Eingangsgrößen',
  },
]

/**
 * Vereinfachte Antwort eines Nozizeptionsindex auf einen chirurgischen Reiz,
 * abhängig von der Opioidwirkung. Der Index steigt mit der Reizstärke und
 * fällt mit der Opioidkonzentration; die Kurve ist sigmoid.
 */
export function nociceptionIndex(stimulus: number, opioidEffect: number) {
  const balance = stimulus - opioidEffect
  return 100 / (1 + Math.exp(-4 * balance))
}

/** Grenzen, zwischen denen ein Nozizeptionsindex als ausgeglichen gilt. */
export const NOCICEPTION_TARGET = { low: 20, high: 50 }
