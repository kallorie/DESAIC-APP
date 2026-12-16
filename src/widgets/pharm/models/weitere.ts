/**
 * Rechenmodelle und Datentabellen zu Antiemetika, Aspirationsprophylaxe und
 * perioperativer Antibiotikaprophylaxe.
 *
 * Die Funktionen bilden zwei Lehrbuchzusammenhänge nach: den Apfel-Score zur
 * Abschätzung des Risikos für postoperative Übelkeit und Erbrechen (PONV) und
 * die Gewebekonzentration eines prophylaktischen Antibiotikums relativ zum
 * Hautschnitt. Die Tabellen fassen Rezeptoren, Wirkstoffe und das praktische
 * Vorgehen zusammen. Alle Werte sind gerundete Modell- und Orientierungswerte.
 */

// --- Brechreflex und beteiligte Rezeptoren ---------------------------------

export const EMETIC_RECEPTORS = [
  { rezeptor: '5-HT₃ (Serotonin)', ort: 'Chemorezeptortriggerzone, Vagusafferenzen des Darms', antagonist: 'Ondansetron, Granisetron' },
  { rezeptor: 'D₂ (Dopamin)', ort: 'Chemorezeptortriggerzone', antagonist: 'Droperidol, Metoclopramid' },
  { rezeptor: 'NK₁ (Substanz P)', ort: 'Brechzentrum', antagonist: 'Aprepitant' },
  { rezeptor: 'H₁ (Histamin)', ort: 'Brechzentrum, Vestibularapparat', antagonist: 'Dimenhydrinat' },
  { rezeptor: 'M (muskarinisch)', ort: 'Vestibularapparat', antagonist: 'Scopolamin' },
  { rezeptor: 'Glukokortikoidrezeptor', ort: 'zentral (Mechanismus unklar)', antagonist: 'Dexamethason (Agonist)' },
] as const

// --- PONV-Risiko: Apfel-Score ----------------------------------------------

export interface ApfelFactors {
  weiblich: boolean
  nichtraucher: boolean
  ponvAnamnese: boolean
  postopOpioide: boolean
}

/** Anzahl erfüllter Apfel-Risikofaktoren (0 bis 4). */
export function apfelCount(f: ApfelFactors): number {
  return [f.weiblich, f.nichtraucher, f.ponvAnamnese, f.postopOpioide].filter(Boolean).length
}

/** Ungefähres PONV-Risiko in Prozent für 0 bis 4 erfüllte Apfel-Faktoren. */
export function apfelRisk(count: number): number {
  const risks = [10, 21, 39, 61, 79]
  return risks[Math.max(0, Math.min(4, count))]
}

export const APFEL_FACTORS: { key: keyof ApfelFactors; label: string }[] = [
  { key: 'weiblich', label: 'weibliches Geschlecht' },
  { key: 'nichtraucher', label: 'Nichtraucher' },
  { key: 'ponvAnamnese', label: 'PONV oder Reisekrankheit in der Anamnese' },
  { key: 'postopOpioide', label: 'postoperative Opioide zu erwarten' },
]

// --- Antiemetika -----------------------------------------------------------

export const ANTIEMETICS = [
  { name: 'Ondansetron', klasse: '5-HT₃-Antagonist', zeitpunkt: 'am Operationsende', hinweis: 'QT-Verlängerung, Kopfschmerz, Obstipation' },
  { name: 'Dexamethason', klasse: 'Glukokortikoid', zeitpunkt: 'nach Narkoseeinleitung', hinweis: 'einmalig, blutzuckerwirksam; lang anhaltender Effekt' },
  { name: 'Droperidol', klasse: 'D₂-Antagonist', zeitpunkt: 'am Operationsende', hinweis: 'niedrig dosiert; QT-Verlängerung, Sedierung' },
  { name: 'Metoclopramid', klasse: 'D₂-Antagonist, Prokinetikum', zeitpunkt: 'bei Bedarf', hinweis: 'schwache PONV-Wirkung; extrapyramidal' },
  { name: 'Aprepitant', klasse: 'NK₁-Antagonist', zeitpunkt: 'präoperativ oral', hinweis: 'lange Wirkdauer; Hochrisiko' },
  { name: 'Dimenhydrinat', klasse: 'H₁-Antagonist', zeitpunkt: 'perioperativ', hinweis: 'sedierend, anticholinerg' },
] as const

// --- Aspirationsprophylaxe -------------------------------------------------

export const ASPIRATION_PROPHYLAXIS = [
  { klasse: 'Protonenpumpeninhibitor', beispiel: 'Omeprazol, Pantoprazol', wirkung: 'hemmt die Säureproduktion, senkt Volumen und Azidität', zeitpunkt: 'am Vorabend und morgens' },
  { klasse: 'H₂-Antagonist', beispiel: 'Ranitidin (historisch), Famotidin', wirkung: 'senkt Säureproduktion und Magenvolumen', zeitpunkt: 'präoperativ' },
  { klasse: 'Antazidum', beispiel: 'Natriumcitrat (0,3 M)', wirkung: 'neutralisiert vorhandene Säure sofort, nicht partikulär', zeitpunkt: 'unmittelbar vor Einleitung' },
  { klasse: 'Prokinetikum', beispiel: 'Metoclopramid', wirkung: 'beschleunigt die Magenentleerung, erhöht den Tonus des unteren Ösophagussphinkters', zeitpunkt: 'präoperativ' },
] as const

