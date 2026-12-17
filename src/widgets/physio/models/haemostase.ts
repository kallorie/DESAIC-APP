/**
 * Blut, Gerinnung und Transfusion: Rheologie des Blutes, Sauerstoffangebot
 * bei Anämie, das zellbasierte Modell der Hämostase, die Zuordnung der
 * Gerinnungsfaktoren zu den Globaltests, viskoelastische Kurven,
 * AB0-Verträglichkeit und der Anstieg des Hämoglobins nach Transfusion.
 *
 * Alle Funktionen sind Näherungen für die Lehre und keine Rechenhilfen für
 * die Behandlung. Konzentrationen in g/l oder g/dl wie angegeben, Zeiten in
 * Sekunden, Volumina in Millilitern.
 */

/* ------------------------------------------------------------------ *
 * Zusammensetzung und Rheologie
 * ------------------------------------------------------------------ */

export interface BloodFraction {
  id: string
  label: string
  /** Anteil am Vollblutvolumen in Prozent, Mittelwert beim Erwachsenen. */
  share: number
  detail: string
}

export const BLOOD_FRACTIONS: BloodFraction[] = [
  { id: 'plasma', label: 'Plasma', share: 55, detail: '92 % Wasser, 7 % Proteine, davon Albumin etwa 60 %' },
  { id: 'erys', label: 'Erythrozyten', share: 44, detail: 'Hämatokrit; Lebensdauer etwa 120 Tage' },
  { id: 'buffy', label: 'Leukozyten und Thrombozyten', share: 1, detail: 'buffy coat; Thrombozyten leben 7 bis 10 Tage' },
]

/**
 * Blutvolumen nach Nadler, vereinfacht auf die gebräuchlichen Faustwerte in
 * Millilitern je Kilogramm.
 */
export const BLOOD_VOLUME_ML_PER_KG = {
  neugeborenes: 85,
  saeugling: 80,
  kind: 75,
  mann: 70,
  frau: 65,
} as const

/**
 * Relative Viskosität des Vollblutes bezogen auf Plasma, nach dem Verlauf
 * der Messungen im großen Gefäß: bei einem Hämatokrit von 0,45 etwa 3,2.
 * Der exponentielle Ansatz bildet den überproportionalen Anstieg ab.
 */
export function relativeViscosity(haematocrit: number) {
  return Math.exp(2.6 * haematocrit) * 0.95
}

/**
 * Sauerstofftransportkapazität je Volumeneinheit Blut, auf den Normwert
 * bezogen: Das Produkt aus Hämatokrit und dem Kehrwert der Viskosität hat
 * nahe 0,3 sein Maximum, was die Toleranz der normovolämen Hämodilution
 * erklärt.
 */
export function oxygenTransportIndex(haematocrit: number) {
  const ref = (0.45 / relativeViscosity(0.45))
  return haematocrit / relativeViscosity(haematocrit) / ref
}

/** Hämoglobin in g/dl aus dem Hämatokrit; Faustregel Hkt ≈ 3 × Hb. */
export function haemoglobinFromHct(haematocrit: number) {
  return (haematocrit * 100) / 3
}

/** Arterieller Sauerstoffgehalt in ml/dl aus Hämoglobin und Sättigung. */
export function oxygenContent(hbGdl: number, saturation = 0.98, pao2Kpa = 13.3) {
  return 1.34 * hbGdl * saturation + 0.0225 * pao2Kpa
}

/** Sauerstoffangebot in ml/min aus Herzzeitvolumen in l/min und Gehalt in ml/dl. */
export function oxygenDelivery(cardiacOutput: number, contentMlPerDl: number) {
  return cardiacOutput * 10 * contentMlPerDl
}

/* ------------------------------------------------------------------ *
 * Erythropoese und Eisen
 * ------------------------------------------------------------------ */

