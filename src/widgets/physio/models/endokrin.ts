/**
 * Rechenmodelle zur Endokrinologie und zum Stoffwechsel.
 *
 * Die Funktionen bilden die Lehrbuchzusammenhänge nach: zirkadianer
 * Kortisolrhythmus und Stressantwort, perioperative Steroidsubstitution,
 * Rückkopplung der Schilddrüsenachse, Glukosehomöostase, korrigiertes
 * Kalzium und die Plasmaosmolalität. Alle Werte sind gerundete Modellwerte.
 */

// --- Hormonachsen und Rückkopplung -----------------------------------------

export const HORMONE_AXES = [
  { achse: 'Schilddrüse', releasing: 'TRH', pituitary: 'TSH', target: 'T₃ und T₄' },
  { achse: 'Nebennierenrinde', releasing: 'CRH', pituitary: 'ACTH', target: 'Kortisol' },
  { achse: 'Gonaden', releasing: 'GnRH', pituitary: 'LH und FSH', target: 'Östrogen, Testosteron' },
  { achse: 'Wachstum', releasing: 'GHRH', pituitary: 'GH', target: 'IGF-1' },
] as const

export const PITUITARY_HORMONES = {
  anterior: ['ACTH', 'TSH', 'LH', 'FSH', 'GH', 'Prolaktin'],
  posterior: ['ADH (Vasopressin)', 'Oxytocin'],
} as const

// --- Kortisol: zirkadianer Rhythmus und Stressantwort ----------------------

/**
 * Zirkadianer Kortisolspiegel in µg/dl über 24 Stunden. Maximum am frühen
 * Morgen (etwa 15 µg/dl um 8 Uhr), Minimum um Mitternacht (etwa 3 µg/dl).
 */
export function cortisolCircadian(hour: number): number {
  const phase = ((hour - 8) / 24) * 2 * Math.PI
  return 9 + 6 * Math.cos(phase)
}

/** Normale Kortisol-Tagesproduktion in mg. */
export const CORTISOL_DAILY_BASE = 20

/** Stressfaktor der Kortisolproduktion nach Eingriffsschwere. */
export const SURGICAL_STRESS = [
  { stufe: 'klein', beispiel: 'Leistenhernie, Zahn-OP', faktor: 2, hydrocortison: 25, dauer: '1 Tag' },
  { stufe: 'mittel', beispiel: 'Cholezystektomie, Hemikolektomie', faktor: 4, hydrocortison: 50, dauer: '1 bis 2 Tage' },
  { stufe: 'groß', beispiel: 'Ösophagusresektion, Herz-OP', faktor: 6, hydrocortison: 100, dauer: '2 bis 3 Tage' },
] as const

/** Perioperative Hydrokortison-Zusatzdosis in mg/Tag nach Eingriffsschwere. */
export function perioperativeHydrocortisone(stufe: 'klein' | 'mittel' | 'groß'): number {
  return SURGICAL_STRESS.find((s) => s.stufe === stufe)!.hydrocortison
}

/** Relative Potenz und Wirkdauer der Glukokortikoide, bezogen auf Hydrokortison. */
export const STEROID_EQUIV = [
  { name: 'Hydrokortison', glukoAequiv: 20, gluko: 1, mineralo: 1, dauer: 'kurz (8–12 h)' },
  { name: 'Prednisolon', glukoAequiv: 5, gluko: 4, mineralo: 0.8, dauer: 'mittel (12–36 h)' },
  { name: 'Methylprednisolon', glukoAequiv: 4, gluko: 5, mineralo: 0.5, dauer: 'mittel (12–36 h)' },
  { name: 'Dexamethason', glukoAequiv: 0.75, gluko: 25, mineralo: 0, dauer: 'lang (36–72 h)' },
] as const

// --- Schilddrüse -----------------------------------------------------------

export const THYROID = {
  /** Anteil des peripher aus T4 gebildeten T3. */
  t3FromT4: 0.8,
  /** Normales freies T4 in pmol/l. */
  ft4Normal: [12, 22] as const,
  /** Normales TSH in mU/l. */
  tshNormal: [0.4, 4.0] as const,
} as const

