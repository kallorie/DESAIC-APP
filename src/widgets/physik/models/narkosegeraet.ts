/**
 * Rechenmodelle und Daten zum Kapitel physik-narkosegeraet.
 * Liegt in models/, damit es nicht als MDX-Komponente registriert wird.
 */

/** Gasvorrat eines Druckzylinders in Litern bei Atmosphärendruck (Boyle): Wasservolumen · Fülldruck. */
export function cylinderGasVolume(waterVolumeL: number, pressureBar: number): number {
  return waterVolumeL * pressureBar
}

/** Restlaufzeit eines komprimierten Gases in Minuten bei konstantem Flow. */
export function cylinderMinutes(waterVolumeL: number, pressureBar: number, flowLmin: number): number {
  if (flowLmin <= 0) return Infinity
  return cylinderGasVolume(waterVolumeL, pressureBar) / flowLmin
}

/**
 * Anteil des Frischgases, der in einem Bypass-Verdampfer durch die Verdampferkammer
 * strömen muss (splitting ratio Kammer : Gesamtfluss), damit die Zielkonzentration entsteht.
 * Das Kammergas ist mit Dampf gesättigt (Anteil svp / patm).
 */
export function chamberFraction(targetPct: number, svpMmHg: number, patmMmHg = 760): number {
  const c = targetPct / 100
  if (c <= 0) return 0
  if (svpMmHg >= patmMmHg) return NaN // siedet: Bypass-Prinzip versagt
  return (c * (patmMmHg - svpMmHg)) / ((1 - c) * svpMmHg)
}

/** Konzentration am Verdampferauslass in %, wenn ein Anteil f des Frischgases die Kammer durchströmt. */
export function vaporizerOutputPct(fraction: number, svpMmHg: number, patmMmHg = 760): number {
  if (svpMmHg >= patmMmHg) return NaN
  const vapour = (fraction * svpMmHg) / (patmMmHg - svpMmHg)
  return (100 * vapour) / (1 + vapour)
}

export interface Agent {
  key: string
  name: string
  svp: number // mmHg bei 20 °C
  siedepunkt: number // °C
  verdampfer: string
  color: string
}

export const AGENTS: Agent[] = [
  { key: 'sevo', name: 'Sevofluran', svp: 157, siedepunkt: 58.5, verdampfer: 'Bypass-Verdampfer', color: 'var(--brand)' },
  { key: 'iso', name: 'Isofluran', svp: 238, siedepunkt: 48.5, verdampfer: 'Bypass-Verdampfer', color: 'var(--violet)' },
  { key: 'halo', name: 'Halothan', svp: 243, siedepunkt: 50.2, verdampfer: 'Bypass-Verdampfer', color: 'var(--warn)' },
  { key: 'des', name: 'Desfluran', svp: 669, siedepunkt: 22.8, verdampfer: 'beheizter Dual-Gas-Verdampfer (39 °C, 2 bar)', color: 'var(--bad)' },
]

/** Zeitkonstante τ = R · C in Sekunden; R in cmH₂O/(L/s), C in mL/cmH₂O. */
export function timeConstant(resistance: number, complianceMl: number): number {
  return resistance * (complianceMl / 1000)
}

/** Verbleibender Anteil des Volumens nach t Sekunden passiver Exspiration. */
export function remainingFraction(t: number, tau: number): number {
  if (tau <= 0) return 0
  return Math.exp(-t / tau)
}

/** Driving Pressure in cmH₂O: Tidalvolumen (mL) / Compliance (mL/cmH₂O). */
export function drivingPressure(vtMl: number, complianceMl: number): number {
  return vtMl / complianceMl
}

/**
 * Atemwegsdruck bei volumenkontrollierter Beatmung mit konstantem Flow:
 * Spitzendruck = PEEP + Vt/C + R · Flow; Plateaudruck = PEEP + Vt/C.
 */
export function vcvPressures(vtMl: number, complianceMl: number, resistance: number, flowLs: number, peep: number) {
  const plateau = peep + drivingPressure(vtMl, complianceMl)
  return { plateau, peak: plateau + resistance * flowLs }
}

/** Tidalvolumen (mL) bei druckkontrollierter Beatmung nach t Sekunden Inspiration. */
export function pcvVolume(deltaP: number, complianceMl: number, tau: number, t: number): number {
  return deltaP * complianceMl * (1 - Math.exp(-t / tau))
}

export interface Mapleson {
  typ: string
  aufbau: string
  spontan: string
  kontrolliert: string
  einsatz: string
}

