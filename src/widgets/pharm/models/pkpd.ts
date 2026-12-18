/**
 * Pharmakokinetische und pharmakodynamische Grundmodelle.
 *
 * Alle Funktionen sind rein und durch Tests gegen bekannte Werte abgesichert
 * (src/__tests__/pharm-pkpd.test.ts). Die Parameter der Beispielsubstanzen
 * stammen aus publizierten Populationsmodellen und gelten für eine
 * erwachsene Person von 70 kg; sie dienen der Veranschaulichung.
 */

export const LN2 = Math.log(2)

/** Halbwertszeit aus Verteilungsvolumen und Clearance: t½ = ln2 · V / Cl. */
export const halfLife = (volume: number, clearance: number) => (LN2 * volume) / clearance

/**
 * Bateman-Funktion: Konzentration nach extravasaler Gabe mit Resorption erster Ordnung
 * in ein Ein-Kompartiment-Modell.
 * @param dose Dosis (mg), f Bioverfügbarkeit 0–1, v Verteilungsvolumen (l), ka/ke in 1/h, t in h
 */
export function bateman(dose: number, f: number, v: number, ka: number, ke: number, t: number) {
  if (t <= 0) return 0
  if (Math.abs(ka - ke) < 1e-9) return ((f * dose) / v) * ka * t * Math.exp(-ke * t)
  return ((f * dose * ka) / (v * (ka - ke))) * (Math.exp(-ke * t) - Math.exp(-ka * t))
}

/** Zeitpunkt des Konzentrationsmaximums der Bateman-Funktion. */
export const batemanTmax = (ka: number, ke: number) => (Math.abs(ka - ke) < 1e-9 ? 1 / ka : Math.log(ka / ke) / (ka - ke))

/**
 * Henderson-Hasselbalch: ungeladener (diffusionsfähiger) Anteil eines Pharmakons.
 * Basen liegen unterhalb ihres pKa überwiegend protoniert (geladen) vor, Säuren oberhalb
 * ihres pKa überwiegend deprotoniert (geladen).
 */
export function unionisedFraction(pKa: number, pH: number, kind: 'base' | 'acid') {
  return kind === 'base' ? 1 / (1 + 10 ** (pKa - pH)) : 1 / (1 + 10 ** (pH - pKa))
}

/**
 * Ionenfalle: Verhältnis der Gesamtkonzentrationen zweier Kompartimente im Gleichgewicht,
 * wenn nur die ungeladene Form die Membran passiert (z. B. fetal/maternal).
 */
export function ionTrapRatio(pKa: number, pHa: number, pHb: number, kind: 'base' | 'acid') {
  return unionisedFraction(pKa, pHa, kind) / unionisedFraction(pKa, pHb, kind)
}

/**
 * Hepatische Clearance nach dem Well-stirred-Modell.
 * @param q Leberblutfluss (l/min), fu freie Fraktion, clint intrinsische Clearance (l/min)
 */
export const hepaticClearance = (q: number, fu: number, clint: number) => (q * fu * clint) / (q + fu * clint)

/** Hepatische Extraktionsrate E = Cl / Q. */
export const extractionRatio = (q: number, fu: number, clint: number) => hepaticClearance(q, fu, clint) / q

/** Drei-Kompartiment-Modell, Mikrokonstanten in 1/min, V1 in l. */
export interface ThreeComp {
  name: string
  v1: number
  k10: number
  k12: number
  k21: number
  k13: number
  k31: number
  /** Gleichgewichtskonstante zwischen Plasma und Effektkompartiment (1/min). */
  ke0: number
  /** Konzentrationseinheit für die Darstellung. */
  unit: string
}

