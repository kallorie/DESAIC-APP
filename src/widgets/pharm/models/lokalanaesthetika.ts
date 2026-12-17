/**
 * Lehrmodell der Lokalanästhetika.
 *
 * Drei Eigenschaften des Moleküls erklären fast alles: Der pKa bestimmt den
 * Anteil der ungeladenen Base und damit den Anschlag, die Lipophilie bestimmt
 * die Wirkstärke, und die Proteinbindung bestimmt die Wirkdauer. Die
 * Zahlenwerte sind Lehrbuchangaben; die daraus abgeleiteten Spiegel sind
 * Größenordnungen zum Verstehen, keine Messwerte.
 */

export type LaType = 'Amid' | 'Ester'

export interface LocalAnaesthetic {
  id: string
  name: string
  type: LaType
  /** Säurekonstante der protonierbaren Aminogruppe. */
  pKa: number
  /** Verteilungskoeffizient als Maß der Lipophilie. */
  logP: number
  /** Proteinbindung in Prozent. */
  binding: number
  /** Relative Wirkstärke, Lidocain = 1. */
  potency: number
  /** Wirkdauer bei Infiltration, in Minuten. */
  duration: number
  /** Höchstdosis in mg/kg ohne und mit Adrenalinzusatz. */
  maxPlain: number
  maxAdrenaline: number
  /**
   * Faktor auf die Ablösegeschwindigkeit vom Natriumkanal. Die S-Enantiomere
   * lösen sich schneller als das Racemat, woraus ihre geringere
   * Kardiotoxizität bei gleicher Lipophilie folgt.
   */
  unbind?: number
  note: string
}

export const LOCAL_ANAESTHETICS: LocalAnaesthetic[] = [
  {
    id: 'chloroprocain',
    name: 'Chloroprocain',
    type: 'Ester',
    pKa: 8.7,
    logP: 2.3,
    binding: 0,
    potency: 0.4,
    duration: 45,
    maxPlain: 11,
    maxAdrenaline: 14,
    note: 'Schnellster Abbau durch die Plasmacholinesterase; Mittel der Wahl für die kurze Spinalanästhesie.',
  },
  {
    id: 'procain',
    name: 'Procain',
    type: 'Ester',
    pKa: 8.9,
    logP: 1.9,
    binding: 6,
    potency: 0.4,
    duration: 60,
    maxPlain: 7,
    maxAdrenaline: 9,
    note: 'Historisch bedeutsam; Metabolit para-Aminobenzoesäure ist die Ursache der Allergien.',
  },
  {
    id: 'lidocain',
    name: 'Lidocain',
    type: 'Amid',
    pKa: 7.9,
    logP: 2.4,
    binding: 65,
    potency: 1,
    duration: 100,
    maxPlain: 4.5,
    maxAdrenaline: 7,
    note: 'Das Referenzmittel: mittlerer Anschlag, mittlere Dauer, gut steuerbar.',
  },
  {
    id: 'mepivacain',
    name: 'Mepivacain',
    type: 'Amid',
    pKa: 7.6,
    logP: 2,
    binding: 75,
    potency: 1,
    duration: 130,
    maxPlain: 4.5,
    maxAdrenaline: 7,
    note: 'Niedrigster pKa und damit der schnellste Anschlag der Amide.',
  },
  {
    id: 'prilocain',
    name: 'Prilocain',
    type: 'Amid',
    pKa: 7.9,
    logP: 2.1,
    binding: 55,
    potency: 1,
    duration: 110,
    maxPlain: 6,
    maxAdrenaline: 8,
    note: 'Geringste systemische Toxizität der Amide; ab etwa 600 mg droht eine Methämoglobinämie.',
  },
  {
    id: 'ropivacain',
    name: 'Ropivacain',
    type: 'Amid',
    pKa: 8.1,
    logP: 2.9,
    binding: 94,
    potency: 3,
    duration: 240,
    maxPlain: 3,
    maxAdrenaline: 3.5,
    note: 'Reines S-Enantiomer, weniger kardiotoxisch als Bupivacain und stärker auf die sensible Faser gerichtet.',
  },
  {
    id: 'levobupivacain',
    name: 'Levobupivacain',
    type: 'Amid',
    pKa: 8.1,
    logP: 3.4,
    binding: 97,
    potency: 4,
    duration: 300,
    maxPlain: 2,
    maxAdrenaline: 2.5,
    unbind: 1.7,
    note: 'S-Enantiomer des Bupivacains mit gleicher Wirkung und geringerer Kardiotoxizität.',
  },
  {
    id: 'bupivacain',
    name: 'Bupivacain',
    type: 'Amid',
    pKa: 8.1,
    logP: 3.4,
    binding: 95,
    potency: 4,
    duration: 300,
    maxPlain: 2,
    maxAdrenaline: 2.5,
    note: 'Längste Wirkung, aber die gefährlichste Kardiotoxizität: schnell am Kanal, sehr langsam wieder herunter.',
  },
]

