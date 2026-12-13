/**
 * Modelle für das Kapitel Anästhesie bei Begleiterkrankungen: Nachlast des
 * rechten Ventrikels bei pulmonaler Hypertonie, perioperatives Vorgehen bei
 * Herzschrittmachern und ICD sowie Gewichtsbezüge bei Adipositas.
 * Bewusst vereinfacht, keine Behandlungsanweisung.
 */

export interface PvrFactor {
  id: string
  label: string
  /** Multiplikator auf den Lungengefäßwiderstand */
  factor: number
}

export const PVR_FACTORS: PvrFactor[] = [
  { id: 'hypoxie', label: 'Hypoxie', factor: 1.5 },
  { id: 'hyperkapnie', label: 'Hyperkapnie', factor: 1.3 },
  { id: 'azidose', label: 'Azidose', factor: 1.3 },
  { id: 'schmerz', label: 'Schmerz, flache Narkose', factor: 1.2 },
  { id: 'peep', label: 'Überblähung, hoher PEEP', factor: 1.2 },
  { id: 'hypothermie', label: 'Hypothermie', factor: 1.1 },
  { id: 'no', label: 'inhalatives NO', factor: 0.7 },
]

export interface PhResult {
  /** Effektiver pulmonalarterieller Mitteldruck, mmHg */
  mpap: number
  /** Verhältnis MAP / mPAP */
  ratio: number
  state: 'kompensiert' | 'gefährdet' | 'Rechtsherzversagen'
}

export function pulmonaryHypertension(baseMpap: number, map: number, active: string[]): PhResult {
  const mult = PVR_FACTORS.filter((f) => active.includes(f.id)).reduce((m, f) => m * f.factor, 1)
  // Nur der Anteil über dem Normalwert (etwa 15 mmHg) folgt dem Widerstand
  const mpap = 15 + (baseMpap - 15) * mult
  const ratio = map / mpap
  const state = ratio < 1.2 || mpap > 60 ? 'Rechtsherzversagen' : ratio < 2 || mpap > 45 ? 'gefährdet' : 'kompensiert'
  return { mpap, ratio, state }
}

export type CiedType = 'SM' | 'ICD'

export interface CiedInput {
  type: CiedType
  /** Schrittmacherabhängig: kein ausreichender Eigenrhythmus */
  dependent: boolean
  /** Monopolare Elektrochirurgie oberhalb des Nabels */
  emi: boolean
}

export interface CiedPlan {
  intraop: string
  magnet: string
  extra: string
}

export function ciedPlan(i: CiedInput): CiedPlan {
  if (!i.emi)
    return {
      intraop: 'Keine Umprogrammierung nötig; bipolare Koagulation oder Eingriff unterhalb des Nabels',
      magnet: 'Magnet bereithalten',
      extra: 'EKG mit Pulsplethysmographie, externer Defibrillator verfügbar',
    }
  if (i.type === 'SM')
    return i.dependent
      ? {
          intraop: 'Asynchrone Stimulation (VOO/DOO) durch Magnet oder Umprogrammierung',
          magnet: 'Magnet schaltet auf asynchrone Stimulation mit fester Frequenz',
          extra: 'Neutralelektrode fern vom Aggregat, kurze Koagulationsimpulse; Kontrolle nach der OP',
        }
      : {
          intraop: 'Meist keine Umprogrammierung; bei Bradykardie Magnet auflegen',
          magnet: 'Magnet schaltet auf asynchrone Stimulation mit fester Frequenz',
          extra: 'Neutralelektrode fern vom Aggregat, kurze Koagulationsimpulse',
        }
  return i.dependent
    ? {
        intraop: 'Umprogrammierung: Tachykardietherapie aus und asynchrone Stimulation',
        magnet: 'Magnet deaktiviert nur die Schockabgabe, schaltet aber nicht auf asynchrone Stimulation',
        extra: 'Klebeelektroden des externen Defibrillators vor Beginn; Reaktivierung nach der OP unter Monitoring',
      }
    : {
        intraop: 'Tachykardietherapie deaktivieren (Magnet oder Umprogrammierung)',
        magnet: 'Magnet deaktiviert die Schockabgabe, solange er aufliegt',
        extra: 'Klebeelektroden des externen Defibrillators vor Beginn; Reaktivierung nach der OP unter Monitoring',
      }
}

export interface Scalars {
  bmi: number
  /** Idealgewicht nach Devine, kg */
  ibw: number
  /** Fettfreie Masse nach Janmahasatian, kg */
  lbw: number
  /** Adjustiertes Gewicht: IBW + 0,4 × (TBW − IBW), kg */
  abw: number
}

export function weightScalars(tbw: number, heightCm: number, male: boolean): Scalars {
  const m = heightCm / 100
  const bmi = tbw / (m * m)
  const ibw = Math.max((male ? 50 : 45.5) + 0.91 * (heightCm - 152.4), 30)
  const lbw = male ? (9270 * tbw) / (6680 + 216 * bmi) : (9270 * tbw) / (8780 + 244 * bmi)
  const abw = ibw + 0.4 * Math.max(tbw - ibw, 0)
  return { bmi, ibw, lbw, abw }
}

export type Scalar = 'TBW' | 'IBW' | 'LBW' | 'ABW'

export const DOSING: { drug: string; scalar: Scalar; note: string }[] = [
  { drug: 'Propofol Einleitung', scalar: 'LBW', note: 'Verteilung ins Fett gering' },
  { drug: 'Propofol Erhaltung', scalar: 'TBW', note: 'nach Wirkung titrieren' },
  { drug: 'Opioide (Fentanyl, Remifentanil)', scalar: 'LBW', note: 'sonst Überdosierung' },
  { drug: 'Rocuronium', scalar: 'IBW', note: 'hydrophil' },
  { drug: 'Succinylcholin', scalar: 'TBW', note: 'Pseudocholinesterase vermehrt' },
  { drug: 'Sugammadex', scalar: 'TBW', note: 'nach Fachinformation' },
]
