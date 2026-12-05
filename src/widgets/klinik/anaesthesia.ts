/**
 * Rechenmodelle für das Kapitel Allgemeinanästhesie (unit-getestet).
 */

/* ---------- Aufnahme von Inhalationsanästhetika ---------- */

export interface Agent {
  name: string
  /** Blut/Gas-Verteilungskoeffizient bei 37 °C. */
  bloodGas: number
  /** Gewebe/Blut-Koeffizient der gefäßreichen Organe. */
  vrgBlood: number
  /** Gewebe/Blut-Koeffizient der Muskulatur. */
  muscleBlood: number
  /** MAC in Vol.-% (40 Jahre, in O₂). */
  mac: number
}

export const AGENTS: Record<string, Agent> = {
  n2o: { name: 'Lachgas', bloodGas: 0.47, vrgBlood: 1.1, muscleBlood: 1.2, mac: 104 },
  desfluran: { name: 'Desfluran', bloodGas: 0.45, vrgBlood: 1.3, muscleBlood: 2.0, mac: 6.0 },
  sevofluran: { name: 'Sevofluran', bloodGas: 0.65, vrgBlood: 1.7, muscleBlood: 3.1, mac: 2.0 },
  isofluran: { name: 'Isofluran', bloodGas: 1.4, vrgBlood: 1.6, muscleBlood: 2.9, mac: 1.15 },
  halothan: { name: 'Halothan', bloodGas: 2.4, vrgBlood: 2.0, muscleBlood: 3.4, mac: 0.75 },
}

export interface UptakeInput {
  agent: Agent
  /** Alveoläre Ventilation in l/min. */
  va?: number
  /** Herzzeitvolumen in l/min. */
  co?: number
  /** FRC in l. */
  frc?: number
}

/**
 * Verhältnis alveolärer zu inspiratorischer Konzentration (FA/FI) über die Zeit.
 *
 * Drei Kompartimente: Lunge (FRC), gefäßreiche Organe (6 l, 75 % des HZV) und
 * Muskulatur (33 l, 20 % des HZV); das Fett wird wegen seiner geringen
 * Durchblutung vernachlässigt. Aufnahme ins Blut = λ(Blut/Gas) · HZV · (FA − Fvenös).
 * Konstante inspiratorische Konzentration, kein Konzentrations- oder Zweitgaseffekt.
 * Rückgabe: Punkte [Minuten, FA/FI].
 */
export function uptakeCurve({ agent, va = 4, co = 5, frc = 2.5 }: UptakeInput, tMax = 30, dt = 0.005) {
  const qV = 0.75 * co
  const qM = 0.2 * co
  const capV = 6 * agent.vrgBlood // Kapazität in Liter Blutäquivalent
  const capM = 33 * agent.muscleBlood
  let fa = 0
  let cv = 0 // Partialdruck (als Fraktion) im Gewebe, gefäßreich
  let cm = 0
  const pts: [number, number][] = [[0, 0]]
  const steps = Math.round(tMax / dt)
  for (let i = 1; i <= steps; i++) {
    const fven = (qV * cv + qM * cm + (co - qV - qM) * 0) / co
    const inflow = va * (1 - fa)
    const uptake = agent.bloodGas * co * (fa - fven)
    fa += ((inflow - uptake) / frc) * dt
    // arterielles Blut mit FA, Gewebe füllt sich
    cv += ((qV * (fa - cv)) / capV) * dt
    cm += ((qM * (fa - cm)) / capM) * dt
    if (i % Math.round(0.1 / dt) === 0) pts.push([i * dt, fa])
  }
  return pts
}

export const faFiAt = (input: UptakeInput, t: number) => {
  const c = uptakeCurve(input, t)
  return c[c.length - 1][1]
}

/* ---------- Kontextsensitive Halbwertszeit ---------- */

/** Mikrokonstanten eines Dreikompartimentmodells in 1/min. */
export interface Pk3 {
  name: string
  k10: number
  k12: number
  k21: number
  k13: number
  k31: number
}

export const PK: Record<string, Pk3> = {
  // Shafer 1990
  fentanyl: { name: 'Fentanyl', k10: 0.0827, k12: 0.471, k21: 0.102, k13: 0.225, k31: 0.006 },
  // Maitre 1987
  alfentanil: { name: 'Alfentanil', k10: 0.091, k12: 0.656, k21: 0.214, k13: 0.113, k31: 0.017 },
  // Gepts 1995
  sufentanil: { name: 'Sufentanil', k10: 0.0645, k12: 0.1086, k21: 0.0245, k13: 0.0229, k31: 0.0013 },
  // Minto 1997, 40 Jahre, 70 kg
  remifentanil: { name: 'Remifentanil', k10: 0.51, k12: 0.4, k21: 0.21, k13: 0.015, k31: 0.014 },
  // Marsh 1991
  propofol: { name: 'Propofol', k10: 0.119, k12: 0.112, k21: 0.055, k13: 0.042, k31: 0.0033 },
}

/**
 * Kontextsensitive Halbwertszeit in Minuten: Zeit bis zum Abfall der
 * Plasmakonzentration auf 50 %, nachdem eine Infusion die Plasmakonzentration
 * für `duration` Minuten konstant gehalten hat (Definition nach Hughes 1992).
 */
export function csht(pk: Pk3, duration: number, dt = 0.02) {
  // Mengen relativ zu V1·C1 = 1
  let a2 = 0
  let a3 = 0
  for (let t = 0; t < duration; t += dt) {
    a2 += (pk.k12 * 1 - pk.k21 * a2) * dt
    a3 += (pk.k13 * 1 - pk.k31 * a3) * dt
  }
  let a1 = 1
  let t = 0
  while (a1 > 0.5 && t < 2000) {
    const d1 = -(pk.k10 + pk.k12 + pk.k13) * a1 + pk.k21 * a2 + pk.k31 * a3
    const d2 = pk.k12 * a1 - pk.k21 * a2
    const d3 = pk.k13 * a1 - pk.k31 * a3
    a1 += d1 * dt
    a2 += d2 * dt
    a3 += d3 * dt
    t += dt
  }
  return t
}

/* ---------- Lungenprotektive Beatmung ---------- */

/** Ideales (vorhergesagtes) Körpergewicht nach ARDSNet in kg. */
export function predictedBodyWeight(heightCm: number, sex: 'm' | 'w') {
  return (sex === 'm' ? 50 : 45.5) + 0.91 * (heightCm - 152.4)
}

/* ---------- Wärmehaushalt ---------- */

/**
 * Typischer Verlauf der Kerntemperatur in Allgemeinanästhesie ohne aktive
 * Wärmung: Umverteilung in der ersten Stunde, danach lineare Phase, ab etwa
 * 3 h Plateau durch wiedereinsetzende Vasokonstriktion. `prewarm` verkleinert
 * den Umverteilungsabfall, `active` halbiert den Abfall der linearen Phase.
 */
export function coreTemperature(tHours: number, { prewarm = false, active = false } = {}) {
  const start = 36.8
  const redistribution = (prewarm ? 0.4 : 1.3) * (1 - Math.exp(-tHours / 0.3))
  const linearRate = active ? 0.15 : 0.45 // °C/h
  const linear = Math.min(Math.max(tHours - 1, 0), 2) * linearRate
  return start - redistribution - linear
}
