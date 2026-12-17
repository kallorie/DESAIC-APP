/**
 * Rechenmodelle und Datentabellen zum vegetativen Nervensystem.
 *
 * Die Funktionen bilden die Lehrbuchzusammenhänge nach: die Baroreflexantwort
 * der Herzfrequenz auf den Blutdruck und die biphasische Wirkung von Atropin auf
 * die Herzfrequenz. Die Tabellen fassen Aufbau, Überträgerstoffe, Rezeptoren und
 * die wichtigsten Pharmaka zusammen. Alle Werte sind gerundete Modellwerte.
 */

// --- Aufbau von Sympathikus und Parasympathikus ----------------------------

export const ANS_COMPARISON = [
  { merkmal: 'Ursprung', sym: 'thorakolumbal (T1–L2)', para: 'kraniosakral (Hirnnerven, S2–S4)' },
  { merkmal: 'Ganglien', sym: 'grenzstrangnah; kurze prä-, lange postgangl.', para: 'organnah; lange prä-, kurze postgangl.' },
  { merkmal: 'präganglionär', sym: 'Acetylcholin (nikotinisch, Nn)', para: 'Acetylcholin (nikotinisch, Nn)' },
  { merkmal: 'postganglionär', sym: 'Noradrenalin (adrenerg)', para: 'Acetylcholin (muskarinisch)' },
  { merkmal: 'Grundfunktion', sym: 'Leistung und Abwehr (fight or flight)', para: 'Erholung und Verdauung (rest and digest)' },
] as const

/** Ausnahmen vom adrenergen postganglionären Prinzip des Sympathikus. */
export const SYMPATHETIC_CHOLINERGIC = [
  'Schweißdrüsen (muskarinisch cholinerg trotz sympathisch)',
  'Nebennierenmark (präganglionär innerviert, setzt Adrenalin frei)',
] as const

// --- Organwirkungen --------------------------------------------------------

export const ORGAN_EFFECTS = [
  { organ: 'Herz', sym: 'Frequenz ↑, Kontraktilität ↑ (β₁)', para: 'Frequenz ↓ (M₂)' },
  { organ: 'Gefäße', sym: 'Konstriktion (α₁), Dilatation (β₂)', para: 'kaum innerviert' },
  { organ: 'Bronchien', sym: 'Dilatation (β₂)', para: 'Konstriktion, Sekretion (M₃)' },
  { organ: 'Pupille', sym: 'Mydriasis (α₁)', para: 'Miosis (M₃)' },
  { organ: 'Magen-Darm', sym: 'Motilität ↓', para: 'Motilität ↑, Sekretion ↑ (M₃)' },
  { organ: 'Drüsen', sym: 'Schweiß ↑ (cholinerg)', para: 'Speichel, Tränen ↑ (M₃)' },
] as const

// --- Cholinerge und adrenerge Rezeptoren -----------------------------------

export const CHOLINERGIC_RECEPTORS = [
  { rezeptor: 'Nn (nikotinisch neuronal)', ort: 'vegetative Ganglien, Nebennierenmark', typ: 'Ionenkanal' },
  { rezeptor: 'Nm (nikotinisch muskulär)', ort: 'motorische Endplatte', typ: 'Ionenkanal' },
  { rezeptor: 'M₁', ort: 'ZNS, Magen (Belegzellen)', typ: 'Gq' },
  { rezeptor: 'M₂', ort: 'Herz (Sinus- und AV-Knoten)', typ: 'Gi' },
  { rezeptor: 'M₃', ort: 'glatte Muskulatur, Drüsen', typ: 'Gq' },
] as const

export const ADRENERGIC_RECEPTORS = [
  { rezeptor: 'α₁', wirkung: 'Vasokonstriktion, Mydriasis', gProtein: 'Gq' },
  { rezeptor: 'α₂', wirkung: 'präsynaptische Hemmung, Sedierung', gProtein: 'Gi' },
  { rezeptor: 'β₁', wirkung: 'Inotropie, Chronotropie', gProtein: 'Gs' },
  { rezeptor: 'β₂', wirkung: 'Broncho- und Vasodilatation', gProtein: 'Gs' },
] as const

// --- Acetylcholin-Zyklus ---------------------------------------------------

