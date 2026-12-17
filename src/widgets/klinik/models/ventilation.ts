/**
 * Einkompartimentmodell der Lunge für die Beatmungskurven.
 * Einheiten: Druck cmH₂O, Volumen ml, Fluss l/s, Compliance ml/cmH₂O,
 * Resistance cmH₂O/(l/s), Zeit s.
 */

/** Ideales Körpergewicht (predicted body weight) nach ARDSNet in kg. */
export function predictedBodyWeight(heightCm: number, sex: 'm' | 'w') {
  return (sex === 'm' ? 50 : 45.5) + 0.91 * (heightCm - 152.4)
}

export interface VentInput {
  mode: 'vc' | 'pc'
  /** Tidalvolumen in ml (nur VC). */
  vt: number
  /** Inspirationsdruck über PEEP in cmH₂O (nur PC). */
  pinsp?: number
  peep: number
  compliance: number
  resistance: number
  rate: number
  /** Inspirationsanteil am Atemzyklus, z. B. 1/3 für I:E 1:2. */
  inspFraction?: number
  /** Endinspiratorische Pause in s (nur VC). */
  pause?: number
}

export interface VentPoint {
  t: number
  p: number
  flow: number
  vol: number
}

export interface VentResult {
  points: VentPoint[]
  ppeak: number
  pplat: number
  drivingPressure: number
  vt: number
  /** Endexspiratorisches Restvolumen über FRC bei zu kurzer Exspiration (Auto-PEEP-Volumen) in ml. */
  trappedVolume: number
  autoPeep: number
  /** Mechanische Leistung nach der vereinfachten Gattinoni-Formel in J/min. */
  mechanicalPower: number
  tau: number
}

export function simulateBreath(input: VentInput, samples = 240): VentResult {
  const { mode, peep, compliance: C, resistance: R, rate } = input
  const fi = input.inspFraction ?? 1 / 3
  const cycle = 60 / rate
  const tau = (R * C) / 1000
  const pause = mode === 'vc' ? Math.min(input.pause ?? 0.2, cycle * fi * 0.4) : 0
  const ti = cycle * fi
  const tFlow = ti - pause
  const te = cycle - ti

  let vt: number
  if (mode === 'vc') vt = input.vt
  else vt = C * (input.pinsp ?? 0) * (1 - Math.exp(-ti / tau))

  // Ausatmung unvollständig: Restvolumen im Gleichgewicht v_end = (v_end + vt)·e^(−te/τ)
  const k = Math.exp(-te / tau)
  const trapped = (vt * k) / (1 - k)

  const points: VentPoint[] = []
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * cycle
    let vol: number
    let flow: number
    let p: number
    if (t <= ti) {
      if (mode === 'vc') {
        const f = vt / 1000 / tFlow
        if (t <= tFlow) {
          vol = (vt * t) / tFlow
          flow = f
          p = peep + trapped / C + R * f + vol / C
        } else {
          vol = vt
          flow = 0
          p = peep + trapped / C + vt / C
        }
      } else {
        const dp = (input.pinsp ?? 0) - trapped / C
        vol = C * Math.max(0, dp) * (1 - Math.exp(-t / tau))
        flow = ((Math.max(0, dp) / R) * Math.exp(-t / tau))
        p = peep + (input.pinsp ?? 0)
      }
    } else {
      const te0 = t - ti
      const vStart = mode === 'vc' ? vt : C * Math.max(0, (input.pinsp ?? 0) - trapped / C) * (1 - Math.exp(-ti / tau))
      vol = (vStart + trapped) * Math.exp(-te0 / tau) - trapped
      flow = (-(vStart + trapped) / 1000 / tau) * Math.exp(-te0 / tau)
      p = peep
    }
    points.push({ t, p, flow, vol: vol + trapped })
  }
  const pplat = peep + (trapped + vt) / C
  const ppeak = mode === 'vc' ? pplat + (R * vt) / 1000 / tFlow : peep + (input.pinsp ?? 0)
  const autoPeep = trapped / C
  const drivingPressure = vt / C
  const mechanicalPower = 0.098 * rate * (vt / 1000) * (ppeak - drivingPressure / 2)
  return { points, ppeak, pplat, drivingPressure, vt, trappedVolume: trapped, autoPeep, mechanicalPower, tau }
}