export interface AnaemiaPattern {
  id: string
  label: string
  mcv: 'mikrozytär' | 'normozytär' | 'makrozytär'
  ferritin: string
  transferrinSaturation: string
  retikulozyten: string
  hinweis: string
}

export const ANAEMIA_PATTERNS: AnaemiaPattern[] = [
  {
    id: 'eisenmangel',
    label: 'Eisenmangelanämie',
    mcv: 'mikrozytär',
    ferritin: 'unter 30 µg/l',
    transferrinSaturation: 'unter 20 %',
    retikulozyten: 'niedrig',
    hinweis: 'häufigste präoperativ korrigierbare Ursache; Eisen intravenös wirkt in zwei bis drei Wochen',
  },
  {
    id: 'entzuendung',
    label: 'Anämie der chronischen Erkrankung',
    mcv: 'normozytär',
    ferritin: 'normal bis erhöht',
    transferrinSaturation: 'unter 20 %',
    retikulozyten: 'niedrig',
    hinweis: 'Hepcidin sperrt das Eisen in den Makrophagen; Ferritin ist als Akutphaseprotein unbrauchbar',
  },
  {
    id: 'renal',
    label: 'Renale Anämie',
    mcv: 'normozytär',
    ferritin: 'normal',
    transferrinSaturation: 'normal',
    retikulozyten: 'niedrig',
    hinweis: 'Erythropoetinmangel ab einer GFR unter 30 ml/min',
  },
  {
    id: 'blutung',
    label: 'Akute Blutung',
    mcv: 'normozytär',
    ferritin: 'normal',
    transferrinSaturation: 'normal',
    retikulozyten: 'ab Tag 3 hoch',
    hinweis: 'der Hämoglobinwert fällt erst mit der Volumenverschiebung, nicht im Moment der Blutung',
  },
  {
    id: 'megaloblastaer',
    label: 'B12- oder Folsäuremangel',
    mcv: 'makrozytär',
    ferritin: 'normal',
    transferrinSaturation: 'normal',
    retikulozyten: 'niedrig',
    hinweis: 'ineffektive Erythropoese mit erhöhter LDH; Lachgas verschärft einen B12-Mangel',
  },
  {
    id: 'haemolyse',
    label: 'Hämolyse',
    mcv: 'normozytär',
    ferritin: 'erhöht',
    transferrinSaturation: 'normal bis hoch',
    retikulozyten: 'hoch',
    hinweis: 'LDH hoch, Haptoglobin niedrig, indirektes Bilirubin hoch',
  },
]

/* ------------------------------------------------------------------ *
 * Zellbasiertes Modell der Hämostase
 * ------------------------------------------------------------------ */

export interface HaemostasisPhase {
  id: string
  label: string
  cell: string
  /** Anteil des gebildeten Thrombins in Prozent der Gesamtmenge. */
  thrombinShare: number
  steps: string[]
}

export const HAEMOSTASIS_PHASES: HaemostasisPhase[] = [
  {
    id: 'initiation',
    label: 'Initiation',
    cell: 'Zelle mit Gewebefaktor',
    thrombinShare: 5,
    steps: [
      'Gewebefaktor bindet Faktor VIIa',
      'Aktivierung von Faktor IX und X',
      'erste kleine Menge Thrombin',
    ],
  },
  {
    id: 'amplifikation',
    label: 'Amplifikation',
    cell: 'Thrombozyt',
    thrombinShare: 10,
    steps: [
      'Thrombin aktiviert Thrombozyten',
      'Faktor V aus den α-Granula',
      'Faktor VIII löst sich vom vWF',
      'Aktivierung von Faktor XI',
    ],
  },
  {
    id: 'propagation',
    label: 'Propagation',
    cell: 'aktivierter Thrombozyt',
    thrombinShare: 85,
    steps: [
      'Tenase aus IXa und VIIIa',
      'Prothrombinase aus Xa und Va',
      'Thrombinexplosion',
      'Fibrin, vernetzt durch XIII',
    ],
  },
]

