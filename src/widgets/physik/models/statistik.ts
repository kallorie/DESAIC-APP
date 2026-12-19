/**
 * Rechenmodelle und Daten zum Kapitel physik-statistik.
 * Liegt in models/, damit es nicht als MDX-Komponente registriert wird.
 */

/** Dichte der Normalverteilung. */
export function normalPdf(x: number, mu = 0, sigma = 1): number {
  const z = (x - mu) / sigma
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI))
}

/** Fehlerfunktion (Abramowitz-Stegun 7.1.26, Fehler < 1,5e-7). */
function erf(x: number): number {
  const s = Math.sign(x)
  const a = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * a)
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a)
  return s * y
}

/** Verteilungsfunktion der Standardnormalverteilung. */
export function normalCdf(x: number, mu = 0, sigma = 1): number {
  return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)))
}

/** Quantil der Standardnormalverteilung (Bisektion). */
export function normalQuantile(p: number): number {
  let lo = -10
  let hi = 10
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2
    if (normalCdf(mid) < p) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Lagemaße einer Lognormalverteilung: Modus < Median < Mittelwert bei Rechtsschiefe. */
export function lognormalCentres(mu: number, sigma: number) {
  return { modus: Math.exp(mu - sigma * sigma), median: Math.exp(mu), mittelwert: Math.exp(mu + (sigma * sigma) / 2) }
}

export function lognormalPdf(x: number, mu: number, sigma: number): number {
  if (x <= 0) return 0
  const z = (Math.log(x) - mu) / sigma
  return Math.exp(-0.5 * z * z) / (x * sigma * Math.sqrt(2 * Math.PI))
}

/** Teststärke eines zweiseitigen Zweistichproben-z-Tests (Effekt in SD-Einheiten, n je Gruppe). */
export function power(effect: number, nPerGroup: number, alpha = 0.05): number {
  const se = Math.sqrt(2 / nPerGroup)
  const zCrit = normalQuantile(1 - alpha / 2)
  return normalCdf(Math.abs(effect) / se - zCrit) + normalCdf(-Math.abs(effect) / se - zCrit)
}

/** Fallzahl je Gruppe für einen Zweistichprobenvergleich (Effekt in SD-Einheiten). */
export function sampleSize(effect: number, alpha = 0.05, targetPower = 0.8): number {
  const za = normalQuantile(1 - alpha / 2)
  const zb = normalQuantile(targetPower)
  return Math.ceil((2 * (za + zb) ** 2) / (effect * effect))
}

export interface DiagnosticResult {
  rp: number
  fn: number
  fp: number
  rn: number
  ppv: number
  npv: number
  lrPlus: number
  lrMinus: number
}

/** Vierfeldertafel und abgeleitete Kennzahlen für eine Population der Größe n. */
export function diagnostic(sens: number, spec: number, prev: number, n = 1000): DiagnosticResult {
  const krank = n * prev
  const gesund = n - krank
  const rp = krank * sens
  const fn = krank - rp
  const rn = gesund * spec
  const fp = gesund - rn
  return {
    rp,
    fn,
    fp,
    rn,
    ppv: rp + fp > 0 ? rp / (rp + fp) : 0,
    npv: rn + fn > 0 ? rn / (rn + fn) : 0,
    lrPlus: spec < 1 ? sens / (1 - spec) : Infinity,
    lrMinus: spec > 0 ? (1 - sens) / spec : Infinity,
  }
}

/** Binormales ROC-Modell: Gesunde ~ N(0,1), Kranke ~ N(d,1); Schwelle t. */
export function rocPoint(d: number, t: number) {
  return { sens: 1 - normalCdf(t - d), spec: normalCdf(t) }
}

export function rocAuc(d: number): number {
  return normalCdf(d / Math.SQRT2)
}

/** Risikomaße aus Ereignisraten in Therapie- und Kontrollgruppe (Anteile 0–1). */
export function riskMeasures(riskTherapy: number, riskControl: number) {
  const rr = riskControl > 0 ? riskTherapy / riskControl : NaN
  const arr = riskControl - riskTherapy
  const rrr = riskControl > 0 ? arr / riskControl : NaN
  const nnt = arr !== 0 ? 1 / arr : Infinity
  const odds = (p: number) => p / (1 - p)
  const or = odds(riskTherapy) / odds(riskControl)
  return { rr, arr, rrr, nnt, or }
}

/** Gepoolter Effekt nach inverser Varianz (fixed effect) auf log-Skala. */
export function poolFixed(studies: { logEst: number; se: number }[]) {
  const w = studies.map((s) => 1 / (s.se * s.se))
  const sw = w.reduce((a, b) => a + b, 0)
  const est = studies.reduce((a, s, i) => a + w[i] * s.logEst, 0) / sw
  const q = studies.reduce((a, s, i) => a + w[i] * (s.logEst - est) ** 2, 0)
  const df = studies.length - 1
  const i2 = q > df ? (q - df) / q : 0
  return { est, se: Math.sqrt(1 / sw), q, i2, weights: w.map((x) => x / sw) }
}

/** Fiktive Beispielstudien für den Forest-Plot (Risk Ratio, logarithmiert). */
export const FOREST_STUDIES = [
  { name: 'Studie A', rr: 0.72, lo: 0.48, hi: 1.08 },
  { name: 'Studie B', rr: 0.85, lo: 0.66, hi: 1.09 },
  { name: 'Studie C', rr: 0.64, lo: 0.4, hi: 1.02 },
  { name: 'Studie D', rr: 0.91, lo: 0.75, hi: 1.1 },
  { name: 'Studie E', rr: 0.78, lo: 0.55, hi: 1.11 },
]

export interface TestChoice {
  frage: string
  unverbunden: string
  verbunden: string
}

export const TEST_CHOICES: TestChoice[] = [
  { frage: 'metrisch, normalverteilt, 2 Gruppen', unverbunden: 't-Test (ungepaart)', verbunden: 't-Test (gepaart)' },
  { frage: 'metrisch, normalverteilt, > 2 Gruppen', unverbunden: 'Varianzanalyse (ANOVA)', verbunden: 'ANOVA mit Messwiederholung' },
  { frage: 'ordinal oder nicht normalverteilt, 2 Gruppen', unverbunden: 'Mann-Whitney-U-Test', verbunden: 'Wilcoxon-Vorzeichen-Rang-Test' },
  { frage: 'ordinal oder nicht normalverteilt, > 2 Gruppen', unverbunden: 'Kruskal-Wallis-Test', verbunden: 'Friedman-Test' },
  { frage: 'nominal (Häufigkeiten)', unverbunden: 'Chi²- oder Fisher-Test', verbunden: 'McNemar-Test' },
  { frage: 'Zusammenhang zweier Variablen', unverbunden: 'Pearson / Spearman', verbunden: '—' },
]

export interface BiasType {
  name: string
  beschreibung: string
  gegenmittel: string
}

export const BIAS_TYPES: BiasType[] = [
  {
    name: 'Selektionsbias',
    beschreibung: 'Gruppen unterscheiden sich schon zu Beginn',
    gegenmittel: 'Randomisierung, verdeckte Zuteilung',
  },
  {
    name: 'Performance-Bias',
    beschreibung: 'unterschiedliche Behandlung neben der Intervention',
    gegenmittel: 'Verblindung von Patient und Behandler',
  },
  { name: 'Detection-Bias', beschreibung: 'unterschiedliche Erhebung des Endpunkts', gegenmittel: 'verblindete Endpunkterhebung' },
  { name: 'Attrition-Bias', beschreibung: 'ungleiche Ausfälle und Studienabbrüche', gegenmittel: 'Intention-to-treat-Analyse' },
  {
    name: 'Reporting-Bias',
    beschreibung: 'selektive Veröffentlichung von Ergebnissen',
    gegenmittel: 'Registrierung, vorab festgelegte Endpunkte',
  },
  {
    name: 'Confounding',
    beschreibung: 'Störgröße hängt mit Exposition und Endpunkt zusammen',
    gegenmittel: 'Randomisierung, Adjustierung',
  },
]

export const EVIDENCE_LEVELS = [
  { level: 'Ia', text: 'Systematische Übersicht / Metaanalyse randomisierter Studien' },
  { level: 'Ib', text: 'Mindestens eine randomisierte kontrollierte Studie' },
  { level: 'IIa', text: 'Kontrollierte Studie ohne Randomisierung' },
  { level: 'IIb', text: 'Quasi-experimentelle Studie, Kohortenstudie' },
  { level: 'III', text: 'Fall-Kontroll-, Querschnittstudie, Fallserie' },
  { level: 'IV', text: 'Expertenmeinung, Konsensus' },
]

/* --------------------------------------------------------------------------
 * Überlebenszeitanalyse
 * ------------------------------------------------------------------------ */

export interface SurvivalPoint {
  t: number
  s: number
}

/**
 * Überlebenskurve unter der Annahme einer konstanten Ereignisrate
 * (Exponentialmodell): S(t) = exp(−λt). Die Hazard Ratio verschiebt die
 * Rate der Behandlungsgruppe gegenüber der Kontrolle.
 */
export function survivalCurve(rate: number, hazardRatio: number, tMax: number, steps = 60): SurvivalPoint[] {
  const out: SurvivalPoint[] = []
  for (let i = 0; i <= steps; i += 1) {
    const t = (tMax * i) / steps
    out.push({ t, s: Math.exp(-rate * hazardRatio * t) })
  }
  return out
}

/** Mediane Überlebenszeit im Exponentialmodell: ln 2 geteilt durch die Rate. */
export function medianSurvival(rate: number, hazardRatio: number): number {
  const h = rate * hazardRatio
  return h > 0 ? Math.LN2 / h : Infinity
}

export interface KaplanMeierInput {
  /** Zeitpunkt des Ereignisses oder der Zensierung. */
  t: number
  /** true = Ereignis, false = zensiert. */
  event: boolean
}

/**
 * Kaplan-Meier-Schätzer als Treppenfunktion. Zensierte Beobachtungen
 * verlassen die Risikomenge, erzeugen aber keine Stufe. Zurückgegeben
 * werden die Stufen in zeitlicher Reihenfolge.
 */
export function kaplanMeier(obs: KaplanMeierInput[]): SurvivalPoint[] {
  const sorted = [...obs].sort((a, b) => a.t - b.t)
  let atRisk = sorted.length
  let s = 1
  const out: SurvivalPoint[] = [{ t: 0, s: 1 }]
  let i = 0
  while (i < sorted.length) {
    const t = sorted[i].t
    let events = 0
    let censored = 0
    while (i < sorted.length && sorted[i].t === t) {
      if (sorted[i].event) events += 1
      else censored += 1
      i += 1
    }
    if (events > 0 && atRisk > 0) {
      s *= 1 - events / atRisk
      out.push({ t, s })
    }
    atRisk -= events + censored
  }
  return out
}

/* --------------------------------------------------------------------------
 * Nichtunterlegenheit
 * ------------------------------------------------------------------------ */

export type TrialVerdict =
  | 'überlegen'
  | 'nichtunterlegen'
  | 'nichtunterlegen und überlegen'
  | 'nicht nachgewiesen'
  | 'unterlegen'

/**
 * Beurteilt ein Konfidenzintervall einer Differenz (neue Therapie minus
 * Standard, positive Werte = besser) gegen eine Nichtunterlegenheitsmarge.
 * Die Marge wird als positive Zahl übergeben und intern als −margin
 * verwendet.
 */
export function noninferiority(lower: number, upper: number, margin: number): TrialVerdict {
  const m = -Math.abs(margin)
  if (upper <= m) return 'unterlegen'
  if (lower > 0) return 'nichtunterlegen und überlegen'
  if (lower > m) return 'nichtunterlegen'
  return 'nicht nachgewiesen'
}

/** Konfidenzintervall einer Differenz zweier Anteile (Wald-Näherung). */
export function riskDifferenceCi(p1: number, p2: number, nPerGroup: number, z = 1.96) {
  const diff = p1 - p2
  const se = Math.sqrt((p1 * (1 - p1) + p2 * (1 - p2)) / nPerGroup)
  return { diff, lower: diff - z * se, upper: diff + z * se, se }
}
