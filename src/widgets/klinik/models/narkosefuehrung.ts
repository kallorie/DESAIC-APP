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
