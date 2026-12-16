/**
 * Modelle für das Kapitel Reanimation von Neugeborenen und Kindern:
 * Apgar-Score, Zielsättigung in den ersten Lebensminuten und gewichtsbezogene
 * Dosen nach den ERC-Leitlinien 2025. Lehrmodelle, keine Dosierhilfe für die Praxis.
 */

export interface ApgarInput {
  /** Herzfrequenz: 0 keine, 1 unter 100/min, 2 ab 100/min */
  puls: 0 | 1 | 2
  /** Atmung: 0 keine, 1 unregelmäßig oder Schnappatmung, 2 kräftiges Schreien */
  atmung: 0 | 1 | 2
  /** Muskeltonus: 0 schlaff, 1 wenig Beugung, 2 aktive Bewegung */
  tonus: 0 | 1 | 2
  /** Reflexe beim Absaugen: 0 keine, 1 Grimassieren, 2 Husten oder Niesen */
  reflexe: 0 | 1 | 2
  /** Hautfarbe: 0 blass oder blau, 1 Stamm rosig, Akren blau, 2 rosig */
  aussehen: 0 | 1 | 2
}

export function apgar(i: ApgarInput): { total: number; label: 'lebensfrisch' | 'mäßig deprimiert' | 'schwer deprimiert' } {
  const total = i.puls + i.atmung + i.tonus + i.reflexe + i.aussehen
  const label = total >= 7 ? 'lebensfrisch' : total >= 4 ? 'mäßig deprimiert' : 'schwer deprimiert'
  return { total, label }
}

/** Präduktale Zielsättigung (%) nach Minuten seit Geburt; zwischen den Stützstellen linear interpoliert. */
const SPO2_POINTS: [number, number, number][] = [
  [3, 70, 75],
  [5, 80, 85],
  [10, 85, 95],
]

export function nlsSpo2Target(minute: number): [number, number] {
  const pts = SPO2_POINTS
  if (minute <= pts[0][0]) return [pts[0][1], pts[0][2]]
  if (minute >= pts[pts.length - 1][0]) return [pts[pts.length - 1][1], pts[pts.length - 1][2]]
  for (let k = 1; k < pts.length; k++) {
    const [t1, lo1, hi1] = pts[k]
    const [t0, lo0, hi0] = pts[k - 1]
    if (minute <= t1) {
      const f = (minute - t0) / (t1 - t0)
      return [lo0 + f * (lo1 - lo0), hi0 + f * (hi1 - hi0)]
    }
  }
  return [85, 95]
}

export interface NlsDoses {
  /** Adrenalin i. v. oder i. o., µg */
  adrenalinIv: number
  /** Adrenalin endotracheal, µg */
  adrenalinEt: number
  /** Volumen, ml */
  volumen: number
  /** Glukose 10 %, ml */
  glukose10: number
}

/** Neugeborene: Adrenalin 20 µg/kg i. v., 100 µg/kg endotracheal, Volumen 10 ml/kg, Glukose 10 % 2 ml/kg. */
export function nlsDoses(kg: number): NlsDoses {
  return { adrenalinIv: 20 * kg, adrenalinEt: 100 * kg, volumen: 10 * kg, glukose10: 2 * kg }
}

export interface PlsDoses {
  /** Adrenalin, µg, höchstens 1 mg */
  adrenalin: number
  /** Amiodaron, mg, höchstens 300 mg */
  amiodaron: number
  /** erster Schock, J, 4 J/kg, höchstens 200 J (biphasisch, Erwachsenenenergie) */
  schock: number
  /** Flüssigkeitsbolus, ml */
  bolus: number
}

export function plsDoses(kg: number): PlsDoses {
  return {
    adrenalin: Math.min(10 * kg, 1000),
    amiodaron: Math.min(5 * kg, 300),
    schock: Math.min(4 * kg, 200),
    bolus: 10 * kg,
  }
}

/** Grobe Gewichtsschätzung nach Alter (1–10 Jahre): (Alter + 4) × 2 kg. */
export function weightFromAge(years: number): number {
  if (years < 1) return 3.5 + years * 6.5
  return (Math.min(years, 10) + 4) * 2
}