/** Beispielsubstanzen (70 kg, 40 Jahre). Quellen: Marsh 1991, Scott/Stanski 1987 (Fentanyl), Gepts 1995 (Sufentanil), Minto 1997 (Remifentanil); ke0 für Propofol nach Struys 2000, für Sufentanil gerundet. */
export const DRUGS: Record<'propofol' | 'fentanyl' | 'sufentanil' | 'remifentanil', ThreeComp> = {
  propofol: { name: 'Propofol', v1: 0.228 * 70, k10: 0.119, k12: 0.112, k21: 0.055, k13: 0.0419, k31: 0.0033, ke0: 1.21, unit: 'µg/ml' },
  fentanyl: { name: 'Fentanyl', v1: 12.7, k10: 0.0827, k12: 0.471, k21: 0.102, k13: 0.225, k31: 0.006, ke0: 0.147, unit: 'ng/ml' },
  sufentanil: { name: 'Sufentanil', v1: 14.3, k10: 0.0645, k12: 0.1086, k21: 0.0245, k13: 0.0229, k31: 0.0013, ke0: 0.17, unit: 'ng/ml' },
  remifentanil: { name: 'Remifentanil', v1: 5.1, k10: 0.51, k12: 0.402, k21: 0.209, k13: 0.0149, k31: 0.014, ke0: 0.595, unit: 'ng/ml' },
}

/** Zustand: Mengen in den drei Kompartimenten und Konzentration im Effektkompartiment. */
export interface State {
  a1: number
  a2: number
  a3: number
  ce: number
}

export const emptyState = (): State => ({ a1: 0, a2: 0, a3: 0, ce: 0 })

/**
 * Einen Zeitschritt dt (min) mit Infusionsrate rate (Menge/min) integrieren.
 * Runge-Kutta 4. Ordnung, damit auch schnelle Substanzen wie Remifentanil stabil bleiben.
 */
export function step(d: ThreeComp, s: State, rate: number, dt: number): State {
  const f = (x: State): State => ({
    a1: rate - (d.k10 + d.k12 + d.k13) * x.a1 + d.k21 * x.a2 + d.k31 * x.a3,
    a2: d.k12 * x.a1 - d.k21 * x.a2,
    a3: d.k13 * x.a1 - d.k31 * x.a3,
    ce: d.ke0 * (x.a1 / d.v1 - x.ce),
  })
  const add = (x: State, k: State, h: number): State => ({ a1: x.a1 + h * k.a1, a2: x.a2 + h * k.a2, a3: x.a3 + h * k.a3, ce: x.ce + h * k.ce })
  const k1 = f(s)
  const k2 = f(add(s, k1, dt / 2))
  const k3 = f(add(s, k2, dt / 2))
  const k4 = f(add(s, k3, dt))
  return {
    a1: s.a1 + (dt / 6) * (k1.a1 + 2 * k2.a1 + 2 * k3.a1 + k4.a1),
    a2: s.a2 + (dt / 6) * (k1.a2 + 2 * k2.a2 + 2 * k3.a2 + k4.a2),
    a3: s.a3 + (dt / 6) * (k1.a3 + 2 * k2.a3 + 2 * k3.a3 + k4.a3),
    ce: s.ce + (dt / 6) * (k1.ce + 2 * k2.ce + 2 * k3.ce + k4.ce),
  }
}

export interface SimPoint {
  t: number
  cp: number
  ce: number
}

/**
 * Bolus zum Zeitpunkt 0, danach konstante Infusion bis infusionEnd, dann Ausleitung.
 * @param bolus Menge, rate Menge/min, duration Gesamtdauer der Simulation (min)
 */
export function simulate(d: ThreeComp, bolus: number, rate: number, infusionEnd: number, duration: number, dt = 0.1): SimPoint[] {
  let s: State = { ...emptyState(), a1: bolus }
  const out: SimPoint[] = [{ t: 0, cp: s.a1 / d.v1, ce: 0 }]
  const n = Math.round(duration / dt)
  for (let i = 1; i <= n; i++) {
    const t = i * dt
    s = step(d, s, t - dt < infusionEnd ? rate : 0, dt)
    out.push({ t, cp: s.a1 / d.v1, ce: s.ce })
  }
  return out
}

