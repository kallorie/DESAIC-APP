import type { GlossaryEntry } from '../../glossary.ts'

const C = 'praeop-evaluation'

const entries: GlossaryEntry[] = [
  {
    term: 'ASA-Klassifikation',
    aliases: ['ASA-Klasse', 'ASA physical status', 'ASA-Status'],
    chapter: C,
    section: 'asa-klassifikation-und-eingriffsbezogenes-risiko',
    short: 'Sechsstufige Einteilung des präoperativen körperlichen Zustands, Zusatz E für Notfälle.',
  },
  {
    term: 'Eingriffsbezogenes Risiko',
    aliases: ['eingriffsbezogenen Risiko', 'eingriffsbezogenes Risiko', 'surgical risk'],
    chapter: C,
    section: 'asa-klassifikation-und-eingriffsbezogenes-risiko',
    short: '30-Tage-Risiko für kardialen Tod, Infarkt oder Schlaganfall: niedrig < 1 %, mittel 1–5 %, hoch > 5 %.',
  },
  {
    term: 'Metabolisches Äquivalent',
    aliases: ['MET', 'metabolischen Äquivalenten', 'metabolic equivalent'],
    chapter: C,
    section: 'körperliche-belastbarkeit-und-frailty',
    short: 'Vielfaches des Ruheumsatzes; 4 MET entsprechen etwa zwei Stockwerken Treppensteigen.',
  },
  {
    term: 'Frailty',
    aliases: ['Gebrechlichkeit', 'Clinical Frailty Scale'],
    chapter: C,
    section: 'körperliche-belastbarkeit-und-frailty',
    short: 'Altersassoziierte Verminderung der physiologischen Reserven; stärkster Prädiktor von Komplikationen im Alter.',
  },
  {
    term: 'Revised Cardiac Risk Index',
    aliases: ['RCRI', 'Lee-Index'],
    chapter: C,
    section: 'kardiale-risikoevaluation',
    short: 'Sechs gleich gewichtete Faktoren; MACE-Risiko von 0,4 % (0 Punkte) bis 11 % (≥ 3 Punkte).',
  },
  {
    term: 'MACE',
    aliases: ['major adverse cardiac events', 'schwere kardiale Ereignisse'],
    chapter: C,
    section: 'kardiale-risikoevaluation',
    short: 'Zusammengesetzter Endpunkt aus kardialem Tod, Myokardinfarkt, Herzstillstand und je nach Studie Schlaganfall.',
  },
  {
    term: 'MINS',
    aliases: ['myocardial injury after noncardiac surgery', 'myokardiale Schädigung nach nichtkardialer Operation'],
    chapter: C,
    section: 'kardiale-risikoevaluation',
    short: 'Meist asymptomatischer postoperativer Troponinanstieg ischämischer Ursache, prognostisch relevant.',
  },
  {
    term: 'ARISCAT',
    aliases: ['ARISCAT-Score'],
    chapter: C,
    section: 'pulmonales-und-zerebrales-risiko',
    short: 'Score zur Vorhersage postoperativer pulmonaler Komplikationen aus sieben Faktoren.',
  },
  {
    term: 'STOP-BANG',
    aliases: ['STOP-BANG-Fragebogen', 'STOP-Bang'],
    chapter: C,
    section: 'pulmonales-und-zerebrales-risiko',
    short: 'Acht Ja/Nein-Fragen zum Screening auf obstruktive Schlafapnoe; ab 5 Punkten hohes Risiko.',
  },
  {
    term: 'Bridging',
    aliases: ['Überbrückungstherapie', 'bridging'],
    chapter: C,
    section: 'umgang-mit-der-dauermedikation',
    short: 'Vorübergehender Ersatz einer oralen Antikoagulation durch Heparin; nur bei hohem Thromboembolierisiko.',
  },
  {
    term: 'Euglykämische Ketoazidose',
    aliases: ['euglykämische diabetische Ketoazidose', 'euglykämischen Ketoazidose', 'EDKA'],
    chapter: C,
    section: 'umgang-mit-der-dauermedikation',
    short: 'Ketoazidose unter SGLT-2-Hemmern bei nahezu normalem Blutzucker, ausgelöst durch Nüchternheit und Katabolie.',
  },
  {
    term: 'Duale Plättchenhemmung',
    aliases: ['duale Thrombozytenaggregationshemmung', 'DAPT', 'dual antiplatelet therapy'],
    chapter: C,
    section: 'umgang-mit-der-dauermedikation',
    short: 'ASS plus P2Y12-Hemmer nach Stent oder ACS; elektive Eingriffe 6 bzw. 12 Monate verschieben.',
  },
  {
    term: 'Nüchternheitsgrenzen',
    aliases: ['Nüchternheit', 'Nüchternzeiten', 'fasting guidelines'],
    chapter: C,
    section: 'nüchternheit-und-aspirationsprophylaxe',
    short: 'Erwachsene: feste Nahrung 6 h, klare Flüssigkeit 2 h; Kinder: klare Flüssigkeit 1 h.',
  },
  {
    term: 'Prämedikation',
    aliases: ['medikamentöse Prämedikation', 'premedication'],
    chapter: C,
    section: 'prämedikation-aufklärung-und-einwilligung',
    short: 'Medikamentöse Vorbereitung, vor allem Anxiolyse, meist mit Midazolam p. o.',
  },
]

export default entries
