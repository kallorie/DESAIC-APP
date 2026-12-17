/**
 * Rechenmodelle zur Thermoregulation.
 *
 * Die Funktionen bilden die Lehrbuchzusammenhänge nach: Kern-Schale-Modell und
 * Wärmebilanz, thermoregulatorische Schwellen und der interthreshold range,
 * der dreiphasige Temperaturverlauf unter Allgemeinanästhesie, die Einteilung
 * der Hypothermie, der Stoffwechselabfall je Grad sowie die Dantrolendosis bei
 * maligner Hyperthermie. Alle Werte sind gerundete Modellwerte.
 */

// --- Kern und Schale -------------------------------------------------------

/** Normale Kerntemperatur in °C. */
export const CORE_NORMAL = 37
/** Normalbereich der Kerntemperatur in °C. */
export const CORE_RANGE = [36.5, 37.5] as const

/**
 * Temperatur der Körperschale in °C bei gegebener Umgebungstemperatur. Die
 * Schale liegt in kühler Umgebung mehrere Grad unter dem Kern, gleicht sich in
 * warmer Umgebung aber an. Modell: Schale = Kern − Gradient, Gradient fällt
 * linear von 4 °C bei 20 °C Umgebung auf 0 °C bei Umgebungstemperatur = Kern.
 */
export function shellTemperature(ambient: number, core = CORE_NORMAL): number {
  const gradient = Math.max(0, Math.min(4, ((core - ambient) / (core - 20)) * 4))
  return core - gradient
}

// --- Thermoregulatorische Schwellen ----------------------------------------

/**
 * Schwellen der thermoregulatorischen Antworten im Wachzustand in °C. Zwischen
 * der oberen (Schwitzen) und der unteren Schwelle (Vasokonstriktion) liegt der
 * schmale interthreshold range, in dem keine Gegenregulation einsetzt.
 */
export const THRESHOLDS_AWAKE = {
  sweating: 37.0,
  vasoconstriction: 36.8,
  shivering: 35.5,
} as const

/**
 * Unter Allgemeinanästhesie sind die Schwellen gespreizt: die kalte Schwelle
 * fällt deutlich, die warme steigt leicht, der interthreshold range weitet sich
 * von etwa 0,2 °C auf etwa 2 bis 4 °C.
 */
export const THRESHOLDS_ANESTHESIA = {
  sweating: 37.5,
  vasoconstriction: 34.5,
  shivering: 33.5,
} as const

/** Breite des interthreshold range in °C, wach oder unter Anästhesie. */
export function interthresholdRange(anesthetized: boolean): number {
  const t = anesthetized ? THRESHOLDS_ANESTHESIA : THRESHOLDS_AWAKE
  return +(t.sweating - t.vasoconstriction).toFixed(1)
}

// --- Temperaturverlauf unter Anästhesie ------------------------------------

/**
 * Kerntemperatur in °C nach `minutes` Minuten Allgemeinanästhesie. Dreiphasig:
 * (1) rasche Umverteilung in der ersten Stunde durch anästhesiebedingte
 * Vasodilatation, (2) langsamer linearer Verlust über mehrere Stunden,
 * (3) Plateau, wenn die thermoregulatorische Vasokonstriktion wieder einsetzt.
 */
export function anesthesiaCore(minutes: number, start = CORE_NORMAL): number {
  const redistribution = 1.1 // °C in der ersten Stunde
  const linearRate = 0.3 / 60 // °C pro Minute in Phase 2
  const plateau = start - 2.5 // Plateauniveau
  if (minutes <= 60) {
    return start - redistribution * (minutes / 60)
  }
  const afterRedistribution = start - redistribution
  const t2 = Math.min(minutes - 60, 180)
  const core = afterRedistribution - linearRate * t2
  return Math.max(core, plateau)
}

/** Typischer Kernabfall durch Umverteilung in der ersten Stunde in °C. */
export const REDISTRIBUTION_DROP = 1.1