/**
 * Kontextsensitive Halbwertszeit: Zeit bis zum Abfall der Plasmakonzentration um 50 %
 * nach einer Infusion der Dauer `duration` (min), die die Plasmakonzentration konstant hielt
 * (Infusion nach dem BET-Prinzip). Die Konzentrationshöhe kürzt sich bei linearer Kinetik heraus.
 */
export function contextSensitiveHalfTime(d: ThreeComp, duration: number, fraction = 0.5, dt = 0.05): number {
  // Konstante Plasmakonzentration 1: A1 fest auf V1, periphere Kompartimente füllen sich.
  const a1 = d.v1
  let a2 = 0
  let a3 = 0
  const n = Math.round(duration / dt)
  for (let i = 0; i < n; i++) {
    // exakte Lösung für die peripheren Kompartimente bei konstantem A1 über dt
    a2 = (d.k12 / d.k21) * a1 + (a2 - (d.k12 / d.k21) * a1) * Math.exp(-d.k21 * dt)
    a3 = (d.k13 / d.k31) * a1 + (a3 - (d.k13 / d.k31) * a1) * Math.exp(-d.k31 * dt)
  }
  let s: State = { a1, a2, a3, ce: 1 }
  let t = 0
  const target = fraction * 1
  while (s.a1 / d.v1 > target && t < 2000) {
    s = step(d, s, 0, dt)
    t += dt
  }
  return t
}

/** Zeit bis zum Maximum der Effektkompartimentkonzentration nach einem Bolus (min). */
export function timeToPeakEffect(d: ThreeComp, dt = 0.02): number {
  let s: State = { ...emptyState(), a1: 1 }
  let t = 0
  for (;;) {
    const next = step(d, s, 0, dt)
    if (next.ce < s.ce) return t
    s = next
    t += dt
    if (t > 60) return t
  }
}

/**
 * Sigmoides Emax-Modell (Hill-Gleichung). Ein kompetitiver Antagonist verschiebt die
 * EC50 um den Faktor (1 + [B]/KB), ein nichtkompetitiver senkt das erreichbare Maximum.
 */
export function hill(c: number, ec50: number, gamma: number, emax = 1) {
  if (c <= 0) return 0
  return (emax * c ** gamma) / (ec50 ** gamma + c ** gamma)
}

/** Dosisverhältnis nach Schild für einen kompetitiven Antagonisten. */
export const doseRatio = (antagonist: number, kb: number) => 1 + antagonist / kb

/**
 * Isobole für den halbmaximalen Effekt zweier Substanzen nach dem Modell von Greco:
 * a/A50 + b/B50 + α·(a/A50)·(b/B50) = 1. α > 0 Synergie, α = 0 Additivität, α < 0 Antagonismus.
 * Liefert zu einer normierten Konzentration a (0–1) die nötige normierte Konzentration b.
 */
export function isobole(aNorm: number, alpha: number) {
  // b · (1 + α·a) = 1 − a
  const denom = 1 + alpha * aNorm
  if (denom <= 0) return Infinity
  return Math.max(0, (1 - aNorm) / denom)
}

/** Therapeutischer Index LD50 / ED50. */
export const therapeuticIndex = (ld50: number, ed50: number) => ld50 / ed50

/**
 * Michaelis-Menten-Elimination: Eliminationsrate in Abhängigkeit von der Konzentration.
 * vmax in mg/h, km und c in mg/l. Unterhalb von km verhält sich die Rate annähernd
 * proportional zur Konzentration (erster Ordnung), oberhalb nähert sie sich vmax
 * (nullter Ordnung).
 */
export const mmRate = (c: number, vmax: number, km: number) => (c <= 0 ? 0 : (vmax * c) / (km + c))

/**
 * Scheinbare Clearance bei sättigbarer Elimination: Rate geteilt durch Konzentration.
 * Sie fällt mit steigender Konzentration, die Halbwertszeit wächst entsprechend.
 */
export const mmClearance = (c: number, vmax: number, km: number) => vmax / (km + c)

/**
 * Konzentration im Fließgleichgewicht bei sättigbarer Elimination. Aus
 * Dosisrate = vmax·C/(km+C) folgt C = km·R/(vmax − R). Erreicht die Dosisrate vmax,
 * gibt es kein Fließgleichgewicht mehr: die Konzentration steigt unbegrenzt.
 */