/** Horovitz-Quotient (paO₂/FiO₂) in mmHg und Schweregrad nach Berlin- und globaler Definition (intubiert, PEEP ≥ 5). */
export function ardsSeverity(pao2mmHg: number, fio2: number) {
  const pf = pao2mmHg / fio2
  const grade = pf <= 100 ? 'schwer' : pf <= 200 ? 'moderat' : pf <= 300 ? 'mild' : 'kein ARDS'
  return { pf, grade }
}

/** Formen der Patienten-Ventilator-Asynchronie. */
export type Dyssynchrony = 'synchron' | 'flowStarvation' | 'doubleTrigger' | 'ineffectiveEffort' | 'autoTrigger'

export interface SyncPoint extends VentPoint {
  /** Muskeldruck des Patienten in cmH₂O, als positive Anstrengung gezählt. */
  pmus: number
}

export interface SyncResult {
  points: SyncPoint[]
  /** Zahl der vom Gerät gelieferten Atemhübe im Fenster. */
  deliveredBreaths: number
  /** Zahl der Atemanstrengungen des Patienten im Fenster. */
  efforts: number
  /** Asynchrone Ereignisse geteilt durch alle Atemzüge (gelieferte Hübe plus vergebliche Anstrengungen). */
  asynchronyIndex: number
  /** Größtes geliefertes Volumen eines zusammenhängenden Hubs in ml. */
  maxVolume: number
}

const halfSine = (x: number) => (x <= 0 || x >= 1 ? 0 : Math.sin(Math.PI * x))

/**
 * Beatmungskurven mit Atemanstrengung des Patienten. Das Modell ist bewusst einfach:
 * Der Muskeldruck wird als Halbsinus angesetzt und vom Atemwegsdruck abgezogen; im
 * volumenkontrollierten Modus bleibt der Fluss dabei unverändert, weshalb die
 * Druckkurve einsinkt. Die Asynchronieformen unterscheiden sich darin, wann eine
 * Anstrengung einen Hub auslöst und wann nicht.
 */
export function simulateDyssynchrony(
  kind: Dyssynchrony,
  input: VentInput,
  breaths = 3,
  pmusPeak = 8,
  samplesPerBreath = 200,
): SyncResult {
  const base = simulateBreath(input, samplesPerBreath)
  const cycle = 60 / input.rate
  const ti = cycle * (input.inspFraction ?? 1 / 3)
  const points: SyncPoint[] = []
  let deliveredBreaths = 0
  let efforts = 0
  let wasted = 0
  let asynchronous = 0
  let maxVolume = 0

  for (let b = 0; b < breaths; b++) {
    const t0 = b * cycle
    deliveredBreaths += 1
    efforts += 1
    // Zweiter, nicht beantworteter Trigger beziehungsweise zweiter Hub
    if (kind === 'ineffectiveEffort') {
      efforts += 1
      wasted += 1
    }
    if (kind === 'doubleTrigger') deliveredBreaths += 1
    if (kind === 'autoTrigger') deliveredBreaths += 1
    // Der Asynchronieindex zählt nach Thille Trigger- und Zyklusfehler, nicht den Flow-Hunger.
    if (kind !== 'synchron' && kind !== 'flowStarvation') asynchronous += 1

    for (const p of base.points) {
      const t = t0 + p.t
      let paw = p.p
      let flow = p.flow
      let vol = p.vol
      let pmus = 0

      if (kind === 'flowStarvation' && p.t <= ti) {
        pmus = pmusPeak * halfSine(p.t / ti)
        paw -= pmus
      }
      if (kind === 'doubleTrigger') {
        // Der Hub endet, bevor die Anstrengung vorbei ist. Der zweite Hub folgt unmittelbar,
        // ohne dass dazwischen ausgeatmet wird; die Volumina addieren sich.
        const second = p.t - ti
        const tau = (input.resistance * input.compliance) / 1000
        const vFirst = base.vt
        if (p.t <= ti) {
          pmus = pmusPeak * halfSine(p.t / (1.6 * ti))
        } else if (second <= ti) {
          const q = second / ti
          pmus = pmusPeak * halfSine(0.6 + 0.4 * q)
          const stacked = base.points[Math.min(base.points.length - 1, Math.round((q * samplesPerBreath) / 3))]
          vol = vFirst + stacked.vol
          flow = stacked.flow
          paw = input.peep + vol / input.compliance + input.resistance * stacked.flow
        } else {
          const te = second - ti
          vol = (vFirst + base.vt) * Math.exp(-te / tau)
          flow = -vol / 1000 / tau
          paw = input.peep
        }
      }
      if (kind === 'ineffectiveEffort' && p.t > ti) {
        const q = (p.t - ti) / (cycle - ti)
        if (q > 0.12 && q < 0.45) {
          const notch = halfSine((q - 0.12) / 0.33)
          pmus = pmusPeak * notch
          // Die Anstrengung senkt den Atemwegsdruck und bremst den exspiratorischen Fluss,
          // erreicht die Triggerschwelle aber nicht: der Fluss bleibt exspiratorisch.
          paw -= 0.35 * pmus
          flow *= 1 - 0.7 * notch
        }
      }
      if (kind === 'autoTrigger' && p.t > ti) {
        // Ein zusätzlicher, nicht vom Patienten angeforderter Hub in der Exspiration.
        const q = (p.t - ti) / (cycle - ti)
        if (q > 0.4 && q < 0.4 + ti / (cycle - ti)) {
          const extra = base.points[Math.min(base.points.length - 1, Math.round(((q - 0.4) * (cycle - ti) * samplesPerBreath) / cycle))]
          vol = p.vol + extra.vol
          flow = extra.flow
          paw = p.p + extra.vol / input.compliance
        }
      }
      maxVolume = Math.max(maxVolume, vol)
      points.push({ t, p: paw, flow, vol, pmus })
    }
  }

  return {
    points,
    deliveredBreaths,
    efforts,
    asynchronyIndex: asynchronous / (deliveredBreaths + wasted),
    maxVolume,
  }
}

