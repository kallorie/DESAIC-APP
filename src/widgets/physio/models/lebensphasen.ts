/**
 * Rechenmodelle zur Physiologie in Schwangerschaft, Kindheit und Alter.
 *
 * Die Funktionen bilden die Lehrbuchzusammenhänge nach: die kardiovaskuläre und
 * respiratorische Anpassung in der Schwangerschaft, die altersabhängigen
 * Normwerte und das geschätzte Gewicht in der Pädiatrie, die rasche
 * Desaturierung des Kindes sowie die altersabhängige MAC und die
 * Körperwasserfraktion. Alle Werte sind gerundete Modellwerte.
 */

// --- Schwangerschaft -------------------------------------------------------

/** Relative Zunahme zentraler Größen am Termin gegenüber dem Ausgangswert. */
export const PREGNANCY_CHANGES = [
  { groesse: 'Herzzeitvolumen', aenderung: '+40 bis +50 %', grund: 'Herzfrequenz und Schlagvolumen steigen' },
  { groesse: 'Plasmavolumen', aenderung: '+40 bis +50 %', grund: 'stärker als die Erythrozytenmasse: Dilutionsanämie' },
  { groesse: 'Minutenventilation', aenderung: '+40 bis +50 %', grund: 'v. a. größeres Atemzugvolumen, Progesteron' },
  { groesse: 'funktionelle Residualkapazität', aenderung: '−20 %', grund: 'Zwerchfellhochstand, rasche Desaturierung' },
  { groesse: 'Sauerstoffverbrauch', aenderung: '+20 bis +30 %', grund: 'Fetus und erhöhte Atemarbeit' },
  { groesse: 'MAC', aenderung: '−30 bis −40 %', grund: 'Progesteron und Endorphine' },
] as const

/**
 * Relatives Herzzeitvolumen in der Schwangerschaft bei gegebener
 * Schwangerschaftswoche. Steigt bis etwa zur 32. Woche auf das rund 1,5-fache
 * und bleibt dann auf einem Plateau (ohne die zusätzlichen Spitzen unter Wehen).
 */
export function cardiacOutputPregnancy(weeks: number): number {
  const plateau = 1.5
  const w = Math.max(0, Math.min(weeks, 40))
  if (w >= 32) return plateau
  return +(1 + (plateau - 1) * (w / 32)).toFixed(3)
}

/**
 * Hämoglobin in g/dl als Modell der Dilutionsanämie: Das Plasmavolumen steigt
 * stärker als die Erythrozytenmasse, sodass das Hb bis zum Termin verdünnt wird.
 */
export function hemoglobinPregnancy(weeks: number): number {
  const start = 13.5
  const w = Math.max(0, Math.min(weeks, 40))
  return +(start - 2.0 * (w / 40)).toFixed(1)
}

/** Aortokavale Kompression ab etwa der 20. Woche in Rückenlage. */
export const AORTOCAVAL = {
  wirkung: 'Kompression von V. cava und Aorta durch den Uterus in Rückenlage',
  folge: 'venöser Rückstrom und Herzzeitvolumen fallen, Hypotonie, Minderperfusion',
  massnahme: 'Linksseitenlage oder Keil unter die rechte Hüfte (15°)',
} as const

// --- Kindheit --------------------------------------------------------------

/**
 * Geschätztes Körpergewicht in kg nach dem Lebensalter in Jahren (1 bis 10),
 * nach der gebräuchlichen Formel Gewicht = 2 × Alter + 8.
 */
export function estimatedWeight(ageYears: number): number {
  return +(2 * ageYears + 8).toFixed(0)
}

/** Blutvolumen in ml/kg nach Altersgruppe. */
export const BLOOD_VOLUME_PER_KG = [
  { gruppe: 'Frühgeborenes', wert: 95 },
  { gruppe: 'Neugeborenes', wert: 85 },
  { gruppe: 'Säugling', wert: 80 },
  { gruppe: 'Kind', wert: 75 },
  { gruppe: 'Erwachsener', wert: 70 },
] as const

/** Altersabhängige Normwerte für Herz- und Atemfrequenz. */
export const PEDIATRIC_VITALS = [
  { alter: 'Neugeborenes', hf: '120–160', af: '40–60', rr_syst: '60–70' },
  { alter: 'Säugling', hf: '100–150', af: '30–40', rr_syst: '70–90' },
  { alter: 'Kleinkind', hf: '90–140', af: '24–30', rr_syst: '80–100' },
  { alter: 'Schulkind', hf: '70–120', af: '18–24', rr_syst: '90–110' },
  { alter: 'Erwachsener', hf: '60–100', af: '12–18', rr_syst: '100–130' },
] as const