export interface CoagFactor {
  id: string
  label: string
  /** Welcher Globaltest den Faktor erfasst. */
  tests: ('pt' | 'aptt' | 'tz')[]
  vitaminK: boolean
  /** Halbwertszeit in Stunden. */
  halfLife: number
  note: string
}

export const COAG_FACTORS: CoagFactor[] = [
  { id: 'vii', label: 'Faktor VII', tests: ['pt'], vitaminK: true, halfLife: 5, note: 'kürzeste Halbwertszeit; fällt unter Vitamin-K-Antagonisten zuerst ab' },
  { id: 'x', label: 'Faktor X', tests: ['pt', 'aptt'], vitaminK: true, halfLife: 40, note: 'gemeinsame Endstrecke' },
  { id: 'v', label: 'Faktor V', tests: ['pt', 'aptt'], vitaminK: false, halfLife: 15, note: 'gemeinsame Endstrecke; in der Leber gebildet, aber nicht Vitamin-K-abhängig' },
  { id: 'ii', label: 'Faktor II (Prothrombin)', tests: ['pt', 'aptt'], vitaminK: true, halfLife: 60, note: 'längste Halbwertszeit der Vitamin-K-abhängigen Faktoren' },
  { id: 'i', label: 'Faktor I (Fibrinogen)', tests: ['pt', 'aptt', 'tz'], vitaminK: false, halfLife: 100, note: 'Akutphaseprotein; fällt bei großer Blutung als Erstes unter den kritischen Wert' },
  { id: 'xii', label: 'Faktor XII', tests: ['aptt'], vitaminK: false, halfLife: 60, note: 'verlängert die aPTT, ohne zu bluten' },
  { id: 'xi', label: 'Faktor XI', tests: ['aptt'], vitaminK: false, halfLife: 50, note: 'Hämophilie C, meist milde Blutungsneigung' },
  { id: 'ix', label: 'Faktor IX', tests: ['aptt'], vitaminK: true, halfLife: 24, note: 'Hämophilie B' },
  { id: 'viii', label: 'Faktor VIII', tests: ['aptt'], vitaminK: false, halfLife: 12, note: 'Hämophilie A; Akutphaseprotein, deshalb in der Blutung oft normal' },
  { id: 'xiii', label: 'Faktor XIII', tests: [], vitaminK: false, halfLife: 200, note: 'quervernetzt das Fibrin; von keinem Globaltest erfasst' },
  { id: 'vwf', label: 'von-Willebrand-Faktor', tests: ['aptt'], vitaminK: false, halfLife: 12, note: 'verlängert die aPTT indirekt über den Abfall von Faktor VIII' },
]

export const TESTS = {
  pt: { label: 'Prothrombinzeit (Quick, INR)', path: 'extrinsisch und gemeinsam', normal: '70 bis 130 % · INR 0,9 bis 1,2' },
  aptt: { label: 'aktivierte partielle Thromboplastinzeit', path: 'intrinsisch und gemeinsam', normal: '26 bis 36 s' },
  tz: { label: 'Thrombinzeit', path: 'Fibrinbildung', normal: '14 bis 21 s' },
} as const

/** Welche Faktoren ein Globaltest erfasst. */
export function factorsIn(test: 'pt' | 'aptt' | 'tz') {
  return COAG_FACTORS.filter((f) => f.tests.includes(test))
}

/**
 * Restaktivität eines Vitamin-K-abhängigen Faktors nach Absetzen beziehungs-
 * weise nach Beginn eines Vitamin-K-Antagonisten, als einfacher Zerfall über
 * die Halbwertszeit.
 */
export function residualActivity(factor: CoagFactor, hours: number) {
  return Math.pow(0.5, hours / factor.halfLife)
}

/* ------------------------------------------------------------------ *
 * Fibrinolyse
 * ------------------------------------------------------------------ */

