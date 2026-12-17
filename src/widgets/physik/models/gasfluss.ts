/**
 * Rechenmodelle und Datentabellen zu Gasgesetzen, Druckgasen und Strömung.
 *
 * Die Funktionen bilden grundlegende physikalische Zusammenhänge der Anästhesie
 * nach: das Boyle-Mariotte-Gesetz, den Druckverlauf im Sauerstoff- und im
 * Lachgaszylinder, den laminaren Fluss nach Hagen-Poiseuille und die
 * Reynolds-Zahl. Die Tabellen fassen die Gasgesetze, kritischen Temperaturen und
 * Transportgesetze zusammen. Alle Werte sind gerundete Modell- und
 * Orientierungswerte.
 */

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

// --- Gasgesetze ------------------------------------------------------------

export const GAS_LAWS = [
  { name: 'Boyle-Mariotte', konstant: 'Temperatur', beziehung: 'p · V = konstant', aussage: 'Druck und Volumen sind umgekehrt proportional' },
  { name: 'Gay-Lussac (Charles)', konstant: 'Druck', beziehung: 'V / T = konstant', aussage: 'Volumen und absolute Temperatur sind proportional' },
  { name: 'Amontons', konstant: 'Volumen', beziehung: 'p / T = konstant', aussage: 'Druck und absolute Temperatur sind proportional' },
  { name: 'Avogadro', konstant: 'Druck und Temperatur', beziehung: 'V / n = konstant', aussage: 'gleiche Volumina enthalten gleich viele Teilchen' },
  { name: 'allgemeine Gasgleichung', konstant: '—', beziehung: 'p · V = n · R · T', aussage: 'verbindet alle Zustandsgrößen eines idealen Gases' },
] as const

/** Volumen nach Boyle-Mariotte bei konstanter Temperatur: V₂ = p₁ · V₁ / p₂. */
export function boyleVolume(p1: number, v1: number, p2: number): number {
  if (p2 <= 0) return 0
  return (p1 * v1) / p2
}

// --- Kritische Temperatur und Dampfdruck -----------------------------------

export const CRITICAL_TEMPS = [
  { gas: 'Sauerstoff', kritischeTemp: '−118 °C', bemerkung: 'bei Raumtemperatur stets gasförmig; Zylinder enthält komprimiertes Gas' },
  { gas: 'Lachgas (N₂O)', kritischeTemp: '36,5 °C', bemerkung: 'bei Raumtemperatur verflüssigbar; Zylinder enthält Flüssigkeit und Dampf' },
  { gas: 'Kohlendioxid', kritischeTemp: '31 °C', bemerkung: 'knapp oberhalb Raumtemperatur; ähnlich wie Lachgas' },
  { gas: 'Luft', kritischeTemp: '−141 °C', bemerkung: 'stets gasförmig gelagert' },
] as const

// --- Gase im Druckzylinder -------------------------------------------------

/** Manometerdruck in bar eines vollen bis leeren Sauerstoffzylinders (reines Gas). */
export function o2CylinderPressure(contentFraction: number): number {
  return Math.round(137 * clamp(contentFraction, 0, 1))
}

/**
 * Manometerdruck in bar eines Lachgaszylinders. Solange flüssiges N₂O vorhanden
 * ist, zeigt das Manometer den konstanten Sättigungsdampfdruck (etwa 44 bar bei
 * 20 °C). Erst wenn alle Flüssigkeit verdampft ist (hier unterhalb etwa 25 %
 * Füllung), fällt der Druck ab. Der Manometerdruck ist daher kein Maß für den
 * Inhalt eines Lachgaszylinders.
 */
export function n2oCylinderPressure(contentFraction: number): number {
  const f = clamp(contentFraction, 0, 1)
  const liquidGone = 0.25
  if (f >= liquidGone) return 44
  return Math.round(44 * (f / liquidGone))
}

// --- Partialdrücke (Dalton) ------------------------------------------------