/**
 * Das Herzzeitvolumen des Neugeborenen ist frequenzabhängig: Das Myokard ist
 * unreif und kann das Schlagvolumen kaum steigern, sodass eine Bradykardie
 * das Herzzeitvolumen unmittelbar senkt.
 */
export const PEDIATRIC_CO = {
  prinzip: 'frequenzabhängiges Herzzeitvolumen',
  grund: 'unreifes Myokard mit wenig kontraktilem Gewebe, kaum steigerbares Schlagvolumen',
  konsequenz: 'Bradykardie ist der häufigste Grund eines Herzzeitvolumenabfalls; sie wird aggressiv behandelt',
} as const

/** Anatomische Besonderheiten des kindlichen Atemwegs. */
export const PEDIATRIC_AIRWAY = [
  { merkmal: 'großer Kopf und Zunge', folge: 'Verlegung in Rückenlage, erschwerte Laryngoskopie' },
  { merkmal: 'hoher, ventraler Larynx (C3–C4)', folge: 'Sicht auf die Glottis erschwert' },
  { merkmal: 'lange, U-förmige Epiglottis', folge: 'gerader Spatel oft günstiger' },
  { merkmal: 'engste Stelle subglottisch (Ringknorpel)', folge: 'Ödemgefahr, Tubusgröße kritisch' },
  { merkmal: 'kurze Trachea', folge: 'leicht einseitige Intubation' },
] as const

/**
 * Richtwert der Apnoetoleranz (Zeit bis zur Entsättigung) in Sekunden nach
 * Präoxygenierung, nach Altersgruppe. Das Kind entsättigt wegen hohem
 * Sauerstoffverbrauch und kleiner funktioneller Residualkapazität rasch.
 */
export function desaturationTime(group: 'Neugeborenes' | 'Säugling' | 'Kind' | 'Erwachsener'): number {
  return { Neugeborenes: 30, Säugling: 45, Kind: 90, Erwachsener: 300 }[group]
}

// --- Körperwasser über die Lebensphasen ------------------------------------

/** Anteil des Körperwassers am Gewicht in Prozent nach Lebensphase. */
export const BODY_WATER = [
  { gruppe: 'Neugeborenes', anteil: 75 },
  { gruppe: 'Säugling', anteil: 70 },
  { gruppe: 'Kind', anteil: 65 },
  { gruppe: 'Erwachsener', anteil: 60 },
  { gruppe: 'Betagter', anteil: 50 },
] as const

/** Anteil des Körperwassers am Gewicht in Prozent für eine Lebensphase. */
export function bodyWaterFraction(group: (typeof BODY_WATER)[number]['gruppe']): number {
  return BODY_WATER.find((b) => b.gruppe === group)!.anteil
}

// --- Alter -----------------------------------------------------------------

export const AGING_CHANGES = [
  { organ: 'Herz', veraenderung: 'diastolische Steifigkeit, vorlastabhängig, ↓ β-Antwort', folge: 'empfindlich für Hypo- und Hypervolämie' },
  { organ: 'Gefäße', veraenderung: 'Arteriosklerose, ↑ systolischer Druck', folge: 'labiler Blutdruck unter Narkose' },
  { organ: 'Lunge', veraenderung: '↓ Compliance der Brustwand, ↑ Verschlussvolumen', folge: 'Hypoxämieneigung, ↓ Reserve' },
  { organ: 'Niere', veraenderung: '↓ GFR und Konzentrierfähigkeit', folge: 'verzögerte Elimination, Volumenstörungen' },
  { organ: 'Leber', veraenderung: '↓ Masse und Durchblutung', folge: 'verlängerte Metabolisierung' },
  { organ: 'ZNS', veraenderung: '↓ Neuronenzahl, ↑ Empfindlichkeit', folge: 'niedrigerer Anästhetikabedarf, Delirrisiko' },
] as const

/**
 * MAC eines volatilen Anästhetikums relativ zum Wert bei 40 Jahren in
 * Abhängigkeit vom Alter. Nach der Regel fällt die MAC um etwa 6 % je Lebens-
 * jahrzehnt: MAC(Alter) = MAC₄₀ × 10^(−0,00269 × (Alter − 40)).
 */
export function macByAge(age: number): number {
  return +Math.pow(10, -0.00269 * (age - 40)).toFixed(3)
}