export function laById(id: string): LocalAnaesthetic {
  return LOCAL_ANAESTHETICS.find((d) => d.id === id) ?? LOCAL_ANAESTHETICS[2]
}

/* ---------- pKa und pH ---------- */

/**
 * Anteil der ungeladenen Base nach Henderson-Hasselbalch. Nur die Base
 * durchdringt die Membran, blockieren kann erst das Kation von innen.
 */
export function unionisedFraction(pKa: number, pH = 7.4): number {
  return 1 / (1 + Math.pow(10, pKa - pH))
}

/** pH-Werte, die klinisch vorkommen. */
export const TISSUE_PH = [
  { id: 'normal', label: 'gesundes Gewebe', pH: 7.4 },
  { id: 'entzuendet', label: 'entzündetes Gewebe', pH: 6.5 },
  { id: 'abszess', label: 'Abszess', pH: 5.9 },
  { id: 'carbonat', label: 'mit Bikarbonat gepuffert', pH: 7.8 },
]

/** Relativer Anschlag: je mehr Base, desto schneller. Lidocain bei pH 7,4 = 1. */
export function onsetIndex(drug: LocalAnaesthetic, pH = 7.4): number {
  const reference = unionisedFraction(7.9, 7.4)
  return unionisedFraction(drug.pKa, pH) / reference
}

/* ---------- Differenzialblock ---------- */

export interface FibreType {
  id: string
  label: string
  diameter: string
  myelin: boolean
  /** Konzentration, die zur Blockade nötig ist, relativ zur C-Faser. */
  cm: number
  func: string
}

export const FIBRE_TYPES: FibreType[] = [
  { id: 'b', label: 'B', diameter: '1 bis 3 µm', myelin: true, cm: 0.6, func: 'präganglionär sympathisch' },
  { id: 'c', label: 'C', diameter: '0,4 bis 1,2 µm', myelin: false, cm: 1, func: 'langsamer Schmerz, Temperatur' },
  { id: 'adelta', label: 'Aδ', diameter: '1 bis 5 µm', myelin: true, cm: 1.1, func: 'schneller Schmerz, Temperatur' },
  { id: 'agamma', label: 'Aγ', diameter: '3 bis 6 µm', myelin: true, cm: 1.6, func: 'Muskelspindeln, Muskeltonus' },
  { id: 'abeta', label: 'Aβ', diameter: '6 bis 12 µm', myelin: true, cm: 2.2, func: 'Berührung, Druck' },
  { id: 'aalpha', label: 'Aα', diameter: '12 bis 20 µm', myelin: true, cm: 3, func: 'Motorik, Propriozeption' },
]

/** Blockierte Fasern bei einer bestimmten Konzentration, relativ zur C-Faser. */
export function blockedFibres(relativeConcentration: number): FibreType[] {
  return FIBRE_TYPES.filter((f) => relativeConcentration >= f.cm)
}

/* ---------- Frequenzabhängige Blockade ---------- */

/**
 * Use-dependent block: Das Lokalanästhetikum bindet bevorzugt am offenen und
 * inaktivierten Kanal. Je häufiger der Kanal öffnet, desto mehr Moleküle
 * sammeln sich an. Zwischen zwei Aktionspotenzialen löst sich die Bindung
 * wieder, und zwar je nach Substanz verschieden schnell.
 */
export function frequencyBlock(drug: LocalAnaesthetic, rateHz: number, baseline = 0.2): number {
  const koff = unbindingRate(drug)
  const interval = 1 / Math.max(rateHz, 0.01)
  const recovered = Math.exp(-koff * interval)
  const gain = 0.45
  // Fixpunkt der Rekursion b_{n+1} = (b_n + gain * (1 - b_n)) * recovered
  const steady = (gain * recovered) / (1 - recovered * (1 - gain))
  return Math.min(baseline + (1 - baseline) * steady, 1)
}

/**
 * Geschwindigkeit, mit der sich die Bindung wieder löst, in 1/s. Bezug:
 * Lidocain mit einer Halbwertszeit von etwa 0,16 s, Bupivacain von etwa 1,6 s.
 */
