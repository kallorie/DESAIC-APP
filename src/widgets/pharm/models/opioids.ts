/**
 * Rechenmodelle der Opioid- und Analgetikapharmakologie.
 *
 * Die Funktionen sind rein und durch Tests gegen bekannte Kennwerte
 * abgesichert. Alle Modelle sind Näherungen zu Lehrzwecken: Sie geben die
 * Richtung und die Größenordnung der Zusammenhänge wieder, nicht die
 * Pharmakokinetik eines einzelnen Patienten.
 */

/* ------------------------------------------------------------------ */
/* CO2-Antwortkurve                                                    */
/* ------------------------------------------------------------------ */

export interface Co2Response {
  /** Steigung in l/min je mmHg paCO₂. */
  slope: number
  /** Apnoeschwelle: paCO₂, unterhalb dessen die Atmung aussetzt, in mmHg. */
  threshold: number
}

/**
 * Wachzustand ohne Opioid: Steigung 2,5 l/min je mmHg und eine extrapolierte
 * Apnoeschwelle von 37 mmHg. Daraus folgt bei 40 mmHg ein Atemminutenvolumen
 * von 7,5 l/min, also der Ruhewert.
 */
export const CO2_AWAKE: Co2Response = { slope: 2.5, threshold: 37 }

export interface Co2Modifiers {
  /** Opioidwirkung am Atemzentrum, 0 = keine, 1 = maximal im klinischen Bereich. */
  opioid: number
  /** Schlaf oder Sedierung: senkt die Steigung zusätzlich. */
  asleep?: boolean
  /** Schmerzreiz als Atemantrieb: hebt die Ventilation an. */
  pain?: boolean
}

/**
 * Opioide verschieben die CO₂-Antwortkurve nach rechts und flachen sie ab.
 * Modell: Die Steigung fällt um bis zu 70 Prozent, die Apnoeschwelle steigt um
 * bis zu 13 mmHg, also auf 50 mmHg. Schlaf senkt die Steigung um ein weiteres Fünftel, ein
 * Schmerzreiz hebt sie um ein Fünftel und senkt die Schwelle um 3 mmHg.
 */
export function co2Response({ opioid, asleep = false, pain = false }: Co2Modifiers): Co2Response {
  const d = Math.min(Math.max(opioid, 0), 1)
  let slope = CO2_AWAKE.slope * (1 - 0.7 * d)
  let threshold = CO2_AWAKE.threshold + 13 * d
  if (asleep) slope *= 0.8
  if (pain) {
    slope *= 1.2
    threshold -= 3
  }
  return { slope, threshold }
}

/** Atemminutenvolumen in l/min bei gegebenem paCO₂; unterhalb der Schwelle Apnoe. */
export function minuteVentilation(paco2: number, r: Co2Response) {
  return Math.max(0, r.slope * (paco2 - r.threshold))
}

/**
 * paCO₂, der sich einstellt, wenn das Atemzentrum eine konstante CO₂-Produktion
 * abatmen muss. Aus V̇E = slope · (paCO₂ − threshold) und der Hyperbel
 * paCO₂ = k / V̇E folgt eine quadratische Gleichung; k ist so gewählt, dass im
 * Wachzustand ohne Opioid 40 mmHg herauskommen.
 */
export function steadyStatePaco2(r: Co2Response, k = CO2_AWAKE.slope * (40 - CO2_AWAKE.threshold) * 40) {
  const { slope: s, threshold: t } = r
  if (s <= 0) return Infinity
  return (t + Math.sqrt(t * t + (4 * k) / s)) / 2
}

/* ------------------------------------------------------------------ */
/* Kontextsensitive Halbwertszeit                                      */
/* ------------------------------------------------------------------ */

export interface OpioidKinetics {
  name: string
  /** Stützstellen: Infusionsdauer in Minuten und kontextsensitive Halbwertszeit in Minuten. */
  points: [number, number][]
  /** Zeit bis zum Wirkmaximum nach Bolus, in Minuten. */
  peakEffect: number
}

