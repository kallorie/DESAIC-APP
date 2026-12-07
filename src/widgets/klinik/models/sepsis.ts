/**
 * Modelle zum Kapitel Sepsis: SOFA-Score, Zeitfenster der Erstbehandlung und
 * eine vereinfachte Ein-Kompartiment-Kinetik eines β-Laktam-Antibiotikums.
 */

export interface SofaOrgan {
  id: string
  name: string
  /** Beschriftung der Punktwerte 0 bis 4. */
  levels: [string, string, string, string, string]
}

export const SOFA_ORGANS: SofaOrgan[] = [
  { id: 'lunge', name: 'Lunge: PaO₂/FiO₂ [mmHg]', levels: ['≥ 400', '< 400', '< 300', '< 200 mit Beatmung', '< 100 mit Beatmung'] },
  { id: 'gerinnung', name: 'Gerinnung: Thrombozyten [/nl]', levels: ['≥ 150', '< 150', '< 100', '< 50', '< 20'] },
  { id: 'leber', name: 'Leber: Bilirubin [mg/dl]', levels: ['< 1,2', '1,2–1,9', '2,0–5,9', '6,0–11,9', '≥ 12'] },
  {
    id: 'kreislauf',
    name: 'Kreislauf',
    levels: ['MAP ≥ 70', 'MAP < 70', 'Dobutamin (jede Dosis)', 'NA ≤ 0,1 µg/kg/min', 'NA über 0,1 µg/kg/min'],
  },
  { id: 'zns', name: 'ZNS: Glasgow Coma Scale', levels: ['15', '13–14', '10–12', '6–9', '< 6'] },
  {
    id: 'niere',
    name: 'Niere: Kreatinin [mg/dl] oder Urin',
    levels: ['< 1,2', '1,2–1,9', '2,0–3,4', '3,5–4,9 oder < 500 ml/d', '≥ 5,0 oder < 200 ml/d'],
  },
]

export function sofaTotal(points: number[]): number {
  return points.reduce((a, p) => a + Math.max(0, Math.min(4, Math.round(p))), 0)
}

/** Sepsis-3: Infektion mit akutem Anstieg des SOFA um mindestens 2 Punkte. */
export function isSepsis(baseline: number, current: number, infection: boolean): boolean {
  return infection && current - baseline >= 2
}

/** Septischer Schock: Vasopressorbedarf für MAP ≥ 65 mmHg und Laktat über 2 mmol/l trotz Volumen. */
export function isSepticShock(sepsis: boolean, vasopressor: boolean, lactate: number): boolean {
  return sepsis && vasopressor && lactate > 2
}

/** Einfacher qSOFA (0–3): Atemfrequenz ≥ 22/min, Bewusstseinsänderung, systolisch ≤ 100 mmHg. */
export function qsofa(rr: number, alteredMentation: boolean, sbp: number): number {
  return (rr >= 22 ? 1 : 0) + (alteredMentation ? 1 : 0) + (sbp <= 100 ? 1 : 0)
}

export type SepsisScenario = 'schock' | 'wahrscheinlich' | 'moeglich' | 'unwahrscheinlich'

export interface BundleStep {
  label: string
  /** Zielzeit in Stunden ab Erkennen; null = kein festes Zeitziel. */
  hours: number | null
  note?: string
}

/** Zeitfenster der Erstbehandlung nach Szenario (SSC 2026, vereinfacht). */
export function bundle(s: SepsisScenario): BundleStep[] {
  const shock = s === 'schock'
  const abx: Record<SepsisScenario, number | null> = { schock: 1, wahrscheinlich: 1, moeglich: 3, unwahrscheinlich: null }
  return [
    { label: 'Laktat messen', hours: null, note: s === 'unwahrscheinlich' ? undefined : 'sofort bei Verdacht, bei Erhöhung wiederholen' },
    { label: 'Blutkulturen', hours: abx[s], note: 'vor dem Antibiotikum, ohne es zu verzögern' },
    {
      label: 'Antibiotikum',
      hours: abx[s],
      note:
        s === 'moeglich'
          ? 'nach zeitlich begrenzter Abklärung'
          : s === 'unwahrscheinlich'
            ? 'zurückstellen, engmaschig beobachten'
            : undefined,
    },
    { label: 'Kristalloid ≥ 30 ml/kg', hours: shock ? 3 : null, note: shock ? 'bei Hypoperfusion oder Schock' : undefined },
    { label: 'Vasopressor (MAP 65)', hours: null, note: shock ? 'sobald MAP trotz Volumen zu niedrig; peripher beginnen' : undefined },
    { label: 'Fokussanierung', hours: s === 'unwahrscheinlich' ? null : 6 },
  ]
}

export type InfusionMode = 'kurz' | 'verlaengert' | 'kontinuierlich'

/**
 * Plasmakonzentration (mg/l) eines β-Laktams im Ein-Kompartiment-Modell.
 * 2 g alle 8 h als Kurzinfusion (0,5 h) oder verlängert (3 h), oder 6 g/24 h
 * kontinuierlich nach 2 g Aufsättigung über 0,5 h.
 */
export const BL = { vd: 20, halfLife: 1.5 }

export function betaLactamConc(mode: InfusionMode, t: number, dt = 0.01): number {
  const k = Math.LN2 / BL.halfLife
  let c = 0
  for (let s = 0; s < t; s += dt) {
    let rate = 0
    if (mode === 'kontinuierlich') rate = (s < 0.5 ? 2000 / 0.5 : 0) + 6000 / 24
    else {
      const dur = mode === 'kurz' ? 0.5 : 3
      const ph = s % 8
      rate = ph < dur ? 2000 / dur : 0
    }
    c += (rate / BL.vd - k * c) * dt
  }
  return c
}

/** Anteil der Zeit über der MHK im zweiten Dosierintervall (8–16 h). */
export function fTimeAboveMic(mode: InfusionMode, mic: number): number {
  const dt = 0.02
  const k = Math.LN2 / BL.halfLife
  let c = 0
  let above = 0
  let n = 0
  for (let s = 0; s < 16; s += dt) {
    let rate = 0
    if (mode === 'kontinuierlich') rate = (s < 0.5 ? 2000 / 0.5 : 0) + 6000 / 24
    else {
      const dur = mode === 'kurz' ? 0.5 : 3
      rate = s % 8 < dur ? 2000 / dur : 0
    }
    c += (rate / BL.vd - k * c) * dt
    if (s >= 8) {
      n++
      if (c > mic) above++
    }
  }
  return above / n
}
