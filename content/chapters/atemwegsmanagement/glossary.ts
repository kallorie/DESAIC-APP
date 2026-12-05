import type { GlossaryEntry } from '../../glossary.ts'

const C = 'atemwegsmanagement'

const entries: GlossaryEntry[] = [
  {
    term: 'Mallampati-Klassifikation',
    aliases: ['Mallampati', 'Mallampati-Klasse', 'Mallampati score'],
    chapter: C,
    section: 'atemwegsevaluation',
    short: 'Einteilung I bis IV nach der Sichtbarkeit von Gaumen, Uvula und Gaumenbögen bei herausgestreckter Zunge.',
  },
  {
    term: 'Thyromentaldistanz',
    aliases: ['thyromental distance', 'Patil-Test'],
    chapter: C,
    section: 'atemwegsevaluation',
    short: 'Abstand Kinnspitze bis Schildknorpel bei Reklination; unter 6 cm Hinweis auf schwierige Laryngoskopie.',
  },
  {
    term: 'Apnoeische Oxygenierung',
    aliases: ['apnoeischen Oxygenierung', 'apnoeic oxygenation', 'apneic oxygenation'],
    chapter: C,
    section: 'präoxygenierung-und-apnoetoleranz',
    short: 'Sauerstoffzufuhr in Apnoe über die oberen Atemwege; Massenfluss in die Alveolen verlängert die sichere Apnoezeit.',
  },
  {
    term: 'Sichere Apnoezeit',
    aliases: ['Apnoetoleranz', 'safe apnoea time'],
    chapter: C,
    section: 'präoxygenierung-und-apnoetoleranz',
    short: 'Zeit vom Beginn der Apnoe bis zum Abfall der SpO₂ unter 90 %.',
  },
  {
    term: 'Supraglottischer Atemweg',
    aliases: ['supraglottische Atemweg', 'supraglottischen Atemweg', 'supraglottische Atemwegshilfe', 'supraglottic airway', 'SGA'],
    chapter: C,
    section: 'maskenbeatmung-und-supraglottische-atemwegshilfen',
    short: 'Atemwegshilfe, die oberhalb der Glottis abdichtet, etwa Larynxmaske oder Larynxtubus; kein sicherer Aspirationsschutz.',
  },
  {
    term: 'Larynxmaske',
    aliases: ['Larynxmasken', 'laryngeal mask airway', 'LMA'],
    chapter: C,
    section: 'maskenbeatmung-und-supraglottische-atemwegshilfen',
    short: 'Supraglottischer Atemweg mit Cuff im Hypopharynx; zweite Generation mit Drainagekanal.',
  },
  {
    term: 'Esmarch-Handgriff',
    aliases: ['jaw thrust', 'Esmarch-Heiberg-Handgriff'],
    chapter: C,
    section: 'anatomie-des-oberen-atemwegs',
    short: 'Vorschieben des Unterkiefers; hebt Zungengrund und Epiglottis von der Rachenhinterwand ab.',
  },
  {
    term: 'Cormack-Lehane',
    aliases: ['Cormack-Lehane-Grad', 'Cormack-Lehane-Klassifikation', 'Cormack/Lehane'],
    chapter: C,
    section: 'laryngoskopie-und-endotracheale-intubation',
    short: 'Einteilung der Sicht bei der Laryngoskopie in Grad 1 (Glottis ganz sichtbar) bis 4 (keine Epiglottis).',
  },
  {
    term: 'Videolaryngoskopie',
    aliases: ['Videolaryngoskop', 'Videolaryngoskops', 'video laryngoscopy'],
    chapter: C,
    section: 'laryngoskopie-und-endotracheale-intubation',
    short: 'Laryngoskopie mit Kamera an der Spatelspitze; verbessert Sicht und Erfolg beim ersten Versuch.',
  },
  {
    term: 'Bougie',
    aliases: ['Intubationsführungsstab', 'gum elastic bougie'],
    chapter: C,
    section: 'laryngoskopie-und-endotracheale-intubation',
    short: 'Flexibler Führungsstab mit abgewinkelter Spitze, über den der Tubus in die Trachea geschoben wird.',
  },
  {
    term: 'Wachintubation',
    aliases: ['wache Intubation', 'awake tracheal intubation', 'fiberoptische Wachintubation'],
    chapter: C,
    section: 'wachintubation-beim-erwartet-schwierigen-atemweg',
    short: 'Intubation unter erhaltener Spontanatmung mit Lokalanästhesie und leichter Sedierung, meist bronchoskopisch.',
  },
  {
    term: 'CICO',
    aliases: ['cannot intubate, cannot oxygenate', "can't intubate, can't oxygenate", 'CICO-Situation'],
    chapter: C,
    section: 'cico-und-notfallkoniotomie',
    short: 'Weder Intubation noch Oxygenierung über SGA oder Maske möglich: Indikation zur Notfallkoniotomie.',
  },
  {
    term: 'Notfallkoniotomie',
    aliases: ['Koniotomie', 'Krikothyreotomie', 'cricothyroidotomy', 'front of neck access', 'FONA'],
    chapter: C,
    section: 'cico-und-notfallkoniotomie',
    short: 'Chirurgischer Atemweg durch die Membrana cricothyroidea, beim Erwachsenen in Skalpell-Bougie-Tubus-Technik.',
  },
  {
    term: 'Membrana cricothyroidea',
    aliases: ['Lig. cricothyroideum', 'Ligamentum cricothyroideum', 'cricothyroid membrane'],
    chapter: C,
    section: 'cico-und-notfallkoniotomie',
    short: 'Bandverbindung zwischen Schild- und Ringknorpel; Zugang für Koniotomie und transtracheale Injektion.',
  },
  {
    term: 'Risikoextubation',
    aliases: ['Tubuswechselkatheter', 'airway exchange catheter'],
    chapter: C,
    section: 'lagekontrolle-und-extubation',
    short: 'Extubation mit erhöhtem Risiko einer Reintubation, die eigens geplant und abgesichert wird.',
  },
]

export default entries
