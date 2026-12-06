import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'rezeptorfamilien',
    front: 'Welche Opioidrezeptoren gibt es und was vermitteln sie?',
    back: 'μ (MOP): Analgesie, Atemdepression, Euphorie, Miosis, Obstipation, Abhängigkeit.\nκ (KOP): spinale Analgesie, Sedierung, Dysphorie, Diurese.\nδ (DOP): spinale und supraspinale Analgesie, Modulation.\nNOP: je nach Ort pro- oder antinozizeptiv.',
  },
  {
    id: 'zellmechanismus',
    front: 'Drei zelluläre Effekte eines μ-Agonisten?',
    back: 'Hemmung der Adenylatzyklase, cAMP fällt.\nHemmung spannungsabhängiger Calciumkanäle präsynaptisch, weniger Glutamat und Substanz P.\nAktivierung von Kaliumkanälen postsynaptisch, Hyperpolarisation.',
  },
  {
    id: 'wirkorte',
    front: 'Wo greifen Opioide an?',
    back: 'Peripher am sensiblen Nervenende.\nSpinal im Hinterhorn, etwa zwei Drittel der Rezeptoren präsynaptisch.\nSupraspinal im periaquäduktalen Grau (deszendierende Hemmung) und limbisch (affektive Komponente).',
  },
  {
    id: 'potenz-wirksamkeit',
    front: 'Potenz oder intrinsische Wirksamkeit: worin liegt der Unterschied?',
    back: 'Potenz = nötige Dosis, verschiebt die Kurve nach links oder rechts.\nIntrinsische Wirksamkeit = erreichbarer Maximaleffekt, bestimmt die Höhe des Plateaus.\nSufentanil ist potenter als Fentanyl, nicht wirksamer.',
  },
  {
    id: 'co2-antwort',
    front: 'Wie verändern Opioide die CO₂-Antwortkurve?',
    back: 'Steigung fällt, Kurve verschiebt sich nach rechts.\nApnoeschwelle steigt von etwa 37 mmHg Richtung 50 mmHg.\nZuerst fällt die Atemfrequenz, das Atemzugvolumen bleibt zunächst erhalten.',
  },
  {
    id: 'atemdepression-faktoren',
    front: 'Was verstärkt die opioidbedingte Atemdepression?',
    back: 'Fehlender Schmerzreiz, Schlaf und Sedativa, hohes Alter, Niereninsuffizienz (Morphin-6-Glukuronid), Hypothermie, metabolische Alkalose, weitere Anästhetika.',
  },
  {
    id: 'ueberwachung',
    front: 'Welcher Parameter zeigt eine Atemdepression früher als die Pulsoxymetrie?',
    back: 'Die Atemfrequenz und das Atemmuster.\nUnter Sauerstoffgabe bleibt die Sättigung lange normal, während der paCO₂ bereits steigt.',
  },
  {
    id: 'thoraxrigiditaet',
    front: 'Thoraxrigidität: Ursache und Behandlung?',
    back: 'Zentral vermittelt nach schneller Injektion hoher Dosen lipophiler Opioide.\nCompliance und FRC fallen, Maskenbeatmung kann unmöglich werden.\nBehandlung: Muskelrelaxans. Vorbeugung: langsam injizieren, Dosis begrenzen.',
  },
  {
    id: 'organwirkungen',
    front: 'Wichtige nichtrespiratorische Opioidwirkungen?',
    back: 'Miosis über den Edinger-Westphal-Kern.\nÜbelkeit über die Area postrema.\nObstipation, gegen die kaum Toleranz entsteht.\nSpasmus des Sphincter Oddi.\nBradykardie vagal; Histaminfreisetzung bei Morphin und Pethidin.',
  },
  {
    id: 'juckreiz',
    front: 'Woher kommt der Juckreiz nach rückenmarknaher Opioidgabe?',
    back: 'Rezeptorvermittelt, nicht über Histamin.\nHäufigkeit bis 50 %.\nDurch Naloxon aufhebbar, ebenso durch niedrig dosierte Antagonisten oder Nalbuphin.',
  },
  {
    id: 'toleranz-hyperalgesie',
    front: 'Toleranz oder Hyperalgesie?',
    back: 'Toleranz: Rechtsverschiebung der Dosis-Wirkungs-Kurve, höhere Dosis nötig.\nHyperalgesie: gesenkte Schmerzschwelle, Dosissteigerung verschlechtert.\nBehandlung der Hyperalgesie: Dosis senken, Ketamin, Regionalverfahren.',
  },
  {
    id: 'bolus-ende',
    front: 'Was beendet die Wirkung eines Opioidbolus?',
    back: 'Die Umverteilung in periphere Kompartimente, nicht die Elimination.\nDeshalb sagt die Eliminationshalbwertszeit über die Dauer einer Einzelgabe wenig aus.',
  },
  {
    id: 'csht-opioide',
    front: 'Kontextsensitive Halbwertszeiten nach 4 h Infusion, Reihenfolge?',
    back: 'Remifentanil etwa 4 min, Alfentanil etwa 60 min, Sufentanil etwa 40 min, Fentanyl etwa 200 min.\nRemifentanil bleibt flach, weil unspezifische Esterasen organunabhängig spalten.',
  },
  {
    id: 'alfentanil-schnell',
    front: 'Warum flutet Alfentanil schneller an als Fentanyl, obwohl es weniger lipophil ist?',
    back: 'Niedriger pKa von etwa 6,5: bei pH 7,4 liegt ein hoher nichtionisierter Anteil vor.\nDazu ein kleines Verteilungsvolumen.\nPotenz und Anschlagszeit sind voneinander unabhängig.',
  },
  {
    id: 'potenzen',
    front: 'Analgetische Potenz bezogen auf Morphin i.v. = 1?',
    back: 'Sufentanil 1000 · Fentanyl 100 · Remifentanil 100 · Alfentanil 25 · Buprenorphin 25 · Hydromorphon 7,5 · Piritramid 0,7 · Pethidin 0,1 · Tramadol 0,1.',
  },
  {
    id: 'piritramid',
    front: 'Warum ist Piritramid der Standard der postoperativen i.v.-Analgesie im deutschsprachigen Raum?',
    back: 'Wirkdauer 4 bis 6 h, geringe Histaminfreisetzung, kreislaufstabil, gut titrierbar und für die PCA geeignet.\nPotenz etwa 0,7 bezogen auf Morphin i.v.',
  },
  {
    id: 'pethidin',
    front: 'Pethidin: Besonderheiten und Gefahren?',
    back: 'Wirkt gut gegen Shivering in kleiner Dosis, vermutlich κ-vermittelt.\nNeurotoxischer Metabolit Norpethidin, durch Naloxon nicht antagonisierbar.\nMit MAO-Hemmern kontraindiziert (Hyperpyrexie, Delir, Kreislaufinstabilität).',
  },
  {
    id: 'prodrugs',
    front: 'Welche Analgetika sind Prodrugs über CYP2D6?',
    back: 'Codein zu Morphin, Tramadol zu O-Desmethyltramadol.\nLangsame Metabolisierer: kaum Analgesie. Ultraschnelle: überschießende Wirkung.\nDaher Zurückhaltung bei Kindern und in der Stillzeit. Tapentadol ist kein Prodrug.',
  },
  {
    id: 'therapeutischer-index',
    front: 'Was besagt der therapeutische Index bei Opioiden?',
    back: 'Abstand zwischen analgetischer und toxischer Dosis.\nAm größten bei Sufentanil, am kleinsten bei Pethidin.\nHohe Potenz bedeutet nur eine kleinere Dosis, keine größere Sicherheit.',
  },
  {
    id: 'morphin-oral-iv',
    front: 'Verhältnis Morphin oral zu intravenös und warum?',
    back: '3 zu 1: Der First-Pass-Effekt entfernt etwa zwei Drittel der oralen Dosis.\n30 mg oral entsprechen also etwa 10 mg intravenös.',
  },
  {
    id: 'rotation-regel',
    front: 'Wie wird eine Opioidrotation dosiert?',
    back: 'Äquianalgetische Dosis über das Morphin-i.v.-Äquivalent berechnen.\nWegen unvollständiger Kreuztoleranz um 25 bis 50 % vermindern.\nDanach titrieren, Bedarfsdosis etwa ein Sechstel der Tagesdosis.\nFür Methadon und transdermale Systeme gelten eigene Schemata.',
  },
  {
    id: 'partialagonist',
    front: 'Was kennzeichnet einen Partialagonisten?',
    back: 'Begrenzte intrinsische Wirksamkeit, also ein Ceiling unterhalb des vollen Agonisten.\nIn Gegenwart eines vollen Agonisten wirkt er teilweise antagonistisch und kann bei Abhängigen einen Entzug auslösen.',
  },
  {
    id: 'kompetitiver-antagonist',
    front: 'Wie verändert ein kompetitiver Antagonist die Dosis-Wirkungs-Kurve?',
    back: 'Parallelverschiebung nach rechts um den Faktor 1 + [B]/K_B.\nDer Maximaleffekt bleibt erreichbar, wenn die Agonistdosis gesteigert werden kann.',
  },
  {
    id: 'naloxon-titration',
    front: 'Wie wird Naloxon bei opioidbedingter Atemdepression gegeben?',
    back: 'Fraktioniert, etwa 0,04 mg je Schritt, bis ein ausreichendes Atemmuster besteht; die Analgesie soll erhalten bleiben.\nWirkdauer höchstens etwa 60 min, also kürzer als die meisten Opioide: weiter überwachen, ggf. Infusion.',
  },
  {
    id: 'antagonisierung-risiken',
    front: 'Risiken einer zu abrupten Antagonisierung?',
    back: 'Schmerz, Sympathikusaktivierung mit Hypertonie und Tachykardie, Übelkeit, in Einzelfällen Lungenödem.\nZiel ist die Atmung, nicht ein wacher und schmerzgeplagter Patient.',
  },
  {
    id: 'cox-isoformen',
    front: 'COX-1 oder COX-2: Vorkommen und Folgen der Hemmung?',
    back: 'COX-1 konstitutiv in Magenschleimhaut, Niere und Thrombozyten: Hemmung führt zu Ulkus, Blutung, Nierenschaden.\nCOX-2 induzierbar in Entzündung, Endothel und ZNS: Hemmung wirkt analgetisch, antipyretisch, antiphlogistisch.',
  },
  {
    id: 'ass-thrombozyten',
    front: 'Warum wirkt ASS eine Woche lang auf die Thrombozyten?',
    back: 'Irreversible Acetylierung der COX-1.\nDer kernlose Thrombozyt kann kein neues Enzym bilden, die Funktion kehrt erst mit der Neubildung zurück.',
  },
  {
    id: 'coxibe',
    front: 'Coxibe: Vorteile und Grenzen?',
    back: 'Keine Thrombozytenhemmung, geringeres Ulkusrisiko.\nErhöhtes kardiovaskuläres Risiko durch verschobenes Verhältnis von Prostazyklin zu Thromboxan.\nDie Nierenwirkung bleibt, da die renale Synthese COX-2-abhängig ist.',
  },
  {
    id: 'metamizol',
    front: 'Metamizol: Stärken und Gefahren?',
    back: 'Gut analgetisch und spasmolytisch, kaum Wirkung auf die plasmatische Gerinnung, nicht antiphlogistisch.\nGefahren: Agranulozytose (Fieber, Halsschmerzen als Warnzeichen) und Hypotension bei schneller Injektion.',
  },
  {
    id: 'paracetamol',
    front: 'Paracetamol: Wirkprofil und Hauptgefahr?',
    back: 'Analgetisch und antipyretisch, praktisch nicht antiphlogistisch; zentraler Mechanismus nicht geklärt.\nHepatotoxisch in Überdosierung über NAPQI bei erschöpftem Glutathion; Antidot ist N-Acetylcystein.',
  },
  {
    id: 'analgetikaasthma',
    front: 'Was ist das Analgetikaasthma?',
    back: 'Bronchospasmus nach COX-Hemmern: Die Arachidonsäure wird in die Leukotriensynthese umgelenkt.\nTypisch zusammen mit Polyposis nasi und Rhinitis (Samter-Trias).',
  },
  {
    id: 'multimodal',
    front: 'Welche Ebenen besetzt die multimodale Analgesie?',
    back: 'Transduktion am Nozizeptor: Nichtopioide, Infiltration.\nTransmission am Nerv: Regionalverfahren.\nModulation im Hinterhorn: rückenmarknahe Opioide, Ketamin, α₂-Agonisten.\nPerzeption zentral: systemische Opioide, Zuwendung.',
  },
  {
    id: 'ko-analgetika',
    front: 'Wichtige Ko-Analgetika und ihr Prinzip?',
    back: 'Ketamin: NMDA-Antagonismus gegen Sensibilisierung und Hyperalgesie.\nLidocain i.v.: Natriumkanalblockade, antiinflammatorisch, günstig für die Darmmotilität.\nClonidin und Dexmedetomidin: α₂-Agonismus.\nGabapentinoide: neuropathischer Schmerz.\nDexamethason: verlängert Blockaden, antiemetisch.',
  },
  {
    id: 'pca',
    front: 'Warum keine Basalrate in der PCA bei opioidnaiven Patienten?',
    back: 'Der Schutzmechanismus des Verfahrens ist, dass ein sedierter Patient keinen Bolus mehr anfordert.\nEine laufende Basalrate hebt ihn auf und erhöht das Risiko einer Atemdepression.',
  },
]

export default cards