// --- Wärmeverlustwege ------------------------------------------------------

/** Anteile der Wärmeverlustwege in Prozent (perioperative Richtwerte). */
export const HEAT_LOSS_PATHS = [
  { weg: 'Strahlung', anteil: 40, hinweis: 'Infrarot an kältere Flächen, unabhängig vom Kontakt' },
  { weg: 'Konvektion', anteil: 30, hinweis: 'bewegte Luft am Körper, im klimatisierten Saal hoch' },
  { weg: 'Evaporation', anteil: 20, hinweis: 'Verdunstung über Haut, Atemwege und OP-Feld' },
  { weg: 'Konduktion', anteil: 5, hinweis: 'direkter Kontakt mit kühlem Tisch und Infusionen' },
  { weg: 'Atmung', anteil: 5, hinweis: 'Erwärmung und Befeuchtung der Atemluft' },
] as const

/** Summe der Verlustanteile; muss 100 ergeben. */
export function heatLossTotal(): number {
  return HEAT_LOSS_PATHS.reduce((s, p) => s + p.anteil, 0)
}

// --- Hypothermie -----------------------------------------------------------

export type HypothermiaGrade = 'normotherm' | 'mild' | 'moderat' | 'schwer'

/** Einteilung der Hypothermie nach Kerntemperatur in °C. */
export function hypothermiaGrade(core: number): HypothermiaGrade {
  if (core >= 35) return 'normotherm'
  if (core >= 32) return 'mild'
  if (core >= 28) return 'moderat'
  return 'schwer'
}

export const HYPOTHERMIA_EFFECTS = [
  { feld: 'Gerinnung', wirkung: 'Enzyme und Thrombozyten gehemmt, mehr Blutverlust' },
  { feld: 'Wundinfektion', wirkung: 'weniger Perfusion und O₂, Infektrate steigt' },
  { feld: 'Kardial', wirkung: 'Shivering und Katecholamine heben den O₂-Bedarf' },
  { feld: 'Pharmakokinetik', wirkung: 'Relaxanzien und Anästhetika wirken verlängert' },
  { feld: 'Aufwachen', wirkung: 'Shivering vervielfacht den O₂-Verbrauch' },
] as const

// --- Stoffwechsel und Zittern ----------------------------------------------

/**
 * Relativer Stoffwechsel bei einer Kerntemperaturänderung um `deltaT` °C. Je
 * Grad Abfall sinkt der Sauerstoffverbrauch um etwa 8 % (Q₁₀ ≈ 2,2).
 */
export function metabolicRateFactor(deltaT: number): number {
  return +Math.pow(1.08, deltaT).toFixed(3)
}

/** Faktor, um den postoperatives Zittern den O₂-Verbrauch anheben kann. */
export const SHIVERING_O2_FACTOR = 3

// --- Maligne Hyperthermie --------------------------------------------------

/** Auslöser und sichere Mittel bei bekannter MH-Veranlagung. */
export const MH_TRIGGERS = ['volatile Anästhetika (Sevofluran, Desfluran, Isofluran)', 'Succinylcholin'] as const
export const MH_SAFE = ['Propofol und andere intravenöse Hypnotika', 'Opioide', 'nicht-depolarisierende Relaxanzien', 'Lokalanästhetika', 'Lachgas'] as const

export const MH_SIGNS = [
  { zeichen: 'Anstieg des endexspiratorischen CO₂', stellenwert: 'frühestes und empfindlichstes Zeichen' },
  { zeichen: 'Masseterspasmus, generalisierte Rigidität', stellenwert: 'früh, besonders nach Succinylcholin' },
  { zeichen: 'Tachykardie und Arrhythmie', stellenwert: 'früh, unspezifisch' },
  { zeichen: 'Hyperthermie', stellenwert: 'spätes Zeichen, bis 1 °C alle 5 min' },
  { zeichen: 'Hyperkaliämie, Azidose, Myoglobinurie', stellenwert: 'Rhabdomyolyse im Verlauf' },
] as const