/**
 * TSH als Funktion des freien T4 nach dem Prinzip der negativen Rückkopplung:
 * Ein hohes T4 drückt das TSH, ein niedriges T4 hebt es. Logarithmisch
 * gegenläufig modelliert um den Normbereich.
 */
export function tshFromT4(ft4: number): number {
  const mid = 17
  return Math.max(0.01, 2 * Math.exp(-(ft4 - mid) / 3))
}

export const THYROID_STATES = [
  { zustand: 'Hyperthyreose', tsh: 'niedrig', ft4: 'hoch', klinik: 'Tachykardie, Tremor, Wärmeintoleranz, Gewichtsverlust' },
  { zustand: 'Hypothyreose', tsh: 'hoch', ft4: 'niedrig', klinik: 'Bradykardie, Kälteintoleranz, Müdigkeit, Gewichtszunahme' },
] as const

// --- Nebennierenmark: Katecholamine ----------------------------------------

export const CATECHOLAMINE_SYNTHESIS = ['Tyrosin', 'L-DOPA', 'Dopamin', 'Noradrenalin', 'Adrenalin'] as const

// --- Glukosehomöostase -----------------------------------------------------

export const GLUCOSE_NORMAL = { nuechtern: [3.9, 5.5] as const, postprandial: 7.8 }

/**
 * Relative Insulin- gegenüber Glukagonwirkung als Funktion des Blutzuckers in
 * mmol/l. Über etwa 5,5 überwiegt Insulin (Wert über 0), darunter Glukagon.
 */
export function insulinGlucagonBalance(glucose: number): number {
  return Math.tanh((glucose - 5.5) / 2)
}

export const INSULIN_TYPES = [
  { name: 'schnell wirksames Analogon', onset: 15, peak: 60, dauer: 240, beispiel: 'Lispro, Aspart' },
  { name: 'Normalinsulin', onset: 30, peak: 150, dauer: 480, beispiel: 'Altinsulin' },
  { name: 'NPH-Insulin', onset: 90, peak: 300, dauer: 840, beispiel: 'Isophan' },
  { name: 'langwirksames Analogon', onset: 90, peak: 0, dauer: 1440, beispiel: 'Glargin, Detemir' },
] as const

export const DIABETIC_EMERGENCIES = [
  {
    id: 'dka',
    name: 'Ketoazidose (DKA)',
    typ: 'eher Typ 1',
    glukose: 'mäßig erhöht (15–30 mmol/l)',
    ketone: 'stark erhöht',
    ph: 'azidotisch (< 7,3)',
    osmol: 'leicht erhöht',
  },
  {
    id: 'hhs',
    name: 'hyperosmolares Syndrom (HHS)',
    typ: 'eher Typ 2',
    glukose: 'extrem erhöht (> 33 mmol/l)',
    ketone: 'gering',
    ph: 'normal bis leicht azidotisch',
    osmol: 'stark erhöht (> 320 mosmol/kg)',
  },
] as const

/** Anionenlücke = Na − (Cl + HCO₃), normal etwa 8 bis 16 mmol/l. */
export function anionGap(na: number, cl: number, hco3: number): number {
  return na - (cl + hco3)
}

/** Plasmaosmolalität in mosmol/kg aus Natrium, Glukose und Harnstoff (mmol/l). */
export function plasmaOsmolality(na: number, glucose: number, urea: number): number {
  return 2 * na + glucose + urea
}

// --- Kalziumhomöostase -----------------------------------------------------

export const CALCIUM = {
  /** Normales Gesamtkalzium in mmol/l. */
  total: [2.2, 2.6] as const,
  /** Anteil des biologisch aktiven ionisierten Kalziums. */
  ionisiertAnteil: 0.5,
}

/**
 * Albuminkorrigiertes Kalzium in mmol/l: Je 10 g/l Albumin unter dem Normwert
 * von 40 g/l wird das gemessene Gesamtkalzium um 0,2 mmol/l angehoben.
 */
export function correctedCalcium(totalMmol: number, albuminGl: number): number {
  return totalMmol + 0.02 * (40 - albuminGl)
}

