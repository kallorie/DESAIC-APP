/**
 * Vereinfachtes Spektralmodell des frontalen EEG unter Anästhetika.
 *
 * Das Spektrum ist die Summe aus einem 1/f-Hintergrund und gaußförmigen Gipfeln
 * in den klassischen Frequenzbändern. Die Amplituden je Substanz und Narkosetiefe
 * sind didaktische Näherungen an die publizierten Signaturen (Purdon et al. 2015,
 * Guay et al. 2025), keine Messwerte. Die Tiefe ist dimensionslos: 0 = wach,
 * 0,2 = Sedierung, 0,5 = chirurgische Narkose, 0,8 = tiefe Narkose.
 */

export type Substance = 'propofol' | 'sevofluran' | 'ketamin' | 'dexmedetomidin' | 'lachgas' | 'remifentanil'

export const SUBSTANCE_LABEL: Record<Substance, string> = {
  propofol: 'Propofol',
  sevofluran: 'Sevofluran',
  ketamin: 'Ketamin',
  dexmedetomidin: 'Dexmedetomidin',
  lachgas: 'Lachgas',
  remifentanil: 'Remifentanil (hoch dosiert)',
}

/** Komponenten mit Mittenfrequenz und Breite in Hz. */
export const COMPONENTS = {
  slow: { f: 0.7, w: 0.6 },
  delta: { f: 2.5, w: 1.1 },
  theta: { f: 6, w: 1.1 },
  alpha: { f: 10, w: 1.2 },
  spindle: { f: 12.5, w: 1.4 },
  beta: { f: 18, w: 3.5 },
  gamma: { f: 32, w: 5 },
} as const

export type Component = keyof typeof COMPONENTS
export type Amplitudes = Record<Component, number>

/** Frequenzbänder nach Purdon et al. 2015, Tab. 1. */
export const BANDS = [
  { name: 'Slow', lo: 0.1, hi: 1 },
  { name: 'Delta', lo: 1, hi: 4 },
  { name: 'Theta', lo: 5, hi: 8 },
  { name: 'Alpha', lo: 9, hi: 12 },
  { name: 'Beta', lo: 13, hi: 25 },
  { name: 'Gamma', lo: 26, hi: 80 },
] as const

const AWAKE: Amplitudes = { slow: 3, delta: 3, theta: 1, alpha: 1.5, spindle: 0, beta: 2, gamma: 1.5 }

const z = (p: Partial<Amplitudes>): Amplitudes => ({ slow: 0, delta: 0, theta: 0, alpha: 0, spindle: 0, beta: 0, gamma: 0, ...p })

