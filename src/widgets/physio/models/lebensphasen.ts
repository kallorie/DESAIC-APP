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

// --- Fetaler Kreislauf und Umstellung ---------------------------------------

export const FETAL_SHUNTS = [
  { name: 'Ductus venosus', verlauf: 'V. umbilicalis zur V. cava inferior, unter Umgehung der Leber', verschluss: 'funktionell in 1–3 Tagen, anatomisch nach etwa 1 Woche (Lig. venosum)' },
  { name: 'Foramen ovale', verlauf: 'rechter zu linkem Vorhof', verschluss: 'funktionell mit den ersten Atemzügen, bei etwa 25 % der Erwachsenen anatomisch offen' },
  { name: 'Ductus arteriosus', verlauf: 'Truncus pulmonalis zur Aorta descendens', verschluss: 'funktionell in 10–15 h, anatomisch nach 2–3 Wochen (Lig. arteriosum)' },
] as const

export type TransitionState = 'fetal' | 'Übergangskreislauf' | 'adult'

export interface NeonatalCirculation {
  /** relativer Lungengefäßwiderstand, fetal = 1 */
  pvr: number
  /** Anteil des rechtsventrikulären Auswurfs, der über den Ductus nach rechts-links fließt, in % */
  ductalShunt: number
  state: TransitionState
}

/**
 * Vereinfachtes Modell der Kreislaufumstellung: Mit der Entfaltung der Lunge und dem Anstieg
 * des alveolären Sauerstoffpartialdrucks fällt der Lungengefäßwiderstand rasch ab; Hypoxie,
 * Azidose und Hypothermie halten ihn hoch und können den Rechts-links-Shunt wieder öffnen
 * (persistierende pulmonale Hypertonie des Neugeborenen).
 */
export function neonatalTransition(hoursAfterBirth: number, pao2mmHg: number, ph: number): NeonatalCirculation {
  const t = Math.max(hoursAfterBirth, 0)
  const base = 0.2 + 0.8 * Math.exp(-t / 6)
  const oxygen = pao2mmHg < 60 ? 1 + (60 - Math.max(pao2mmHg, 20)) / 40 : 1
  const acid = ph < 7.3 ? 1 + (7.3 - Math.max(ph, 6.9)) * 2.5 : 1
  const pvr = Math.min(base * oxygen * acid, 1.3)
  const ductalShunt = Math.max(0, Math.min(60, (pvr - 0.35) * 85))
  const state: TransitionState = pvr > 0.8 ? 'fetal' : ductalShunt > 5 ? 'Übergangskreislauf' : 'adult'
  return { pvr, ductalShunt, state }
}

// --- Plazentare Übertragung ---------------------------------------------------

export interface PlacentalDrug {
  name: string
  /** Molekülmasse in g/mol */
  mw: number
  /** Ionisierung bei physiologischem pH: true, wenn überwiegend ionisiert */
  ionised: boolean
  lipophil: boolean
  /** Verhältnis fetale zu maternaler Konzentration (Nabelvene/Mutter) */
  fm: number
}

export const PLACENTAL_DRUGS: PlacentalDrug[] = [
  { name: 'Thiopental', mw: 264, ionised: false, lipophil: true, fm: 0.9 },
  { name: 'Propofol', mw: 178, ionised: false, lipophil: true, fm: 0.7 },
  { name: 'Fentanyl', mw: 336, ionised: false, lipophil: true, fm: 0.6 },
  { name: 'Lidocain', mw: 234, ionised: false, lipophil: true, fm: 0.55 },
  { name: 'Bupivacain', mw: 288, ionised: false, lipophil: true, fm: 0.3 },
  { name: 'Midazolam', mw: 326, ionised: false, lipophil: true, fm: 0.76 },
  { name: 'Rocuronium', mw: 530, ionised: true, lipophil: false, fm: 0.16 },
  { name: 'Succinylcholin', mw: 290, ionised: true, lipophil: false, fm: 0.1 },
  { name: 'Glycopyrronium', mw: 398, ionised: true, lipophil: false, fm: 0.1 },
  { name: 'Heparin', mw: 15000, ionised: true, lipophil: false, fm: 0.05 },
]

/**
 * Ion Trapping: Verhältnis der Gesamtkonzentrationen einer schwachen Base beidseits der
 * Plazenta nach Henderson-Hasselbalch. Bei fetaler Azidose reichert sich die Substanz
 * im Feten an.
 */
export function ionTrapping(pKa: number, maternalPh: number, fetalPh: number): number {
  const ratio = (p: number) => 1 + Math.pow(10, pKa - p)
  return ratio(fetalPh) / ratio(maternalPh)
}
