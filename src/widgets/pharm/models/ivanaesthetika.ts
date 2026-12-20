/**
 * Rechenkern der Abbildungen zu den intravenösen Anästhetika.
 *
 * Die Kinetik benutzt das Zweikompartimentmodell mit Effektkompartiment aus
 * `pkpd.ts`. Die Parameter sind so gewählt, dass die Kurven die bekannten
 * klinischen Kenngrößen treffen (Anschlagzeit, Dauer einer Einzeldosis,
 * Verhalten bei langer Infusion); sie sind ein Lehrmodell und kein
 * veröffentlichter Parametersatz für die Steuerung einer Infusionspumpe.
 */

import { contextSensitiveHalfTime, simulate, type ThreeComp } from './pkpd'

export interface IvAgent extends ThreeComp {
  id: string
  /** Einleitungsdosis beim Erwachsenen in mg/kg. */
  dose: string
  /** Rezeptor oder Angriffspunkt. */
  target: string
  /** Konzentration am Effektort, bei der das Bewusstsein erlischt. */
  wakeUp: number
  note: string
}

/** Vier Substanzen für die Einleitung, Parameter auf 70 kg bezogen. */
export const IV_AGENTS: IvAgent[] = [
  {
    id: 'propofol',
    name: 'Propofol',
    v1: 16,
    k10: 0.119,
    k12: 0.112,
    k21: 0.055,
    k13: 0.0419,
    k31: 0.0033,
    ke0: 1.21,
    unit: 'µg/ml',
    dose: '1,5 bis 2,5 mg/kg',
    target: 'GABA-A-Rezeptor, β-Untereinheit',
    wakeUp: 1.2,
    note: 'Schneller Anschlag, rasches Erwachen durch Umverteilung und hohe Clearance.',
  },
  {
    id: 'thiopental',
    name: 'Thiopental',
    v1: 10,
    k10: 0.028,
    k12: 0.22,
    k21: 0.06,
    k13: 0.02,
    k31: 0.0015,
    ke0: 1.2,
    unit: 'µg/ml',
    dose: '3 bis 5 mg/kg',
    target: 'GABA-A-Rezeptor, verlängert die Öffnungszeit',
    wakeUp: 8,
    note: 'Einzeldosis endet durch Umverteilung; die Elimination ist langsam und sättigbar.',
  },
  {
    id: 'etomidat',
    name: 'Etomidat',
    v1: 12,
    k10: 0.16,
    k12: 0.25,
    k21: 0.08,
    k13: 0.03,
    k31: 0.003,
    ke0: 1,
    unit: 'µg/ml',
    dose: '0,15 bis 0,3 mg/kg',
    target: 'GABA-A-Rezeptor, β2- und β3-Untereinheit',
    wakeUp: 0.3,
    note: 'Kreislaufstabil, hemmt aber die 11β-Hydroxylase der Nebennierenrinde.',
  },
  {
    id: 'ketamin',
    name: 'Ketamin',
    v1: 15,
    k10: 0.08,
    k12: 0.2,
    k21: 0.06,
    k13: 0.02,
    k31: 0.002,
    ke0: 0.8,
    unit: 'µg/ml',
    dose: '1 bis 2 mg/kg',
    target: 'NMDA-Rezeptor, nichtkompetitive Blockade',
    wakeUp: 0.8,
    note: 'Dissoziative Anästhesie mit erhaltenem Atemantrieb und Sympathikusanstieg.',
  },
  {
    id: 'remimazolam',
    name: 'Remimazolam',
    v1: 8,
    k10: 0.6,
    k12: 0.3,
    k21: 0.12,
    k13: 0.02,
    k31: 0.004,
    ke0: 0.8,
    unit: 'µg/ml',
    dose: '0,2 bis 0,3 mg/kg als Bolus',
    target: 'GABA-A-Rezeptor, Benzodiazepin-Bindungsstelle',
    wakeUp: 0.25,
    note: 'Wird von Gewebsesterasen zum unwirksamen CNS7054 gespalten, mit Flumazenil aufhebbar.',
  },
  {
    id: 'midazolam',
    name: 'Midazolam',
    v1: 20,
    k10: 0.045,
    k12: 0.1,
    k21: 0.04,
    k13: 0.015,
    k31: 0.002,
    ke0: 0.25,
    unit: 'µg/ml',
    dose: '0,05 bis 0,1 mg/kg zur Sedierung',
    target: 'GABA-A-Rezeptor, Benzodiazepin-Bindungsstelle',
    wakeUp: 0.1,
    note: 'Langsamer Anschlag, aktiver Metabolit, bei Leber- und Nierenversagen verlängert.',
  },
]