export const AIR_COMPOSITION = [
  { gas: 'Stickstoff', anteil: 78, color: 'var(--fig-ven)' },
  { gas: 'Sauerstoff', anteil: 21, color: 'var(--fig-art)' },
  { gas: 'Argon und übrige', anteil: 1, color: 'var(--muted)' },
] as const

// --- Strömung --------------------------------------------------------------

export const FLOW_TYPES = [
  { typ: 'laminar', profil: 'parabolisch, geordnet', abhaengig: 'proportional zur Druckdifferenz (Hagen-Poiseuille)', beispiel: 'niedrige Flüsse, glatte Röhren' },
  { typ: 'turbulent', profil: 'ungeordnet, flaches Profil', abhaengig: 'proportional zur Wurzel der Druckdifferenz', beispiel: 'hohe Flüsse, Verzweigungen, Stenosen' },
] as const

/**
 * Relativer laminarer Fluss nach Hagen-Poiseuille bei Änderung des Radius um den
 * Faktor ratio. Da der Fluss mit der vierten Potenz des Radius skaliert, führt
 * eine Verdopplung des Radius zum 16-fachen Fluss.
 */
export function poiseuilleRelative(radiusRatio: number): number {
  return Math.pow(Math.max(0, radiusRatio), 4)
}

/**
 * Laminarer Volumenfluss nach Hagen-Poiseuille in willkürlichen Einheiten:
 * Q = π · Δp · r⁴ / (8 · η · L).
 */
export function poiseuilleFlow(deltaP: number, radius: number, length: number, viscosity: number): number {
  if (length <= 0 || viscosity <= 0) return 0
  return (Math.PI * deltaP * Math.pow(radius, 4)) / (8 * viscosity * length)
}

/**
 * Reynolds-Zahl Re = ρ · v · d / η. Oberhalb etwa 2000 bis 4000 schlägt die
 * Strömung von laminar in turbulent um.
 */
export function reynolds(density: number, velocity: number, diameter: number, viscosity: number): number {
  if (viscosity <= 0) return 0
  return (density * velocity * diameter) / viscosity
}

// --- Diffusion und Löslichkeit ---------------------------------------------

export const TRANSPORT_LAWS = [
  { gesetz: 'Graham (Diffusion)', aussage: 'Diffusionsrate umgekehrt proportional zur Wurzel der Molekülmasse', bedeutung: 'leichte Gase diffundieren schneller' },
  { gesetz: 'Fick (Diffusion)', aussage: 'Fluss proportional zu Fläche und Konzentrationsgradient, umgekehrt zur Dicke', bedeutung: 'Gasaustausch an der Alveolarmembran' },
  { gesetz: 'Henry (Löslichkeit)', aussage: 'gelöste Gasmenge proportional zum Partialdruck über der Flüssigkeit', bedeutung: 'Aufnahme von Anästhesiegasen ins Blut' },
] as const

// --- Druckeinheiten ---------------------------------------------------------

export type PressureUnit = 'kPa' | 'mmHg' | 'cmH2O' | 'bar' | 'atm' | 'psi'

/** Pascal je Einheit */
export const PRESSURE_UNITS: Record<PressureUnit, number> = {
  kPa: 1000,
  mmHg: 133.322,
  cmH2O: 98.0665,
  bar: 100000,
  atm: 101325,
  psi: 6894.76,
}

export function convertPressure(value: number, from: PressureUnit, to: PressureUnit): number {
  return (value * PRESSURE_UNITS[from]) / PRESSURE_UNITS[to]
}

// --- Feuchte ------------------------------------------------------------------

/** Sättigungsdampfdruck von Wasser in kPa nach der Magnus-Formel (−45 bis 60 °C). */
export function saturationVapourPressure(tempC: number): number {
  return 0.6112 * Math.exp((17.62 * tempC) / (243.12 + tempC))
}

/** Absolute Feuchte in mg/l (= g/m³) bei gegebener Temperatur und relativer Feuchte in %. */
export function absoluteHumidity(tempC: number, relativePercent: number): number {
  const e = saturationVapourPressure(tempC) * 1000 * (relativePercent / 100)
  return ((e * 0.018015) / (8.314 * (tempC + 273.15))) * 1000
}
