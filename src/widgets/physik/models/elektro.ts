/**
 * Rechenmodelle und Daten zum Kapitel physik-elektrizitaet.
 * Liegt in models/, damit es nicht als MDX-Komponente registriert wird.
 */

/** Stromstärke in mA nach dem Ohmschen Gesetz (U in V, R in Ω). */
export function currentMa(voltage: number, resistance: number): number {
  if (resistance <= 0) return Infinity
  return (voltage / resistance) * 1000
}

export interface CurrentEffect {
  ma: number
  label: string
  micro?: boolean
}

/** Schwellen für netzfrequenten Wechselstrom (50 Hz) bei Durchströmung über die Haut bzw. direkt am Herzen. */
export const CURRENT_EFFECTS: CurrentEffect[] = [
  { ma: 0.01, label: 'Grenzwert Typ CF (Normalbetrieb)', micro: true },
  { ma: 0.1, label: 'Kammerflimmern bei Mikroschock', micro: true },
  { ma: 1, label: 'Wahrnehmungsschwelle' },
  { ma: 5, label: 'Schmerz' },
  { ma: 15, label: 'Loslassschwelle überschritten' },
  { ma: 50, label: 'Atemlähmung' },
  { ma: 100, label: 'Kammerflimmern bei Makroschock' },
  { ma: 5000, label: 'anhaltende Kontraktion, Verbrennung' },
]

/** Der schwerste erreichte Makroschock-Effekt für eine Stromstärke (mA). */
export function macroEffect(ma: number): string {
  const reached = CURRENT_EFFECTS.filter((e) => !e.micro && ma >= e.ma)
  return reached.length ? reached[reached.length - 1].label : 'nicht wahrnehmbar'
}

/** Relative Flimmerschwelle in Abhängigkeit von der Frequenz (Minimum bei 50 Hz ≈ 1), schematisch. */
export function relativeThreshold(freqHz: number): number {
  const shape = (f: number) => (1 + (20 / f) ** 2) * (1 + (f / 300) ** 1.1) // Anstieg zu sehr niedrigen und zu hohen Frequenzen
  return shape(freqHz) / shape(50)
}

/** Gespeicherte Energie eines Kondensators in J (C in µF, U in V). */
export function capacitorEnergy(capacitanceUf: number, voltage: number): number {
  return 0.5 * capacitanceUf * 1e-6 * voltage * voltage
}

/** Kondensatorspannung bei Entladung über R (Ω) nach t (ms). */
export function dischargeVoltage(u0: number, capacitanceUf: number, resistance: number, tMs: number): number {
  const tau = resistance * capacitanceUf * 1e-6 * 1000 // ms
  return u0 * Math.exp(-tMs / tau)
}

/** Stromdichte in mA/cm² (I in mA, Fläche in cm²). */
export function currentDensity(ma: number, areaCm2: number): number {
  if (areaCm2 <= 0) return Infinity
  return ma / areaCm2
}

/** Relative Erwärmung ∝ Stromdichte² (bezogen auf eine Referenzfläche). */
export function relativeHeating(areaCm2: number, referenceCm2: number): number {
  return (referenceCm2 / areaCm2) ** 2
}

/** Gleichtaktunterdrückung in dB → Faktor. */
export function cmrrFactor(db: number): number {
  return 10 ** (db / 20)
}

export interface Leakage {
  typ: string
  symbol: string
  normal: number // µA
  fehler: number // µA
  einsatz: string
}

export const LEAKAGE: Leakage[] = [
  { typ: 'Typ B', symbol: 'Körper', normal: 100, fehler: 500, einsatz: 'Anwendungsteil ohne Potenzialtrennung (z. B. OP-Tisch, Patientenliege)' },
  { typ: 'Typ BF', symbol: 'Körper im Quadrat', normal: 100, fehler: 500, einsatz: 'potenzialfreies Anwendungsteil mit Körperkontakt (EKG, NIBP)' },
  { typ: 'Typ CF', symbol: 'Herz', normal: 10, fehler: 50, einsatz: 'direkte Anwendung am Herzen (invasive Druckmessung, Schrittmacher)' },
]

export interface Laser {
  name: string
  wellenlaenge: string
  eindringtiefe: string
  einsatz: string
}

