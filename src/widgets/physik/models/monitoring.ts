/**
 * Rechenmodelle und Daten zum Kapitel physik-monitoring.
 * Liegt in models/, damit es nicht als MDX-Komponente registriert wird.
 */

/** mmHg je cm Wassersäule (Dichte Quecksilber 13,6 g/cm³): 10 mm / 13,6. */
export const MMHG_PER_CM = 10 / 13.6

/**
 * Messfehler durch die Höhe des Druckwandlers relativ zum Referenzpunkt.
 * Positive Höhe = Wandler über dem Herzen → Anzeige zu niedrig (negativer Fehler).
 */
export function hydrostaticError(heightCm: number): number {
  return -heightCm * MMHG_PER_CM
}

/** Amplitudenverhältnis eines Systems zweiter Ordnung bei der Frequenz f. */
export function amplitudeRatio(f: number, fn: number, zeta: number): number {
  const r = f / fn
  return 1 / Math.sqrt((1 - r * r) ** 2 + (2 * zeta * r) ** 2)
}

/** Phasenverschiebung (rad) eines Systems zweiter Ordnung bei der Frequenz f. */
export function phaseLag(f: number, fn: number, zeta: number): number {
  const r = f / fn
  return Math.atan2(2 * zeta * r, 1 - r * r)
}

/** Fourier-Komponenten einer schematischen arteriellen Druckkurve (Amplitude in mmHg, Phase in rad). */
export const ART_HARMONICS: { a: number; phi: number }[] = [
  { a: 18, phi: -1.4 },
  { a: 9, phi: -2.2 },
  { a: 5, phi: -2.9 },
  { a: 2.6, phi: -3.6 },
  { a: 1.4, phi: -4.3 },
  { a: 0.8, phi: -5.0 },
  { a: 0.5, phi: -5.7 },
  { a: 0.3, phi: -6.4 },
]

/** Arterieller Druck zum Zeitpunkt t (s); optional durch ein Messsystem (fn, ζ) verformt. */
export function arterialPressure(t: number, hr: number, mean: number, system?: { fn: number; zeta: number }): number {
  const f0 = hr / 60
  let p = mean
  ART_HARMONICS.forEach((h, i) => {
    const f = f0 * (i + 1)
    const gain = system ? amplitudeRatio(f, system.fn, system.zeta) : 1
    const lag = system ? phaseLag(f, system.fn, system.zeta) : 0
    p += h.a * gain * Math.cos(2 * Math.PI * f * t + h.phi - lag)
  })
  return p
}

/** Sprungantwort (Schnellspültest) eines Systems zweiter Ordnung, normiert auf 0 → 1 → 0-Abfall. */
export function flushResponse(t: number, fn: number, zeta: number): number {
  const wn = 2 * Math.PI * fn
  if (zeta < 1) {
    const wd = wn * Math.sqrt(1 - zeta * zeta)
    return Math.exp(-zeta * wn * t) * (Math.cos(wd * t) + ((zeta * wn) / wd) * Math.sin(wd * t))
  }
  if (zeta === 1) return Math.exp(-wn * t) * (1 + wn * t)
  const s = Math.sqrt(zeta * zeta - 1)
  const r1 = -wn * (zeta - s)
  const r2 = -wn * (zeta + s)
  return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1)
}

/** Verhältnis zweier aufeinanderfolgender Überschwinger bei Dämpfung ζ. */
export function overshootRatio(zeta: number): number {
  if (zeta >= 1) return 0
  return Math.exp((-2 * Math.PI * zeta) / Math.sqrt(1 - zeta * zeta))
}

/** Dämpfungskoeffizient aus dem Amplitudenverhältnis zweier Nachschwinger. */
export function dampingFromRatio(ratio: number): number {
  const l = Math.log(ratio)
  return -l / Math.sqrt(4 * Math.PI * Math.PI + l * l)
}

/** Oszillationsamplitude (relativ) in der Manschette bei gegebenem Manschettendruck. */
export function oscillationAmplitude(cuff: number, map: number, width = 22): number {
  return Math.exp(-(((cuff - map) / width) ** 2))
}

/** Empirische Kalibrierkurve des Pulsoxymeters: R = (AC660/DC660)/(AC940/DC940). */
export function spo2FromRatio(r: number): number {
  return Math.max(0, Math.min(100, 110 - 25 * r))
}

/** Widerstand eines NTC-Thermistors (Ω) nach der B-Parameter-Gleichung. */
export function thermistorResistance(tempC: number, r25 = 10000, beta = 3950): number {
  const t = tempC + 273.15
  return r25 * Math.exp(beta * (1 / t - 1 / 298.15))
}

/** Thermospannung eines Thermoelements Kupfer/Konstantan (µV), linear genähert. */
export function thermocoupleVoltage(deltaC: number, seebeck = 40): number {
  return seebeck * deltaC
}

export type CapnoPattern = 'normal' | 'obstruktion' | 'rueckatmung' | 'spontan'