/** Initiale Dantrolendosis in mg bei gegebenem Körpergewicht (2,5 mg/kg). */
export function dantroleneInitialDose(weightKg: number): number {
  return +(2.5 * weightKg).toFixed(0)
}

/** Maximale kumulative Dantrolendosis in mg (10 mg/kg). */
export function dantroleneMaxDose(weightKg: number): number {
  return +(10 * weightKg).toFixed(0)
}

// --- Fieber und andere Hyperthermien ---------------------------------------

export const HYPERTHERMIA_DDX = [
  { bild: 'Fieber', mechanismus: 'Sollwert angehoben (Pyrogene)', schluessel: 'reagiert auf Antipyretika' },
  { bild: 'Maligne Hyperthermie', mechanismus: 'Kalziumfreisetzung im Muskel (RyR1)', schluessel: 'CO₂-Anstieg, Rigidität, Dantrolen' },
  { bild: 'Malignes neuroleptisches Syndrom', mechanismus: 'Dopaminblockade', schluessel: 'Neuroleptika, Verlauf über Tage, Rigidität' },
  { bild: 'Serotonin-Syndrom', mechanismus: 'serotonerge Überaktivität', schluessel: 'Klonus, Hyperreflexie, Stunden' },
] as const

// --- Temperaturmessung -----------------------------------------------------

export const TEMPERATURE_SITES = [
  { ort: 'Pulmonalarterie', typ: 'Kern', hinweis: 'Goldstandard, invasiv' },
  { ort: 'distaler Ösophagus', typ: 'Kern', hinweis: 'intraoperativer Standard' },
  { ort: 'Nasopharynx', typ: 'Kern', hinweis: 'nähe Hypothalamus, einfach' },
  { ort: 'Blase, Rektum', typ: 'Kern (träge)', hinweis: 'verzögert bei raschen Änderungen' },
  { ort: 'Trommelfell', typ: 'Kern', hinweis: 'infrarot, lagerungsabhängig' },
  { ort: 'Haut, Axilla', typ: 'peripher', hinweis: 'unterschätzt den Kern' },
] as const

/**
 * Dantrolen: Bedarf an Durchstechflaschen und Lösungsvolumen.
 * Klassische Zubereitung: 20 mg je Flasche in 60 ml Aqua; nanokristalline
 * Zubereitung: 250 mg je Flasche in 5 ml Aqua.
 */
export type DantroleneForm = 'klassisch' | 'nanokristallin'

export interface DantroleneDose {
  mg: number
  vials: number
  solventMl: number
}

export function dantroleneDose(weightKg: number, mgPerKg: number, form: DantroleneForm): DantroleneDose {
  const mg = weightKg * mgPerKg
  const perVial = form === 'klassisch' ? 20 : 250
  const solventPerVial = form === 'klassisch' ? 60 : 5
  const vials = Math.ceil(mg / perVial)
  return { mg, vials, solventMl: vials * solventPerVial }
}

export interface ShiveringDrug {
  name: string
  dose: string
  note: string
}

export const SHIVERING_DRUGS: ShiveringDrug[] = [
  { name: 'Pethidin', dose: '0,35 mg/kg i.v.', note: 'wirksamste Einzelsubstanz, κ-Agonismus; Atemdepression, nicht mit MAO-Hemmern' },
  { name: 'Clonidin', dose: '0,15 mg i.v.', note: 'senkt die Zitterschwelle zentral; Bradykardie und Hypotonie' },
  { name: 'Tramadol', dose: '0,5–1 mg/kg i.v.', note: 'Alternative; Übelkeit, Vorsicht bei serotonerger Medikation' },
  { name: 'Konvektionswärmer', dose: 'Hautaufwärmung', note: 'behandelt die Ursache, wirkt aber langsam' },
]
