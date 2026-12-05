/**
 * Glossar: Fachbegriffe und der Abschnitt, der sie erklärt.
 *
 * Jeder Begriff wird beim Build im Kapiteltext automatisch verlinkt (siehe
 * plugins/glossary.ts), und zwar einmal pro Abschnitt und nie in dem Abschnitt,
 * der ihn selbst erklärt. `chapter` ist eine Kapitel-Id (Ordnername unter
 * content/chapters), `section` die Id der erklärenden `##`-Überschrift.
 *
 * Begriffe ohne Ziel gehören nicht hierher: Was noch kein Kapitel hat, wird
 * einfach noch nicht verlinkt.
 */
export interface GlossaryEntry {
  /** Hauptschreibweise, erscheint im Tooltip. */
  term: string
  /** Weitere Schreibweisen, Abkürzungen, englische Entsprechungen, Beugungsformen. */
  aliases?: string[]
  chapter: string
  section: string
  /** Kurzerklärung für den Tooltip, ein Satz. */
  short: string
}

const O2 = 'atmung-sauerstofftransport'
const CVS = 'kreislauf-herzfunktion'
const NMJ = 'neuro-erregung-endplatte'

/*
 * Die Einträge sind nach Bereichen gruppiert. Jeder Bereich fügt nur am Ende
 * seines eigenen Blocks an und lässt die anderen Blöcke unberührt; so bleiben
 * parallel entstehende Kapitel konfliktfrei. Siehe CONTRIBUTING-Kapitel.md.
 */
