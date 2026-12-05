/**
 * Rechenmodelle für das Kapitel „Volumen, Transfusion und Gerinnung“.
 *
 * Alle Modelle sind didaktische Näherungen. Sie geben Größenordnungen und
 * Richtungen wieder, keine gerätespezifischen Referenzwerte.
 */

/* ------------------------------------------------------------------ */
/* Verteilung von Infusionslösungen                                    */
/* ------------------------------------------------------------------ */

export type Solution = 'glucose' | 'crystalloid' | 'colloid'

/** Anteil am Körpergewicht: Gesamtkörperwasser 60 %, davon IZR 40 %, Interstitium 15 %, Plasma 5 %. */
export const COMPARTMENTS = { icf: 0.4, isf: 0.15, plasma: 0.05 } as const

export interface Distribution {
  plasma: number
  isf: number
  icf: number
}

/**
 * Verteilung von 1000 ml einer Lösung nach Äquilibrierung.
 *
 * Glukose 5 % wird zu freiem Wasser und verteilt sich im Gesamtkörperwasser,
 * isotone Kristalloide im Extrazellulärraum. Für Kolloide ist der Verbleib
 * kontextsensitiv: Bei Ersatz eines akuten Blutverlusts (Hypovolämie, intakte
 * Glykokalyx) bleiben etwa 90 % intravasal, als Volumenbolus in Normovolämie
 * nur etwa 40 %, weil die Hypervolämie ANP freisetzt und die Glykokalyx schädigt.
 */
export function distribute(solution: Solution, hypovolaemic: boolean, volume = 1000): Distribution {
  const { icf, isf, plasma } = COMPARTMENTS
  if (solution === 'glucose') {
    const tbw = icf + isf + plasma
    return { plasma: (volume * plasma) / tbw, isf: (volume * isf) / tbw, icf: (volume * icf) / tbw }
  }
  if (solution === 'crystalloid') {
    const ecf = isf + plasma
    return { plasma: (volume * plasma) / ecf, isf: (volume * isf) / ecf, icf: 0 }
  }
  const stay = hypovolaemic ? 0.9 : 0.4
  return { plasma: volume * stay, isf: volume * (1 - stay), icf: 0 }
}

/* ------------------------------------------------------------------ */
/* Zusammensetzung kristalloider Lösungen                              */
/* ------------------------------------------------------------------ */

export interface Composition {
  name: string
  na: number
  cl: number
  k: number
  /** Metabolisierbare Anionen (Laktat, Acetat, Malat) in mmol/l. */
  anions: number
  /** Theoretische Osmolarität in mosmol/l. */
  osm: number
}

export const SOLUTIONS: Composition[] = [
  { name: 'Plasma', na: 142, cl: 103, k: 4.5, anions: 0, osm: 291 },
  { name: 'NaCl 0,9 %', na: 154, cl: 154, k: 0, anions: 0, osm: 308 },
  { name: 'Ringer-Laktat', na: 130, cl: 109, k: 4, anions: 28, osm: 273 },
  { name: 'balanciert', na: 145, cl: 127, k: 4, anions: 29, osm: 309 },
]

/**
 * Effektive Strong Ion Difference einer Infusionslösung nach Metabolisierung
 * der organischen Anionen: Na⁺ + K⁺ − Cl⁻ (Ca²⁺ und Mg²⁺ vernachlässigt).
 * Plasma: etwa 40 mmol/l. NaCl 0,9 % hat eine SID von 0 und senkt daher das
 * Plasmabicarbonat (hyperchlorämische Azidose).
 */
export const infusionSid = (c: Composition) => c.na + c.k - c.cl

/* ------------------------------------------------------------------ */
/* Frank-Starling und Pulsdruckvariation                               */
/* ------------------------------------------------------------------ */

/** Schlagvolumen [ml] in Abhängigkeit von der Vorlast (LVEDV-Index, willkürliche Einheit 0–100). */
export function strokeVolume(preload: number, contractility = 1) {
  return 95 * contractility * (1 - Math.exp(-preload / 28))
}