export interface FibrinolysisStep {
  id: string
  label: string
  role: 'aktivator' | 'inhibitor' | 'substrat' | 'produkt'
  detail: string
}

export const FIBRINOLYSIS: FibrinolysisStep[] = [
  { id: 'tpa', label: 'Gewebeplasminogenaktivator (t-PA)', role: 'aktivator', detail: 'aus dem Endothel, wirksam nur am Fibrin gebunden' },
  { id: 'upa', label: 'Urokinase', role: 'aktivator', detail: 'aktiviert Plasminogen auch ohne Fibrin' },
  { id: 'plasminogen', label: 'Plasminogen', role: 'substrat', detail: 'bindet über Lysinstellen an das Fibrin' },
  { id: 'plasmin', label: 'Plasmin', role: 'produkt', detail: 'spaltet Fibrin zu D-Dimeren und Spaltprodukten' },
  { id: 'pai1', label: 'Plasminogenaktivator-Inhibitor 1', role: 'inhibitor', detail: 'hemmt t-PA; steigt postoperativ an' },
  { id: 'a2ap', label: 'α₂-Antiplasmin', role: 'inhibitor', detail: 'fängt freies Plasmin im Blut ab' },
  { id: 'tafi', label: 'TAFI', role: 'inhibitor', detail: 'durch Thrombin aktiviert; entfernt die Lysinstellen vom Fibrin' },
]

/**
 * Tranexamsäure besetzt die Lysinbindungsstellen des Plasminogens. Der
 * Modellansatz beschreibt den verbleibenden Anteil der Fibrinolyse als
 * Sättigungskurve über der Plasmakonzentration in mg/l; ab etwa 10 mg/l ist
 * die Hemmung nahezu vollständig.
 */
export function lysisRemaining(txaMgPerL: number) {
  return 1 / (1 + Math.pow(txaMgPerL / 2.2, 1.6))
}

export const TXA_REGIMEN = {
  bolus: 'ein Gramm über zehn Minuten',
  infusion: 'ein Gramm über acht Stunden',
  gewicht: '20 bis 25 mg/kg als Einzeldosis',
  fenster: 'innerhalb von drei Stunden nach dem Trauma',
} as const

/* ------------------------------------------------------------------ *
 * Viskoelastische Diagnostik
 * ------------------------------------------------------------------ */

export interface ViscoParams {
  /** Gerinnungszeit in Sekunden bis zur Amplitude von 2 mm. */
  ct: number
  /** Gerinnselbildungszeit in Sekunden von 2 auf 20 mm. */
  cft: number
  /** Maximale Festigkeit in Millimetern. */
  mcf: number
  /** Anteil der Lyse nach 30 Minuten, 0 bis 1. */
  ml: number
}

export const VISCO_NORMAL: Record<string, ViscoParams> = {
  extem: { ct: 55, cft: 90, mcf: 58, ml: 0.04 },
  intem: { ct: 180, cft: 85, mcf: 58, ml: 0.04 },
  fibtem: { ct: 55, cft: 0, mcf: 13, ml: 0.04 },
}

export const VISCO_LIMITS = {
  ctExtem: 80,
  a5Extem: 35,
  a5Fibtem: 10,
  mcfFibtem: 9,
  ml30: 0.15,
} as const

/**
 * Amplitude der viskoelastischen Kurve in Millimetern zum Zeitpunkt t in
 * Sekunden. Vor der Gerinnungszeit bleibt die Kurve flach, danach steigt sie
 * exponentiell auf die maximale Festigkeit und wird von der Lyse wieder
 * abgebaut.
 */
export function viscoAmplitude(p: ViscoParams, t: number) {
  if (t <= p.ct) return 0
  const k = p.cft > 0 ? Math.log(1 - 20 / p.mcf) / -p.cft : 0.02
  const rise = p.mcf * (1 - Math.exp(-k * (t - p.ct)))
  const lysisStart = p.ct + 1800
  const lysis = t <= lysisStart ? 0 : p.ml * ((t - lysisStart) / 1800)
  return Math.max(rise * (1 - Math.min(lysis, 1)), 0)
}

