/**
 * Modelle für das Kapitel Trauma und Verbrennungen: Blutungsklassen nach
 * ATLS, Zielwerte bei traumainduzierter Koagulopathie, Glasgow Coma Scale,
 * Neunerregel und Parkland-Formel. Bewusst vereinfacht.
 */

/** Blutvolumen in ml/kg nach Alter. */
export const BLOOD_VOLUME = { erwachsen: 70, kind: 80, saeugling: 90 } as const

export const shockIndex = (hr: number, sys: number) => (sys > 0 ? hr / sys : Infinity)

export type HemClass = 1 | 2 | 3 | 4

export interface HemClassInfo {
  cls: HemClass
  roman: string
  loss: string
  hr: string
  bp: string
  rr: string
  mind: string
  urine: string
  therapy: string
}

export const HEM_CLASSES: HemClassInfo[] = [
  {
    cls: 1,
    roman: 'I',
    loss: '< 15 %',
    hr: 'normal',
    bp: 'normal',
    rr: 'normal',
    mind: 'leicht ängstlich',
    urine: 'normal',
    therapy: 'Blutungskontrolle, Kristalloide meist nicht nötig',
  },
  {
    cls: 2,
    roman: 'II',
    loss: '15–30 %',
    hr: '↑',
    bp: 'systolisch normal, diastolisch ↑',
    rr: '↑',
    mind: 'ängstlich',
    urine: 'leicht ↓',
    therapy: 'balancierte Kristalloide, Blut bereithalten',
  },
  {
    cls: 3,
    roman: 'III',
    loss: '30–40 %',
    hr: '↑↑',
    bp: '↓',
    rr: '↑↑',
    mind: 'verwirrt',
    urine: '↓↓',
    therapy: 'Transfusion, Gerinnungstherapie, Damage Control erwägen',
  },
  {
    cls: 4,
    roman: 'IV',
    loss: '> 40 %',
    hr: '↑↑↑ oder ↓',
    bp: '↓↓',
    rr: '↑↑↑',
    mind: 'somnolent, komatös',
    urine: 'kaum',
    therapy: 'Massivtransfusion, sofortige chirurgische Blutstillung',
  },
]

/** Blutungsklasse nach ATLS aus dem Verlust in Prozent des Blutvolumens. */
export function hemClass(lossPct: number): HemClass {
  if (lossPct < 15) return 1
  if (lossPct < 30) return 2
  if (lossPct <= 40) return 3
  return 4
}

/** Grobe typische Vitalwerte zu einem Blutverlust (Prozent des Blutvolumens). */
export function typicalVitals(lossPct: number) {
  const l = Math.min(Math.max(lossPct, 0), 50)
  const hr = Math.round(75 + (l <= 15 ? l * 1 : l <= 30 ? 15 + (l - 15) * 2 : 45 + (l - 30) * 2.5))
  const sys = Math.round(l <= 25 ? 125 - l * 0.4 : 115 - (l - 25) * 2.4)
  return { hr, sys, si: shockIndex(hr, sys) }
}

/** Zielwerte bei traumainduzierter Koagulopathie (vereinfachte Auswahl). */
export interface CoagInput {
  temp: number
  ph: number
  ca: number
  fib: number
  plt: number
  hb: number
}

export interface CoagCheck {
  key: keyof CoagInput
  label: string
  value: number
  target: string
  ok: boolean
  action: string
}