export const GLOSSARY: GlossaryEntry[] = [
  // --- Physiologie, Physik und Messtechnik ---
  {
    term: 'Sauerstoffkaskade',
    aliases: ['O₂-Kaskade', 'oxygen cascade'],
    chapter: O2,
    section: 'die-sauerstoffkaskade',
    short: 'Partialdruckgefälle des Sauerstoffs von der Umgebungsluft bis zum Mitochondrium.',
  },
  {
    term: 'Alveoläre Gasgleichung',
    aliases: ['alveolären Gasgleichung', 'alveolare Gasgleichung', 'Alveolargasgleichung', 'alveolar gas equation'],
    chapter: O2,
    section: 'alveoläre-gasgleichung',
    short: 'PAO₂ = FiO₂ · (PB − PH₂O) − PaCO₂ / RQ.',
  },
  {
    term: 'Respiratorischer Quotient',
    aliases: ['respiratorische Quotient', 'respiratorischen Quotienten', 'RQ'],
    chapter: O2,
    section: 'alveoläre-gasgleichung',
    short: 'Verhältnis von CO₂-Produktion zu O₂-Verbrauch, bei gemischter Kost etwa 0,8.',
  },
  {
    term: 'A-a-Gradient',
    aliases: ['AaDO₂', 'alveolo-arterieller Gradient', 'alveolo-arterielle Gradient', 'A–a gradient'],
    chapter: O2,
    section: 'a-a-gradient-und-mechanismen-der-hypoxämie',
    short: 'Differenz zwischen alveolärem und arteriellem O₂-Partialdruck.',
  },
  {
    term: 'Shunt',
    aliases: ['Rechts-Links-Shunt', 'Shunts', 'venous admixture'],
    chapter: O2,
    section: 'a-a-gradient-und-mechanismen-der-hypoxämie',
    short: 'Blut, das die Lunge passiert, ohne an einer ventilierten Alveole oxygeniert zu werden.',
  },
  {
    term: 'V/Q-Missverhältnis',
    aliases: ['Ventilations-Perfusions-Verhältnis', 'Ventilations-Perfusions-Verhältnisse', 'V/Q mismatch', 'V/Q-Streuung'],
    chapter: O2,
    section: 'a-a-gradient-und-mechanismen-der-hypoxämie',
    short: 'Ungleichgewicht zwischen Ventilation und Perfusion einzelner Lungenareale.',
  },
  {
    term: 'Diffusionshypoxie',
    aliases: ['Fink-Effekt'],
    chapter: O2,
    section: 'a-a-gradient-und-mechanismen-der-hypoxämie',
    short: 'Verdünnung des Alveolargases durch ausströmendes Lachgas nach Narkoseende.',
  },
  {
    term: 'Funktionelle Residualkapazität',
    aliases: ['FRC', 'functional residual capacity'],
    chapter: O2,
    section: 'frc-und-closing-capacity',
    short: 'Volumen am Ende normaler Ausatmung, zugleich der Sauerstoffspeicher des Körpers.',
  },
  {
    term: 'Closing Capacity',
    aliases: ['CC', 'Verschlusskapazität'],
    chapter: O2,
    section: 'frc-und-closing-capacity',
    short: 'Lungenvolumen, bei dem kleine Atemwege in abhängigen Partien zu kollabieren beginnen.',
  },
  {
    term: 'Präoxygenierung',
    aliases: ['präoxygeniert'],
    chapter: O2,
    section: 'frc-und-closing-capacity',
    short: 'Auffüllen der FRC mit Sauerstoff, um die Apnoetoleranz zu verlängern.',
  },
  {
    term: 'Sauerstoffbindungskurve',
    aliases: ['O₂-Bindungskurve', 'Bindungskurve', 'oxygen–haemoglobin dissociation curve'],
    chapter: O2,
    section: 'hämoglobin-und-sauerstoffbindungskurve',
    short: 'Sigmoide Beziehung zwischen PO₂ und Sättigung des Hämoglobins.',
  },
  {
    term: 'P50',
    chapter: O2,
    section: 'hämoglobin-und-sauerstoffbindungskurve',
    short: 'PO₂ bei 50 Prozent Sättigung, beim Erwachsenen etwa 3,5 kPa (26,6 mmHg).',
  },
  {
    term: 'Hüfner-Zahl',
    chapter: O2,
    section: 'hämoglobin-und-sauerstoffbindungskurve',
    short: 'Sauerstoffmenge, die 1 g Hämoglobin bindet: klinisch 1,34 ml/g.',
  },
  {
    term: 'Bohr-Effekt',
    aliases: ['Bohr effect'],
    chapter: O2,
    section: 'verschiebungen-der-bindungskurve',
    short: 'H⁺ und CO₂ senken die O₂-Affinität des Hämoglobins.',
  },
  {
    term: 'Haldane-Effekt',
    aliases: ['Haldane effect'],
    chapter: O2,
    section: 'verschiebungen-der-bindungskurve',
    short: 'Desoxygeniertes Hämoglobin bindet mehr CO₂ und puffert mehr H⁺.',
  },
  {
    term: '2,3-Diphosphoglycerat',
    aliases: ['2,3-DPG'],
    chapter: O2,
    section: 'verschiebungen-der-bindungskurve',
    short: 'Glykolysemetabolit des Erythrozyten, verschiebt die Bindungskurve nach rechts.',
  },
  {
    term: 'Methämoglobin',
    aliases: ['MetHb', 'Methämoglobinämie'],
    chapter: O2,
    section: 'verschiebungen-der-bindungskurve',
    short: 'Hämoglobin mit dreiwertigem Eisen, bindet keinen Sauerstoff.',
  },
  {
    term: 'Carboxyhämoglobin',
    aliases: ['COHb', 'CO-Hb'],
    chapter: O2,
    section: 'verschiebungen-der-bindungskurve',
    short: 'Hämoglobin mit gebundenem Kohlenmonoxid, für den O₂-Transport unbrauchbar.',
  },
  {
    term: 'Sauerstoffgehalt',
    aliases: ['CaO₂', 'O₂-Gehalt', 'oxygen content'],
    chapter: O2,
    section: 'sauerstoffgehalt-angebot-und-verbrauch',
    short: 'Gebundener plus gelöster Sauerstoff pro dl Blut, arteriell etwa 20 ml/dl.',
  },
  {
    term: 'Sauerstoffangebot',
    aliases: ['DO₂', 'O₂-Angebot', 'oxygen delivery'],
    chapter: O2,
    section: 'sauerstoffgehalt-angebot-und-verbrauch',
    short: 'Herzzeitvolumen mal arteriellem O₂-Gehalt, in Ruhe etwa 1000 ml/min.',
  },
  {
    term: 'Extraktionsrate',
    aliases: ['Extraktion', 'extraction ratio'],
    chapter: O2,
    section: 'sauerstoffgehalt-angebot-und-verbrauch',
    short: 'Anteil des angebotenen Sauerstoffs, der verbraucht wird, in Ruhe etwa 25 Prozent.',
  },
  {
    term: 'Gemischtvenöse Sättigung',
    aliases: ['SvO₂', 'gemischtvenösen Sättigung', 'mixed venous saturation'],
    chapter: O2,
    section: 'sauerstoffgehalt-angebot-und-verbrauch',
    short: 'Sättigung im Pulmonalarterienblut, Maß für das Verhältnis von Angebot und Verbrauch.',
  },
  {
    term: 'Fick-Gleichung',
    aliases: ['Fick-Prinzip'],
    chapter: O2,
    section: 'sauerstoffgehalt-angebot-und-verbrauch',
    short: 'VO₂ = HZV · (CaO₂ − CvO₂) · 10.',
  },
  {
    term: 'Druck-Volumen-Schleife',
    aliases: ['PV-Schleife', 'pressure–volume loop'],
    chapter: CVS,
    section: 'druck-volumen-schleife',
    short: 'Darstellung eines Herzzyklus mit Vorlast, Nachlast, Kontraktilität und Schlagarbeit.',
  },
  {
    term: 'ESPVR',
    aliases: ['endsystolische Druck-Volumen-Beziehung', 'Ees', 'maximale Elastance'],
    chapter: CVS,
    section: 'druck-volumen-schleife',
    short: 'Endsystolische Druck-Volumen-Beziehung, deren Steigung die lastunabhängige Kontraktilität misst.',
  },
  {
    term: 'Frank-Starling-Mechanismus',
    aliases: ['Frank-Starling', 'Frank–Starling mechanism'],
    chapter: CVS,
    section: 'vorlast-nachlast-kontraktilität',
    short: 'Mehr enddiastolische Füllung führt intrinsisch zu größerem Schlagvolumen.',
  },
  {
    term: 'Vorlast',
    aliases: ['preload'],
    chapter: CVS,
    section: 'vorlast-nachlast-kontraktilität',
    short: 'Faserlänge am Ende der Diastole, praktisch das enddiastolische Volumen.',
  },
  {
    term: 'Nachlast',
    aliases: ['afterload'],
    chapter: CVS,
    section: 'vorlast-nachlast-kontraktilität',
    short: 'Wandspannung, gegen die der Ventrikel auswirft; mehr als nur der Blutdruck.',
  },
  {
    term: 'Laplace-Gesetz',
    aliases: ['Gesetz von Laplace', "Laplace's law", 'Wandspannung'],
    chapter: CVS,
    section: 'vorlast-nachlast-kontraktilität',
    short: 'T = P · r / (2 · h): Wandspannung steigt mit Druck und Radius, sinkt mit Wanddicke.',
  },
  {
    term: 'Herzzeitvolumen',
    aliases: ['HZV', 'cardiac output', 'Herzindex', 'cardiac index'],
    chapter: CVS,
    section: 'herzzeitvolumen-und-gefäßwiderstand',
    short: 'Schlagvolumen mal Herzfrequenz, in Ruhe etwa 5 l/min.',
  },
  {
    term: 'Systemischer Gefäßwiderstand',
    aliases: ['SVR', 'systemische Gefäßwiderstand', 'systemic vascular resistance'],
    chapter: CVS,
    section: 'herzzeitvolumen-und-gefäßwiderstand',
    short: 'SVR = (MAP − ZVD) · 80 / HZV, normal 800 bis 1200 dyn·s·cm⁻⁵.',
  },
  {
    term: 'Windkesselfunktion',
    aliases: ['Windkessel'],
    chapter: CVS,
    section: 'herzzeitvolumen-und-gefäßwiderstand',
    short: 'Die elastische Aorta wandelt den pulsatilen Auswurf in kontinuierlichen Fluss.',
  },
  {
    term: 'Barorezeptorenreflex',
    aliases: ['Barorezeptoren', 'baroreceptor reflex'],
    chapter: CVS,
    section: 'erregungsbildung-rhythmus-und-reflexe',
    short: 'Druckabhängige Gegenregulation von Herzfrequenz und Gefäßtonus, in Narkose gedämpft.',
  },
  {
    term: 'Bezold-Jarisch-Reflex',
    aliases: ['Bezold-Jarisch'],
    chapter: CVS,
    section: 'erregungsbildung-rhythmus-und-reflexe',
    short: 'Leerer, stark kontrahierender Ventrikel löst Bradykardie und Vasodilatation aus.',
  },
  {
    term: 'Koronarperfusionsdruck',
    aliases: ['CPP', 'coronary perfusion pressure'],
    chapter: CVS,
    section: 'koronardurchblutung-und-sauerstoffbilanz',
    short: 'Diastolischer Aortendruck minus LVEDP; der linke Ventrikel wird fast nur diastolisch perfundiert.',
  },
  {
    term: 'Druck-Frequenz-Produkt',
    aliases: ['rate–pressure product'],
    chapter: CVS,
    section: 'koronardurchblutung-und-sauerstoffbilanz',
    short: 'Systolischer Druck mal Herzfrequenz, grobes Maß des myokardialen O₂-Verbrauchs.',
  },
  {
    term: 'Ruhemembranpotenzial',
    aliases: ['Ruhepotenzial', 'resting membrane potential'],
    chapter: NMJ,
    section: 'ruhemembranpotenzial',
    short: 'Spannung der ruhenden Zelle von −70 bis −90 mV, bestimmt vor allem vom Kalium.',
  },
  {
    term: 'Nernst-Gleichung',
    aliases: ['Gleichgewichtspotenzial', 'Nernst equation'],
    chapter: NMJ,
    section: 'ruhemembranpotenzial',
    short: 'E = (61 mV / z) · log([außen]/[innen]); Spannung, bei der ein Ion im Gleichgewicht steht.',
  },
  {
    term: 'Natrium-Kalium-ATPase',
    aliases: ['Na⁺/K⁺-ATPase', 'Natrium-Kalium-Pumpe'],
    chapter: NMJ,
    section: 'ruhemembranpotenzial',
    short: 'Transportiert unter ATP-Verbrauch drei Na⁺ nach außen und zwei K⁺ nach innen.',
  },
  {
    term: 'Aktionspotenzial',
    aliases: ['Aktionspotenziale', 'action potential'],
    chapter: NMJ,
    section: 'aktionspotenzial',
    short: 'Alles-oder-nichts-Antwort ab der Schwelle von etwa −55 mV, getragen vom Natriumeinstrom.',
  },
  {
    term: 'Refraktärzeit',
    aliases: ['refraktär', 'absolute Refraktärzeit', 'relative Refraktärzeit'],
    chapter: NMJ,
    section: 'aktionspotenzial',
    short: 'Zeit nach einem Aktionspotenzial, in der keine oder nur eine abgeschwächte Erregung möglich ist.',
  },
  {
    term: 'Saltatorische Erregungsleitung',
    aliases: ['saltatorisch', 'saltatory conduction'],
    chapter: NMJ,
    section: 'nervenleitung-und-fasertypen',
    short: 'Sprung der Erregung von Schnürring zu Schnürring in markhaltigen Fasern.',
  },
  {
    term: 'Nervenfasertypen',
    aliases: ['Aδ-Fasern', 'C-Fasern', 'B-Fasern', 'Aα-Fasern'],
    chapter: NMJ,
    section: 'nervenleitung-und-fasertypen',
    short: 'Einteilung nach Durchmesser und Myelinisierung, von Aα mit 120 m/s bis C mit 0,5 m/s.',
  },
  {
    term: 'Motorische Endplatte',
    aliases: ['neuromuskuläre Endplatte', 'Endplatte', 'neuromuscular junction'],
    chapter: NMJ,
    section: 'die-motorische-endplatte',
    short: 'Synapse zwischen Motoneuron und Muskelfaser mit nikotinergen Rezeptoren.',
  },
  {
    term: 'Nikotinerger Acetylcholinrezeptor',
    aliases: ['nikotinerge Rezeptoren', 'nikotinergen Rezeptor', 'nicotinic acetylcholine receptor'],
    chapter: NMJ,
    section: 'die-motorische-endplatte',
    short: 'Ionenkanal aus zwei α-, β-, δ- und ε-Untereinheit; öffnet erst bei zwei besetzten α.',
  },
  {
    term: 'Sicherheitsreserve der Endplatte',
    aliases: ['margin of safety'],
    chapter: NMJ,
    section: 'die-motorische-endplatte',
    short: 'Erst ab etwa 75 Prozent blockierter Rezeptoren fällt die Einzelzuckung ab.',
  },
  {
    term: 'Extrajunktionale Rezeptoren',
    aliases: ['extrajunktionaler Rezeptor'],
    chapter: NMJ,
    section: 'die-motorische-endplatte',
    short: 'Unreife Rezeptoren mit γ-Untereinheit, hochreguliert nach Denervierung, Verbrennung und Immobilisation.',
  },
  {
    term: 'Succinylcholin',
    aliases: ['Suxamethonium'],
    chapter: NMJ,
    section: 'depolarisierende-und-nichtdepolarisierende-blockade',
    short: 'Depolarisierendes Relaxans; Dauererregung des Rezeptors, kein Fade, Kaliumanstieg.',
  },
  {
    term: 'Phase-II-Block',
    aliases: ['Phase-I-Block'],
    chapter: NMJ,
    section: 'depolarisierende-und-nichtdepolarisierende-blockade',
    short: 'Wandel des depolarisierenden Blocks nach hoher Dosis: Fade und posttetanische Potenzierung treten auf.',
  },
  {
    term: 'Plasmacholinesterase',
    aliases: ['Pseudocholinesterase', 'Dibucainzahl'],
    chapter: NMJ,
    section: 'depolarisierende-und-nichtdepolarisierende-blockade',
    short: 'Spaltet Succinylcholin und Mivacurium im Plasma; atypische Varianten verlängern die Wirkung.',
  },
  {
    term: 'Train-of-four',
    aliases: ['TOF', 'TOF-Ratio', 'TOF-Count'],
    chapter: NMJ,
    section: 'neuromuskuläres-monitoring',
    short: 'Vier Reize mit 2 Hz; Zahl der Antworten und Verhältnis T4/T1 beschreiben die Blockade.',
  },
  {
    term: 'Fade',
    aliases: [],
    chapter: NMJ,
    section: 'neuromuskuläres-monitoring',
    short: 'Abnahme der Antworten innerhalb einer Reizserie, typisch für nichtdepolarisierende Blockade.',
  },
  {
    term: 'Post-Tetanic Count',
    aliases: ['PTC', 'posttetanische Potenzierung'],
    chapter: NMJ,
    section: 'neuromuskuläres-monitoring',
    short: 'Zählt Antworten nach einem Tetanus und misst die Tiefe einer Blockade ohne TOF-Antwort.',
  },
  {
    term: 'Restblockade',
    aliases: ['residual curarisation', 'Restrelaxierung'],
    chapter: NMJ,
    section: 'neuromuskuläres-monitoring',
    short: 'TOF-Ratio unter 0,9 mit gestörten Schutzreflexen und abgeschwächter hypoxischer Atemantwort.',
  },
  // --- Pharmakologie ---
  // --- Klinische Anästhesie ---
  // --- Intensiv-, Notfall- und Schmerzmedizin ---
]