export const agentById = (id: string) => IV_AGENTS.find((a) => a.id === id) ?? IV_AGENTS[0]

/** Verlauf der Konzentration am Effektort nach einem Bolus, in Minuten. */
export function bolusCourse(agent: IvAgent, doseMg: number, minutes = 20) {
  return simulate(agent, doseMg, 0, 0, minutes).map((p) => ({ t: p.t, cp: p.cp, ce: p.ce }))
}

/** Zeit bis zum Höchstwert am Effektort nach einem Bolus, in Sekunden. */
export function peakEffectTime(agent: IvAgent, doseMg = 100): number {
  const course = bolusCourse(agent, doseMg, 10)
  const peak = course.reduce((best, p) => (p.ce > best.ce ? p : best), course[0])
  return Math.round(peak.t * 60)
}

/** Zeit, bis die Wirkung am Effektort unter die Aufwachschwelle fällt, in Minuten. */
export function emergenceTime(agent: IvAgent, doseMgPerKg: number, weight = 70): number | null {
  const course = bolusCourse(agent, doseMgPerKg * weight, 60)
  const peak = course.reduce((best, p) => (p.ce > best.ce ? p : best), course[0])
  const hit = course.find((p) => p.t > peak.t && p.ce < agent.wakeUp)
  return hit ? Math.round(hit.t * 10) / 10 : null
}

/** Kontextsensitive Halbwertszeit in Minuten für eine Infusionsdauer in Minuten. */
export function csht(agent: IvAgent, infusionMinutes: number): number {
  return Math.round(contextSensitiveHalfTime(agent, infusionMinutes) * 10) / 10
}

/* ---------- Wirkprofil im Vergleich ---------- */

export interface AgentProfile {
  id: string
  label: string
  /** Änderung des mittleren arteriellen Drucks nach Einleitungsdosis, in Prozent. */
  map: number
  /** Änderung der Herzfrequenz, in Prozent. */
  hr: number
  /** Anteil der Patienten mit Apnoe nach Einleitungsdosis, in Prozent. */
  apnoea: number
  /** Wirkung auf den zerebralen Stoffwechsel, in Prozent. */
  cmro2: number
  note: string
}

export const AGENT_PROFILES: AgentProfile[] = [
  { id: 'propofol', label: 'Propofol', map: -25, hr: -5, apnoea: 85, cmro2: -40, note: 'Senkt Vor- und Nachlast und dämpft den Barorezeptorreflex.' },
  { id: 'thiopental', label: 'Thiopental', map: -15, hr: 15, apnoea: 80, cmro2: -45, note: 'Venöses Pooling, kompensatorische Tachykardie, Histaminfreisetzung.' },
  { id: 'etomidat', label: 'Etomidat', map: -5, hr: 0, apnoea: 35, cmro2: -35, note: 'Kreislaufneutral, dafür Myoklonien und Hemmung der Kortisolsynthese.' },
  { id: 'ketamin', label: 'Ketamin', map: 20, hr: 25, apnoea: 10, cmro2: 15, note: 'Sympathikusanstieg; bei erschöpften Katecholaminreserven auch Abfall.' },
  { id: 'remimazolam', label: 'Remimazolam', map: -10, hr: 5, apnoea: 25, cmro2: -30, note: 'Weniger Hypotonie als Propofol, kein Injektionsschmerz.' },
  { id: 'midazolam', label: 'Midazolam', map: -10, hr: 5, apnoea: 20, cmro2: -25, note: 'Allein kaum hypnotisch genug, mit Opioid deutlich atemdepressiv.' },
]