// --- Perioperative Antibiotikaprophylaxe -----------------------------------

/**
 * Relative Gewebekonzentration des prophylaktischen Antibiotikums zum Zeitpunkt
 * des Hautschnitts (t=0), abhängig vom Abstand der Gabe zum Schnitt. Optimal ist
 * die Gabe 0 bis 60 Minuten vor dem Schnitt: Zu früh ist der Spiegel bereits
 * abgefallen, zu spät noch nicht aufgebaut. Modellwert zwischen 0 und 100 %.
 */
export function prophylaxisCoverage(minutesBeforeIncision: number): number {
  const t = minutesBeforeIncision
  if (t < 0) return Math.round(Math.max(0, 55 + t)) // Gabe nach Schnitt: unzureichend
  if (t <= 30) return Math.round(80 + (t / 30) * 20) // Aufbau zum Plateau
  if (t <= 60) return 100 // optimales Fenster
  return Math.round(Math.max(0, 100 - (t - 60) * 0.9)) // Abfall nach 60 min
}

export const ANTIBIOTIC_CHOICE = [
  { eingriff: 'die meisten sauberen Eingriffe', erreger: 'Staphylokokken, Streptokokken', wahl: 'Cefazolin (Cephalosporin 1. Generation)' },
  { eingriff: 'kolorektale Chirurgie', erreger: 'gramnegative Keime, Anaerobier', wahl: 'Cefazolin + Metronidazol' },
  { eingriff: 'Penicillin-/Cephalosporinallergie', erreger: 'grampositive Keime', wahl: 'Clindamycin oder Vancomycin' },
  { eingriff: 'hohes MRSA-Risiko', erreger: 'methicillinresistente Staphylokokken', wahl: 'Vancomycin' },
] as const

export const ANTIBIOTIC_REDOSING = [
  { antibiotikum: 'Cefazolin', intervall: 'alle 4 Stunden', halbwertszeit: '~1,8 h' },
  { antibiotikum: 'Cefuroxim', intervall: 'alle 4 Stunden', halbwertszeit: '~1,5 h' },
  { antibiotikum: 'Clindamycin', intervall: 'alle 6 Stunden', halbwertszeit: '~2,5 h' },
  { antibiotikum: 'Vancomycin', intervall: 'keine Nachdosierung üblich', halbwertszeit: '~6 h' },
  { antibiotikum: 'Metronidazol', intervall: 'keine Nachdosierung üblich', halbwertszeit: '~8 h' },
] as const

export interface Steroid {
  id: string
  label: string
  /** äquivalente Dosis in mg (entspricht 20 mg Hydrocortison) */
  eqMg: number
  /** relative mineralokortikoide Wirkung, Hydrocortison = 1 */
  mineralo: number
  /** biologische Halbwertszeit grob, h */
  hours: string
}

/** Äquivalenztabelle systemischer Glukokortikoide (gerundet nach Zwißler Kap. 85, Tab. 5). */
export const STEROIDS: Steroid[] = [
  { id: 'hc', label: 'Hydrocortison', eqMg: 20, mineralo: 1, hours: '8–12' },
  { id: 'pred', label: 'Prednisolon', eqMg: 5, mineralo: 0.8, hours: '12–36' },
  { id: 'mp', label: 'Methylprednisolon', eqMg: 4, mineralo: 0.5, hours: '12–36' },
  { id: 'tri', label: 'Triamcinolon', eqMg: 4, mineralo: 0, hours: '12–36' },
  { id: 'dexa', label: 'Dexamethason', eqMg: 0.75, mineralo: 0, hours: '36–54' },
]

/** Umrechnung einer Tagesdosis in Prednisolonäquivalent (mg). */
export function prednisoloneEquivalent(steroidId: string, mgPerDay: number): number {
  const s = STEROIDS.find((x) => x.id === steroidId)
  return s ? (mgPerDay / s.eqMg) * 5 : NaN
}

export type SurgeryLoad = 'klein' | 'mittel' | 'groß'

/**
 * Perioperative Glukokortikoid-Substitution bei möglicher Suppression der
 * Hypothalamus-Hypophysen-Nebennieren-Achse: ab etwa 5 mg Prednisolonäquivalent
 * täglich über mehr als 4 Wochen innerhalb der letzten drei Monate.
 */
export function stressDose(predEqMgPerDay: number, weeks: number, load: SurgeryLoad): { suppressed: boolean; plan: string } {
  const suppressed = predEqMgPerDay >= 5 && weeks > 4
  if (!suppressed) return { suppressed, plan: 'übliche Dosis am OP-Morgen, keine zusätzliche Substitution' }
  if (load === 'klein') return { suppressed, plan: 'übliche Dosis, zusätzlich Tagesdosis verdoppeln oder Hydrocortison 25–50 mg i.v.' }
  if (load === 'mittel')
    return { suppressed, plan: 'Hydrocortison 100 mg i.v. zur Einleitung, dann 100–300 mg/24 h, anschließend orale Dosis 24–48 h verdoppelt, dann Reduktion' }
  return { suppressed, plan: 'Hydrocortison 100 mg i.v. zur Einleitung, dann 200 mg/24 h kontinuierlich für 48–72 h, dann reduzieren' }
}