export function unbindingRate(drug: LocalAnaesthetic): number {
  return (drug.unbind ?? 1) * (Math.LN2 / 0.16) * Math.pow(10, -(drug.logP - 2.4))
}

/** Halbwertszeit der Ablösung vom Kanal, in Sekunden. */
export function unbindingHalfTime(drug: LocalAnaesthetic): number {
  return Math.LN2 / unbindingRate(drug)
}

/* ---------- Resorption und Spiegel ---------- */

export interface InjectionSite {
  id: string
  label: string
  /** Relative Höhe des Spitzenspiegels, interkostal = 1. */
  factor: number
}

/** Merkregel: interkostal, kaudal, epidural, Plexus, Ischiadikus, subkutan. */
export const INJECTION_SITES: InjectionSite[] = [
  { id: 'interkostal', label: 'Interkostalblock', factor: 1 },
  { id: 'kaudal', label: 'Kaudalanästhesie', factor: 0.8 },
  { id: 'epidural', label: 'Epiduralraum', factor: 0.65 },
  { id: 'plexus', label: 'Plexus brachialis', factor: 0.5 },
  { id: 'ischiadikus', label: 'N. ischiadicus und N. femoralis', factor: 0.4 },
  { id: 'subkutan', label: 'subkutane Infiltration', factor: 0.25 },
]

/**
 * Grobe Schätzung des Spitzenspiegels im Plasma in µg/ml.
 * Bezug: 400 mg Lidocain interkostal erreichen etwa 7 µg/ml.
 */
export function peakPlasma(dose: number, site: InjectionSite, adrenaline: boolean, weight = 70): number {
  const perKg = dose / weight
  const base = (perKg / (400 / 70)) * 7
  return base * site.factor * (adrenaline ? 0.7 : 1)
}

/** Höchstdosis in mg für ein Körpergewicht. */
export function maxDose(drug: LocalAnaesthetic, weight: number, adrenaline: boolean): number {
  return (adrenaline ? drug.maxAdrenaline : drug.maxPlain) * weight
}

/** Volumen in ml für eine Menge in mg bei gegebener Konzentration in Prozent. */
export function volumeFor(mg: number, percent: number): number {
  return mg / (percent * 10)
}

/* ---------- Systemische Toxizität ---------- */

export interface ToxicityStep {
  from: number
  label: string
  detail: string
  severity: 'früh' | 'zns' | 'herz'
}

/** Schwellen als Plasmaspiegel von Lidocain in µg/ml. */
export const TOXICITY_LADDER: ToxicityStep[] = [
  { from: 1, label: 'periorale Taubheit, metallischer Geschmack', detail: 'Erste Warnzeichen, oft vom wachen Patienten berichtet.', severity: 'früh' },
  { from: 3, label: 'Tinnitus, Schwindel, verwaschene Sprache', detail: 'Die Blockade hemmender Bahnen überwiegt.', severity: 'früh' },
  { from: 5, label: 'Muskelzuckungen, Unruhe, Sehstörungen', detail: 'Unmittelbare Vorstufe des Krampfanfalls.', severity: 'zns' },
  { from: 8, label: 'generalisierter Krampfanfall', detail: 'Behandlung mit Benzodiazepinen, nicht mit hoch dosiertem Propofol bei instabilem Kreislauf.', severity: 'zns' },
  { from: 12, label: 'Bewusstlosigkeit, Atemstillstand', detail: 'Jetzt ist die Oxygenierung das Wichtigste; Azidose verschlimmert die Toxizität.', severity: 'zns' },
  { from: 18, label: 'Blockbilder, Bradykardie, Blutdruckabfall', detail: 'Die kardiale Natriumkanalblockade beginnt klinisch zu wirken.', severity: 'herz' },
  { from: 25, label: 'ventrikuläre Arrhythmien, Asystolie', detail: 'Bei Bupivacain können Herz und Gehirn gleichzeitig betroffen sein.', severity: 'herz' },
]

/** Schwelle, ab der die jeweilige Substanz toxisch wird; bezogen auf Lidocain. */
export function toxicThreshold(drug: LocalAnaesthetic, step: ToxicityStep): number {
  return step.from / drug.potency
}

/** Verhältnis der Dosis für Herzstillstand zur Dosis für einen Krampfanfall. */
export const CC_CNS_RATIO = [
  { id: 'lidocain', label: 'Lidocain', ratio: 7.1 },
  { id: 'ropivacain', label: 'Ropivacain', ratio: 5 },
  { id: 'levobupivacain', label: 'Levobupivacain', ratio: 4.2 },
  { id: 'bupivacain', label: 'Bupivacain', ratio: 3.7 },
]