/** Amplitude fünf Minuten nach der Gerinnungszeit, der klinisch genutzte Frühwert. */
export function amplitudeAt(p: ViscoParams, minutesAfterCt: number) {
  return viscoAmplitude(p, p.ct + minutesAfterCt * 60)
}

export interface ViscoPattern {
  id: string
  label: string
  extem: Partial<ViscoParams>
  fibtem: Partial<ViscoParams>
  deutung: string
  massnahme: string
}

export const VISCO_PATTERNS: ViscoPattern[] = [
  {
    id: 'normal',
    label: 'unauffällig',
    extem: {},
    fibtem: {},
    deutung: 'Gerinnungszeit, Festigkeit und Lyse im Bereich',
    massnahme: 'keine Gerinnungstherapie; chirurgische Blutungsquelle suchen',
  },
  {
    id: 'fibrinogenmangel',
    label: 'Fibrinogenmangel',
    extem: { mcf: 38 },
    fibtem: { mcf: 5 },
    deutung: 'FIBTEM-Festigkeit unter 9 mm bei verminderter EXTEM-Festigkeit',
    massnahme: 'Fibrinogenkonzentrat 25 bis 50 mg/kg oder Kryopräzipitat',
  },
  {
    id: 'thrombopenie',
    label: 'Thrombozytenmangel oder -funktionsstörung',
    extem: { mcf: 36 },
    fibtem: { mcf: 14 },
    deutung: 'EXTEM-Festigkeit niedrig, FIBTEM aber normal: die Differenz steht für den Thrombozytenanteil',
    massnahme: 'Thrombozytenkonzentrat',
  },
  {
    id: 'faktorenmangel',
    label: 'Mangel an Gerinnungsfaktoren',
    extem: { ct: 110 },
    fibtem: {},
    deutung: 'EXTEM-Gerinnungszeit über 80 s bei normaler Festigkeit',
    massnahme: 'Prothrombinkomplexkonzentrat oder gefrorenes Frischplasma',
  },
  {
    id: 'hyperfibrinolyse',
    label: 'Hyperfibrinolyse',
    extem: { ml: 0.45 },
    fibtem: { ml: 0.45 },
    deutung: 'Abfall der Amplitude über 15 % innerhalb von 30 Minuten',
    massnahme: 'Tranexamsäure ein Gramm; ohne Behandlung hohe Sterblichkeit',
  },
  {
    id: 'heparin',
    label: 'Heparinwirkung',
    extem: {},
    fibtem: {},
    deutung: 'INTEM-Gerinnungszeit verlängert, HEPTEM normal',
    massnahme: 'Protamin nach Rechnung, nicht nach Schätzung',
  },
]

/* ------------------------------------------------------------------ *
 * Blutgruppen und Transfusion
 * ------------------------------------------------------------------ */

export interface BloodGroup {
  id: string
  label: string
  /** Antigene auf dem Erythrozyten. */
  antigens: string[]
  /** Isoagglutinine im Plasma. */
  antibodies: string[]
  /** Häufigkeit in Mitteleuropa in Prozent, Rhesus zusammengefasst. */
  frequency: number
}

export const BLOOD_GROUPS: BloodGroup[] = [
  { id: 'a', label: 'A', antigens: ['A'], antibodies: ['anti-B'], frequency: 43 },
  { id: 'b', label: 'B', antigens: ['B'], antibodies: ['anti-A'], frequency: 11 },
  { id: 'ab', label: 'AB', antigens: ['A', 'B'], antibodies: [], frequency: 5 },
  { id: 'o', label: '0', antigens: [], antibodies: ['anti-A', 'anti-B'], frequency: 41 },
]