export function mmSteadyState(rate: number, vmax: number, km: number) {
  if (rate <= 0) return 0
  if (rate >= vmax) return Infinity
  return (km * rate) / (vmax - rate)
}

/**
 * Konzentrationsverlauf bei sättigbarer Elimination, numerisch integriert.
 * Liefert Wertepaare [Stunde, Konzentration].
 */
export function mmDecay(c0: number, vmax: number, km: number, volume: number, hours: number, dt = 0.02) {
  const pts: [number, number][] = []
  let c = c0
  for (let t = 0; t <= hours + 1e-9; t += dt) {
    pts.push([t, c])
    c = Math.max(0, c - (mmRate(c, vmax, km) / volume) * dt)
  }
  return pts
}

/** Body-Mass-Index aus Gewicht in kg und Körperhöhe in cm. */
export const bodyMassIndex = (weightKg: number, heightCm: number) => weightKg / (heightCm / 100) ** 2

/** Körpergewicht in kg, Körperhöhe in cm. */
export type Sex = 'm' | 'w'

/** Idealgewicht nach Devine: 50 bzw. 45,5 kg plus 0,9 kg je cm über 152,4 cm. */
export function idealBodyWeight(heightCm: number, sex: Sex) {
  const base = sex === 'm' ? 50 : 45.5
  return Math.max(0, base + 0.9 * (heightCm - 152.4))
}

/**
 * Fettfreie Masse nach Janmahasatian. Die Gleichung verwendet den Body-Mass-Index
 * und bleibt auch bei hohem Gewicht plausibel, anders als die älteren Formeln,
 * die bei schwerer Adipositas sinkende oder negative Werte liefern.
 */
export function leanBodyWeight(weightKg: number, heightCm: number, sex: Sex) {
  const bmi = bodyMassIndex(weightKg, heightCm)
  return sex === 'm' ? (9270 * weightKg) / (6680 + 216 * bmi) : (9270 * weightKg) / (8780 + 244 * bmi)
}

/** Angepasstes Körpergewicht: Idealgewicht plus ein Anteil des Übergewichts, meist 0,4. */
export function adjustedBodyWeight(weightKg: number, heightCm: number, sex: Sex, factor = 0.4) {
  const ibw = idealBodyWeight(heightCm, sex)
  return ibw + factor * Math.max(0, weightKg - ibw)
}


/** Körperoberfläche nach Mosteller in m². */
export const bodySurfaceArea = (weightKg: number, heightCm: number) => Math.sqrt((heightCm * weightKg) / 3600)

/* ---------------------------------------------------------------------------
 * Pharmakogenetik
 * ------------------------------------------------------------------------ */

export type Cyp2d6Phenotype = 'langsam' | 'intermediär' | 'normal' | 'ultraschnell'

export interface Cyp2d6Group {
  id: Cyp2d6Phenotype
  label: string
  /** Anteil in einer mitteleuropäischen Bevölkerung. */
  share: number
  /** Aktivität, bezogen auf den normalen Metabolisierer. */
  activity: number
  folge: string
}

export const CYP2D6_GROUPS: Cyp2d6Group[] = [
  { id: 'langsam', label: 'langsamer Metabolisierer', share: 0.07, activity: 0.05, folge: 'Codein und Tramadol wirken kaum; Analgesie fehlt' },
  { id: 'intermediär', label: 'intermediärer Metabolisierer', share: 0.12, activity: 0.5, folge: 'abgeschwächte Wirkung der Prodrugs' },
  { id: 'normal', label: 'normaler Metabolisierer', share: 0.76, activity: 1, folge: 'erwartete Wirkung' },
  { id: 'ultraschnell', label: 'ultraschneller Metabolisierer', share: 0.05, activity: 2.5, folge: 'hohe Morphinspiegel, Atemdepression möglich' },
]