export const ACH_CYCLE = {
  synthese: 'Cholin + Acetyl-CoA → Acetylcholin (Cholinacetyltransferase)',
  speicherung: 'Verpackung in präsynaptische Vesikel',
  freisetzung: 'Ca²⁺-abhängige Exozytose nach Depolarisation',
  abbau: 'Acetylcholinesterase spaltet in Cholin und Acetat (innerhalb von Millisekunden)',
  wiederaufnahme: 'Cholin wird präsynaptisch rückaufgenommen (geschwindigkeitsbestimmend)',
} as const

// --- Anticholinergika ------------------------------------------------------

export const ANTICHOLINERGICS = [
  { name: 'Atropin', zns: 'ja (tertiär)', tachykardie: 'stark', antisialagog: 'mäßig', wirkdauer: 'kurz', besonderheit: 'Mittel der Wahl bei Bradykardie' },
  { name: 'Glycopyrronium', zns: 'nein (quartär)', tachykardie: 'mäßig', antisialagog: 'stark', wirkdauer: 'länger', besonderheit: 'kein zentrales Syndrom, mit Neostigmin kombiniert' },
  { name: 'Scopolamin', zns: 'ja (tertiär)', tachykardie: 'gering', antisialagog: 'stark', wirkdauer: 'lang', besonderheit: 'sedierend, antiemetisch, Delirrisiko' },
] as const

// --- Cholinesterasehemmer --------------------------------------------------

export const CHOLINESTERASE_INHIBITORS = [
  { name: 'Neostigmin', zns: 'nein (quartär)', einsatz: 'Antagonisierung nicht-depolarisierender Relaxanzien', dauer: 'mittel' },
  { name: 'Pyridostigmin', zns: 'nein (quartär)', einsatz: 'Myasthenia gravis (Dauertherapie)', dauer: 'lang' },
  { name: 'Physostigmin', zns: 'ja (tertiär)', einsatz: 'zentrales anticholinerges Syndrom', dauer: 'kurz' },
  { name: 'Edrophonium', zns: 'nein (quartär)', einsatz: 'diagnostischer Test (historisch)', dauer: 'sehr kurz' },
] as const

/** Abgrenzung von cholinerger und myasthenischer Krise. */
export const CRISIS = {
  cholinerg: { ursache: 'Überdosierung von Cholinesterasehemmern', zeichen: 'Miosis, Hypersalivation, Bradykardie, Faszikulationen, Schwäche (muskarinerg + nikotinisch)' },
  myasthen: { ursache: 'zu wenig Cholinesterasehemmer, Erkrankungsschub', zeichen: 'Schwäche, Ptosis, Dyspnoe ohne muskarinerge Überaktivität' },
} as const

// --- Baroreflex ------------------------------------------------------------

/**
 * Herzfrequenz in Schlägen pro Minute als Baroreflexantwort auf den mittleren
 * arteriellen Druck. Steigt der Druck, senken die Barorezeptoren über den
 * Parasympathikus die Frequenz; fällt er, steigt sie. Baseline 70/min bei
 * 90 mmHg, Steigung etwa −0,7/min je mmHg, begrenzt auf 40 bis 130/min.
 */
export function baroreflexHeartRate(mapMmHg: number): number {
  const hr = 70 - 0.7 * (mapMmHg - 90)
  return Math.round(Math.max(40, Math.min(130, hr)))
}

// --- Atropin-Dosiswirkung --------------------------------------------------

/**
 * Herzfrequenz in Schlägen pro Minute nach einer Atropindosis in mg. Niedrige
 * Dosen (< 0,5 mg) können über eine zentrale Vaguswirkung paradox die Frequenz
 * senken; höhere Dosen blockieren die muskarinerge Vagusbremse am Herzen und
 * heben die Frequenz auf ein Plateau von etwa 120/min an. Baseline 70/min.
 */
export function atropineHeartRate(doseMg: number): number {
  const base = 70
  if (doseMg <= 0) return base
  if (doseMg < 0.5) {
    // zentrale, paradoxe Bradykardie bei sehr kleiner Dosis
    return Math.round(base - 8 * (doseMg / 0.5) * (1 - doseMg / 0.5) * 2)
  }
  // ab 0,5 mg zunehmende Tachykardie bis zum Plateau
  const rise = 50 * (1 - Math.exp(-(doseMg - 0.5) / 0.7))
  return Math.round(Math.min(120, base + rise))
}