/** Verträgt ein Empfänger das Erythrozytenkonzentrat eines Spenders? */
export function redCellsCompatible(donor: string, recipient: string) {
  const d = BLOOD_GROUPS.find((g) => g.id === donor)
  const r = BLOOD_GROUPS.find((g) => g.id === recipient)
  if (!d || !r) return false
  return d.antigens.every((a) => r.antigens.includes(a))
}

/** Verträgt ein Empfänger das Plasma eines Spenders? Die Richtung kehrt sich um. */
export function plasmaCompatible(donor: string, recipient: string) {
  const d = BLOOD_GROUPS.find((g) => g.id === donor)
  const r = BLOOD_GROUPS.find((g) => g.id === recipient)
  if (!d || !r) return false
  return r.antigens.every((a) => !d.antibodies.includes(`anti-${a}`))
}

/**
 * Anstieg des Hämoglobins in g/dl nach einem Erythrozytenkonzentrat.
 * Ein Konzentrat enthält etwa 55 g Hämoglobin; verteilt wird es auf das
 * Blutvolumen des Empfängers.
 */
export function hbRise(weightKg: number, mlPerKg = 70, hbPerUnitG = 55) {
  const volumeDl = (weightKg * mlPerKg) / 100
  return hbPerUnitG / volumeDl
}

export const TRANSFUSION_TRIGGER = [
  { hb: 6, text: 'Transfusion in der Regel indiziert', detail: 'unter 6 g/dl (3,7 mmol/l) auch ohne Risikofaktoren' },
  { hb: 8, text: 'Transfusion bei Hinweisen auf anämische Hypoxie', detail: '6 bis 8 g/dl: Tachykardie, ST-Senkung, Laktatanstieg, niedrige zentralvenöse Sättigung' },
  { hb: 10, text: 'Transfusion nur bei kardialer Vorerkrankung', detail: '8 bis 10 g/dl: nur bei eingeschränkter Kompensation' },
  { hb: 99, text: 'keine Transfusion', detail: 'über 10 g/dl (6,2 mmol/l) praktisch nie indiziert' },
] as const

/** Physiologische Transfusionstrigger: Zeichen der anämischen Hypoxie. */
export const PHYSIOLOGIC_TRIGGER = [
  'neu aufgetretene ST-Senkung oder Hebung',
  'neue Wandbewegungsstörung in der Echokardiographie',
  'Tachykardie und Hypotonie ohne andere Erklärung',
  'zentralvenöse Sättigung unter 60 Prozent',
  'Laktatanstieg über 2 mmol/l bei ausreichendem Herzzeitvolumen',
]

/* ------------------------------------------------------------------ *
 * Transfusionsreaktionen und Immunantwort
 * ------------------------------------------------------------------ */

export interface TransfusionReaction {
  id: string
  label: string
  /** Beginn nach Transfusionsbeginn in Minuten; 0 bedeutet sofort. */
  onsetMin: number
  /** Häufigkeit je Einheit, als Kehrwert. */
  oneIn: number
  mechanismus: string
  leitsymptom: string
  massnahme: string
}

