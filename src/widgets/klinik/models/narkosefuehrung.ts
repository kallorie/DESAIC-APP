import { DRUGS, step, type ThreeComp } from '../../pharm/models/pkpd'

/**
 * Modelle für das Kapitel Allgemeinanästhesie und Narkoseführung: manuelles
 * Propofol-Infusionsschema gegen konstante Infusion (Marsh-Parameter für 70 kg)
 * und der Entlassungsscore nach ambulanter Anästhesie (PADSS).
 * Vereinfachte Lehrmodelle, keine Dosierempfehlung.
 */

export interface RateStep {
  /** Beginn in Minuten */
  from: number
  /** Laufrate in mg/kg/h */
  mgKgH: number
}

export interface InfPoint {
  t: number
  cp: number
  ce: number
}

/**
 * Simuliert Bolus und stufenweise Infusion (Raten in mg/kg/h) für das Drei-Kompartiment-Modell.
 * Das Modell gilt für 70 kg; die Raten werden auf diese Masse umgerechnet.
 */
export function stepwiseInfusion(bolusMgKg: number, steps: RateStep[], duration: number, d: ThreeComp = DRUGS.propofol, kg = 70, dt = 0.1): InfPoint[] {
  let s = { a1: bolusMgKg * kg, a2: 0, a3: 0, ce: 0 }
  const out: InfPoint[] = [{ t: 0, cp: s.a1 / d.v1, ce: 0 }]
  const sorted = [...steps].sort((a, b) => a.from - b.from)
  const rateAt = (t: number) => {
    let r = 0
    for (const st of sorted) if (t >= st.from) r = st.mgKgH
    return (r * kg) / 60
  }
  const n = Math.round(duration / dt)
  for (let i = 1; i <= n; i++) {
    const t = i * dt
    s = step(d, s, rateAt(t - dt), dt)
    out.push({ t, cp: s.a1 / d.v1, ce: s.ce })
  }
  return out
}

/** Schema nach Roberts: 1 mg/kg, dann 10, 8 und 6 mg/kg/h für je 10 min bzw. danach. */
export const ROBERTS: RateStep[] = [
  { from: 0, mgKgH: 10 },
  { from: 10, mgKgH: 8 },
  { from: 20, mgKgH: 6 },
]

export interface PadssInput {
  /** Vitalparameter: 2 innerhalb 20 % des Ausgangswerts, 1 20–40 %, 0 über 40 % */
  vital: 0 | 1 | 2
  /** Gehfähigkeit: 2 sicherer Gang ohne Schwindel, 1 mit Hilfe, 0 nicht gehfähig */
  gang: 0 | 1 | 2
  /** Übelkeit und Erbrechen: 2 keine oder minimal, 1 mäßig, 0 schwer */
  ponv: 0 | 1 | 2
  /** Schmerz: 2 akzeptabel mit oralen Analgetika, 1 grenzwertig, 0 nicht akzeptabel */
  schmerz: 0 | 1 | 2
  /** Wundblutung: 2 minimal, 1 mäßig, 0 stark */
  blutung: 0 | 1 | 2
}

/** Post-Anesthetic Discharge Scoring System: höchstens 10 Punkte, ab 9 Punkten entlassungsfähig. */
export function padss(i: PadssInput): { total: number; ready: boolean } {
  const total = i.vital + i.gang + i.ponv + i.schmerz + i.blutung
  // Kein Kriterium darf 0 sein, sonst ist eine Entlassung auch bei 9 Punkten nicht möglich.
  const ready = total >= 9 && [i.vital, i.gang, i.ponv, i.schmerz, i.blutung].every((v) => v > 0)
  return { total, ready }
}

/* --------------------------------------------------------------------------
 * Intraoperative Beatmung
 * ------------------------------------------------------------------------ */

export interface LungCondition {
  id: string
  label: string
  /** Compliance des respiratorischen Systems in ml/cmH₂O. */
  compliance: number
  /** Resistance in cmH₂O/(l/s). */
  resistance: number
  note: string
}

/** Typische Ausgangslagen während einer Allgemeinanästhesie. */
export const LUNG_CONDITIONS: LungCondition[] = [
  {
    id: 'normal',
    label: 'lungengesund, Rückenlage',
    compliance: 55,
    resistance: 8,
    note: 'Richtwert beim relaxierten Erwachsenen; die Narkose senkt die Compliance bereits um etwa ein Fünftel',
  },
  {
    id: 'laparoskopie',
    label: 'Kapnoperitoneum und Kopftieflage',
    compliance: 35,
    resistance: 10,
    note: 'das Zwerchfell wird nach kranial verdrängt; der Plateaudruck steigt ohne jede Änderung der Einstellung',
  },
  {
    id: 'adipositas',
    label: 'Adipositas permagna',
    compliance: 28,
    resistance: 12,
    note: 'die Compliance der Thoraxwand fällt; das Tidalvolumen richtet sich trotzdem nach dem Idealgewicht',
  },
  {
    id: 'ards',
    label: 'vorgeschädigte Lunge',
    compliance: 22,
    resistance: 14,
    note: 'kleines belüftetes Lungenvolumen („baby lung“); hier entscheidet der Driving Pressure',
  },
]

