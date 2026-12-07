import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel icu-sepsis erklärt.
 * chapter ist stets 'icu-sepsis', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'icu-sepsis'

export const entries: GlossaryEntry[] = [
  {
    term: 'Sepsis',
    aliases: ['Sepsis-3'],
    chapter: CHAPTER,
    section: 'definition-und-einteilung',
    short:
      'Lebensbedrohliche Organdysfunktion durch eine fehlregulierte Wirtsantwort auf eine Infektion; akuter SOFA-Anstieg um mindestens 2 Punkte.',
  },
  {
    term: 'Septischer Schock',
    chapter: CHAPTER,
    section: 'definition-und-einteilung',
    short: 'Sepsis mit Vasopressorbedarf für MAP ≥ 65 mmHg und Laktat über 2 mmol/l trotz ausreichender Volumengabe.',
  },
  {
    term: 'SOFA-Score',
    aliases: ['SOFA', 'Sequential Organ Failure Assessment'],
    chapter: CHAPTER,
    section: 'definition-und-einteilung',
    short: 'Score für sechs Organsysteme mit je 0 bis 4 Punkten; Grundlage der Sepsis-3-Definition.',
  },
  {
    term: 'qSOFA',
    aliases: ['quick SOFA'],
    chapter: CHAPTER,
    section: 'screening-und-diagnostik',
    short:
      'Bettseitiger Score aus Atemfrequenz, Bewusstsein und systolischem Druck; zeigt Sterberisiko, ungeeignet als alleiniger Suchtest.',
  },
  {
    term: 'NEWS2',
    aliases: ['National Early Warning Score'],
    chapter: CHAPTER,
    section: 'screening-und-diagnostik',
    short: 'Frühwarnscore aus sieben Vitalparametern; empfohlen für das Sepsis-Screening im Krankenhaus.',
  },
  {
    term: 'SIRS',
    aliases: ['systemisches inflammatorisches Response-Syndrom'],
    chapter: CHAPTER,
    section: 'screening-und-diagnostik',
    short: 'Kriterien aus Temperatur, Herzfrequenz, Atemfrequenz und Leukozyten; sensitiv, wenig spezifisch.',
  },
  {
    term: 'Procalcitonin',
    aliases: ['PCT'],
    chapter: CHAPTER,
    section: 'screening-und-diagnostik',
    short: 'Biomarker bakterieller Infektionen; nicht zur Entscheidung über den Therapiebeginn, aber hilfreich beim Beenden.',
  },
  {
    term: 'Blutkulturen',
    aliases: ['Blutkultur'],
    chapter: CHAPTER,
    section: 'screening-und-diagnostik',
    short: 'Mindestens zwei Paare aus getrennten Punktionen, möglichst vor dem ersten Antibiotikum.',
  },
  {
    term: 'PAMPs',
    aliases: ['pathogen-associated molecular patterns'],
    chapter: CHAPTER,
    section: 'pathophysiologie',
    short: 'Konservierte Erregerbestandteile wie Lipopolysaccharid, die das angeborene Immunsystem erkennt.',
  },
  {
    term: 'DAMPs',
    aliases: ['damage-associated molecular patterns'],
    chapter: CHAPTER,
    section: 'pathophysiologie',
    short: 'Moleküle aus geschädigten Zellen, die eine Entzündungsreaktion auslösen.',
  },
  {
    term: 'Toll-like-Rezeptoren',
    aliases: ['TLR'],
    chapter: CHAPTER,
    section: 'pathophysiologie',
    short: 'Mustererkennungsrezeptoren auf Immun- und Endothelzellen, die PAMPs und DAMPs binden.',
  },
  {
    term: 'Glykokalyx',
    aliases: ['endotheliale Glykokalyx'],
    chapter: CHAPTER,
    section: 'pathophysiologie',
    short: 'Zuckerhaltige Schicht auf dem Endothel; ihr Abbau in der Sepsis verursacht Kapillarleck.',
  },
  {
    term: 'Immunparalyse',
    aliases: ['sepsisinduzierte Immunsuppression'],
    chapter: CHAPTER,
    section: 'pathophysiologie',
    short: 'Überwiegende antiinflammatorische Gegenregulation mit erhöhter Anfälligkeit für Sekundärinfektionen.',
  },
  {
    term: 'Disseminierte intravasale Gerinnung',
    aliases: ['DIC', 'Verbrauchskoagulopathie'],
    chapter: CHAPTER,
    section: 'pathophysiologie',
    short: 'Systemische Gerinnungsaktivierung mit Mikrothromben und Verbrauch von Faktoren und Thrombozyten.',
  },
  {
    term: 'Fokussanierung',
    aliases: ['source control'],
    chapter: CHAPTER,
    section: 'erstbehandlung-und-zeitfenster',
    short:
      'Beseitigung des Infektionsherds durch Drainage, Débridement oder Entfernung infizierter Fremdkörper, möglichst innerhalb von 6 h.',
  },
  {
    term: 'Balancierte Kristalloide',
    aliases: ['balancierte Lösung'],
    chapter: CHAPTER,
    section: 'erstbehandlung-und-zeitfenster',
    short: 'Plasmaadaptierte Elektrolytlösungen; in der Sepsis gegenüber 0,9 % NaCl bevorzugt.',
  },
  {
    term: 'Kalkulierte Antibiotikatherapie',
    aliases: ['empirische Antibiotikatherapie'],
    chapter: CHAPTER,
    section: 'antiinfektive-therapie',
    short: 'Antibiotikatherapie vor Erregernachweis, ausgerichtet an Fokus, Erwerbsort, Risiken und lokaler Resistenzlage.',
  },
  {
    term: 'Deeskalation',
    chapter: CHAPTER,
    section: 'antiinfektive-therapie',
    short: 'Wechsel auf ein schmaleres Antibiotikum oder Beenden einer Kombination nach Erregernachweis.',
  },
  {
    term: 'Minimale Hemmkonzentration',
    aliases: ['MHK', 'MIC'],
    chapter: CHAPTER,
    section: 'antiinfektive-therapie',
    short: 'Niedrigste Antibiotikakonzentration, die das sichtbare Wachstum eines Erregers hemmt.',
  },
  {
    term: 'Verlängerte Infusion',
    aliases: ['prolongierte Infusion', 'kontinuierliche Infusion'],
    chapter: CHAPTER,
    section: 'antiinfektive-therapie',
    short: 'Gabe eines β-Laktams über mehrere Stunden oder kontinuierlich, um die Zeit über der MHK zu verlängern.',
  },
  {
    term: 'Selektive Darmdekontamination',
    aliases: ['SDD'],
    chapter: CHAPTER,
    section: 'antiinfektive-therapie',
    short: 'Topische und kurz systemische Antibiotika zur Verminderung der Kolonisation beatmeter Patienten.',
  },
  {
    term: 'Hydroxyethylstärke',
    aliases: ['HES'],
    chapter: CHAPTER,
    section: 'hämodynamische-stabilisierung',
    short: 'Synthetisches Kolloid; in der Sepsis wegen Nierenversagen und erhöhter Letalität kontraindiziert.',
  },
  {
    term: 'Septische Kardiomyopathie',
    chapter: CHAPTER,
    section: 'hämodynamische-stabilisierung',
    short: 'Reversible Pumpfunktionsstörung beider Ventrikel in der Sepsis.',
  },
  {
    term: 'Post-Intensive-Care-Syndrom',
    aliases: ['PICS'],
    chapter: CHAPTER,
    section: 'verlauf-und-nachsorge',
    short: 'Neue oder verschlechterte körperliche, kognitive und psychische Beeinträchtigungen nach Intensivtherapie.',
  },
]