export const LASERS: Laser[] = [
  { name: 'CO₂-Laser', wellenlaenge: '10 600 nm', eindringtiefe: 'sehr gering, von Wasser absorbiert', einsatz: 'Larynx, präzises Schneiden' },
  { name: 'Nd:YAG-Laser', wellenlaenge: '1064 nm', eindringtiefe: 'tief (mehrere mm)', einsatz: 'Tumorabtragung, Koagulation' },
  { name: 'KTP-Laser', wellenlaenge: '532 nm', eindringtiefe: 'gering, von Hämoglobin absorbiert', einsatz: 'gefäßreiche Läsionen, HNO' },
  { name: 'Argon-Laser', wellenlaenge: '488/514 nm', eindringtiefe: 'gering, von Hämoglobin absorbiert', einsatz: 'Ophthalmologie, Dermatologie' },
]

/* ---------------------------------------------------------------------------
 * Wechselstrom: Effektivwert, Impedanz und kapazitive Kopplung
 * ------------------------------------------------------------------------- */

/** Effektivwert einer sinusförmigen Wechselspannung aus dem Scheitelwert. */
export function rmsFromPeak(peak: number): number {
  return peak / Math.SQRT2
}

/** Scheitelwert aus dem Effektivwert; aus 230 V folgen etwa 325 V. */
export function peakFromRms(rms: number): number {
  return rms * Math.SQRT2
}

/** Kapazitiver Blindwiderstand in Ohm: Xc = 1 / (2 π f C), C in Farad. */
export function capacitiveReactance(freqHz: number, capacitanceF: number): number {
  if (freqHz <= 0 || capacitanceF <= 0) return Infinity
  return 1 / (2 * Math.PI * freqHz * capacitanceF)
}

/** Induktiver Blindwiderstand in Ohm: XL = 2 π f L, L in Henry. */
export function inductiveReactance(freqHz: number, inductanceH: number): number {
  return 2 * Math.PI * freqHz * inductanceH
}

/** Impedanz einer Reihenschaltung aus Wirkwiderstand und Blindwiderständen. */
export function impedance(resistance: number, xc: number, xl: number): number {
  return Math.sqrt(resistance ** 2 + (xl - xc) ** 2)
}

/**
 * Kapazitiver Ableitstrom in Mikroampere: Ein Gerätekabel bildet gegen Erde
 * einen Kondensator, über den bei Wechselspannung ein Strom fließt, auch ohne
 * jeden Isolationsfehler. Er steigt mit Frequenz und Kapazität.
 */
export function leakageCurrentUa(voltage: number, freqHz: number, capacitanceNf: number): number {
  const xc = capacitiveReactance(freqHz, capacitanceNf * 1e-9)
  return (voltage / xc) * 1e6
}

/* ---------------------------------------------------------------------------
 * Elektromagnetische Störung implantierter Geräte
 * ------------------------------------------------------------------------- */

export interface InterferenceSource {
  id: string
  label: string
  /** Relatives Störpotenzial, monopolare Elektrochirurgie = 1. */
  risk: number
  note: string
}

/** Störquellen im Operationssaal, nach abnehmendem Störpotenzial geordnet. */
export const INTERFERENCE_SOURCES: InterferenceSource[] = [
  { id: 'monopolar', label: 'monopolare Elektrochirurgie', risk: 1, note: 'Strompfad verläuft durch den Körper, Störsignal im Bereich der Eigenaktion' },
  { id: 'bipolar', label: 'bipolare Elektrochirurgie', risk: 0.15, note: 'Strom fließt nur zwischen den Branchen der Pinzette' },
  { id: 'mrt', label: 'Magnetresonanztomographie', risk: 1, note: 'nur mit MR-tauglichem System und besonderem Programmiermodus' },
  { id: 'nervenstimulator', label: 'Nervenstimulator', risk: 0.2, note: 'niederfrequente Impulse, Abstand zum Aggregat einhalten' },
  { id: 'lithotripsie', label: 'extrakorporale Stoßwellenlithotripsie', risk: 0.5, note: 'Triggerung auf die R-Zacke, Abstand zum Aggregat' },
]

/**
 * Störwirkung in Abhängigkeit vom Abstand zwischen Strompfad und Aggregat.
 * Die Feldstärke nimmt näherungsweise mit dem Quadrat des Abstands ab; ab etwa
 * 15 cm gilt eine Störung als unwahrscheinlich.
 */
export function interferenceRisk(source: InterferenceSource, distanceCm: number): number {
  const d = Math.max(1, distanceCm)
  return Math.min(1, source.risk * (15 / d) ** 2)
}