export const CAPNO_PATTERNS: { key: CapnoPattern; label: string; note: string }[] = [
  { key: 'normal', label: 'normal', note: 'Phase I Totraumgas, Phase II steiler Anstieg, Phase III flaches Plateau, Phase 0 Inspiration.' },
  { key: 'obstruktion', label: 'Bronchospasmus', note: 'Ungleichmäßige Entleerung: Phase II flacher, Phase III steigt kontinuierlich an („Haifischflosse“).' },
  { key: 'rueckatmung', label: 'Rückatmung', note: 'Die Basislinie erreicht null nicht mehr: erschöpfter Atemkalk oder defektes Inspirationsventil.' },
  { key: 'spontan', label: 'Eigenatmung', note: 'Einkerbung im Plateau (Curare-Kerbe): Zwerchfellaktivität bei nachlassender Relaxierung.' },
]

/** Schematischer CO₂-Verlauf (mmHg) über einen Atemzyklus von 4 s. */
export function capnogram(t: number, pattern: CapnoPattern): number {
  const cycle = 4
  const x = ((t % cycle) + cycle) % cycle
  const base = pattern === 'rueckatmung' ? 8 : 0
  const peak = 38
  // Exspiration 0–2,6 s, Inspiration 2,6–4 s
  if (x < 0.35) return base
  if (x < 2.6) {
    const e = x - 0.35
    if (pattern === 'obstruktion') {
      return base + (peak - base) * (1 - Math.exp(-e / 0.9)) * (0.75 + 0.12 * e)
    }
    const rise = 1 - Math.exp(-e / 0.12)
    let v = base + (peak - 2 - base) * rise + 1.0 * e
    if (pattern === 'spontan' && x > 1.6 && x < 1.9) v -= 9 * Math.sin(((x - 1.6) / 0.3) * Math.PI)
    return v
  }
  const end = capnogram(2.599, pattern)
  const k = (x - 2.6) / 0.15
  return k >= 1 ? base : end - (end - base) * k
}

export interface GasMethod {
  methode: string
  gase: string
  prinzip: string
}

export const GAS_METHODS: GasMethod[] = [
  { methode: 'Infrarotabsorption', gase: 'CO₂, N₂O, Volatile', prinzip: 'Moleküle mit ≥ 2 verschiedenen Atomen absorbieren IR-Licht; Absorption ∝ Konzentration' },
  { methode: 'Paramagnetische Messung', gase: 'O₂', prinzip: 'O₂ wird vom Magnetfeld angezogen; schnelle Messung Atemzug für Atemzug' },
  { methode: 'Galvanische Brennstoffzelle', gase: 'O₂', prinzip: 'O₂-Reduktion erzeugt Strom ∝ Partialdruck; langsam, verbraucht sich' },
  { methode: 'Massenspektrometrie', gase: 'alle Gase', prinzip: 'Trennung ionisierter Moleküle nach Masse-Ladungs-Verhältnis' },
  { methode: 'Raman-Streuung', gase: 'O₂, N₂, CO₂, N₂O, Volatile', prinzip: 'Laserlicht wird molekülspezifisch frequenzverschoben gestreut' },
]

/**
 * Doppler-Gleichung für die Ultraschalldiagnostik.
 * Die Frequenzverschiebung ist doppelt so groß wie beim einfachen Doppler-Effekt,
 * weil der Reflektor Empfänger und Sender zugleich ist.
 */
export const SPEED_OF_SOUND = 1540 // m/s im Weichteilgewebe

export function dopplerShift(fTransmit: number, velocity: number, angleDeg: number): number {
  return (2 * fTransmit * velocity * Math.cos((angleDeg * Math.PI) / 180)) / SPEED_OF_SOUND
}

/** Aus der gemessenen Verschiebung zurückgerechnete Geschwindigkeit bei angenommenem Winkel. */
export function dopplerVelocity(fTransmit: number, shift: number, angleDeg: number): number {
  return (shift * SPEED_OF_SOUND) / (2 * fTransmit * Math.cos((angleDeg * Math.PI) / 180))
}

/** Relativer Fehler der Geschwindigkeit, wenn statt des wahren Winkels 0 Grad angenommen wird. */
export function angleError(angleDeg: number): number {
  return 1 / Math.cos((angleDeg * Math.PI) / 180) - 1
}

/** Eindringtiefe und axiale Auflösung hängen gegenläufig von der Sendefrequenz ab. */
export function ultrasoundDepth(mhz: number): { depthCm: number; resolutionMm: number } {
  return { depthCm: 60 / mhz, resolutionMm: 1.54 / mhz }
}

/** Herzzeitvolumen nach dem Fick-Prinzip: VO₂ geteilt durch die arteriovenöse Sauerstoffdifferenz. */
export function fickCardiacOutput(vo2MlMin: number, cao2: number, cvo2: number): number {
  const avd = cao2 - cvo2
  return avd > 0 ? vo2MlMin / (avd * 10) : NaN
}

/** Stewart-Hamilton: Herzzeitvolumen umgekehrt proportional zur Fläche unter der Thermodilutionskurve. */
export function thermodilutionCo(areaK: number): number {
  return areaK > 0 ? 60 / areaK : NaN
}