/* ---------- Ketamin: Dosisbereiche ---------- */

export interface KetamineBand {
  from: number
  to: number
  label: string
  detail: string
}

/** Dosisbereiche von Ketamin (Racemat) in mg/kg intravenös. */
export const KETAMINE_BANDS: KetamineBand[] = [
  { from: 0.1, to: 0.3, label: 'Analgesie', detail: 'Niedrigdosis zur Schmerztherapie, kaum Dissoziation.' },
  { from: 0.3, to: 0.8, label: 'Sedierung', detail: 'Prozedurale Sedierung, Atemantrieb erhalten.' },
  { from: 0.8, to: 2, label: 'Dissoziative Anästhesie', detail: 'Einleitung, auch beim instabilen Kreislauf.' },
]

export function ketamineBandFor(dose: number): KetamineBand | null {
  return KETAMINE_BANDS.find((b) => dose >= b.from && dose < b.to) ?? null
}

/** Esketamin wirkt etwa doppelt so stark; die Dosis halbiert sich. */
export const esketamineDose = (racemicDose: number) => racemicDose / 2

/* ---------- GABA-A: Modulation statt direkter Wirkung ---------- */

/**
 * Wirkung von GABA am Rezeptor, verschoben durch einen positiven Modulator.
 * Benzodiazepine verschieben die Kurve nach links, ohne den Höchstwert zu
 * ändern; Propofol und Etomidat wirken in hoher Konzentration auch direkt.
 */
export function gabaResponse(gaba: number, shift: number, direct = 0): number {
  const ec50 = 10 / shift
  const effect = (gaba ** 1.6 / (ec50 ** 1.6 + gaba ** 1.6)) * (1 - direct) + direct
  return Math.min(effect, 1)
}

/** Flumazenil hebt die Verschiebung konzentrationsabhängig wieder auf. */
export function flumazenilShift(shift: number, flumazenil: number): number {
  return 1 + (shift - 1) / (1 + flumazenil)
}

/* ---------- TCI und Dosierung ---------- */

/** Zielkonzentrationen von Propofol am Effektort, in µg/ml. */
export const TCI_TARGETS = [
  { id: 'einleitung', label: 'Einleitung', low: 4, high: 6 },
  { id: 'erhaltung', label: 'Erhaltung mit Opioid', low: 2.5, high: 4 },
  { id: 'sedierung', label: 'Sedierung', low: 0.8, high: 1.8 },
  { id: 'erwachen', label: 'Erwachen', low: 1, high: 1.8 },
]

/** Verlauf einer Zielsteuerung: Plasma eilt dem Effektort voraus. */
export function tciCourse(agent: IvAgent, target: number, minutes = 20, dt = 0.02) {
  // Zielsteuerung nach dem BET-Prinzip: Die Pumpe hält die Plasmakonzentration
  // auf dem Ziel, der Effektort folgt mit der Zeitkonstante ke0. Nach dem
  // Abstellen fällt die Konzentration frei ab.
  const a1Target = target * agent.v1
  let a1 = a1Target
  let a2 = 0
  let a3 = 0
  let ce = 0
  const out: { t: number; cp: number; ce: number }[] = [{ t: 0, cp: target, ce: 0 }]
  const steps = Math.round((minutes + 10) / dt)
  for (let i = 1; i <= steps; i++) {
    const t = i * dt
    if (t <= minutes) {
      a2 += (agent.k12 * a1Target - agent.k21 * a2) * dt
      a3 += (agent.k13 * a1Target - agent.k31 * a3) * dt
      a1 = a1Target
    } else {
      const da1 = -(agent.k10 + agent.k12 + agent.k13) * a1 + agent.k21 * a2 + agent.k31 * a3
      const da2 = agent.k12 * a1 - agent.k21 * a2
      const da3 = agent.k13 * a1 - agent.k31 * a3
      a1 += da1 * dt
      a2 += da2 * dt
      a3 += da3 * dt
    }
    ce += agent.ke0 * (a1 / agent.v1 - ce) * dt
    out.push({ t, cp: a1 / agent.v1, ce })
  }
  return out
}

