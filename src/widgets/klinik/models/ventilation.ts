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