/**
 * Stützstellen aus den Verlaufskurven der Lehrbücher (Zwißler, Kap. 19,
 * Abb. 6, S. 294; Morgan & Mikhail, Kap. 10). Zwischen ihnen wird linear
 * interpoliert; darüber hinaus bleibt der letzte Wert stehen.
 */
export const CSHT: Record<string, OpioidKinetics> = {
  remifentanil: { name: 'Remifentanil', points: [[10, 3], [60, 3.5], [240, 4], [600, 4]], peakEffect: 1.5 },
  alfentanil: { name: 'Alfentanil', points: [[10, 10], [60, 35], [180, 58], [600, 60]], peakEffect: 1.5 },
  sufentanil: { name: 'Sufentanil', points: [[10, 20], [60, 30], [180, 40], [600, 60]], peakEffect: 5 },
  fentanyl: { name: 'Fentanyl', points: [[10, 15], [60, 60], [180, 180], [480, 280], [600, 300]], peakEffect: 5 },
}

/** Kontextsensitive Halbwertszeit in Minuten nach einer Infusion von `minutes`. */
export function contextSensitiveHalftime(drug: OpioidKinetics, minutes: number) {
  const p = drug.points
  if (minutes <= p[0][0]) return p[0][1]
  for (let i = 1; i < p.length; i++) {
    if (minutes <= p[i][0]) {
      const [x0, y0] = p[i - 1]
      const [x1, y1] = p[i]
      return y0 + ((y1 - y0) * (minutes - x0)) / (x1 - x0)
    }
  }
  return p[p.length - 1][1]
}

/* ------------------------------------------------------------------ */
/* Äquianalgetische Dosierung                                          */
/* ------------------------------------------------------------------ */

export interface OpioidPotency {
  id: string
  name: string
  route: 'iv' | 'po' | 'sl' | 'td'
  /** Analgetische Potenz bezogen auf Morphin 10 mg i.v. = 1. */
  potency: number
  /** Übliche Einzeldosis zur Orientierung, in mg (Lernhilfe, keine Verordnung). */
  step: number
  note?: string
}

/**
 * Potenzen bezogen auf Morphin intravenös. Die oralen Werte enthalten den
 * First-Pass-Effekt, deshalb ist orales Morphin mit 1/3 angesetzt.
 * Quellen: Zwißler, Kap. 19, Tab. 8 und 9, S. 310; Morgan & Mikhail, Kap. 10.
 */
export const POTENCIES: OpioidPotency[] = [
  { id: 'morphin-iv', name: 'Morphin i.v.', route: 'iv', potency: 1, step: 1 },
  { id: 'morphin-po', name: 'Morphin oral', route: 'po', potency: 1 / 3, step: 5 },
  { id: 'piritramid-iv', name: 'Piritramid i.v.', route: 'iv', potency: 0.7, step: 1.5 },
  { id: 'hydromorphon-iv', name: 'Hydromorphon i.v.', route: 'iv', potency: 7.5, step: 0.1 },
  { id: 'hydromorphon-po', name: 'Hydromorphon oral', route: 'po', potency: 2.5, step: 0.5 },
  { id: 'oxycodon-po', name: 'Oxycodon oral', route: 'po', potency: 0.67, step: 2.5, note: 'doppelte Potenz von oralem Morphin' },
  { id: 'fentanyl-iv', name: 'Fentanyl i.v.', route: 'iv', potency: 100, step: 0.01 },
  { id: 'sufentanil-iv', name: 'Sufentanil i.v.', route: 'iv', potency: 1000, step: 0.001 },
  { id: 'pethidin-iv', name: 'Pethidin i.v.', route: 'iv', potency: 0.1, step: 10 },
  { id: 'tramadol-po', name: 'Tramadol oral', route: 'po', potency: 0.1, step: 25, note: 'niederpotent, Tageshöchstdosis begrenzt' },
  { id: 'tilidin-po', name: 'Tilidin oral', route: 'po', potency: 0.1, step: 25 },
  { id: 'buprenorphin-sl', name: 'Buprenorphin sublingual', route: 'sl', potency: 25, step: 0.1, note: 'Partialagonist, Ceiling-Effekt' },
]