/* ---------------------------------------------------------------------------
 * Extrakorporaler Gasaustausch
 * ------------------------------------------------------------------------ */

export interface EcmoInput {
  /** Blutfluss der Maschine in l/min. */
  flow: number
  /** Herzzeitvolumen des Patienten in l/min. */
  cardiacOutput: number
  /** Anteil des Maschinenflusses, der unmittelbar wieder angesaugt wird (0–1). */
  recirculation: number
  /** Shuntanteil der eigenen Lunge (0 = gesund, 1 = kein Gasaustausch). */
  nativeShunt: number
  /** Sauerstoffverbrauch in ml/min. */
  vo2: number
  /** Hämoglobin in g/dl. */
  hb: number
}

export interface EcmoResult {
  /** Arterielle Sättigung als Anteil. */
  sao2: number
  /** Gemischtvenöse Sättigung als Anteil. */
  svo2: number
  /** Anteil des Herzzeitvolumens, der wirksam durch die Maschine läuft. */
  effectiveFraction: number
  /** Wirksamer Fluss in l/min. */
  effectiveFlow: number
}

/**
 * Vereinfachtes Mischungsmodell der veno-venösen ECMO: Der wirksame Anteil des
 * Herzzeitvolumens wird vollständig oxygeniert, der Rest behält seine venöse
 * Sättigung und passiert die eigene Lunge mit ihrem Shunt.
 */
export function vvEcmo({ flow, cardiacOutput, recirculation, nativeShunt, vo2, hb }: EcmoInput): EcmoResult {
  const effectiveFlow = flow * (1 - recirculation)
  const f = Math.min(1, effectiveFlow / cardiacOutput)
  let svo2 = 0.65
  let sao2 = 0.9
  for (let i = 0; i < 200; i++) {
    const preLung = f * 1 + (1 - f) * svo2
    sao2 = (1 - nativeShunt) * 1 + nativeShunt * preLung
    // Fick: Sättigungsdifferenz aus Verbrauch, Fluss und Hämoglobin.
    const delta = vo2 / (cardiacOutput * 1.34 * hb * 10)
    svo2 = Math.max(0.1, Math.min(sao2, sao2 - delta))
  }
  return { sao2, svo2, effectiveFraction: f, effectiveFlow }
}

/** Kohlendioxidelimination in ml/min aus Blutfluss und Gasfluss (Näherung). */
export function co2Removal(bloodFlowLpm: number, sweepLpm: number): number {
  const capacity = bloodFlowLpm * 100 // etwa 100 ml CO2 je Liter Blutfluss
  const sweepLimit = sweepLpm * 60
  return Math.min(capacity, sweepLimit)
}
