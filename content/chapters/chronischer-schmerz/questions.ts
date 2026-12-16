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
  {
    id: 'ch-mtf-cpsp',
    type: 'mtf',
    stem: 'Zum chronischen postoperativen Schmerz:',
    items: [
      {
        text: 'Er setzt definitionsgemäß eine Dauer von mindestens 3 Monaten nach der Operation voraus.',
        correct: true,
        explanation: 'Dazu muss er nach der Operation entstanden oder stärker geworden sein, und andere Ursachen müssen ausgeschlossen sein.',
      },
      {
        text: 'Die Intensität des akuten postoperativen Schmerzes ist ein starker Prädiktor.',
        correct: true,
        explanation: 'Sie gilt als stärkster einzelner Risikofaktor, neben präoperativem Schmerz und psychologischen Faktoren.',
      },
      {
        text: 'Nach Thorakotomie ist er selten (unter 5 %).',
        correct: false,
        explanation: 'Nach Thorakotomie berichten etwa 25–50 % über anhaltende Schmerzen, meist neuropathisch durch Läsion der Interkostalnerven.',
      },
      {
        text: 'Perioperative Gabapentinoide senken nach neueren Metaanalysen zuverlässig sein Auftreten.',
        correct: false,
        explanation: 'Ein Effekt auf chronische Schmerzen ist nicht belegt; Sedierung und Schwindel nehmen zu.',
      },
      {
        text: 'Eine Paravertebralblockade vor Brustoperationen kann das Risiko senken.',
        correct: true,
        explanation: 'Metaanalysen zeigen eine relative Risikoreduktion etwa um ein Viertel bis ein Drittel, ebenso für die Epiduralanalgesie bei Thorakotomie.',
      },
    ],
  },
  {
    id: 'ch-mtf-phantom',
    type: 'mtf',
    stem: 'Nach Amputation:',
    items: [
      {
        text: 'Ein nicht schmerzhaftes Phantomgefühl tritt bei fast allen Patienten auf.',
        correct: true,
        explanation: 'Es ist von Phantomschmerz und Stumpfschmerz zu trennen.',
      },
      {
        text: 'Phantomschmerz betrifft etwa 50–80 % der Amputierten.',
        correct: true,
        explanation: 'Er beginnt meist in den ersten Tagen; präoperativ starke Schmerzen erhöhen das Risiko.',
      },
      {
        text: 'Stumpfschmerz hat häufig eine lokale, behandelbare Ursache.',
        correct: true,
        explanation: 'Neurom, Entzündung oder schlecht sitzende Prothese.',
      },
      {
        text: 'Kortikale Reorganisation spielt beim Phantomschmerz keine Rolle.',
        correct: false,
        explanation: 'Benachbarte Areale übernehmen das verwaiste Gebiet im somatosensorischen Kortex; darauf zielt die Spiegeltherapie.',
      },
      {
        text: 'Eine präoperative Epiduralanalgesie verhindert Phantomschmerz sicher.',
        correct: false,
        explanation: 'Die Daten sind uneinheitlich; sie verbessert aber die akute Analgesie.',
      },
    ],
  },
  {
    id: 'ch-mtf-pharmako',
    type: 'mtf',
    stem: 'Zur Pharmakotherapie neuropathischer Schmerzen:',
    items: [
      {
        text: 'Gabapentin und Pregabalin werden bei Niereninsuffizienz in der Dosis reduziert.',
        correct: true,
        explanation: 'Beide werden unverändert renal ausgeschieden.',
      },
      {
        text: 'Selektive Serotonin-Wiederaufnahmehemmer sind ebenso wirksam wie Amitriptylin.',
        correct: false,
        explanation: 'SSRI wirken kaum analgetisch; wirksam sind Trizyklika und SNRI, die auch Noradrenalin betreffen.',
      },
      {
        text: 'Die Kombination von Duloxetin und Tramadol kann ein Serotoninsyndrom auslösen.',
        correct: true,
        explanation: 'Ebenso mit Pethidin, Methylenblau und Linezolid.',
      },
      {
        text: 'Carbamazepin ist Mittel der Wahl bei Trigeminusneuralgie.',
        correct: true,
        explanation: 'Alternativ Oxcarbazepin, das häufiger eine Hyponatriämie verursacht.',
      },
      {
        text: 'NSAR sind beim neuropathischen Schmerz Mittel der ersten Wahl.',
        correct: false,
        explanation: 'NSAR wirken bei entzündlichen und muskuloskelettalen Schmerzen, beim neuropathischen Schmerz kaum.',
      },
    ],
  },
  {
    id: 'ch-sba-nnt',
    type: 'sba',
    stem: 'In einer Studie erreichen 45 % der Patienten unter Verum und 25 % unter Placebo eine Schmerzreduktion um mindestens 50 %. Wie groß ist die Number needed to treat?',
    options: ['2', '4', '5', '20', '45'],
    answer: 2,
    explanation:
      'NNT = 1 / absolute Risikodifferenz = 1 / (0,45 − 0,25) = 1 / 0,20 = 5. Fünf Patienten müssen behandelt werden, damit einer zusätzlich profitiert.',
  },
  {
    id: 'ch-sba-oih',
    type: 'sba',
    stem: 'Ein Patient unter 240 mg Morphinäquivalent pro Tag berichtet trotz zweimaliger Dosissteigerung über zunehmende, diffuse Schmerzen auch an vorher schmerzfreien Stellen. Was ist am wahrscheinlichsten und was folgt?',
    options: [
      'Toleranz; Dosis weiter steigern',
      'Opioidinduzierte Hyperalgesie; Dosis reduzieren oder rotieren, Ketamin erwägen',
      'Entzugssyndrom; Naloxon geben',
      'Tumorprogress; Dosis verdoppeln',
      'Pseudoabhängigkeit; keine Änderung',
    ],
    answer: 1,
    explanation:
      'Schmerzen, die trotz Dosissteigerung zunehmen und sich ausbreiten, sprechen für Hyperalgesie. Bei Toleranz bleibt der Schmerz lokalisiert und bessert sich nach Steigerung. Naloxon würde einen Entzug auslösen.',
  },
  {
    id: 'ch-sba-pumpe',
    type: 'sba',
    stem: 'Eine Patientin mit intrathekaler Baclofenpumpe wird nach einer Operation zunehmend unruhig, febril, spastisch und entwickelt eine Rhabdomyolyse. Die Pumpe ist leer gelaufen. Was liegt vor?',
    options: ['Maligne Hyperthermie', 'Baclofenentzug', 'Serotoninsyndrom', 'Malignes neuroleptisches Syndrom', 'Meningitis ohne Zusammenhang'],
    answer: 1,
    explanation:
      'Das abrupte Ende einer intrathekalen Baclofengabe verursacht einen lebensbedrohlichen Entzug mit Spastik, Hyperthermie, Rhabdomyolyse und Krämpfen. Behandelt wird mit Wiederaufnahme der intrathekalen Gabe, überbrückend oral Baclofen und Benzodiazepine.',
  },
]

export default questions
