import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-herz-kreislauf erklärt.
 * chapter ist stets 'pharm-herz-kreislauf', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'pharm-herz-kreislauf'

export const entries: GlossaryEntry[] = [
  {
    term: 'α₁-Rezeptor',
    aliases: ['Alpha-1-Rezeptor', 'alpha1-Adrenozeptor'],
    chapter: CHAPTER,
    section: 'adrenozeptoren-und-ihre-signalwege',
    short: 'Gq-gekoppelt; IP₃ und DAG erhöhen das zytosolische Kalzium und führen zur Vasokonstriktion.',
  },
  {
    term: 'α₂-Rezeptor',
    aliases: ['Alpha-2-Rezeptor', 'alpha2-Adrenozeptor'],
    chapter: CHAPTER,
    section: 'adrenozeptoren-und-ihre-signalwege',
    short: 'Gi-gekoppelt; präsynaptischer Autorezeptor, dessen Aktivierung die Noradrenalinfreisetzung hemmt.',
  },
  {
    term: 'β₁-Rezeptor',
    aliases: ['Beta-1-Rezeptor', 'beta1-Adrenozeptor'],
    chapter: CHAPTER,
    section: 'adrenozeptoren-und-ihre-signalwege',
    short: 'Gs-gekoppelt am Herzen; cAMP steigt, Folge sind positive Inotropie, Chronotropie und Dromotropie.',
  },
  {
    term: 'β₂-Rezeptor',
    aliases: ['Beta-2-Rezeptor', 'beta2-Adrenozeptor'],
    chapter: CHAPTER,
    section: 'adrenozeptoren-und-ihre-signalwege',
    short: 'Gs-gekoppelt an Bronchien, Skelettmuskelgefäßen und Uterus; bronchodilatierend, vasodilatierend, tokolytisch.',
  },
  {
    term: 'Dromotropie',
    aliases: ['dromotrop'],
    chapter: CHAPTER,
    section: 'adrenozeptoren-und-ihre-signalwege',
    short: 'Wirkung auf die Überleitungsgeschwindigkeit im AV-Knoten; positiv dromotrop beschleunigt, negativ verlangsamt.',
  },
  {
    term: 'Katecholamine',
    aliases: ['Katecholamin'],
    chapter: CHAPTER,
    section: 'katecholamine-und-ihre-dosisabhängigkeit',
    short: 'Adrenozeptoragonisten mit Brenzkatechinring; Abbau über MAO und COMT, Halbwertszeit Minuten, oral unwirksam.',
  },
  {
    term: 'Nierendosis',
    aliases: ['renal dose dopamine'],
    chapter: CHAPTER,
    section: 'katecholamine-und-ihre-dosisabhängigkeit',
    short: 'Niedrig dosiertes Dopamin; steigert Diurese und Nierendurchblutung, verhindert aber keine Nierenschädigung und gilt als verlassen.',
  },
  {
    term: 'Indirektes Sympathomimetikum',
    aliases: ['indirekte Sympathomimetika'],
    chapter: CHAPTER,
    section: 'vasopressoren-jenseits-der-katecholamine',
    short: 'Setzt Noradrenalin aus den präsynaptischen Speichern frei; bei leeren Speichern bleibt die Wirkung aus.',
  },
  {
    term: 'Tachyphylaxie',
    chapter: CHAPTER,
    section: 'vasopressoren-jenseits-der-katecholamine',
    short: 'Rascher Wirkverlust bei wiederholter Gabe; bei Ephedrin durch Entleerung der Noradrenalinspeicher.',
  },
  {
    term: 'V₁-Rezeptor',
    aliases: ['V1-Rezeptor', 'Vasopressinrezeptor'],
    chapter: CHAPTER,
    section: 'vasopressoren-jenseits-der-katecholamine',
    short: 'Gq-gekoppelter Rezeptor der Gefäßmuskulatur; vermittelt die Vasokonstriktion durch Vasopressin unabhängig vom Adrenozeptor.',
  },
  {
    term: 'Vasoplegie',
    aliases: ['vasoplegisches Syndrom', 'Vasoplegiesyndrom', 'vasoplegia'],
    chapter: CHAPTER,
    section: 'vasopressoren-jenseits-der-katecholamine',
    short: 'Schwerer Verlust des Gefäßtonus mit normalem oder hohem Herzzeitvolumen, oft nach kardiopulmonalem Bypass.',
  },
  {
    term: 'Inodilatator',
    aliases: ['Inodilatatoren', 'inodilator'],
    chapter: CHAPTER,
    section: 'inotropika-und-inodilatatoren',
    short: 'Steigert die Kontraktilität und senkt zugleich den Gefäßwiderstand; Herzzeitvolumen steigt, Druck oft nicht.',
  },
  {
    term: 'Phosphodiesterase-3-Hemmer',
    aliases: ['PDE-3-Hemmer', 'phosphodiesterase inhibitor', 'Milrinon'],
    chapter: CHAPTER,
    section: 'inotropika-und-inodilatatoren',
    short: 'Hemmt den Abbau von cAMP und wirkt daher unabhängig vom β-Rezeptor, auch unter Betablockade.',
  },
  {
    term: 'Kalziumsensitizer',
    aliases: ['calcium sensitiser', 'Levosimendan'],
    chapter: CHAPTER,
    section: 'inotropika-und-inodilatatoren',
    short: 'Erhöht die Empfindlichkeit des Troponin C für vorhandenes Kalzium; Wirkung über Tage, ausgeprägte Vasodilatation.',
  },
  {
    term: 'Digitalisintoxikation',
    aliases: ['Digitalisvergiftung'],
    chapter: CHAPTER,
    section: 'inotropika-und-inodilatatoren',
    short: 'Übelkeit, Farbsehstörung und jede Arrhythmieform; durch Hypokaliämie verstärkt, Antidot sind Antikörperfragmente.',
  },
  {
    term: 'Kardioselektivität',
    aliases: ['cardioselectivity', 'kardioselektiv'],
    chapter: CHAPTER,
    section: 'betablocker',
    short: 'Bevorzugte Blockade von β₁ gegenüber β₂; relativ und mit steigender Dosis zunehmend aufgehoben.',
  },
  {
    term: 'Intrinsische sympathomimetische Aktivität',
    aliases: ['ISA', 'intrinsic sympathomimetic activity'],
    chapter: CHAPTER,
    section: 'betablocker',
    short: 'Partialagonismus eines Betablockers: schwache Eigenstimulation bei niedrigem Sympathikotonus.',
  },
  {
    term: 'Vaughan-Williams-Klassifikation',
    aliases: ['Vaughan Williams', 'Antiarrhythmikaklassen'],
    chapter: CHAPTER,
    section: 'antiarrhythmika',
    short: 'Einteilung nach dem blockierten Kanal: I Natrium, II Betarezeptor, III Kalium, IV Kalzium.',
  },
  {
    term: 'Torsade de pointes',
    aliases: ['Torsaden', 'torsades de pointes'],
    chapter: CHAPTER,
    section: 'antiarrhythmika',
    short: 'Polymorphe ventrikuläre Tachykardie bei verlängerter QT-Zeit; behandelt mit Magnesium und Elektrolytausgleich.',
  },
  {
    term: 'Adenosin',
    chapter: CHAPTER,
    section: 'antiarrhythmika',
    short: 'Hyperpolarisiert über A₁-Rezeptoren den AV-Knoten und unterbricht Reentrytachykardien; Wirkdauer Sekunden.',
  },
  {
    term: 'Amiodaron',
    chapter: CHAPTER,
    section: 'antiarrhythmika',
    short: 'Wirkt auf alle vier Klassenmechanismen, bei struktureller Herzerkrankung sicher; Halbwertszeit Wochen, zahlreiche Organtoxizitäten.',
  },
  {
    term: 'NO-Donator',
    aliases: ['nitric oxide donor', 'NO-Donatoren'],
    chapter: CHAPTER,
    section: 'vasodilatatoren',
    short: 'Setzt Stickstoffmonoxid frei, das über die lösliche Guanylatzyklase cGMP erhöht und die Gefäßmuskulatur erschlaffen lässt.',
  },
  {
    term: 'Zyanidtoxizität',
    aliases: ['cyanide toxicity', 'Zyanidvergiftung'],
    chapter: CHAPTER,
    section: 'vasodilatatoren',
    short: 'Unter Nitroprussid: metabolische Azidose mit hoher gemischtvenöser Sättigung; Antidot Hydroxocobalamin oder Thiosulfat.',
  },
  {
    term: 'Reflextachykardie',
    aliases: ['reflex tachycardia'],
    chapter: CHAPTER,
    section: 'vorlast-nachlast-und-reflexe',
    short: 'Baroreflektorischer Frequenzanstieg nach Druckabfall; hebt den Spareffekt einer Nachlastsenkung wieder auf.',
  },
  {
    term: 'Myokardialer Sauerstoffverbrauch',
    aliases: ['MVO₂', 'myocardial oxygen consumption'],
    chapter: CHAPTER,
    section: 'vorlast-nachlast-und-reflexe',
    short: 'Bestimmt durch Wandspannung, Kontraktilität und Herzfrequenz; eine Reflextachykardie hebt den Spareffekt einer Vasodilatation auf.',
  },
]