/** Stützstellen je Substanz bei Tiefe 0,2 / 0,5 / 0,8. */
const KEYFRAMES: Record<Substance, [Amplitudes, Amplitudes, Amplitudes]> = {
  propofol: [
    z({ slow: 6, delta: 6, theta: 2, alpha: 4, beta: 9, gamma: 1 }),
    z({ slow: 40, delta: 30, theta: 3, alpha: 30, beta: 1, gamma: 0.2 }),
    z({ slow: 60, delta: 40, theta: 3, alpha: 12, beta: 0.4, gamma: 0.1 }),
  ],
  sevofluran: [
    z({ slow: 6, delta: 6, theta: 2, alpha: 5, beta: 7, gamma: 1 }),
    z({ slow: 40, delta: 30, theta: 12, alpha: 28, beta: 1, gamma: 0.2 }),
    z({ slow: 60, delta: 40, theta: 18, alpha: 14, beta: 0.4, gamma: 0.1 }),
  ],
  ketamin: [
    z({ slow: 6, delta: 5, theta: 2, alpha: 1, beta: 5, gamma: 6 }),
    z({ slow: 20, delta: 12, theta: 4, alpha: 2, beta: 7, gamma: 10 }),
    z({ slow: 35, delta: 20, theta: 8, alpha: 1.5, beta: 6, gamma: 8 }),
  ],
  dexmedetomidin: [
    z({ slow: 15, delta: 12, theta: 1, alpha: 1, spindle: 3, beta: 0.8, gamma: 0.3 }),
    z({ slow: 40, delta: 30, theta: 2, alpha: 1, spindle: 6, beta: 0.4, gamma: 0.2 }),
    z({ slow: 55, delta: 35, theta: 2, alpha: 0.5, spindle: 3, beta: 0.3, gamma: 0.1 }),
  ],
  lachgas: [
    z({ slow: 2, delta: 2, theta: 1, alpha: 1, beta: 6, gamma: 5 }),
    z({ slow: 2, delta: 2, theta: 1, alpha: 1, beta: 8, gamma: 7 }),
    z({ slow: 2, delta: 2, theta: 1, alpha: 1, beta: 8, gamma: 7 }),
  ],
  remifentanil: [
    z({ slow: 8, delta: 8, theta: 1, alpha: 1, beta: 1.5, gamma: 0.8 }),
    z({ slow: 25, delta: 25, theta: 3, alpha: 1, beta: 0.8, gamma: 0.3 }),
    z({ slow: 40, delta: 35, theta: 3, alpha: 0.8, beta: 0.5, gamma: 0.2 }),
  ],
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Relativer Faktor der frontalen Alpha-Leistung mit dem Alter (1 bis etwa 25 Jahre, danach abnehmend). */
export function alphaAgeFactor(age: number) {
  return clamp(1 - Math.max(0, age - 25) / 70, 0.12, 1)
}

/** Relativer Faktor der Gesamtleistung mit dem Alter. */
export function powerAgeFactor(age: number) {
  return clamp(1 - Math.max(0, age - 25) / 110, 0.35, 1)
}

const lerp = (a: Amplitudes, b: Amplitudes, t: number): Amplitudes => {
  const out = { ...a }
  for (const k of Object.keys(a) as Component[]) out[k] = a[k] + (b[k] - a[k]) * t
  return out
}

/** Amplituden (lineare Leistung) für Substanz, Tiefe und Alter. */
export function amplitudes(substance: Substance, depth: number, age: number): Amplitudes {
  const d = clamp(depth, 0, 1)
  const [k1, k2, k3] = KEYFRAMES[substance]
  let a: Amplitudes
  if (d <= 0.2) a = lerp(AWAKE, k1, d / 0.2)
  else if (d <= 0.5) a = lerp(k1, k2, (d - 0.2) / 0.3)
  else if (d <= 0.8) a = lerp(k2, k3, (d - 0.5) / 0.3)
  else a = lerp(k3, { ...k3, slow: k3.slow * 0.7, delta: k3.delta * 0.7, alpha: k3.alpha * 0.5 }, (d - 0.8) / 0.2)
  const fa = alphaAgeFactor(age)
  const fp = powerAgeFactor(age)
  const out = { ...a }
  for (const k of Object.keys(out) as Component[]) out[k] *= fp
  out.alpha *= fa
  out.spindle *= fa
  return out
}

/** Lineare Leistung bei Frequenz f [Hz]. */
export function powerAt(a: Amplitudes, f: number) {
  let p = 6 / (1 + f)
  for (const k of Object.keys(COMPONENTS) as Component[]) {
    const c = COMPONENTS[k]
    p += a[k] * Math.exp(-((f - c.f) ** 2) / (2 * c.w * c.w))
  }
  return p
}

export const toDb = (p: number) => 10 * Math.log10(Math.max(p, 1e-6))

/** Spektrum auf einem Raster von fMin bis fMax. */
export function spectrum(a: Amplitudes, fMin = 0.5, fMax = 30, step = 0.25) {
  const out: { f: number; p: number }[] = []
  for (let f = fMin; f <= fMax + 1e-9; f += step) out.push({ f, p: powerAt(a, f) })
  return out
}

/** Frequenz, unterhalb der der Anteil q der Gesamtleistung liegt (q = 0,5: Medianfrequenz, 0,95: SEF95). */
export function edgeFrequency(spec: { f: number; p: number }[], q: number) {
  const total = spec.reduce((s, x) => s + x.p, 0)
  let acc = 0
  for (const x of spec) {
    acc += x.p
    if (acc >= q * total) return x.f
  }
  return spec[spec.length - 1].f
}

/** Narkosetiefe, ab der unter GABAergen Substanzen Burst Suppression auftritt; im Alter früher. */
export function burstThreshold(substance: Substance, age: number) {
  if (substance !== 'propofol' && substance !== 'sevofluran') return Infinity
  return 0.92 - Math.max(0, age - 25) * 0.004
}

/** Burst-Suppression-Ratio (Anteil der Zeit in Suppression, 0–1) als Näherung. */
export function burstSuppressionRatio(substance: Substance, depth: number, age: number) {
  const thr = burstThreshold(substance, age)
  if (!Number.isFinite(thr)) return 0
  return clamp((depth - thr) / 0.25, 0, 0.95)
}

/** Deterministischer Pseudozufall für reproduzierbare Kurven. */
export function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

/**
 * Synthetisches Roh-EEG [µV] über `seconds` Sekunden mit `rate` Punkten pro Sekunde.
 * Jede Komponente wird aus drei benachbarten Sinusschwingungen mit festen Phasen gebildet.
 * `bsr` > 0 schaltet Suppressionsphasen ein (Amplitude < 5 µV).
 */
export function rawEeg(a: Amplitudes, seconds: number, rate = 100, seed = 7, bsr = 0) {
  const r = rng(seed)
  const parts: { f: number; amp: number; ph: number }[] = []
  for (const k of Object.keys(COMPONENTS) as Component[]) {
    const c = COMPONENTS[k]
    for (let i = 0; i < 3; i++) {
      const f = Math.max(0.3, c.f + (i - 1) * c.w * 0.6 + (r() - 0.5) * 0.3)
      parts.push({ f, amp: Math.sqrt(a[k]) * 2.2 * (i === 1 ? 1 : 0.6), ph: r() * Math.PI * 2 })
    }
  }
  // Suppressionsmuster: Bursts von 1–2 s, Pausen entsprechend der BSR
  const env: boolean[] = []
  if (bsr > 0) {
    let t = 0
    while (t < seconds * rate) {
      const burst = Math.round((0.8 + r() * 1.2) * rate)
      const pause = Math.round(((burst / rate) * bsr) / (1 - bsr) * rate * (0.7 + r() * 0.6))
      for (let i = 0; i < burst; i++) env.push(true)
      for (let i = 0; i < pause; i++) env.push(false)
      t += burst + pause
    }
  }
  const out: number[] = []
  for (let i = 0; i < seconds * rate; i++) {
    const t = i / rate
    let v = 0
    for (const p of parts) v += p.amp * Math.sin(2 * Math.PI * p.f * t + p.ph)
    v += (r() - 0.5) * 3
    if (bsr > 0 && !env[i]) v = (r() - 0.5) * 4
    out.push(v)
  }
  return out
}

/** Tiefe im zeitlichen Ablauf einer Modellnarkose von 60 min mit Einleitung, Erhaltung und Ausleitung. */
export function depthProfile(t: number, target: number, substance: Substance) {
  const peak = substance === 'propofol' ? Math.min(1, target + 0.3) : target
  if (t < 5) return 0
  if (t < 6) return peak * (t - 5)
  if (t < 12) return peak + (target - peak) * ((t - 6) / 6)
  if (t < 48) return target
  if (t < 55) return target * (1 - (t - 48) / 7)
  return 0
}

/** Farbskala: niedrige Leistung hell, mittlere blau, hohe rot. */
export function heat(x: number) {
  const v = Math.min(1, Math.max(0, x))
  if (v < 0.5) return `color-mix(in srgb, var(--fig-ven) ${Math.round(v * 2 * 100)}%, var(--fig-fill))`
  return `color-mix(in srgb, var(--fig-art) ${Math.round((v - 0.5) * 2 * 100)}%, var(--fig-ven))`
}