/**
 * Pulsdruckvariation unter kontrollierter Beatmung: Die zyklische Änderung der
 * Vorlast um ±delta wird über die Steigung der Frank-Starling-Kurve in eine
 * Schlagvolumenschwankung übersetzt. PPV ≈ (SVmax − SVmin) / Mittelwert.
 */
export function pulsePressureVariation(preload: number, delta = 8, contractility = 1) {
  const hi = strokeVolume(preload + delta, contractility)
  const lo = strokeVolume(Math.max(0, preload - delta), contractility)
  return (hi - lo) / ((hi + lo) / 2)
}

/** Volumenreagibel heißt: Schlagvolumenanstieg um mindestens 10–15 % nach Volumengabe. */
export const fluidResponsive = (ppv: number) => ppv > 0.13

/* ------------------------------------------------------------------ */
/* Transfusionsindikation nach Hb (Querschnitts-Leitlinien BÄK 2020)   */
/* ------------------------------------------------------------------ */

export interface TriggerInput {
  hb: number
  /** Eingeschränkte Kompensationsfähigkeit oder Risikofaktoren (KHK, Herzinsuffizienz, zerebrovaskuläre Erkrankung). */
  riskFactors: boolean
  /** Zeichen einer anämischen Hypoxie (physiologische Transfusionstrigger). */
  hypoxiaSigns: boolean
}

export type TriggerVerdict = 'indiziert' | 'eher indiziert' | 'Einzelfall' | 'nicht indiziert'

export function transfusionVerdict({ hb, riskFactors, hypoxiaSigns }: TriggerInput): TriggerVerdict {
  if (hb < 6) return 'indiziert'
  if (hb < 8) return hypoxiaSigns || riskFactors ? 'eher indiziert' : 'nicht indiziert'
  if (hb <= 10) return hypoxiaSigns ? 'Einzelfall' : 'nicht indiziert'
  return 'nicht indiziert'
}

/* ------------------------------------------------------------------ */
/* Viskoelastische Gerinnungsdiagnostik (ROTEM-ähnliches Modell)       */
/* ------------------------------------------------------------------ */

export interface CoagState {
  /** Fibrinogen [g/l], normal 2–4. */
  fibrinogen: number
  /** Thrombozyten [/nl = 1000/µl], normal 150–400. */
  platelets: number
  /** Aktivität der plasmatischen Faktoren, 1 = 100 %. */
  factors: number
  /** Ausmaß einer Hyperfibrinolyse, 0 = keine, 1 = fulminant. */
  lysis: number
  /** Heparineffekt, 0 = keiner, 1 = volle Heparinisierung. */
  heparin: number
}

export const NORMAL_COAG: CoagState = { fibrinogen: 2.8, platelets: 250, factors: 1, lysis: 0, heparin: 0 }

export type Assay = 'EXTEM' | 'FIBTEM' | 'INTEM' | 'HEPTEM'

export interface AssayResult {
  ct: number
  a10: number
  mcf: number
  /** Maximale Lyse in Prozent der MCF innerhalb von 60 min. */
  ml: number
  /** Amplitude [mm] zum Zeitpunkt t [min] nach Teststart. */
  amplitude: (t: number) => number
}

/** Fibrinanteil der Gerinnselfestigkeit [mm]: FIBTEM-MCF. */
const fibrinPart = (fib: number) => 5.5 * fib + 1
/** Thrombozytenanteil [mm], sättigend mit der Thrombozytenzahl. */
const plateletPart = (plt: number) => (55 * plt) / (plt + 60)