export const MAPLESON: Mapleson[] = [
  { typ: 'A (Magill)', aufbau: 'Ventil patientennah, Beutel frischgasnah', spontan: '≈ 1 × AMV', kontrolliert: '> 3 × AMV', einsatz: 'Spontanatmung' },
  { typ: 'B', aufbau: 'Frischgas und Ventil patientennah', spontan: '≈ 2 × AMV', kontrolliert: '≈ 2–2,5 × AMV', einsatz: 'historisch' },
  { typ: 'C', aufbau: 'wie B, kurzer Schlauch', spontan: '≈ 2 × AMV', kontrolliert: '≈ 2–2,5 × AMV', einsatz: 'Notfall, Transport' },
  { typ: 'D (Bain)', aufbau: 'Frischgas patientennah, Ventil am Beutel', spontan: '2–3 × AMV', kontrolliert: '1–2 × AMV', einsatz: 'kontrollierte Beatmung' },
  { typ: 'E (Ayre-T-Stück)', aufbau: 'ohne Beutel und Ventil', spontan: '2–3 × AMV', kontrolliert: 'per Verschluss', einsatz: 'Kinder' },
  { typ: 'F (Jackson-Rees)', aufbau: 'T-Stück mit offenem Beutel', spontan: '2–3 × AMV', kontrolliert: '≈ 2–3 × AMV', einsatz: 'Kinder < 20 kg' },
]

export interface SafetyFeature {
  name: string
  schutz: string
  prinzip: string
}

export const SAFETY: SafetyFeature[] = [
  { name: 'Gasartspezifische Anschlüsse (Pin-Index, NIST)', schutz: 'Verwechslung der Gasquelle', prinzip: 'mechanisch unverwechselbare Anschlüsse' },
  { name: 'Sauerstoffmangelsignal', schutz: 'Ausfall der O₂-Versorgung', prinzip: 'akustischer Alarm bei Druckabfall, vom O₂-Druck gespeist' },
  { name: 'Lachgassperre', schutz: 'Lachgas ohne Sauerstoff', prinzip: 'N₂O-Fluss nur bei ausreichendem O₂-Druck' },
  { name: 'Hypoxieschutz (Link-25, ORC)', schutz: 'hypoxisches Frischgas', prinzip: 'mechanische oder pneumatische Kopplung, FiO₂ ≥ 0,25' },
  { name: 'Verdampferverriegelung', schutz: 'zwei Verdampfer gleichzeitig', prinzip: 'nur ein Verdampfer gleichzeitig öffnbar' },
  { name: 'Füllsysteme (agent-specific)', schutz: 'falsches Volatile im Verdampfer', prinzip: 'farbcodierter, substanzspezifischer Füllstutzen' },
  { name: 'Druckbegrenzung (APL, Pmax)', schutz: 'Barotrauma', prinzip: 'einstellbares Überdruckventil, Druckalarm' },
  { name: 'Gasmessung (FiO₂, etCO₂, Volatile)', schutz: 'Hypoxie, Rückatmung, Überdosierung', prinzip: 'kontinuierliche Messung mit Alarmgrenzen' },
]

/* ---------------------------------------------------------------------------
 * Gasbilanz der Niedrigflussnarkose
 * ------------------------------------------------------------------------- */

/**
 * Sauerstoffaufnahme in ml/min nach der Brody-Formel: 10 · kg^0,75. Sie ist der
 * einzige Anteil des Frischgases, der dem System tatsächlich entzogen wird, und
 * damit die untere Grenze jedes Frischgasflusses.
 */
export function oxygenUptake(weightKg: number): number {
  return 10 * weightKg ** 0.75
}

/**
 * Rückatmungsanteil: Wie viel des eingeatmeten Volumens stammt aus dem
 * Kreissystem und nicht aus dem Frischgas.
 */
export function rebreathedFraction(fgfLmin: number, minuteVolumeLmin: number): number {
  if (minuteVolumeLmin <= 0) return 0
  return Math.max(0, 1 - fgfLmin / minuteVolumeLmin)
}

/**
 * Zeitkonstante des Kreissystems in Minuten: Systemvolumen geteilt durch den
 * Frischgasfluss abzüglich der Aufnahme. Je niedriger der Fluss, desto träger
 * folgt die Konzentration im System einer Änderung am Verdampfer.
 */
export function systemTimeConstant(systemVolumeL: number, fgfLmin: number, uptakeLmin: number): number {
  const net = fgfLmin - uptakeLmin
  if (net <= 0) return Infinity
  return systemVolumeL / net
}

/**
 * Notwendiger Sauerstoffanteil im Frischgas, damit die inspiratorische
 * Konzentration im Fließgleichgewicht ein Ziel erreicht: Die Aufnahme entzieht
 * dem Frischgas reinen Sauerstoff, sodass der Rest aufkonzentriert wird.
 */
export function requiredFreshGasO2(fgfLmin: number, uptakeLmin: number, targetFiO2: number): number {
  if (fgfLmin <= uptakeLmin) return 1
  return Math.min(1, (targetFiO2 * (fgfLmin - uptakeLmin) + uptakeLmin) / fgfLmin)
}

/** Dampfvolumen je Milliliter flüssigen Anästhetikums bei 20 °C, in Millilitern. */
export const VAPOUR_PER_ML: Record<string, number> = { sevo: 183, iso: 195, halo: 227, des: 210 }

/**
 * Verbrauch an flüssigem Anästhetikum in ml/h aus Frischgasfluss und
 * eingestellter Konzentration — der Zusammenhang, der den Kostenvorteil der
 * Niedrigflussnarkose erklärt.
 */
export function liquidConsumptionMlPerHour(agentKey: string, percent: number, fgfLmin: number): number {
  const vapour = VAPOUR_PER_ML[agentKey] ?? 200
  return (fgfLmin * 1000 * (percent / 100) * 60) / vapour
}
