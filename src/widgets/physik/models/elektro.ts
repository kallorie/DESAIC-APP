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