/* ---------- Lipidrescue ---------- */

export interface LipidDose {
  bolusMl: number
  infusionMlPerMin: number
  maxMl: number
  text: string
}

/** Dosierung der 20-prozentigen Lipidemulsion nach der ASRA-Checkliste. */
export function lipidDose(weight: number): LipidDose {
  if (weight >= 70) {
    return {
      bolusMl: 100,
      infusionMlPerMin: 200 / 15,
      maxMl: 12 * weight,
      text: '100 ml über 2 bis 3 Minuten, dann 200 bis 250 ml über 15 bis 20 Minuten.',
    }
  }
  return {
    bolusMl: 1.5 * weight,
    infusionMlPerMin: 0.25 * weight,
    maxMl: 12 * weight,
    text: '1,5 ml/kg über 2 bis 3 Minuten, dann 0,25 ml/kg/min.',
  }
}

export const LAST_STEPS = [
  {
    id: 'stop',
    title: 'Zufuhr stoppen und Hilfe rufen',
    detail: 'Injektion sofort beenden, Lipidemulsion und Notfallwagen holen lassen, an die Herz-Lungen-Maschine denken.',
  },
  {
    id: 'atemweg',
    title: 'Atemweg und Oxygenierung',
    detail: 'Mit 100 % Sauerstoff beatmen. Hypoxie und Azidose verstärken die Toxizität erheblich.',
  },
  {
    id: 'krampf',
    title: 'Krampfanfall durchbrechen',
    detail: 'Benzodiazepin der ersten Wahl. Propofol nur in kleinen Dosen und nicht bei instabilem Kreislauf.',
  },
  {
    id: 'lipid',
    title: 'Lipidemulsion 20 % geben',
    detail: 'Bolus und anschließende Infusion; bei anhaltendem Kreislaufversagen bis zu drei Boli und doppelte Infusionsrate.',
  },
  {
    id: 'reanimation',
    title: 'Reanimation anpassen',
    detail: 'Adrenalin in kleinen Dosen unter 1 µg/kg. Kein Vasopressin, keine Kalziumantagonisten, keine Betablocker, kein weiteres Lokalanästhetikum.',
  },
  {
    id: 'ueberwachung',
    title: 'Danach überwachen',
    detail: 'Nach einem Ereignis mindestens vier bis sechs Stunden überwachen, nach einer leichten Episode mindestens zwei Stunden.',
  },
]

export const LAST_AVOID = ['Vasopressin', 'Kalziumantagonisten', 'Betablocker', 'weiteres Lokalanästhetikum']

/* ---------- Besondere Situationen ---------- */

/**
 * Methämoglobinanteil nach Prilocain, grob geschätzt. Ab etwa 600 mg beim
 * Erwachsenen steigt der Anteil klinisch bedeutsam.
 */
export function methaemoglobin(doseMg: number): number {
  return Math.min(1 + Math.max(doseMg - 300, 0) * 0.047, 45)
}

export const LA_SPECIALS = [
  {
    id: 'methaemoglobin',
    label: 'Methämoglobinämie nach Prilocain',
    detail: 'Der Metabolit o-Toluidin oxidiert das Eisen des Häms. Behandlung mit Methylenblau 1 bis 2 mg/kg.',
  },
  {
    id: 'allergie',
    label: 'Allergie',
    detail: 'Echte Allergien betreffen fast nur die Ester über den Metaboliten para-Aminobenzoesäure; bei den Amiden steckt meist das Konservierungsmittel dahinter.',
  },
  {
    id: 'tumeszenz',
    label: 'Tumeszenzlösung',
    detail: 'Stark verdünntes Lidocain mit Adrenalin erlaubt Dosen bis 35 mg/kg, weil die Resorption aus dem Fettgewebe sehr langsam ist.',
  },
  {
    id: 'liposomal',
    label: 'Liposomales Bupivacain',
    detail: 'Verzögerte Freisetzung über bis zu 72 Stunden; der Zusatznutzen gegenüber einer gewöhnlichen Infiltration ist in Studien gering.',
  },
  {
    id: 'schwangerschaft',
    label: 'Schwangerschaft',
    detail: 'Erhöhte Empfindlichkeit der Nerven und geringeres Epiduralvolumen; die Dosis wird um etwa ein Drittel reduziert.',
  },
  {
    id: 'kind',
    label: 'Kleinkind',
    detail: 'Geringere Proteinbindung durch wenig saures α1-Glykoprotein und unreifer Abbau; bei Dauerinfusion halbe Rate.',
  },
]