export interface VentPressures {
  /** Tidalvolumen in ml. */
  vt: number
  /** Driving Pressure in cmH₂O. */
  driving: number
  /** Plateaudruck in cmH₂O. */
  plateau: number
  /** Spitzendruck in cmH₂O. */
  peak: number
  /** Mechanical Power als grobes Maß der eingebrachten Energie in J/min. */
  power: number
}

/**
 * Drücke einer volumenkontrollierten Beatmung aus Idealgewicht, Tidalvolumen
 * je kg, PEEP, Frequenz und Lungenzustand. Der Driving Pressure ist VT/C,
 * der Spitzendruck zusätzlich um den resistiven Anteil des Inspirationsflusses
 * erhöht.
 */
export function ventPressures(
  idealWeight: number,
  mlPerKg: number,
  peep: number,
  rate: number,
  cond: LungCondition,
): VentPressures {
  const vt = idealWeight * mlPerKg
  const driving = vt / cond.compliance
  const plateau = peep + driving
  // Inspirationsfluss bei I:E = 1:2 und gleichmäßigem Fluss, in l/s
  const flow = (vt / 1000) * ((rate * 3) / 60)
  const peak = plateau + cond.resistance * flow
  // Mechanical Power nach Gattinoni, vereinfacht: 0,098 · VT · f · (Pplat − ΔP/2 + Rfluss)
  const power = 0.098 * (vt / 1000) * rate * (plateau - driving / 2 + cond.resistance * flow)
  return { vt, driving, plateau, peak, power }
}

/** Idealgewicht nach ARDSnet in kg. */
export function idealBodyWeight(heightCm: number, female: boolean) {
  const base = female ? 45.5 : 50
  return base + 0.91 * (heightCm - 152.4)
}

/* --------------------------------------------------------------------------
 * Postoperative pulmonale Komplikationen
 * ------------------------------------------------------------------------ */

export interface AriscatItem {
  id: string
  label: string
  points: number
}

/** Punkte des ARISCAT-Scores (Canet 2010). */
export const ARISCAT_ITEMS: AriscatItem[] = [
  { id: 'alter51', label: 'Alter 51 bis 80 Jahre', points: 3 },
  { id: 'alter80', label: 'Alter über 80 Jahre', points: 16 },
  { id: 'spo2_91', label: 'SpO₂ 91 bis 95 % an Raumluft', points: 8 },
  { id: 'spo2_90', label: 'SpO₂ 90 % oder weniger an Raumluft', points: 24 },
  { id: 'infekt', label: 'Atemwegsinfekt im letzten Monat', points: 17 },
  { id: 'anaemie', label: 'Hämoglobin 10 g/dl oder weniger', points: 11 },
  { id: 'oberbauch', label: 'Eingriff im Oberbauch', points: 15 },
  { id: 'thorax', label: 'Eingriff am Thorax', points: 24 },
  { id: 'dauer2', label: 'Eingriffsdauer 2 bis 3 Stunden', points: 16 },
  { id: 'dauer3', label: 'Eingriffsdauer über 3 Stunden', points: 23 },
  { id: 'notfall', label: 'Notfalleingriff', points: 8 },
]

export interface AriscatResult {
  score: number
  /** Risikoklasse nach dem Originalscore. */
  group: 'niedrig' | 'mittel' | 'hoch'
  /** Beobachtete Häufigkeit pulmonaler Komplikationen in Prozent. */
  risk: number
}

/**
 * ARISCAT: Summe der Punkte und die zugehörige Risikoklasse.
 * Unter 26 Punkten niedriges (1,6 %), 26 bis 44 mittleres (13,3 %) und ab
 * 45 Punkten hohes Risiko (42,1 %).
 */
export function ariscat(selected: string[]): AriscatResult {
  const score = ARISCAT_ITEMS.filter((i) => selected.includes(i.id)).reduce((a, i) => a + i.points, 0)
  if (score < 26) return { score, group: 'niedrig', risk: 1.6 }
  if (score < 45) return { score, group: 'mittel', risk: 13.3 }
  return { score, group: 'hoch', risk: 42.1 }
}
