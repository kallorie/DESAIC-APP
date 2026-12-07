/**
 * Vereinfachte Modelle zur Reanimation. Sie dienen der Veranschaulichung von
 * Zusammenhängen und nicht der Vorhersage im Einzelfall.
 */

/** Überlebenswahrscheinlichkeit nach beobachtetem Kammerflimmern (illustrativ). */
export const SURVIVAL_START = 0.7
/** Relative Abnahme je Minute ohne Wiederbelebung bzw. mit Laienreanimation. */
export const DECLINE_NO_CPR = 0.1
export const DECLINE_CPR = 0.035

export function survivalAfterDelay(minutes: number, cpr: boolean): number {
  const k = cpr ? DECLINE_CPR : DECLINE_NO_CPR
  return SURVIVAL_START * Math.pow(1 - k, Math.max(0, minutes))
}

export interface CppSample {
  t: number
  cpp: number
  compressing: boolean
}

/**
 * Koronarer Perfusionsdruck während der Thoraxkompression: Er baut sich über
 * mehrere Kompressionen bis zu einem Plateau auf und fällt in jeder Pause rasch ab.
 * pause: Unterbrechung nach je 30 Kompressionen in Sekunden (0 = kontinuierlich).
 */
export function cppSeries(pause: number, duration = 60, rate = 110, dt = 0.05) {
  const PLATEAU = 25
  const TAU_UP = 6
  const TAU_DOWN = 1.8
  const period = 60 / rate
  const block = 30 * period
  const out: CppSample[] = []
  let cpp = 0
  let compressTime = 0
  for (let t = 0; t <= duration + 1e-9; t += dt) {
    const cyc = pause > 0 ? t % (block + pause) : t
    const compressing = pause === 0 || cyc < block
    if (compressing) {
      cpp += ((PLATEAU - cpp) * dt) / TAU_UP
      compressTime += dt
    } else {
      cpp -= (cpp * dt) / TAU_DOWN
    }
    out.push({ t, cpp, compressing })
  }
  const mean = out.reduce((a, s) => a + s.cpp, 0) / out.length
  return { samples: out, mean, fraction: compressTime / (duration + dt) }
}

export type RhythmGroup = 'defibrillierbar' | 'nicht defibrillierbar'

export interface ArrestEvent {
  /** Zyklus von je 2 Minuten, ab 1. */
  cycle: number
  shock: boolean
  drugs: string[]
}

/**
 * Ablauf der ersten Zyklen nach dem ALS-Algorithmus: Adrenalin 1 mg bei
 * defibrillierbarem Rhythmus nach dem dritten Schock, sonst sofort, dann alle
 * 3–5 min (hier jeder zweite Zyklus); Amiodaron 300 mg nach dem dritten und
 * 150 mg nach dem fünften Schock.
 */
export function arrestTimeline(group: RhythmGroup, cycles = 6): ArrestEvent[] {
  const ev: ArrestEvent[] = []
  for (let c = 1; c <= cycles; c++) {
    const shock = group === 'defibrillierbar'
    const drugs: string[] = []
    const firstAdr = shock ? 3 : 1
    if (c >= firstAdr && (c - firstAdr) % 2 === 0) drugs.push('Adrenalin 1 mg')
    if (shock && c === 3) drugs.push('Amiodaron 300 mg')
    if (shock && c === 5) drugs.push('Amiodaron 150 mg')
    ev.push({ cycle: c, shock, drugs })
  }
  return ev
}

/** Kumulierte Adrenalinmenge in mg nach n Zyklen. */
export function cumulativeAdrenaline(group: RhythmGroup, cycles: number): number {
  return arrestTimeline(group, cycles).filter((e) => e.drugs.includes('Adrenalin 1 mg')).length
}

/** Schematische EKG-Streifen (mV) als Funktion der Zeit in Sekunden. */
export function rhythmSample(kind: 'vf' | 'vt' | 'asystolie' | 'pea', t: number): number {
  switch (kind) {
    case 'vf': {
      const env = 0.55 + 0.35 * Math.sin(2 * Math.PI * 0.35 * t)
      return (
        env *
        (0.6 * Math.sin(2 * Math.PI * 4.7 * t) + 0.35 * Math.sin(2 * Math.PI * 6.9 * t + 1.3) + 0.2 * Math.sin(2 * Math.PI * 3.1 * t + 0.4))
      )
    }
    case 'vt': {
      const ph = (t * 3) % 1
      return 1.1 * Math.sin(2 * Math.PI * ph) * (ph < 0.6 ? 1 : 0.5)
    }
    case 'asystolie':
      return 0.03 * Math.sin(2 * Math.PI * 0.3 * t)
    case 'pea': {
      const ph = (t * 1.2) % 1
      const p = 0.12 * Math.exp(-(((ph - 0.12) / 0.03) ** 2))
      const qrs = 1.0 * Math.exp(-(((ph - 0.3) / 0.012) ** 2)) - 0.2 * Math.exp(-(((ph - 0.33) / 0.012) ** 2))
      const tw = 0.25 * Math.exp(-(((ph - 0.6) / 0.06) ** 2))
      return p + qrs + tw
    }
  }
}

/** Schematischer Kapnogrammverlauf (mmHg) während Reanimation mit ROSC bei tRosc. */
export function etco2Trend(t: number, tRosc: number): number {
  if (t < tRosc) return 22 + 6 * Math.min(1, t / 60)
  return 28 + 14 * (1 - Math.exp(-(t - tRosc) / 8))
}