/**
 * Aus Codein gebildetes Morphin in Milligramm. Normale Metabolisierer wandeln
 * etwa 10 % der Dosis über CYP2D6 um; die Aktivität skaliert diesen Anteil.
 */
export function morphineFromCodeine(doseMg: number, phenotype: Cyp2d6Phenotype) {
  const group = CYP2D6_GROUPS.find((g) => g.id === phenotype) ?? CYP2D6_GROUPS[2]
  return doseMg * 0.1 * group.activity
}

export interface PharmacogeneticVariant {
  id: string
  gen: string
  wirkung: string
  konsequenz: string
}

export const PHARMACOGENETIC_VARIANTS: PharmacogeneticVariant[] = [
  { id: 'cyp2d6', gen: 'CYP2D6', wirkung: 'Aktivierung von Codein und Tramadol zu den wirksamen Metaboliten', konsequenz: 'kein Codein bei Kindern und Stillenden; bei fehlender Wirkung an langsame Metabolisierer denken' },
  { id: 'bche', gen: 'BCHE (Butyrylcholinesterase)', wirkung: 'Abbau von Succinylcholin und Mivacurium', konsequenz: 'verlängerte Blockade über Stunden; Dibucainzahl sichert die Diagnose' },
  { id: 'ryr1', gen: 'RYR1 und CACNA1S', wirkung: 'Kalziumfreisetzung aus dem sarkoplasmatischen Retikulum', konsequenz: 'maligne Hyperthermie; triggerfreie Narkose, Testung der Familie' },
  { id: 'cyp2c19', gen: 'CYP2C19', wirkung: 'Aktivierung von Clopidogrel', konsequenz: 'bei langsamen Metabolisierern unzureichende Plättchenhemmung' },
  { id: 'porphyrie', gen: 'Enzyme der Hämsynthese', wirkung: 'akute hepatische Porphyrien', konsequenz: 'Barbiturate und Etomidat meiden, Propofol ist sicher' },
  { id: 'g6pd', gen: 'G6PD', wirkung: 'Schutz der Erythrozyten vor oxidativem Stress', konsequenz: 'Hämolyse unter bestimmten Substanzen, Methämoglobinämie bei Prilocain beachten' },
]

export type InteractionKind = 'pharmazeutisch' | 'pharmakokinetisch' | 'pharmakodynamisch'

export interface DrugInteraction {
  id: string
  kind: InteractionKind
  beispiel: string
  mechanismus: string
}

export const DRUG_INTERACTIONS: DrugInteraction[] = [
  { id: 'faellung', kind: 'pharmazeutisch', beispiel: 'Thiopental und Rocuronium in einer Leitung', mechanismus: 'Ausfällung im Schlauch, noch bevor der Patient erreicht wird' },
  { id: 'induktion', kind: 'pharmakokinetisch', beispiel: 'Rifampicin, Carbamazepin, Johanniskraut', mechanismus: 'Enzyminduktion über Tage, verminderte Wirkung der Substrate' },
  { id: 'hemmung', kind: 'pharmakokinetisch', beispiel: 'Erythromycin, Azolantimykotika, Grapefruitsaft', mechanismus: 'Enzymhemmung innerhalb von Stunden, erhöhte Spiegel' },
  { id: 'bindung', kind: 'pharmakokinetisch', beispiel: 'Verdrängung aus der Albuminbindung', mechanismus: 'kurzfristig höherer freier Anteil, meist klinisch gering' },
  { id: 'synergie', kind: 'pharmakodynamisch', beispiel: 'Propofol und Remifentanil', mechanismus: 'überadditive Wirkung; die Dosis beider Substanzen sinkt deutlich' },
  { id: 'additiv', kind: 'pharmakodynamisch', beispiel: 'volatiles Anästhetikum und Lachgas', mechanismus: 'additive Wirkung, die MAC-Anteile addieren sich' },
  { id: 'antagonismus', kind: 'pharmakodynamisch', beispiel: 'Naloxon und Opioid, Sugammadex und Rocuronium', mechanismus: 'Antagonismus am Rezeptor oder durch Einschluss des Moleküls' },
]
