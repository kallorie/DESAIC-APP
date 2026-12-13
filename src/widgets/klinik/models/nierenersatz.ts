/**
 * Modelle für das Kapitel Akutes Nierenversagen und Nierenersatzverfahren:
 * KDIGO-Stadium, Indikationen zur Nierenersatztherapie, Verfahren,
 * Dosis und Filtrationsfraktion sowie Kontrolle der Citratantikoagulation.
 * Bewusst vereinfacht.
 */

/** KDIGO-Stadium aus Kreatininverhältnis und Urinausscheidung (ml/kg/h über eine Dauer in h). */
export function kdigoStage(crBase: number, crNow: number, urine: number, hours: number, rrt = false): 0 | 1 | 2 | 3 {
  const ratio = crBase > 0 ? crNow / crBase : 1
  let cr: 0 | 1 | 2 | 3 = 0
  if (rrt || ratio >= 3 || crNow >= 4) cr = 3
  else if (ratio >= 2) cr = 2
  else if (ratio >= 1.5 || crNow - crBase >= 0.3) cr = 1
  let uo: 0 | 1 | 2 | 3 = 0
  if ((urine < 0.3 && hours >= 24) || (urine < 0.05 && hours >= 12)) uo = 3
  else if (urine < 0.5 && hours >= 12) uo = 2
  else if (urine < 0.5 && hours >= 6) uo = 1
  return Math.max(cr, uo) as 0 | 1 | 2 | 3
}

export interface RrtInput {
  ph: number
  k: number
  overload: boolean
  uremia: boolean
  intox: boolean
}

export interface RrtReason {
  id: 'A' | 'E' | 'I' | 'O' | 'U'
  label: string
  present: boolean
  detail: string
}

/** Notfallindikationen nach dem Merkwort AEIOU (Grenzen gerundet, klinisch therapierefraktär vorausgesetzt). */
export function rrtReasons(v: RrtInput): RrtReason[] {
  return [
    { id: 'A', label: 'Azidose', present: v.ph < 7.15, detail: 'pH unter 7,15, refraktär' },
    { id: 'E', label: 'Elektrolyte', present: v.k >= 6.5, detail: 'K⁺ ab 6,5 mmol/l oder EKG' },
    { id: 'I', label: 'Intoxikation', present: v.intox, detail: 'Lithium, Methanol, Glykol' },
    { id: 'O', label: 'Overload', present: v.overload, detail: 'Lungenödem, refraktär' },
    { id: 'U', label: 'Urämie', present: v.uremia, detail: 'Perikarditis, Enzephalopathie' },
  ]
}

export type Clearance = 'Diffusion' | 'Konvektion' | 'Diffusion + Konvektion'

export interface RrtMode {
  id: string
  name: string
  long: string
  principle: Clearance
  hours: string
  stable: number
  small: number
  middle: number
  note: string
}

/** Verfahren mit relativer Bewertung (0–3) für Kreislaufstabilität und Elimination kleiner und mittelgroßer Moleküle. */
export const RRT_MODES: RrtMode[] = [
  {
    id: 'cvvh',
    name: 'CVVH',
    long: 'kontinuierliche venovenöse Hämofiltration',
    principle: 'Konvektion',
    hours: '24 h',
    stable: 3,
    small: 2,
    middle: 3,
    note: 'Substitutionslösung prä- oder postdilutional',
  },
  {
    id: 'cvvhd',
    name: 'CVVHD',
    long: 'kontinuierliche venovenöse Hämodialyse',
    principle: 'Diffusion',
    hours: '24 h',
    stable: 3,
    small: 2,
    middle: 1,
    note: 'meist mit regionaler Citratantikoagulation',
  },
  {
    id: 'cvvhdf',
    name: 'CVVHDF',
    long: 'kontinuierliche venovenöse Hämodiafiltration',
    principle: 'Diffusion + Konvektion',
    hours: '24 h',
    stable: 3,
    small: 2,
    middle: 2,
    note: 'Dialysat und Substitution kombiniert',
  },
  {
    id: 'sled',
    name: 'SLED',
    long: 'verlängerte tägliche Dialyse (Hybridverfahren)',
    principle: 'Diffusion',
    hours: '8–16 h',
    stable: 2,
    small: 2,
    middle: 1,
    note: 'Kompromiss aus Stabilität und Mobilisation',
  },
  {
    id: 'ihd',
    name: 'IHD',
    long: 'intermittierende Hämodialyse',
    principle: 'Diffusion',
    hours: '4–6 h',
    stable: 1,
    small: 3,
    middle: 1,
    note: 'am schnellsten bei Hyperkaliämie und Intoxikation; nicht bei erhöhtem ICP',
  },
]

/** Plasmafluss aus Blutfluss und Hämatokrit (ml/min). */
export const plasmaFlow = (qb: number, hct: number) => qb * (1 - hct)

/**
 * Filtrationsfraktion bei Hämofiltration: Ultrafiltrat (Substitution plus Netto-Entzug)
 * bezogen auf den Plasmafluss plus Prädilution. Ziel unter etwa 20–25 %.
 */
export function filtrationFraction(qbMlMin: number, hct: number, preMlH: number, postMlH: number, netMlH = 0) {
  const qp = plasmaFlow(qbMlMin, hct) * 60
  const quf = preMlH + postMlH + netMlH
  return quf / (qp + preMlH)
}

/** Verdünnungsfaktor der Prädilution: Anteil der Plasmakonzentration, die den Filter erreicht. */
export function predilutionFactor(qbMlMin: number, hct: number, preMlH: number) {
  const qp = plasmaFlow(qbMlMin, hct) * 60
  return qp / (qp + preMlH)
}

/** Tatsächlich erreichte Effluentdosis in ml/kg/h nach Prädilution und Ausfallzeit. */
export function deliveredDose(kg: number, qbMlMin: number, hct: number, preMlH: number, postMlH: number, netMlH = 0, downtimeH = 0) {
  const effluent = preMlH + postMlH + netMlH
  const raw = effluent / kg
  return (raw * predilutionFactor(qbMlMin, hct, preMlH) * (24 - Math.min(Math.max(downtimeH, 0), 24))) / 24
}

export interface CitrateInput {
  postFilterCa: number
  systemicCa: number
  totalCa: number
}

/** Bewertung der Citratantikoagulation: Postfilter-Ca²⁺ 0,25–0,35, systemisch 1,0–1,2 mmol/l, Ca-Ratio unter 2,5. */
export function citrateCheck(v: CitrateInput) {
  const ratio = v.systemicCa > 0 ? v.totalCa / v.systemicCa : Infinity
  const filter = v.postFilterCa > 0.4 ? 'zu wenig Citrat' : v.postFilterCa < 0.25 ? 'mehr Citrat als nötig' : 'im Ziel'
  const systemic = v.systemicCa < 1.0 ? 'zu niedrig' : v.systemicCa > 1.2 ? 'zu hoch' : 'im Ziel'
  const accumulation = ratio >= 2.5
  return { ratio, filter, systemic, accumulation }
}