// --- Autonome Reflexe in der Anästhesie ------------------------------------

export const AUTONOMIC_REFLEXES = [
  { reflex: 'Okulokardialer Reflex', ausloeser: 'Zug an Augenmuskeln oder Druck auf den Bulbus', weg: 'N. trigeminus → N. vagus', folge: 'Bradykardie, Asystolie', therapie: 'Reiz stoppen, Atropin' },
  { reflex: 'Barorezeptorreflex', ausloeser: 'Blutdruckänderung', weg: 'Karotissinus, Aortenbogen → Hirnstamm', folge: 'gegenläufige Herzfrequenz', therapie: 'physiologisch, Grundregulation' },
  { reflex: 'Bainbridge-Reflex', ausloeser: 'Dehnung des rechten Vorhofs', weg: 'Vagusafferenzen', folge: 'Herzfrequenz ↑ bei Volumenbelastung', therapie: 'physiologisch' },
] as const

// --- α₂-Agonisten -----------------------------------------------------------

export const ALPHA2_SUBTYPES = [
  { subtype: 'α₂A', ort: 'ZNS (Locus caeruleus, Rückenmark), präsynaptisch', wirkung: 'Sedierung, Analgesie, Sympathikolyse, Bradykardie' },
  { subtype: 'α₂B', ort: 'periphere Gefäßmuskulatur', wirkung: 'Vasokonstriktion, initialer Blutdruckanstieg' },
  { subtype: 'α₂C', ort: 'ZNS, Nebenniere, Thrombozyten', wirkung: 'Modulation von Katecholaminfreisetzung und Aggregation' },
] as const

export const ALPHA2_AGONISTS = [
  {
    name: 'Clonidin',
    selektivitaet: '220:1 (α₂:α₁)',
    hwz: '9–20 h (bis 40 h bei Niereninsuffizienz)',
    elimination: 'je zur Hälfte hepatisch und unverändert renal',
    dosis: 'Bolus 1–2 µg/kg langsam, Infusion 0,2–2,5 µg/kg/h',
  },
  {
    name: 'Dexmedetomidin',
    selektivitaet: '1620:1 (α₂:α₁)',
    hwz: '1,5–3 h',
    elimination: 'hepatisch zu unwirksamen Metaboliten',
    dosis: 'Infusion 0,2–1,4 µg/kg/h, Ladedosis nicht empfohlen',
  },
] as const

export interface Alpha2Response {
  /** mittlerer arterieller Druck in mmHg im Verlauf */
  map: number
  /** Herzfrequenz in 1/min */
  hr: number
  phase: 'peripher (α₂B)' | 'Übergang' | 'zentral (α₂A)'
}

/**
 * Biphasischer Verlauf nach einem α₂-Agonisten-Bolus: zunächst periphere
 * Vasokonstriktion über α₂B mit Blutdruckanstieg, dann zentrale Sympathikolyse
 * mit Blutdruck- und Frequenzabfall. Stark vereinfachtes Modell für die Lehre,
 * Ausgangswerte 85 mmHg und 75/min.
 */
export function alpha2Response(doseUgPerKg: number, minutes: number, fast: boolean): Alpha2Response {
  const d = Math.max(doseUgPerKg, 0)
  const peakAmp = fast ? 22 * d : 4 * d
  const peakTime = fast ? 3 : 8
  const peripheral = peakAmp * Math.exp(-Math.pow((minutes - peakTime) / (fast ? 4 : 8), 2))
  const central = 20 * d * (1 - Math.exp(-minutes / 12))
  const map = 85 + peripheral - central
  const hr = 75 - 14 * d * (1 - Math.exp(-minutes / 10)) - (fast ? 6 * d * Math.exp(-Math.pow((minutes - peakTime) / 4, 2)) : 0)
  const phase = peripheral > central + 3 ? 'peripher (α₂B)' : Math.abs(peripheral - central) <= 3 ? 'Übergang' : 'zentral (α₂A)'
  return { map, hr, phase }
}