export function rotem(assay: Assay, s: CoagState): AssayResult {
  const f = Math.max(0.05, s.factors)
  const heparinActive = assay === 'INTEM' ? s.heparin : 0
  const ctSec =
    assay === 'INTEM' || assay === 'HEPTEM'
      ? (170 / Math.pow(f, 0.8)) * (1 + 4 * heparinActive)
      : 55 / Math.pow(f, 0.8) + 30 * s.heparin * 0.15
  const mcf = assay === 'FIBTEM' ? fibrinPart(s.fibrinogen) : Math.min(80, fibrinPart(s.fibrinogen) + plateletPart(s.platelets))
  const mcfEff = mcf * (1 - 0.5 * heparinActive)
  const tau = 4.6 / Math.pow(f, 0.3) + (assay === 'FIBTEM' ? 0.5 : 0)
  const ctMin = ctSec / 60
  const lysisOnset = 12 + 40 * (1 - s.lysis)
  const lysisFactor = (t: number) => {
    if (s.lysis <= 0) return 1
    const x = (t - ctMin - lysisOnset) / 4
    return 1 - s.lysis * (1 / (1 + Math.exp(-x)))
  }
  const amplitude = (t: number) => {
    if (t <= ctMin) return 0
    const build = mcfEff * (1 - Math.exp(-(t - ctMin) / tau))
    return Math.max(0, build * lysisFactor(t))
  }
  let peak = 0
  let minAfterPeak = Infinity
  for (let t = 0; t <= 60 + ctMin; t += 0.25) {
    const a = amplitude(t)
    if (a >= peak) {
      peak = a
      minAfterPeak = a
    } else minAfterPeak = Math.min(minAfterPeak, a)
  }
  const ml = peak > 0 ? Math.max(0, (peak - minAfterPeak) / peak) * 100 : 0
  return { ct: ctSec, a10: amplitude(ctMin + 10), mcf: peak, ml, amplitude }
}

/** Grenzwerte für ROTEM (vgl. Pütz et al. 2026); gerätespezifisch, hier nur als Lernhilfe. */
export const ROTEM_LIMITS = {
  extemCtMax: 80,
  intemCtMax: 240,
  fibtemA10Min: 12,
  extemA10Min: 40,
  mlMax: 15,
} as const

/** Schrittweise Interpretation nach dem Muster der gängigen Algorithmen. */
export function interpretRotem(s: CoagState): string[] {
  const ex = rotem('EXTEM', s)
  const fib = rotem('FIBTEM', s)
  const inn = rotem('INTEM', s)
  const hep = rotem('HEPTEM', s)
  const out: string[] = []
  if (ex.ml > ROTEM_LIMITS.mlMax) out.push('Hyperfibrinolyse (ML > 15 %): Tranexamsäure.')
  if (fib.a10 < ROTEM_LIMITS.fibtemA10Min) out.push('FIBTEM A10 < 12 mm: Fibrinogenmangel, Fibrinogenkonzentrat 25–50 mg/kg.')
  if (ex.a10 < ROTEM_LIMITS.extemA10Min && fib.a10 >= ROTEM_LIMITS.fibtemA10Min)
    out.push('EXTEM A10 < 40 mm bei normalem FIBTEM: thrombozytäres Defizit, bei Blutung Thrombozytenkonzentrat.')
  if (ex.ct > ROTEM_LIMITS.extemCtMax && fib.a10 >= ROTEM_LIMITS.fibtemA10Min)
    out.push('EXTEM-CT verlängert bei ausreichendem Fibrin: Thrombinbildung vermindert, PPSB 25 U/kg oder Plasma 20–30 ml/kg.')
  if (inn.ct > ROTEM_LIMITS.intemCtMax && hep.ct < inn.ct * 0.75)
    out.push('INTEM-CT verlängert, im HEPTEM verkürzt: Heparinwirkung, ggf. Protamin.')
  if (out.length === 0) out.push('Kein therapiebedürftiger Befund. Bei Blutung chirurgische Ursache und Basisbedingungen prüfen.')
  return out
}

/* ------------------------------------------------------------------ */
/* Blutverlust                                                         */
/* ------------------------------------------------------------------ */

/**
 * Maximal tolerabler Blutverlust nach der logarithmischen Formel
 * MABL = EBV · ln(Hk0 / Hkmin), gilt für isovolämischen Ersatz.
 */
export const maxAllowableBloodLoss = (ebv: number, hct0: number, hctMin: number) => ebv * Math.log(hct0 / hctMin)