export const potencyById = (id: string) => POTENCIES.find((p) => p.id === id)!

/** Äquianalgetische Dosis: dieselbe Wirkstärke in der Zielsubstanz, in mg. */
export function equianalgesicDose(fromId: string, dose: number, toId: string) {
  return (dose * potencyById(fromId).potency) / potencyById(toId).potency
}

/** Morphin-i.v.-Äquivalent einer Dosis, in mg. */
export const morphineEquivalent = (id: string, dose: number) => dose * potencyById(id).potency

/**
 * Empfohlene Startdosis bei Opioidrotation: wegen unvollständiger Kreuztoleranz
 * wird die äquianalgetische Dosis um den angegebenen Anteil vermindert.
 */
export function rotationDose(fromId: string, dose: number, toId: string, reduction = 0.3) {
  return equianalgesicDose(fromId, dose, toId) * (1 - reduction)
}

/* ------------------------------------------------------------------ */
/* Dosis-Wirkungs-Kurven: Agonist, Partialagonist, Antagonist          */
/* ------------------------------------------------------------------ */

export interface AgonistProfile {
  /** Maximal erreichbarer Effekt, 1 = voller Agonist. */
  emax: number
  /** Konzentration des halbmaximalen Effekts, in willkürlichen Einheiten. */
  ec50: number
  /** Steilheit der Kurve (Hill-Koeffizient). */
  hill?: number
}

/**
 * Effekt eines Agonisten nach dem Hill-Modell, bei Bedarf in Anwesenheit eines
 * kompetitiven Antagonisten. Der Antagonist verschiebt die EC₅₀ um den Faktor
 * (1 + [B]/K_B) nach rechts, ohne den Maximaleffekt zu senken.
 */
export function agonistEffect(conc: number, p: AgonistProfile, antagonist = 0, kb = 1) {
  const n = p.hill ?? 1.4
  const ec50 = p.ec50 * (1 + antagonist / kb)
  if (conc <= 0) return 0
  return (p.emax * conc ** n) / (conc ** n + ec50 ** n)
}

/** Faktor, um den ein kompetitiver Antagonist die Dosis-Wirkungs-Kurve verschiebt. */
export const doseRatio = (antagonist: number, kb = 1) => 1 + antagonist / kb

/* ------------------------------------------------------------------ */
/* Nichtopioidanalgetika                                               */
/* ------------------------------------------------------------------ */

export interface NonOpioid {
  id: string
  name: string
  /** Selektivität: −1 stark COX-1, 0 unselektiv, +1 stark COX-2. */
  cox: number
  analgesia: 'gut' | 'mittel'
  antiinflammatory: boolean
  /** Wirkung auf die Thrombozytenfunktion. */
  platelets: 'irreversibel' | 'reversibel' | 'gering' | 'keine'
  risks: string[]
}