export function coagChecks(v: CoagInput, sht = false): CoagCheck[] {
  const pltTarget = sht ? 100 : 50
  return [
    {
      key: 'temp',
      label: 'Temperatur',
      value: v.temp,
      target: '> 34 °C (Ziel Normothermie)',
      ok: v.temp > 34,
      action: 'Wärmen: Infusionen, Luft, Raum',
    },
    { key: 'ph', label: 'pH', value: v.ph, target: '> 7,2', ok: v.ph > 7.2, action: 'Perfusion wiederherstellen, ggf. Puffer' },
    { key: 'ca', label: 'ionisiertes Ca²⁺', value: v.ca, target: '> 0,9 mmol/l', ok: v.ca > 0.9, action: 'Kalzium substituieren' },
    { key: 'fib', label: 'Fibrinogen', value: v.fib, target: '> 1,5–2 g/l', ok: v.fib >= 1.5, action: 'Fibrinogenkonzentrat 3–4 g' },
    {
      key: 'plt',
      label: 'Thrombozyten',
      value: v.plt,
      target: sht ? '> 100/nl (SHT)' : '> 50–100/nl',
      ok: v.plt >= pltTarget,
      action: 'Thrombozytenkonzentrat',
    },
    { key: 'hb', label: 'Hämoglobin', value: v.hb, target: '7–9 g/dl', ok: v.hb >= 7, action: 'Erythrozytenkonzentrate' },
  ]
}

/** Glasgow Coma Scale: Augen 1–4, verbal 1–5, motorisch 1–6. */
export const GCS_EYE = ['keine', 'auf Schmerz', 'auf Ansprache', 'spontan']
export const GCS_VERBAL = ['keine', 'unverständliche Laute', 'inadäquate Worte', 'verwirrt', 'orientiert']
export const GCS_MOTOR = ['keine', 'Streckung', 'abnorme Beugung', 'zurückziehen', 'gezielte Abwehr', 'befolgt Aufforderungen']

export const gcs = (eye: number, verbal: number, motor: number) => eye + verbal + motor

export type ShtGrade = 'leicht' | 'mittelschwer' | 'schwer'
export function shtGrade(score: number): ShtGrade {
  if (score >= 14) return 'leicht'
  if (score >= 9) return 'mittelschwer'
  return 'schwer'
}

/** Neunerregel: Prozent der Körperoberfläche je Region für Erwachsene und Kleinkinder. */
export type Region = 'kopf' | 'armL' | 'armR' | 'rumpfV' | 'rumpfH' | 'beinL' | 'beinR' | 'genital'

export const NINES: Record<'erwachsen' | 'kind', Record<Region, number>> = {
  erwachsen: { kopf: 9, armL: 9, armR: 9, rumpfV: 18, rumpfH: 18, beinL: 18, beinR: 18, genital: 1 },
  kind: { kopf: 18, armL: 9, armR: 9, rumpfV: 18, rumpfH: 18, beinL: 14, beinR: 14, genital: 0 },
}

/** Verbrannte KOF in Prozent; burned enthält je Region den betroffenen Anteil 0–1. */
export function burnArea(burned: Partial<Record<Region, number>>, age: 'erwachsen' | 'kind' = 'erwachsen') {
  const t = NINES[age]
  return Object.entries(burned).reduce((s, [r, f]) => s + t[r as Region] * Math.min(Math.max(f ?? 0, 0), 1), 0)
}

/**
 * Parkland-Formel: 4 ml × kg × %VKOF in 24 h, die Hälfte in den ersten 8 h ab
 * Unfallzeitpunkt. hoursElapsed = Zeit seit dem Unfall ohne bisherige Infusion.
 */
export function parkland(kg: number, tbsa: number, hoursElapsed = 0, given = 0, mlPerKg = 4) {
  const total = mlPerKg * kg * Math.min(tbsa, 100)
  const first = total / 2
  const remain8 = Math.max(first - given, 0)
  const h8 = Math.max(8 - hoursElapsed, 0)
  const rateFirst = h8 > 0 ? remain8 / h8 : 0
  const rateNext = total / 2 / 16
  return { total, first, rateFirst, rateNext, urine: [0.5 * kg, 1 * kg] as [number, number] }
}

/** Verbrennungsindex (Baux-Faustregel): Alter + %VKOF; über etwa 120 ist ein Überleben unwahrscheinlich. */
export const burnIndex = (age: number, tbsa: number) => age + tbsa
