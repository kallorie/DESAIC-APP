import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'ch-mtf-1',
    type: 'mtf',
    stem: 'Zur Definition und Einteilung chronischer Schmerzen:',
    items: [
      {
        text: 'Schmerz gilt nach mehr als 3 Monaten als chronisch.',
        correct: true,
        explanation: 'Oder über die erwartete Heilungszeit hinaus.',
      },
      {
        text: 'Fibromyalgie ist ein Beispiel für chronischen primären Schmerz.',
        correct: true,
        explanation: 'Eigenständige Erkrankung.',
      },
      {
        text: 'Tumorschmerz ist chronischer sekundärer Schmerz.',
        correct: true,
        explanation: 'Folge einer Grunderkrankung.',
      },
      {
        text: 'Beim chronischen primären Schmerz steht die Suche nach der Gewebeschädigung im Vordergrund.',
        correct: false,
        explanation: 'Aktivierende und psychologische Verfahren stehen im Vordergrund.',
      },
      {
        text: 'Chronischer Schmerz hat eine wichtige Warnfunktion.',
        correct: false,
        explanation: 'Er hat sie verloren.',
      },
    ],
  },
  {
    id: 'ch-mtf-2',
    type: 'mtf',
    stem: 'Zu Mechanismen der Chronifizierung:',
    items: [
      {
        text: 'NMDA-Rezeptoren im Hinterhorn tragen zur zentralen Sensibilisierung bei.',
        correct: true,
        explanation: 'Verstärkte Weiterleitung.',
      },
      {
        text: 'Die absteigende Hemmung nimmt zu.',
        correct: false,
        explanation: 'Sie verliert an Wirkung.',
      },
      {
        text: 'Gliazellen setzen proinflammatorische Zytokine frei.',
        correct: true,
        explanation: 'Neuroinflammation.',
      },
      {
        text: 'Kortikale Repräsentationen können sich verändern.',
        correct: true,
        explanation: 'Kortikale Reorganisation, zum Beispiel beim Phantomschmerz.',
      },
      {
        text: 'Die Schwere der Verletzung ist der stärkste Prädiktor der Chronifizierung.',
        correct: false,
        explanation: 'Psychosoziale Faktoren wiegen schwerer.',
      },
    ],
  },
  {
    id: 'ch-mtf-3',
    type: 'mtf',
    stem: 'Zu Risikofaktoren der Chronifizierung:',
    items: [
      {
        text: 'Katastrophisieren ist ein Risikofaktor.',
        correct: true,
        explanation: 'Yellow Flag.',
      },
      {
        text: 'Angst-Vermeidungs-Verhalten fördert die Chronifizierung.',
        correct: true,
        explanation: 'Schonung und Rückzug.',
      },
      {
        text: 'Unzufriedenheit am Arbeitsplatz spielt keine Rolle.',
        correct: false,
        explanation: 'Gut belegter sozialer Faktor.',
      },
      {
        text: 'Unzureichende Akutschmerztherapie kann zur Chronifizierung beitragen.',
        correct: true,
        explanation: 'Iatrogener Faktor.',
      },
      {
        text: 'Bettruhe beugt der Chronifizierung von Rückenschmerz vor.',
        correct: false,
        explanation: 'Sie fördert sie.',
      },
    ],
  },
  {
    id: 'ch-mtf-4',
    type: 'mtf',
    stem: 'Zum neuropathischen Schmerz:',
    items: [
      {
        text: 'Er entsteht durch Läsion oder Erkrankung des somatosensorischen Nervensystems.',
        correct: true,
        explanation: 'Das ist die Definition.',
      },
      {
        text: 'Allodynie ist ein typisches Merkmal.',
        correct: true,
        explanation: 'Schmerz durch normalerweise nicht schmerzhafte Reize.',
      },
      {
        text: 'painDETECT und DN4 sind Screeninginstrumente.',
        correct: true,
        explanation: 'Sie sichern die Diagnose nicht.',
      },
      {
        text: 'NSAR sind Mittel der ersten Wahl.',
        correct: false,
        explanation: 'Klassische Analgetika wirken schlecht.',
      },
      {
        text: 'Plus- und Minussymptome treten nebeneinander auf.',
        correct: true,
        explanation: 'Zum Beispiel Allodynie und Hypästhesie.',
      },
    ],
  },
  {
    id: 'ch-mtf-5',
    type: 'mtf',
    stem: 'Zur Pharmakotherapie neuropathischer Schmerzen:',
    items: [
      {
        text: 'Pregabalin bindet an die α₂δ-Untereinheit spannungsabhängiger Calciumkanäle.',
        correct: true,
        explanation: 'Vermindert die Transmitterfreisetzung.',
      },
      {
        text: 'Gabapentinoide werden an die Nierenfunktion angepasst.',
        correct: true,
        explanation: 'Renale Elimination.',
      },
      {
        text: 'Amitriptylin ist bei älteren Herzkranken unproblematisch.',
        correct: false,
        explanation: 'Anticholinerge und kardiale Nebenwirkungen.',
      },
      {
        text: 'Duloxetin verstärkt die absteigende Hemmung.',
        correct: true,
        explanation: 'Serotonin- und Noradrenalin-Wiederaufnahmehemmung.',
      },
      {
        text: 'Capsaicin 8 % defunktionalisiert Hautnozizeptoren.',
        correct: true,
        explanation: 'Reversibel, über TRPV1.',
      },
    ],
  },
  {
    id: 'ch-mtf-6',
    type: 'mtf',
    stem: 'Zu Trigeminusneuralgie und postzosterischer Neuralgie:',
    items: [
      {
        text: 'Die Attacken der Trigeminusneuralgie dauern Sekunden.',
        correct: true,
        explanation: 'Elektrisierend.',
      },
      {
        text: 'Kauen und Sprechen können Attacken auslösen.',
        correct: true,
        explanation: 'Triggerfaktoren.',
      },
      {
        text: 'Carbamazepin ist Mittel der Wahl.',
        correct: true,
        explanation: 'Alternativ Oxcarbazepin.',
      },
      {
        text: 'Die mikrovaskuläre Dekompression ist eine Therapieoption.',
        correct: true,
        explanation: 'Bei Gefäß-Nerven-Kontakt.',
      },
      {
        text: 'Die Impfung hat keinen Einfluss auf die postzosterische Neuralgie.',
        correct: false,
        explanation: 'Sie ist die wirksamste Prävention.',
      },
    ],
  },
  {
    id: 'ch-mtf-7',
    type: 'mtf',
    stem: 'Zum komplexen regionalen Schmerzsyndrom:',
    items: [
      {
        text: 'Beim Typ II liegt eine Nervenläsion vor.',
        correct: true,
        explanation: 'Typ I ohne.',
      },
      {
        text: 'Der Schmerz ist unverhältnismäßig zum Auslöser.',
        correct: true,
        explanation: 'Teil der Budapest-Kriterien.',
      },
      {
        text: 'Für die klinische Diagnose müssen Befunde in allen vier Kategorien vorliegen.',
        correct: false,
        explanation: 'Befunde in mindestens zwei Kategorien.',
      },
      {
        text: 'Ruhigstellung der Extremität ist die Basistherapie.',
        correct: false,
        explanation: 'Aktivierende Physio- und Ergotherapie.',
      },
      {
        text: 'Sympathikusblockaden können die Physiotherapie ermöglichen.',
        correct: true,
        explanation: 'Bei sympathisch unterhaltenem Schmerz.',
      },
    ],
  },
  {
    id: 'ch-mtf-8',
    type: 'mtf',
    stem: 'Zum Rückenschmerz:',
    items: [
      {
        text: 'Reithosenanästhesie ist eine Red Flag.',
        correct: true,
        explanation: 'Hinweis auf Cauda-equina-Syndrom.',
      },
      {
        text: 'Beim nichtspezifischen Rückenschmerz ist eine routinemäßige Bildgebung indiziert.',
        correct: false,
        explanation: 'Sie fördert die Chronifizierung.',
      },
      {
        text: 'Fieber und intravenöser Drogenkonsum lassen an eine Spondylodiszitis denken.',
        correct: true,
        explanation: 'Oder einen epiduralen Abszess.',
      },
      {
        text: 'Tumoranamnese und Nachtschmerz sind Warnzeichen.',
        correct: true,
        explanation: 'Hinweis auf eine Metastase.',
      },
      {
        text: 'Aktivität wird empfohlen.',
        correct: true,
        explanation: 'Bettruhe vermeiden.',
      },
    ],
  },
  {
    id: 'ch-mtf-9',
    type: 'mtf',
    stem: 'Zu radikulärem und Facettengelenkschmerz:',
    items: [
      {
        text: 'Die meisten radikulären Schmerzen bessern sich konservativ.',
        correct: true,
        explanation: 'Innerhalb von Wochen.',
      },
      {
        text: 'Epidurale Steroide bringen kurzfristige Linderung.',
        correct: true,
        explanation: 'Langfristiger Nutzen begrenzt.',
      },
      {
        text: 'Ein progredientes motorisches Defizit ist eine Operationsindikation.',
        correct: true,
        explanation: 'Ebenso Cauda-equina-Syndrom.',
      },
      {
        text: 'Facettengelenkschmerz wird durch Blockade der Rami mediales diagnostiziert.',
        correct: true,
        explanation: 'Medial-branch-Blockade.',
      },
      {
        text: 'Die Spinalkanalstenose bessert sich beim Rückwärtsneigen.',
        correct: false,
        explanation: 'Beim Vorbeugen.',
      },
    ],
  },
  {
    id: 'ch-mtf-10',
    type: 'mtf',
    stem: 'Zu primären Kopfschmerzen:',
    items: [
      {
        text: 'Migräneattacken dauern 4–72 h.',
        correct: true,
        explanation: 'Unbehandelt.',
      },
      {
        text: 'Clusterattacken werden mit 100 % Sauerstoff behandelt.',
        correct: true,
        explanation: 'Oder Sumatriptan.',
      },
      {
        text: 'Der Spannungskopfschmerz geht typischerweise mit Erbrechen einher.',
        correct: false,
        explanation: 'Ohne vegetative Begleitsymptome.',
      },
      {
        text: 'Beim Clusterkopfschmerz besteht Bewegungsdrang.',
        correct: true,
        explanation: 'Im Gegensatz zur Migräne.',
      },
      {
        text: 'Übermäßiger Gebrauch von Akutmedikation kann Kopfschmerz verursachen.',
        correct: true,
        explanation: 'Medikamenteninduzierter Kopfschmerz.',
      },
    ],
  },
  {
    id: 'ch-mtf-11',
    type: 'mtf',
    stem: 'Zum WHO-Stufenschema beim Tumorschmerz:',
    items: [
      {
        text: 'Analgetika werden nach festem Zeitplan gegeben.',
        correct: true,
        explanation: 'By the clock.',
      },
      {
        text: 'Der orale Weg wird bevorzugt.',
        correct: true,
        explanation: 'By the mouth.',
      },
      {
        text: 'Ko-Analgetika sind nur auf der dritten Stufe erlaubt.',
        correct: false,
        explanation: 'Auf jeder Stufe.',
      },
      {
        text: 'Bei starken Schmerzen kann Stufe 2 übersprungen werden.',
        correct: true,
        explanation: 'Direkt starkes Opioid.',
      },
      {
        text: 'Obstipationsprophylaxe beginnt mit der Opioidtherapie.',
        correct: true,
        explanation: 'Keine Toleranz für Obstipation.',
      },
    ],
  },
  {
    id: 'ch-mtf-12',
    type: 'mtf',
    stem: 'Zur Opioidumstellung:',
    items: [
      {
        text: 'Die Umrechnung erfolgt über orale Morphinäquivalente.',
        correct: true,
        explanation: 'Gemeinsame Bezugsgröße.',
      },
      {
        text: 'Die neue Substanz wird mit 25–50 % reduzierter Dosis begonnen.',
        correct: true,
        explanation: 'Inkomplette Kreuztoleranz.',
      },
      {
        text: 'Fentanyl transdermal 25 µg/h entspricht etwa 60 mg Morphin oral pro Tag.',
        correct: true,
        explanation: 'Gängiger Richtwert.',
      },
      {
        text: 'Morphin ist bei Niereninsuffizienz bevorzugt.',
        correct: false,
        explanation: 'Aktive Metaboliten kumulieren.',
      },
      {
        text: 'Die Bedarfsdosis beträgt etwa ein Sechstel der Tagesdosis.',
        correct: true,
        explanation: 'Als schnell wirksames Opioid.',
      },
    ],
  },
  {
    id: 'ch-mtf-13',
    type: 'mtf',
    stem: 'Zu Opioiden beim nichttumorbedingten Schmerz:',
    items: [
      {
        text: 'Sie werden nur mit funktionellem Therapieziel eingesetzt.',
        correct: true,
        explanation: 'Zeitlich begrenzte Erprobung.',
      },
      {
        text: 'Über 120 mg Morphinäquivalent pro Tag nur ausnahmsweise.',
        correct: true,
        explanation: 'Risiko steigt dosisabhängig.',
      },
      {
        text: 'Opioidinduzierte Hyperalgesie wird durch Dosissteigerung behandelt.',
        correct: false,
        explanation: 'Reduktion oder Rotation.',
      },
      {
        text: 'Hormonstörungen sind eine Langzeitnebenwirkung.',
        correct: true,
        explanation: 'Hypogonadismus.',
      },
      {
        text: 'Ein perioperativer Entzug opioidgewöhnter Patienten wird vermieden.',
        correct: true,
        explanation: 'Basismedikation weiterführen.',
      },
    ],
  },
  {
    id: 'ch-mtf-14',
    type: 'mtf',
    stem: 'Zu Sympathikusblockaden:',
    items: [
      {
        text: 'Ein Horner-Syndrom zeigt eine erfolgreiche Stellatumblockade an.',
        correct: true,
        explanation: 'Sympathikusunterbrechung am Kopf.',
      },
      {
        text: 'Die lumbale Grenzstrangblockade wirkt auf den Arm.',
        correct: false,
        explanation: 'Auf das Bein.',
      },
      {
        text: 'Die Neurolyse des Plexus coeliacus hilft beim Pankreaskarzinom.',
        correct: true,
        explanation: 'Senkt Schmerz und Opioidbedarf.',
      },
      {
        text: 'Nach Coeliacusblockade sind Hypotonie und Durchfall typisch.',
        correct: true,
        explanation: 'Überwiegender Parasympathikus im Darm.',
      },
      {
        text: 'Das Ganglion impar wird bei Perinealschmerz blockiert.',
        correct: true,
        explanation: 'Sakrokokzygeal.',
      },
    ],
  },
  {
    id: 'ch-mtf-15',
    type: 'mtf',
    stem: 'Zu Neuromodulation und multimodaler Therapie:',
    items: [
      {
        text: 'Die Rückenmarkstimulation eignet sich für neuropathischen Schmerz nach Wirbelsäulenoperation.',
        correct: true,
        explanation: 'Ebenso CRPS.',
      },
      {
        text: 'Vor Implantation erfolgt eine Testphase.',
        correct: true,
        explanation: 'Und psychologische Evaluation.',
      },
      {
        text: 'Intrathekal wird ein Vielfaches der systemischen Dosis benötigt.',
        correct: false,
        explanation: 'Ein Bruchteil.',
      },
      {
        text: 'Multimodale Therapie zielt vorrangig auf Schmerzfreiheit.',
        correct: false,
        explanation: 'Auf Funktion, Aktivität und Teilhabe.',
      },
      {
        text: 'Kognitive Verhaltenstherapie ist Bestandteil.',
        correct: true,
        explanation: 'Veränderter Umgang mit Schmerz.',
      },
    ],
  },
  {
    id: 'ch-sba-1',
    type: 'sba',
    stem: 'Ein Patient beschreibt brennende Schmerzen mit Allodynie im Bereich einer früheren Gürtelrose. Welche Therapie ist erste Wahl?',
    options: ['Ibuprofen', 'Pregabalin', 'Metamizol', 'Paracetamol'],
    answer: 1,
    explanation: 'Neuropathischer Schmerz: Gabapentinoide, TCA, SNRI; lokal Lidocain.',
  },
  {
    id: 'ch-sba-2',
    type: 'sba',
    stem: 'Welcher Befund ist eine Red Flag beim Rückenschmerz?',
    options: [
      'Schmerz nach Heben',
      'Muskelverspannung',
      'Neu aufgetretene Blasenstörung mit Reithosenanästhesie',
      'Schmerz bei längerem Sitzen',
    ],
    answer: 2,
    explanation: 'Hinweis auf Cauda-equina-Syndrom.',
  },
  {
    id: 'ch-sba-3',
    type: 'sba',
    stem: 'Ein Patient mit 60 mg Oxycodon oral pro Tag soll auf Hydromorphon oral umgestellt werden. Welche Startdosis ist nach Reduktion um etwa 30 % am ehesten angemessen?',
    options: ['4 mg/d', '8 mg/d', '16 mg/d', '30 mg/d'],
    answer: 1,
    explanation: '60 mg Oxycodon ≈ 90 mg OME ≈ 12 mg Hydromorphon; minus 30 % ≈ 8 mg.',
  },
  {
    id: 'ch-sba-4',
    type: 'sba',
    stem: 'Welche Blockade eignet sich bei Tumorschmerz durch ein Pankreaskarzinom?',
    options: ['Ganglion stellatum', 'Lumbaler Grenzstrang', 'Neurolyse des Plexus coeliacus', 'Ganglion impar'],
    answer: 2,
    explanation: 'Viszerale Afferenzen des Oberbauchs.',
  },
  {
    id: 'ch-sba-5',
    type: 'sba',
    stem: 'Was ist bei Clusterkopfschmerz akut am wirksamsten?',
    options: ['Paracetamol oral', 'Inhalation von 100 % Sauerstoff', 'Diazepam', 'Amitriptylin'],
    answer: 1,
    explanation: 'Alternativ Sumatriptan s.c. oder nasal.',
  },
]

export default questions
