import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-vegetativ erklärt.
 * chapter ist stets 'pharm-vegetativ', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'pharm-vegetativ'

export const entries: GlossaryEntry[] = [
  {
    term: 'Sympathikus',
    aliases: ['Sympathisches Nervensystem'],
    chapter: CHAPTER,
    section: 'aufbau-von-sympathikus-und-parasympathikus',
    short: 'Thorakolumbal (T1–L2) entspringender vegetativer Anteil; postganglionär überwiegend adrenerg, Funktion „fight or flight".',
  },
  {
    term: 'Parasympathikus',
    aliases: ['Parasympathisches Nervensystem'],
    chapter: CHAPTER,
    section: 'aufbau-von-sympathikus-und-parasympathikus',
    short: 'Kraniosakral entspringender vegetativer Anteil; postganglionär cholinerg-muskarinisch, Funktion „rest and digest".',
  },
  {
    term: 'Präganglionäres Neuron',
    aliases: ['präganglionäre Faser'],
    chapter: CHAPTER,
    section: 'aufbau-von-sympathikus-und-parasympathikus',
    short: 'Erstes Neuron der vegetativen Kette; setzt in beiden Systemen Acetylcholin an neuronalen nikotinischen Rezeptoren frei.',
  },
  {
    term: 'Postganglionäres Neuron',
    aliases: ['postganglionäre Faser'],
    chapter: CHAPTER,
    section: 'aufbau-von-sympathikus-und-parasympathikus',
    short: 'Zweites Neuron der vegetativen Kette; sympathisch meist adrenerg, parasympathisch muskarinisch-cholinerg.',
  },
  {
    term: 'Nebennierenmark',
    aliases: ['Adrenales Mark'],
    chapter: CHAPTER,
    section: 'aufbau-von-sympathikus-und-parasympathikus',
    short: 'Umgewandeltes sympathisches Ganglion; präganglionär cholinerg innerviert, schüttet direkt Adrenalin und Noradrenalin in die Zirkulation aus.',
  },
  {
    term: 'Acetylcholin',
    aliases: ['Acetylcholin-Transmitter'],
    chapter: CHAPTER,
    section: 'cholinerge-übertragung',
    short: 'Transmitter aller präganglionären und postganglionär parasympathischen Fasern sowie der motorischen Endplatte; aus Cholin und Acetyl-CoA gebildet.',
  },
  {
    term: 'Acetylcholinesterase',
    aliases: ['Cholinesterase der Synapse'],
    chapter: CHAPTER,
    section: 'cholinerge-übertragung',
    short: 'Enzym, das Acetylcholin im synaptischen Spalt innerhalb von Millisekunden in Cholin und Acetat spaltet.',
  },
  {
    term: 'Cholinacetyltransferase',
    aliases: ['Cholin-Acetyltransferase'],
    chapter: CHAPTER,
    section: 'cholinerge-übertragung',
    short: 'Enzym der Acetylcholinsynthese aus Cholin und Acetyl-CoA im Axoplasma.',
  },
  {
    term: 'Nikotinischer Rezeptor',
    aliases: ['Nikotinrezeptor', 'nikotinischer Acetylcholinrezeptor'],
    chapter: CHAPTER,
    section: 'cholinerge-rezeptoren',
    short: 'Ligandengesteuerter Ionenkanal; neuronal (Nn) in Ganglien und Nebennierenmark, muskulär (Nm) an der motorischen Endplatte.',
  },
  {
    term: 'Muskarinischer Rezeptor',
    aliases: ['Muskarinrezeptor'],
    chapter: CHAPTER,
    section: 'cholinerge-rezeptoren',
    short: 'G-Protein-gekoppelter Acetylcholinrezeptor; M₁/M₃/M₅ über Gq, M₂/M₄ über Gi.',
  },
  {
    term: 'M₂-Rezeptor',
    aliases: ['M2-Rezeptor'],
    chapter: CHAPTER,
    section: 'cholinerge-rezeptoren',
    short: 'Muskarinischer Rezeptor am Sinus- und AV-Knoten; Gi-gekoppelt, vermittelt die vagale Frequenz- und Leitungssenkung.',
  },
  {
    term: 'M₃-Rezeptor',
    aliases: ['M3-Rezeptor'],
    chapter: CHAPTER,
    section: 'cholinerge-rezeptoren',
    short: 'Muskarinischer Rezeptor an glatter Muskulatur und Drüsen; Gq-gekoppelt, vermittelt Bronchokonstriktion, Darmmotilität und Sekretion.',
  },
  {
    term: 'Antimuskarinikum',
    aliases: ['Anticholinergikum', 'Parasympatholytikum'],
    chapter: CHAPTER,
    section: 'anticholinergika',
    short: 'Kompetitiver Blocker muskarinischer Rezeptoren; hebt vagale Wirkungen auf (Tachykardie, Mydriasis, Sekretionshemmung).',
  },
  {
    term: 'Atropin',
    aliases: ['Atropinsulfat'],
    chapter: CHAPTER,
    section: 'anticholinergika',
    short: 'Tertiäres, ZNS-gängiges Anticholinergikum; stärkste Tachykardie, Mittel der Wahl bei Bradykardie, biphasische Dosiswirkung.',
  },
  {
    term: 'Scopolamin',
    aliases: ['Hyoscin'],
    chapter: CHAPTER,
    section: 'anticholinergika',
    short: 'Tertiäres Anticholinergikum; stark antisekretorisch, sedierend und antiemetisch, mit erhöhtem Delirrisiko.',
  },
  {
    term: 'Zentrales anticholinerges Syndrom',
    aliases: ['ZAS'],
    chapter: CHAPTER,
    section: 'anticholinergika',
    short: 'Zentrale muskarinische Blockade mit Agitation oder Somnolenz, Desorientierung, Mydriasis und warm-trockener Haut; Therapie mit Physostigmin.',
  },
  {
    term: 'Cholinesterasehemmer',
    aliases: ['Acetylcholinesterasehemmer', 'Parasympathomimetikum (indirekt)'],
    chapter: CHAPTER,
    section: 'cholinesterasehemmer',
    short: 'Blockiert den Acetylcholinabbau und verstärkt die cholinerge Übertragung muskarinisch und nikotinisch.',
  },
  {
    term: 'Physostigmin',
    aliases: ['Physostigminsalicylat'],
    chapter: CHAPTER,
    section: 'cholinesterasehemmer',
    short: 'Tertiärer, ZNS-gängiger Cholinesterasehemmer zur Behandlung des zentralen anticholinergen Syndroms.',
  },
  {
    term: 'Cholinerge Krise',
    aliases: ['cholinerge Überdosierungskrise'],
    chapter: CHAPTER,
    section: 'cholinesterasehemmer',
    short: 'Überdosierung von Cholinesterasehemmern mit Miosis, Hypersalivation, Bradykardie, Faszikulationen und Schwäche.',
  },
  {
    term: 'Myasthenische Krise',
    aliases: ['myasthene Krise'],
    chapter: CHAPTER,
    section: 'cholinesterasehemmer',
    short: 'Schwäche bei Unterdosierung oder Erkrankungsschub der Myasthenia gravis, ohne muskarinerge Überaktivität.',
  },
  {
    term: 'Baroreflex',
    aliases: ['Barorezeptorreflex', 'Barorezeptor'],
    chapter: CHAPTER,
    section: 'der-baroreflex',
    short: 'Schneller Regelkreis der Blutdruckstabilisierung; Karotissinus und Aortenbogen regeln die Herzfrequenz gegenläufig zum Druck.',
  },
  {
    term: 'Okulokardialer Reflex',
    aliases: ['Aschner-Reflex'],
    chapter: CHAPTER,
    section: 'autonome-reflexe-in-der-anästhesie',
    short: 'Trigeminovagaler Reflex: Zug an Augenmuskeln löst Bradykardie bis Asystolie aus; Therapie: Reiz stoppen, dann Atropin.',
  },
  {
    term: 'Bainbridge-Reflex',
    aliases: ['Bainbridge-Effekt'],
    chapter: CHAPTER,
    section: 'autonome-reflexe-in-der-anästhesie',
    short: 'Dehnung des rechten Vorhofs steigert die Herzfrequenz und passt das Herzzeitvolumen an den venösen Rückstrom an.',
  },
]
