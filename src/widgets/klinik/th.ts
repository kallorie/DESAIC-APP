import { alveolarPO2, severinghaus } from '../physiology'

/**
 * Rechenmodelle für das Kapitel Thoraxanästhesie. Lehrmodelle.
 */

/** Bronchopulmonale Segmente je Lappen; die Lingula wird getrennt geführt. Summe 19. */
export const SEGMENTS = {
  'rechter Oberlappen': 3,
  Mittellappen: 2,
  'rechter Unterlappen': 5,
  'linker Oberlappen (ohne Lingula)': 3,
  Lingula: 2,
  'linker Unterlappen': 4,
} as const
export type Lobe = keyof typeof SEGMENTS
export const TOTAL_SEGMENTS = 19

/** Postoperativ vorhergesagter Wert (ppo) nach Segmentmethode: prä · (1 − entfernte/funktionelle Segmente). */
export function ppo(preoperative: number, removed: number, obstructed = 0) {
  const functional = TOTAL_SEGMENTS - obstructed
  const lost = Math.max(0, removed - obstructed)
  return preoperative * (1 - lost / functional)
}

export type Risk = 'niedrig' | 'weitere Belastungstestung' | 'Spiroergometrie erforderlich'

/** Stufe im Algorithmus nach ERS/ESTS: beide ppo-Werte > 60 % → niedriges Risiko, einer < 30 % → Spiroergometrie. */
export function ppoRisk(ppoFev1: number, ppoDlco: number): Risk {
  if (ppoFev1 > 60 && ppoDlco > 60) return 'niedrig'
  if (ppoFev1 < 30 || ppoDlco < 30) return 'Spiroergometrie erforderlich'
  return 'weitere Belastungstestung'
}

export function vo2Risk(vo2max: number) {
  if (vo2max > 20) return 'niedriges Risiko, auch Pneumonektomie vertretbar'
  if (vo2max >= 10) return 'mittleres Risiko, Ausmaß der Resektion abwägen'
  return 'hohes Risiko, Resektion meist nicht vertretbar'
}

/** Shuntfraktion bei Ein-Lungen-Ventilation: Basisshunt + Perfusion der kollabierten Lunge, durch HPV vermindert. */
export function olvShunt({ nonVentPerfusion = 0.4, hpv = 1, baseShunt = 0.05 }: { nonVentPerfusion?: number; hpv?: number; baseShunt?: number }) {
  return baseShunt + nonVentPerfusion * (1 - 0.5 * hpv)
}

const content = (po2: number, hb: number) => 1.34 * hb * severinghaus(po2) + 0.003 * po2

/** Arterieller pO2 aus Shuntgleichung (Hb in g/dl, SvO2 als Anteil). Bisektion über den O₂-Gehalt. */
export function paO2FromShunt({ fio2, shunt, hb = 13, svo2 = 0.7, paco2 = 40 }: { fio2: number; shunt: number; hb?: number; svo2?: number; paco2?: number }) {
  const pA = alveolarPO2({ fio2, pb: 760, paco2, rq: 0.8, ph2o: 47 })
  const cc = content(pA, hb)
  const cv = 1.34 * hb * svo2 + 0.003 * 38
  const ca = cc * (1 - shunt) + cv * shunt
  let lo = 1
  let hi = pA
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (content(mid, hb) < ca) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Idealgewicht (predicted body weight) nach ARDSNet in kg, Größe in cm. */
export const predictedBodyWeight = (heightCm: number, female: boolean) => (female ? 45.5 : 50) + 0.91 * (heightCm - 152.4)