/* ---------- Propofol-Infusionssyndrom ---------- */

/** Risikoeinschätzung nach Dosisrate (mg/kg/h) und Dauer (Stunden). */
export function prisRisk(rate: number, hours: number): 'gering' | 'erhöht' | 'hoch' {
  if (rate >= 4 && hours >= 48) return 'hoch'
  if (rate >= 4 || hours >= 48) return 'erhöht'
  return 'gering'
}

export const PRIS_FEATURES = [
  'metabolische Azidose mit steigendem Laktat',
  'Bradykardie und Rhythmusstörungen, Brugada-ähnliches EKG',
  'Rhabdomyolyse mit Anstieg von Kreatinkinase und Myoglobin',
  'Hypertriglyzeridämie und lipämisches Plasma',
  'akutes Nierenversagen und Leberfunktionsstörung',
]

/* ---------- Etomidat und die Nebennierenrinde ---------- */

/**
 * Kortisol im Serum nach einer Einleitungsdosis Etomidat, in µg/dl.
 *
 * Etomidat hemmt die 11β-Hydroxylase. Nach einer Einzeldosis bleibt die
 * Antwort auf den operativen Reiz für Stunden gedämpft und erholt sich
 * danach; bei wiederholter Gabe oder Dauerinfusion hält die Hemmung an.
 * Die Kurve ist eine vereinfachte Darstellung des beschriebenen Verlaufs.
 */
export function cortisolCourse(hours: number, etomidate: boolean, stress = 1): number {
  const baseline = 12
  // Operativer Reiz hebt das Kortisol über etwa sechs Stunden an.
  const response = stress * 18 * Math.exp(-((hours - 2) ** 2) / 18)
  if (!etomidate) return baseline + response
  // Hemmung ist zu Beginn nahezu vollständig und klingt mit etwa acht Stunden ab.
  const inhibition = 0.85 * Math.exp(-hours / 8)
  return baseline * (1 - 0.4 * inhibition) + response * (1 - inhibition)
}

/** Dauer der messbaren Hemmung nach einer Einzeldosis, in Stunden. */
export function adrenalSuppressionHours(threshold = 0.1): number {
  let h = 0
  while (h < 72 && 0.85 * Math.exp(-h / 8) > threshold) h += 0.5
  return h
}

/* --------------------------------------------------------------------------
 * α₂-Agonisten
 * ------------------------------------------------------------------------ */

export interface Alpha2Drug {
  id: string
  label: string
  /** Selektivität α₂ zu α₁. */
  selectivity: number
  /** Halbwertszeit in Minuten. */
  halfLife: number
  dose: string
  note: string
}

export const ALPHA2_DRUGS: Alpha2Drug[] = [
  {
    id: 'clonidin',
    label: 'Clonidin',
    selectivity: 200,
    halfLife: 12 * 60,
    dose: '1–2 µg/kg i. v. langsam, oral 75–150 µg',
    note: 'lange Wirkdauer, auch oral und transdermal; Rebound-Hypertonie beim abrupten Absetzen',
  },
  {
    id: 'dexmedetomidin',
    label: 'Dexmedetomidin',
    selectivity: 1600,
    halfLife: 2 * 60,
    dose: '0,2–1,4 µg/kg/h ohne Bolus',
    note: 'achtfach selektiver als Clonidin, gut steuerbar; der Bolus verursacht die paradoxe Hypertonie',
  },
]

export interface Alpha2Response {
  /** Mittlerer arterieller Druck in mmHg. */
  map: number
  /** Herzfrequenz pro Minute. */
  hr: number
  /** Sedierungstiefe, 0 bis 1. */
  sedation: number
  /** Ob die biphasische α₁-Wirkung überwiegt. */
  vasoconstriction: boolean
}

