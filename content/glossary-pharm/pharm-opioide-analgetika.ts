import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-opioide-analgetika erklärt.
 * chapter ist stets 'pharm-opioide-analgetika', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'pharm-opioide-analgetika'

export const entries: GlossaryEntry[] = [
  {
    term: 'μ-Rezeptor',
    aliases: ['MOP-Rezeptor', 'mu-Rezeptor'],
    chapter: CHAPTER,
    section: 'opioidrezeptoren-und-zelluläre-wirkung',
    short: 'Wichtigster Opioidrezeptor; vermittelt Analgesie, Atemdepression, Miosis, Obstipation und Euphorie gemeinsam.',
  },
  {
    term: 'κ-Rezeptor',
    aliases: ['KOP-Rezeptor', 'kappa-Rezeptor'],
    chapter: CHAPTER,
    section: 'opioidrezeptoren-und-zelluläre-wirkung',
    short: 'Vermittelt spinale Analgesie, Sedierung, Dysphorie und Diurese; endogener Ligand ist Dynorphin.',
  },
  {
    term: 'Intrinsische Wirksamkeit',
    aliases: ['intrinsische Aktivität', 'efficacy'],
    chapter: CHAPTER,
    section: 'opioidrezeptoren-und-zelluläre-wirkung',
    short: 'Maximal erreichbarer Effekt einer Substanz am Rezeptor; davon zu trennen ist die Potenz, also die dafür nötige Dosis.',
  },
  {
    term: 'Biased agonism',
    aliases: ['funktionelle Selektivität'],
    chapter: CHAPTER,
    section: 'opioidrezeptoren-und-zelluläre-wirkung',
    short: 'Bevorzugte Aktivierung eines Signalwegs am selben Rezeptor; Hypothese zur Trennung von Analgesie und Atemdepression.',
  },
  {
    term: 'CO₂-Antwortkurve',
    aliases: ['CO2-Antwortkurve', 'carbon dioxide response curve'],
    chapter: CHAPTER,
    section: 'wirkungen-und-nebenwirkungen-der-opioide',
    short: 'Anstieg des Atemminutenvolumens je mmHg paCO₂; Opioide flachen sie ab und verschieben sie nach rechts.',
  },
  {
    term: 'Apnoeschwelle',
    aliases: ['apnoeic threshold'],
    chapter: CHAPTER,
    section: 'wirkungen-und-nebenwirkungen-der-opioide',
    short: 'paCO₂, unterhalb dessen die Atmung aussetzt; wach etwa 37 mmHg, unter Opioid in Richtung 50 mmHg.',
  },
  {
    term: 'Thoraxrigidität',
    aliases: ['chest wall rigidity', 'Muskelrigidität'],
    chapter: CHAPTER,
    section: 'wirkungen-und-nebenwirkungen-der-opioide',
    short: 'Zentral vermittelte Rigidität nach schneller Gabe hoher Opioiddosen; wird mit einem Muskelrelaxans behandelt.',
  },
  {
    term: 'Opioidinduzierte Hyperalgesie',
    aliases: ['opioid-induced hyperalgesia', 'Hyperalgesie'],
    chapter: CHAPTER,
    section: 'wirkungen-und-nebenwirkungen-der-opioide',
    short: 'Gesenkte Schmerzschwelle unter Opioiden; bessert sich auf Dosisreduktion, nicht auf Dosissteigerung.',
  },
  {
    term: 'Opioidtoleranz',
    aliases: ['akute Toleranz', 'acute tolerance'],
    chapter: CHAPTER,
    section: 'wirkungen-und-nebenwirkungen-der-opioide',
    short: 'Rechtsverschiebung der Dosis-Wirkungs-Kurve, die höhere Dosen nötig macht; tritt nach Remifentanil früh auf.',
  },
  {
    term: 'Area postrema',
    aliases: ['Chemorezeptor-Triggerzone'],
    chapter: CHAPTER,
    section: 'wirkungen-und-nebenwirkungen-der-opioide',
    short: 'Region außerhalb der Blut-Hirn-Schranke am Boden des vierten Ventrikels; Ort der opioidbedingten Übelkeit.',
  },
  {
    term: 'Therapeutischer Index',
    aliases: ['therapeutische Breite'],
    chapter: CHAPTER,
    section: 'die-klinisch-gebräuchlichen-μ-agonisten',
    short: 'Abstand zwischen wirksamer und toxischer Dosis; bei Sufentanil groß, bei Pethidin klein.',
  },
  {
    term: 'Prodrug',
    aliases: ['Prodrugs'],
    chapter: CHAPTER,
    section: 'die-klinisch-gebräuchlichen-μ-agonisten',
    short: 'Unwirksame Vorstufe, die erst metabolisch aktiviert wird; Codein und Tramadol über CYP2D6.',
  },
  {
    term: 'Norpethidin',
    chapter: CHAPTER,
    section: 'die-klinisch-gebräuchlichen-μ-agonisten',
    short: 'Neurotoxischer Metabolit des Pethidins; löst Krampfanfälle aus und ist durch Naloxon nicht antagonisierbar.',
  },
  {
    term: 'Äquianalgetische Dosis',
    aliases: ['equianalgesic dose', 'Morphinäquivalent'],
    chapter: CHAPTER,
    section: 'dosisumrechnung-und-opioidrotation',
    short: 'Dosis einer Substanz, die dieselbe Analgesie erzeugt wie eine Bezugsdosis Morphin intravenös.',
  },
  {
    term: 'Opioidrotation',
    aliases: ['opioid rotation', 'Opioidwechsel'],
    chapter: CHAPTER,
    section: 'dosisumrechnung-und-opioidrotation',
    short: 'Wechsel der Substanz bei Nebenwirkungen oder Wirkverlust; wegen unvollständiger Kreuztoleranz Startdosis um 25 bis 50 Prozent vermindern.',
  },
  {
    term: 'Kreuztoleranz',
    chapter: CHAPTER,
    section: 'dosisumrechnung-und-opioidrotation',
    short: 'Übertragung der Toleranz auf eine verwandte Substanz; bei Opioiden unvollständig, daher die Dosisminderung bei Rotation.',
  },
  {
    term: 'Partialagonist',
    aliases: ['partial agonist', 'Partialagonisten'],
    chapter: CHAPTER,
    section: 'partialagonisten-antagonisten-und-naloxon',
    short: 'Besetzt den Rezeptor, erreicht aber nur einen begrenzten Maximaleffekt; wirkt neben einem vollen Agonisten antagonistisch.',
  },
  {
    term: 'Ceiling-Effekt',
    aliases: ['ceiling effect', 'Sättigungseffekt'],
    chapter: CHAPTER,
    section: 'partialagonisten-antagonisten-und-naloxon',
    short: 'Oberhalb einer Dosis nimmt die Wirkung nicht weiter zu; typisch für Buprenorphin und die Nichtopioidanalgetika.',
  },
  {
    term: 'Naloxon',
    aliases: ['Opioidantagonist'],
    chapter: CHAPTER,
    section: 'partialagonisten-antagonisten-und-naloxon',
    short: 'Kompetitiver Antagonist aller Opioidrezeptoren; fraktioniert titrieren, Wirkdauer bis etwa 60 min und damit kürzer als die meisten Opioide.',
  },
  {
    term: 'Cyclooxygenase',
    aliases: ['COX', 'COX-1', 'COX-2', 'cyclooxygenase inhibitor'],
    chapter: CHAPTER,
    section: 'nichtopioidanalgetika',
    short: 'Enzym der Prostaglandinsynthese; COX-1 konstitutiv in Magen, Niere und Thrombozyten, COX-2 bei Entzündung induziert.',
  },
  {
    term: 'Agranulozytose',
    aliases: ['agranulocytosis'],
    chapter: CHAPTER,
    section: 'nichtopioidanalgetika',
    short: 'Seltener, nicht dosisabhängiger Abfall der Granulozyten unter Metamizol; Fieber und Halsschmerzen sind Warnzeichen.',
  },
  {
    term: 'Analgetikaasthma',
    aliases: ['Samter-Trias', 'NSAR-exazerbierte Atemwegserkrankung'],
    chapter: CHAPTER,
    section: 'nichtopioidanalgetika',
    short: 'Bronchospasmus nach COX-Hemmern durch Umlenkung der Arachidonsäure in die Leukotriensynthese.',
  },
  {
    term: 'Multimodale Analgesie',
    aliases: ['multimodal analgesia', 'opioidsparend'],
    chapter: CHAPTER,
    section: 'multimodale-analgesie-und-ko-analgetika',
    short: 'Kombination von Substanzen mit verschiedenen Angriffspunkten; senkt Einzeldosen und damit die Nebenwirkungen.',
  },
  {
    term: 'Patientenkontrollierte Analgesie',
    aliases: ['PCA'],
    chapter: CHAPTER,
    section: 'multimodale-analgesie-und-ko-analgetika',
    short: 'Pumpe mit festgelegtem Bolus und Sperrzeit; eine Basalrate hebt bei opioidnaiven Patienten den Sicherheitsmechanismus auf.',
  },
]