/** Übersicht der perioperativ gebräuchlichen Nichtopioidanalgetika. */
export const NON_OPIOIDS: NonOpioid[] = [
  {
    id: 'ass',
    name: 'Acetylsalicylsäure',
    cox: -0.8,
    analgesia: 'mittel',
    antiinflammatory: true,
    platelets: 'irreversibel',
    risks: ['Ulkus', 'Blutung', 'Analgetikaasthma', 'Reye-Syndrom bei Kindern'],
  },
  {
    id: 'ibuprofen',
    name: 'Ibuprofen',
    cox: -0.2,
    analgesia: 'gut',
    antiinflammatory: true,
    platelets: 'reversibel',
    risks: ['Ulkus', 'Nierenfunktion', 'Analgetikaasthma'],
  },
  {
    id: 'diclofenac',
    name: 'Diclofenac',
    cox: 0.2,
    analgesia: 'gut',
    antiinflammatory: true,
    platelets: 'reversibel',
    risks: ['Ulkus', 'kardiovaskuläres Risiko', 'Nierenfunktion'],
  },
  {
    id: 'parecoxib',
    name: 'Parecoxib',
    cox: 0.9,
    analgesia: 'gut',
    antiinflammatory: true,
    platelets: 'keine',
    risks: ['kardiovaskuläres Risiko', 'Nierenfunktion', 'Sulfonamidallergie'],
  },
  {
    id: 'metamizol',
    name: 'Metamizol',
    cox: 0,
    analgesia: 'gut',
    antiinflammatory: false,
    platelets: 'gering',
    risks: ['Agranulozytose', 'Hypotension bei schneller Injektion', 'Analgetikaasthma'],
  },
  {
    id: 'paracetamol',
    name: 'Paracetamol',
    cox: 0,
    analgesia: 'mittel',
    antiinflammatory: false,
    platelets: 'keine',
    risks: ['Hepatotoxizität bei Überdosierung'],
  },
]

export const nonOpioidById = (id: string) => NON_OPIOIDS.find((n) => n.id === id)!

/* ---------------------------------------------------------------------------
 * Aktive Metaboliten und Niereninsuffizienz
 * ------------------------------------------------------------------------ */

export interface MetaboliteProfile {
  id: 'morphin' | 'hydromorphon' | 'piritramid' | 'fentanyl' | 'oxycodon'
  name: string
  /** Anteil der Dosis, der als wirksamer oder toxischer Metabolit anfällt. */
  activeFraction: number
  /** Anteil der Elimination des Metaboliten, der von der Niere abhängt. */
  renalShare: number
  metabolite: string
  note: string
}

export const METABOLITES: MetaboliteProfile[] = [
  {
    id: 'morphin',
    name: 'Morphin',
    activeFraction: 0.55,
    renalShare: 0.95,
    metabolite: 'Morphin-6-Glucuronid',
    note: 'wirksamer als Morphin selbst, kumuliert bei Niereninsuffizienz',
  },
  {
    id: 'hydromorphon',
    name: 'Hydromorphon',
    activeFraction: 0.35,
    renalShare: 0.9,
    metabolite: 'Hydromorphon-3-Glucuronid',
    note: 'nicht analgetisch, aber neuroexzitatorisch',
  },
  { id: 'oxycodon', name: 'Oxycodon', activeFraction: 0.15, renalShare: 0.8, metabolite: 'Oxymorphon', note: 'geringer Anteil, Wirkung über CYP2D6' },
  { id: 'piritramid', name: 'Piritramid', activeFraction: 0.05, renalShare: 0.4, metabolite: 'keine relevanten', note: 'überwiegend hepatisch abgebaut' },
  { id: 'fentanyl', name: 'Fentanyl', activeFraction: 0, renalShare: 0, metabolite: 'keine wirksamen', note: 'Norfentanyl ist unwirksam' },
]

/** Faktor, um den sich der Metabolit gegenüber normaler Nierenfunktion anreichert. */
export function metaboliteAccumulation(drug: MetaboliteProfile, gfr: number): number {
  const renalCapacity = Math.max(0.05, Math.min(1, gfr / 90))
  const clearance = (1 - drug.renalShare) + drug.renalShare * renalCapacity
  return drug.activeFraction === 0 ? 1 : 1 / clearance
}

/** Wirksamer Anteil des Metaboliten nach wiederholter Gabe, bezogen auf die Muttersubstanz. */
export function metaboliteBurden(drug: MetaboliteProfile, gfr: number): number {
  return drug.activeFraction * metaboliteAccumulation(drug, gfr)
}