export const TRANSFUSION_REACTIONS: TransfusionReaction[] = [
  {
    id: 'ahtr',
    label: 'akute hämolytische Reaktion',
    onsetMin: 5,
    oneIn: 40000,
    mechanismus: 'präformierte Isoagglutinine, fast immer eine Verwechslung',
    leitsymptom: 'Fieber, Flankenschmerz, Hämoglobinurie, unter Narkose oft nur Blutdruckabfall und diffuse Blutung',
    massnahme: 'Transfusion sofort beenden, Volumen und Diurese, Konserve und Patientenblut zurück ins Labor',
  },
  {
    id: 'fnhtr',
    label: 'febrile nichthämolytische Reaktion',
    onsetMin: 30,
    oneIn: 300,
    mechanismus: 'Zytokine aus Leukozyten der Konserve; seit der Leukozytendepletion seltener',
    leitsymptom: 'Temperaturanstieg über ein Grad ohne Hämolysezeichen',
    massnahme: 'Transfusion unterbrechen, Hämolyse ausschließen, Antipyretikum',
  },
  {
    id: 'allergisch',
    label: 'allergische Reaktion',
    onsetMin: 15,
    oneIn: 100,
    mechanismus: 'Plasmaproteine der Konserve; schwere Verläufe bei IgA-Mangel mit anti-IgA',
    leitsymptom: 'Urtikaria bis Anaphylaxie',
    massnahme: 'Antihistaminikum; bei Anaphylaxie Adrenalin und gewaschene Präparate',
  },
  {
    id: 'trali',
    label: 'TRALI',
    onsetMin: 360,
    oneIn: 10000,
    mechanismus: 'Antikörper des Spenders gegen Leukozyten des Empfängers; seit der Bevorzugung männlicher Plasmaspender seltener',
    leitsymptom: 'Lungenödem innerhalb von sechs Stunden ohne Volumenüberladung',
    massnahme: 'Beatmung wie beim ARDS; Diuretika helfen nicht',
  },
  {
    id: 'taco',
    label: 'TACO',
    onsetMin: 360,
    oneIn: 100,
    mechanismus: 'Volumenüberladung bei eingeschränkter kardialer Reserve',
    leitsymptom: 'Lungenödem mit Hypertonie und hohem zentralvenösem Druck',
    massnahme: 'Transfusion stoppen, Oberkörper hoch, Diuretikum; häufigste tödliche Transfusionsreaktion',
  },
  {
    id: 'spaet',
    label: 'verzögerte hämolytische Reaktion',
    onsetMin: 7200,
    oneIn: 5000,
    mechanismus: 'Boosterung eines Antikörpers gegen ein Rhesus- oder Kell-Antigen',
    leitsymptom: 'Hämoglobinabfall nach fünf bis zehn Tagen, Bilirubin hoch',
    massnahme: 'Antikörpersuchtest, künftig verträgliche Präparate',
  },
  {
    id: 'infekt',
    label: 'bakterielle Kontamination',
    onsetMin: 20,
    oneIn: 50000,
    mechanismus: 'Besiedlung vor allem von Thrombozytenkonzentraten bei Raumtemperatur',
    leitsymptom: 'hohes Fieber, Schüttelfrost, septischer Schock',
    massnahme: 'Transfusion beenden, Blutkulturen, Antibiotikum',
  },
]

export const VIRUS_RISK = [
  { id: 'hbv', label: 'Hepatitis B', oneIn: 1000000 },
  { id: 'hcv', label: 'Hepatitis C', oneIn: 10000000 },
  { id: 'hiv', label: 'HIV', oneIn: 20000000 },
]

export const PBM_PILLARS = [
  {
    id: 'anaemie',
    label: 'Anämie erkennen und behandeln',
    detail: 'Blutbild und Eisenstatus mindestens vier Wochen vor dem Eingriff; Eisen intravenös, wenn die Zeit knapp ist',
  },
  {
    id: 'blutverlust',
    label: 'Blutverlust vermindern',
    detail: 'Gerinnungshemmer rechtzeitig pausieren, chirurgische Blutstillung, Tranexamsäure, maschinelle Autotransfusion, Normothermie',
  },
  {
    id: 'toleranz',
    label: 'Anämietoleranz ausschöpfen',
    detail: 'Sauerstoffangebot sichern und Verbrauch senken statt den Hämoglobinwert anzuheben; restriktiver Transfusionstrigger',
  },
]

/* ------------------------------------------------------------------ *
 * Anaphylaxie
 * ------------------------------------------------------------------ */