/**
 * Biphasische Kreislaufwirkung der α₂-Agonisten. Bei rascher Anflutung
 * überwiegt kurz die periphere α₁-artige Vasokonstriktion mit Druckanstieg
 * und Reflexbradykardie; danach überwiegt die zentrale Sympathikolyse mit
 * Blutdruckabfall und Bradykardie.
 */
export function alpha2Response(doseRate: number, bolus: boolean, baselineMap = 90, baselineHr = 75): Alpha2Response {
  const sedation = Math.min(1, 1 - Math.exp(-1.6 * doseRate))
  const centralDrop = 22 * sedation
  const peripheralRise = bolus ? 18 + 10 * Math.min(1, doseRate) : 0
  const map = baselineMap - centralDrop + peripheralRise
  const hr = baselineHr - 26 * sedation - (bolus ? 6 * Math.min(1, doseRate) : 0)
  return { map, hr, sedation, vasoconstriction: peripheralRise > centralDrop }
}

/* --------------------------------------------------------------------------
 * Gewichtsbezug der Dosierung
 * ------------------------------------------------------------------------ */

export interface WeightScalars {
  /** Tatsächliches Körpergewicht in kg. */
  total: number
  /** Idealgewicht nach Devine in kg. */
  ideal: number
  /** Magermasse (lean body weight) nach Janmahasatian in kg. */
  lean: number
  /** Angepasstes Körpergewicht: Idealgewicht plus 40 % des Überschusses. */
  adjusted: number
  /** Body-Mass-Index. */
  bmi: number
}

/** Die vier gebräuchlichen Gewichtsbezüge aus Größe, Gewicht und Geschlecht. */
export function weightScalars(heightCm: number, weightKg: number, female: boolean): WeightScalars {
  const m = heightCm / 100
  const bmi = weightKg / (m * m)
  const ideal = (female ? 45.5 : 50) + 0.91 * (heightCm - 152.4)
  const lean = female ? (9270 * weightKg) / (8780 + 244 * bmi) : (9270 * weightKg) / (6680 + 216 * bmi)
  const adjusted = ideal + 0.4 * Math.max(0, weightKg - ideal)
  return { total: weightKg, ideal, lean, adjusted, bmi }
}

export type WeightBasis = 'total' | 'ideal' | 'lean' | 'adjusted'

export interface DosingRule {
  id: string
  label: string
  induction: WeightBasis
  maintenance: WeightBasis
  note: string
}

/** Gewichtsbezug der gebräuchlichen intravenösen Anästhetika bei Adipositas. */
export const DOSING_RULES: DosingRule[] = [
  {
    id: 'propofol',
    label: 'Propofol',
    induction: 'lean',
    maintenance: 'adjusted',
    note: 'Einleitung nach Magermasse, sonst droht die Überdosierung; Erhaltung nach angepasstem Gewicht, weil auch Fettgewebe durchblutet wird',
  },
  {
    id: 'thiopental',
    label: 'Thiopental',
    induction: 'lean',
    maintenance: 'adjusted',
    note: 'wie Propofol; die Einleitungsdosis richtet sich nach dem initialen Verteilungsvolumen',
  },
  {
    id: 'succinylcholin',
    label: 'Succinylcholin',
    induction: 'total',
    maintenance: 'total',
    note: 'die Plasmacholinesterase-Aktivität steigt mit dem tatsächlichen Gewicht, deshalb volle Dosis',
  },
  {
    id: 'rocuronium',
    label: 'Rocuronium',
    induction: 'ideal',
    maintenance: 'ideal',
    note: 'hydrophil, verteilt sich kaum in Fettgewebe; nach tatsächlichem Gewicht dosiert wirkt es unnötig lange',
  },
  {
    id: 'remifentanil',
    label: 'Remifentanil',
    induction: 'lean',
    maintenance: 'lean',
    note: 'Dosierung nach Magermasse; der Abbau durch unspezifische Esterasen ist vom Fettanteil unabhängig',
  },
]

/** Dosis in mg oder µg aus Dosis je kg und dem passenden Gewichtsbezug. */
export function dosePerBasis(perKg: number, basis: WeightBasis, w: WeightScalars) {
  return perKg * w[basis]
}