/* ---------------------------------------------------------------------------
 * Plasmaproteinbindung und freier Anteil
 * ------------------------------------------------------------------------- */

/**
 * Relative Konzentration des α₁-sauren Glykoproteins in typischen Situationen.
 * Nur der freie, nicht gebundene Anteil wirkt am Natriumkanal und ist für die
 * systemische Toxizität verantwortlich.
 */
export const AAG_SITUATIONS = [
  { id: 'erwachsen', label: 'gesunder Erwachsener', relative: 1, note: 'Referenz: volle Konzentration des Bindungsproteins' },
  { id: 'neugeboren', label: 'Neugeborenes', relative: 0.4, note: 'α₁-saures Glykoprotein erst nach Monaten auf Erwachsenenniveau' },
  { id: 'schwanger', label: 'Schwangerschaft am Termin', relative: 0.7, note: 'Verdünnung durch das erhöhte Plasmavolumen' },
  { id: 'entzuendung', label: 'Entzündung, Trauma, Operation', relative: 1.8, note: 'Akutphaseprotein, steigt postoperativ an' },
] as const

/**
 * Freier Anteil eines Lokalanästhetikums. Die Bindung an das α₁-saure
 * Glykoprotein wird als Gleichgewicht beschrieben; eine Azidose schwächt die
 * Bindung zusätzlich, weil die protonierte Form schlechter bindet.
 */
export function freeFraction(bindingPercent: number, aagRelative = 1, pH = 7.4): number {
  if (bindingPercent <= 0) return 1
  const k = (bindingPercent / (100 - bindingPercent)) * aagRelative * Math.exp(3 * (pH - 7.4))
  return 1 / (1 + k)
}

/** Freie Plasmakonzentration in mg/l aus Gesamtkonzentration und Bindungslage. */
export function freeConcentration(totalMgPerL: number, bindingPercent: number, aagRelative = 1, pH = 7.4): number {
  return totalMgPerL * freeFraction(bindingPercent, aagRelative, pH)
}

/* ---------------------------------------------------------------------------
 * Adjuvanzien zur Blockadeverlängerung
 * ------------------------------------------------------------------------- */

export interface BlockAdjuvant {
  id: string
  name: string
  dose: string
  /** Faktor auf die Dauer der Analgesie bei perineuraler Gabe. */
  factor: number
  route: 'perineural' | 'systemisch'
  note: string
}

/**
 * Wirkung gebräuchlicher Zusätze auf die Dauer einer peripheren Blockade.
 * Die Faktoren sind gerundete Mittelwerte aus Metaanalysen und gelten für
 * langwirksame Lokalanästhetika.
 */
export const BLOCK_ADJUVANTS: BlockAdjuvant[] = [
  { id: 'adrenalin', name: 'Adrenalin', dose: '2,5–5 µg/ml', factor: 1.2, route: 'perineural', note: 'senkt zugleich den Spitzenspiegel um etwa ein Drittel' },
  { id: 'dexamethason-pn', name: 'Dexamethason perineural', dose: '4–8 mg', factor: 1.8, route: 'perineural', note: 'stärkster Effekt, Zulassung für die perineurale Gabe fehlt' },
  { id: 'dexamethason-iv', name: 'Dexamethason intravenös', dose: '8 mg', factor: 1.6, route: 'systemisch', note: 'fast gleichwertig und zugelassen, zugleich antiemetisch' },
  { id: 'clonidin', name: 'Clonidin', dose: '0,5–1 µg/kg', factor: 1.4, route: 'perineural', note: 'Sedierung, Bradykardie und Hypotonie begrenzen die Dosis' },
  { id: 'dexmedetomidin', name: 'Dexmedetomidin', dose: '0,5–1 µg/kg', factor: 1.6, route: 'perineural', note: 'ebenfalls ohne Zulassung für diesen Weg' },
  { id: 'buprenorphin', name: 'Buprenorphin', dose: '0,3 mg', factor: 1.6, route: 'perineural', note: 'häufig Übelkeit und Erbrechen' },
]

/** Dauer der Analgesie in Minuten mit einem Zusatz; Effekte werden nicht addiert. */
export function adjuvantDuration(baseMinutes: number, adjuvant?: BlockAdjuvant): number {
  return Math.round(baseMinutes * (adjuvant ? adjuvant.factor : 1))
}