export const ANAPHYLAXIS_GRADES = [
  { grade: 1, label: 'Haut und Schleimhaut', zeichen: 'Erythem, Urtikaria, Angioödem', therapie: 'Zufuhr stoppen, Antihistaminikum' },
  { grade: 2, label: 'messbare, nicht bedrohliche Organbeteiligung', zeichen: 'Blutdruckabfall, Tachykardie, Dyspnoe, Übelkeit', therapie: 'Volumen, Adrenalin 10 bis 20 µg intravenös' },
  { grade: 3, label: 'bedrohliche Organbeteiligung', zeichen: 'Schock, Bronchospasmus, Bewusstlosigkeit', therapie: 'Adrenalin 50 bis 100 µg intravenös wiederholt, Volumen großzügig' },
  { grade: 4, label: 'Kreislaufstillstand', zeichen: 'Kreislaufstillstand, Asystolie oder PEA', therapie: 'Reanimation, Adrenalin 1 mg, an verlängerte Reanimation denken' },
]

export const ANAPHYLAXIS_TRIGGERS = [
  { id: 'nmba', label: 'Muskelrelaxanzien', share: 60 },
  { id: 'antibiotika', label: 'Antibiotika', share: 15 },
  { id: 'latex', label: 'Latex', share: 6 },
  { id: 'chlorhexidin', label: 'Chlorhexidin', share: 5 },
  { id: 'kolloide', label: 'Kolloide', share: 4 },
  { id: 'sonstige', label: 'Hypnotika, Opioide u. a.', share: 10 },
]

/**
 * Tryptase ist nur verwertbar, wenn der Wert in der Reaktion den Basalwert
 * deutlich übersteigt: Die Schwelle liegt bei 1,2 × Basalwert plus 2 µg/l.
 */
export function tryptaseThreshold(baseline: number) {
  return 1.2 * baseline + 2
}

/* ---------------------------------------------------------------------------
 * Perioperative Immunreaktion
 * ------------------------------------------------------------------------ */

export interface SurgicalInsult {
  id: 'klein' | 'mittel' | 'gross' | 'herzlungenmaschine'
  label: string
  /** Relative Schwere des Gewebetraumas. */
  magnitude: number
  example: string
}

export const SURGICAL_INSULTS: SurgicalInsult[] = [
  { id: 'klein', label: 'kleiner Eingriff', magnitude: 0.3, example: 'Leistenhernie, Arthroskopie' },
  { id: 'mittel', label: 'mittlerer Eingriff', magnitude: 0.7, example: 'Kolonresektion, Hüftendoprothese' },
  { id: 'gross', label: 'großer Eingriff', magnitude: 1.2, example: 'Ösophagusresektion, Polytrauma' },
  { id: 'herzlungenmaschine', label: 'Herz-Lungen-Maschine', magnitude: 1.6, example: 'Bypassoperation mit Kreislauf über die Maschine' },
]

/** Interleukin-6 in ng/l über die Zeit nach Schnitt; Gipfel nach etwa 6 Stunden. */
export function il6Course(insult: SurgicalInsult, hours: number): number {
  if (hours <= 0) return 5
  const rise = 1 - Math.exp(-hours / 2)
  const fall = Math.exp(-hours / 30)
  return 5 + insult.magnitude * 420 * rise * fall
}

/** C-reaktives Protein in mg/l; folgt dem Interleukin mit Verzögerung. */
export function crpCourse(insult: SurgicalInsult, hours: number): number {
  if (hours <= 0) return 3
  const rise = 1 - Math.exp(-hours / 14)
  const fall = Math.exp(-hours / 110)
  return 3 + insult.magnitude * 150 * rise * fall
}

/** Lymphozyten als Anteil des Ausgangswerts: Abfall in der kompensatorischen Phase. */
export function lymphocyteCourse(insult: SurgicalInsult, hours: number): number {
  if (hours <= 0) return 1
  const drop = insult.magnitude * 0.45 * Math.exp(-((Math.log(Math.max(hours, 0.5) / 20)) ** 2) / 1.6)
  return Math.max(0.25, 1 - drop)
}

/** Zeitpunkt des tiefsten Lymphozytenwerts in Stunden. */
export const LYMPHOCYTE_NADIR_HOURS = 20