export const CALCIUM_REGULATORS = [
  { hormon: 'Parathormon (PTH)', herkunft: 'Nebenschilddrüse', wirkung: 'hebt Kalzium: Knochen, Niere, aktiviert Vitamin D' },
  { hormon: 'Calcitriol (Vitamin D)', herkunft: 'Niere aus Vorstufe', wirkung: 'hebt Kalzium: enterale Resorption' },
  { hormon: 'Calcitonin', herkunft: 'C-Zellen der Schilddrüse', wirkung: 'senkt Kalzium: hemmt Osteoklasten' },
] as const

// --- Wasserhaushalt: ADH ----------------------------------------------------

export const ADH_STATES = [
  {
    id: 'siadh',
    name: 'SIADH',
    adh: 'unangemessen hoch',
    natrium: 'niedrig (Hyponatriämie)',
    volumen: 'normal bis leicht erhöht',
    urinosmol: 'hoch (konzentriert)',
    therapie: 'Flüssigkeitsrestriktion',
  },
  {
    id: 'di',
    name: 'Diabetes insipidus',
    adh: 'fehlend oder unwirksam',
    natrium: 'hoch (Hypernatriämie)',
    volumen: 'niedrig (Polyurie)',
    urinosmol: 'niedrig (verdünnt)',
    therapie: 'Desmopressin, Volumen',
  },
] as const

/* ---------------------------------------------------------------------------
 * Verlauf der Ketoazidosetherapie
 * ------------------------------------------------------------------------- */

export interface DkaState {
  /** Stunde seit Therapiebeginn. */
  t: number
  /** Blutzucker in mmol/l. */
  glucose: number
  /** Serumkalium in mmol/l. */
  potassium: number
  /** pH-Wert. */
  pH: number
}

export interface DkaSettings {
  /** Insulinrate in Einheiten je kg und Stunde. */
  insulin: number
  /** Kaliumzufuhr in mmol/h. */
  potassium: number
  /** Ausgangsblutzucker in mmol/l. */
  glucose0: number
  /** Ausgangskalium im Serum in mmol/l. */
  potassium0: number
  /** Ausgangs-pH. */
  pH0: number
  /** Glukose 10 % ab einem Blutzucker unter diesem Wert. */
  glucoseInfusionBelow?: number
}

/**
 * Didaktische Näherung des Verlaufs unter Therapie: Insulin senkt den
 * Blutzucker, stoppt die Ketogenese und treibt Kalium in die Zelle, Flüssigkeit
 * und Insulin heben den pH. Der Kaliumabfall ist die gefährlichste Größe, weil
 * das Gesamtkörperkalium trotz normalen oder hohen Serumwerts vermindert ist.
 */
export function dkaCourse(s: DkaSettings, hours = 12): DkaState[] {
  const out: DkaState[] = []
  let glucose = s.glucose0
  let potassium = s.potassium0
  let pH = s.pH0
  const below = s.glucoseInfusionBelow ?? 14
  for (let t = 0; t <= hours; t++) {
    out.push({ t, glucose, potassium, pH: Math.min(7.4, pH) })
    // Blutzuckerabfall etwa 3 mmol/l je 0,1 E/kg/h, gebremst durch Glukosezufuhr
    const fall = s.insulin * 30
    glucose = Math.max(4, glucose - (glucose < below ? fall * 0.3 : fall))
    // Insulin verschiebt Kalium nach intrazellulär, die Zufuhr gleicht aus:
    // Annäherung an ein Gleichgewicht aus Insulinrate und Kaliumzufuhr
    const target = Math.max(2, Math.min(6, 5 - s.insulin * 20 + s.potassium * 0.05))
    potassium = potassium + (target - potassium) * 0.3
    // pH nähert sich dem Normalwert, je nach Insulinwirkung
    pH = pH + (7.4 - pH) * Math.min(1, s.insulin * 2)
  }
  return out
}

/** Kaliumzufuhr nach Serumkalium: unter 3,3 mmol/l wird Insulin zurückgestellt. */
export function potassiumRule(serumK: number): { infusion: number; holdInsulin: boolean; note: string } {
  if (serumK < 3.3) return { infusion: 20, holdInsulin: true, note: 'Insulin zurückstellen, bis das Kalium über 3,3 mmol/l liegt' }
  if (serumK <= 5.2) return { infusion: 20, holdInsulin: false, note: '20–30 mmol je Liter Infusionslösung' }
  return { infusion: 0, holdInsulin: false, note: 'kein Kalium, stündlich kontrollieren' }
}
