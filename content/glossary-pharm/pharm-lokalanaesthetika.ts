import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-lokalanaesthetika erklärt.
 * chapter ist stets 'pharm-lokalanaesthetika', section die Id der erklärenden ##-Überschrift.
 */

const C = 'pharm-lokalanaesthetika'
const S1 = 'der-natriumkanal-und-die-frequenzabhängige-blockade'
const S2 = 'pka-gewebe-ph-und-der-anschlag'
const S3 = 'differenzialblock-welche-faser-zuerst'
const S4 = 'die-substanzen-im-vergleich'
const S5 = 'höchstdosen-resorption-und-der-adrenalinzusatz'
const S6 = 'systemische-toxizität'
const S7 = 'besondere-substanzen-und-situationen'

export const entries: GlossaryEntry[] = [
  {
    term: 'Spannungsabhängiger Natriumkanal',
    aliases: ['Natriumkanal'],
    chapter: C,
    section: S1,
    short: 'Angriffspunkt der Lokalanästhetika; blockiert wird von innen, wodurch der Aufstrich des Aktionspotenzials ausbleibt.',
  },
  {
    term: 'Frequenzabhängige Blockade',
    aliases: ['Use-dependent block', 'gebrauchsabhängige Blockade'],
    chapter: C,
    section: S1,
    short: 'Zunahme der Blockade mit der Erregungsfrequenz, weil das Molekül am offenen Kanal bindet und in der Pause nur teilweise abdiffundiert.',
  },
  {
    term: 'Fast in, slow out',
    chapter: C,
    section: S1,
    short: 'Kurzformel für Bupivacain: schnelle Bindung an den kardialen Natriumkanal, sehr langsame Ablösung; Grundlage seiner Kardiotoxizität.',
  },
  {
    term: 'Ungeladene Base',
    aliases: ['freie Base'],
    chapter: C,
    section: S2,
    short: 'Die membrangängige Form des Lokalanästhetikums; ihr Anteil folgt dem pKa und dem Gewebe-pH.',
  },
  {
    term: 'pKa eines Lokalanästhetikums',
    chapter: C,
    section: S2,
    short: 'pH-Wert, bei dem Base und Kation zu gleichen Teilen vorliegen; je niedriger, desto mehr Base und desto schneller der Anschlag.',
  },
  {
    term: 'Bikarbonatzusatz',
    aliases: ['Alkalisierung des Lokalanästhetikums'],
    chapter: C,
    section: S2,
    short: 'Anhebung des pH in der Spritze; verschiebt das Gleichgewicht zur Base und beschleunigt den Anschlag.',
  },
  {
    term: 'Mindestblockierungskonzentration',
    aliases: ['Cm'],
    chapter: C,
    section: S3,
    short: 'Konzentration, die zur Blockade einer bestimmten Faserklasse nötig ist; am niedrigsten bei den sympathischen B-Fasern.',
  },
  {
    term: 'Differenzialblock der Nervenfasern',
    aliases: ['Differenzialblock'],
    chapter: C,
    section: S3,
    short: 'Ungleiche Blockade der Faserklassen: zuerst sympathisch, dann Schmerz und Temperatur, zuletzt Motorik.',
  },
  {
    term: 'Drei-Schnürring-Regel',
    chapter: C,
    section: S3,
    short: 'Eine myelinisierte Faser muss über mindestens drei Ranvier-Schnürringe blockiert werden, sonst überspringt die Erregung den Abschnitt.',
  },
  {
    term: 'Amidtyp',
    aliases: ['Amid-Lokalanästhetikum'],
    chapter: C,
    section: S4,
    short: 'Lidocain, Prilocain, Mepivacain, Bupivacain, Ropivacain; hepatischer Abbau, zwei Buchstaben i im Namen.',
  },
  {
    term: 'Estertyp',
    aliases: ['Ester-Lokalanästhetikum'],
    chapter: C,
    section: S4,
    short: 'Procain, Chloroprocain, Tetracain; Spaltung durch die Plasmacholinesterase, Metabolit para-Aminobenzoesäure.',
  },
  {
    term: 'Para-Aminobenzoesäure',
    aliases: ['PABA'],
    chapter: C,
    section: S4,
    short: 'Metabolit der Ester und Ursache der seltenen echten Allergien gegen Lokalanästhetika.',
  },
  {
    term: 'S-Enantiomer',
    aliases: ['Levobupivacain', 'linksdrehendes Enantiomer'],
    chapter: C,
    section: S4,
    short: 'Reine linksdrehende Form eines Racemats; bindet den kardialen Natriumkanal schwächer und ist deshalb weniger toxisch.',
  },
  {
    term: 'Chloroprocain',
    chapter: C,
    section: S4,
    short: 'Ester mit einer Halbwertszeit unter einer Minute; Mittel der Wahl für die kurze Spinalanästhesie.',
  },
  {
    term: 'Prozentangabe einer Lösung',
    chapter: C,
    section: S5,
    short: 'Masse in Gramm pro 100 ml: 1 % entspricht 10 mg/ml.',
  },
  {
    term: 'Spitzenspiegel',
    aliases: ['Cmax im Plasma'],
    chapter: C,
    section: S5,
    short: 'Höchste Plasmakonzentration nach einer Injektion; hängt von Dosis, Durchblutung des Injektionsorts und Vasokonstriktorzusatz ab.',
  },
  {
    term: 'Adrenalinzusatz',
    aliases: ['Vasokonstriktorzusatz'],
    chapter: C,
    section: S5,
    short: 'Meist 1:200 000; senkt den Spitzenspiegel um etwa ein Drittel, verlängert die Wirkung und zeigt eine intravasale Lage an.',
  },
  {
    term: 'Tumeszenzanästhesie',
    aliases: ['Tumeszenzlösung'],
    chapter: C,
    section: S5,
    short: 'Stark verdünntes Lidocain mit Adrenalin im Fettgewebe; erlaubt Dosen bis 35 mg/kg bei sehr später Spitze.',
  },
  {
    term: 'Systemische Toxizität der Lokalanästhetika',
    aliases: ['LAST'],
    chapter: C,
    section: S6,
    short: 'Vergiftung durch zu hohe Plasmaspiegel, mit zentralnervösen Zeichen vor den kardialen; behandelt nach der Checkliste der ASRA.',
  },
  {
    term: 'Verhältnis von kardialer zu zerebraler Toxizität',
    aliases: ['CC/CNS-Verhältnis'],
    chapter: C,
    section: S6,
    short: 'Abstand zwischen der Dosis für den Herzstillstand und der für einen Krampfanfall; bei Bupivacain am kleinsten.',
  },
  {
    term: 'Lipidrescue',
    aliases: ['Lipidemulsion 20 %', 'Lipidsenke'],
    chapter: C,
    section: S6,
    short: 'Bolus von 1,5 ml/kg mit anschließender Infusion; bindet das lipophile Molekül im Plasma und versorgt das Herz mit Fettsäuren.',
  },
  {
    term: 'Testdosis mit Adrenalin',
    chapter: C,
    section: S6,
    short: 'Kleine Menge mit Vasokonstriktor; ein Frequenzanstieg um über zehn Schläge spricht für eine intravasale Lage.',
  },
  {
    term: 'o-Toluidin',
    chapter: C,
    section: S7,
    short: 'Metabolit des Prilocains, der das Eisen des Häms oxidiert und so zur Methämoglobinämie führt.',
  },
  {
    term: 'Methylenblau',
    chapter: C,
    section: S7,
    short: 'Gegenmittel der Methämoglobinämie, 1 bis 2 mg/kg; bei Glucose-6-Phosphat-Dehydrogenase-Mangel kann es eine Hämolyse auslösen.',
  },
  {
    term: 'Liposomales Bupivacain',
    chapter: C,
    section: S7,
    short: 'Zubereitung mit Freisetzung über bis zu 72 Stunden; der klinische Zusatznutzen ist bislang gering.',
  },
]
