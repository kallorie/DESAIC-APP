import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'as-mtf-1',
    type: 'mtf',
    stem: 'Zur Neurophysiologie des Akutschmerzes:',
    items: [
      {
        text: 'Prostaglandine sensibilisieren Nozizeptoren im Wundgebiet.',
        correct: true,
        explanation: 'Angriffspunkt der Cyclooxygenasehemmer.',
      },
      {
        text: 'Sekundäre Hyperalgesie entsteht im verletzten Gewebe selbst.',
        correct: false,
        explanation: 'Sie betrifft das umgebende gesunde Gewebe und beruht auf zentraler Sensibilisierung.',
      },
      {
        text: 'Wind-up beruht wesentlich auf der Aktivierung von NMDA-Rezeptoren im Hinterhorn.',
        correct: true,
        explanation: 'Nach Aufhebung des Magnesiumblocks.',
      },
      {
        text: 'Allodynie ist Schmerz durch einen normalerweise nicht schmerzhaften Reiz.',
        correct: true,
        explanation: 'Typisches Zeichen der zentralen Sensibilisierung.',
      },
      {
        text: 'C-Fasern leiten den schnellen, gut lokalisierbaren Schmerz.',
        correct: false,
        explanation: 'Das tun Aδ-Fasern; C-Fasern leiten den langsamen, dumpfen Schmerz.',
      },
    ],
  },
  {
    id: 'as-mtf-2',
    type: 'mtf',
    stem: 'Zu den Folgen unbehandelter postoperativer Schmerzen:',
    items: [
      {
        text: 'Sie steigern den myokardialen Sauerstoffverbrauch.',
        correct: true,
        explanation: 'Über Tachykardie, Hypertonie und Kontraktilität.',
      },
      {
        text: 'Nach Oberbaucheingriffen begünstigen sie Atelektasen.',
        correct: true,
        explanation: 'Durch Schonatmung und unterdrückten Husten.',
      },
      {
        text: 'Sie fördern eine Hypokoagulabilität.',
        correct: false,
        explanation: 'Die Stressantwort führt zu Hyperkoagulabilität.',
      },
      {
        text: 'Sie verlängern die postoperative Darmatonie.',
        correct: true,
        explanation: 'Über sympathische Hemmung der Motilität.',
      },
      {
        text: 'Starke Akutschmerzen sind ein Risikofaktor für chronische postoperative Schmerzen.',
        correct: true,
        explanation: 'Daher frühe, ausreichende Analgesie.',
      },
    ],
  },
  {
    id: 'as-mtf-3',
    type: 'mtf',
    stem: 'Zur Schmerzmessung:',
    items: [
      {
        text: 'Ein NRS-Wert von 4 in Ruhe ist behandlungsbedürftig.',
        correct: true,
        explanation: 'Die Interventionsgrenze in Ruhe liegt bei über 3.',
      },
      {
        text: 'Ein NRS-Wert von 5 beim Husten ist zwingend behandlungsbedürftig.',
        correct: false,
        explanation: 'Unter Belastung gilt erst ein Wert über 5 als behandlungsbedürftig.',
      },
      {
        text: 'Die Wirkung eines i.v.-Analgetikums wird nach etwa 30 min kontrolliert.',
        correct: true,
        explanation: 'Nach oraler Gabe nach etwa 60 min.',
      },
      {
        text: 'Bei Demenz wird die Schmerzintensität ausschließlich durch Selbstauskunft erfasst.',
        correct: false,
        explanation: 'Hier helfen Fremdbeurteilungsskalen wie BESD.',
      },
      {
        text: 'Der Belastungsschmerz ist für die Mobilisation entscheidender als der Ruheschmerz.',
        correct: true,
        explanation: 'Er wird deshalb gezielt erfragt.',
      },
    ],
  },
  {
    id: 'as-mtf-4',
    type: 'mtf',
    stem: 'Zu Nichtopioidanalgetika:',
    items: [
      {
        text: 'Metamizol wirkt ausgeprägt spasmolytisch.',
        correct: true,
        explanation: 'Geeignet bei viszeralen und kolikartigen Schmerzen.',
      },
      {
        text: 'Coxibe hemmen die Thrombozytenfunktion stärker als Ibuprofen.',
        correct: false,
        explanation: 'Coxibe haben keine relevante Thrombozytenhemmung.',
      },
      {
        text: 'Paracetamol wird bei Überdosierung über NAPQI lebertoxisch.',
        correct: true,
        explanation: 'Bei erschöpftem Glutathion; Antidot Acetylcystein.',
      },
      {
        text: 'Die Tageshöchstdosis von Ibuprofen liegt bei 2400 mg.',
        correct: true,
        explanation: 'Beim gesunden Erwachsenen.',
      },
      {
        text: 'Coxibe sind bei koronarer Herzkrankheit unbedenklich.',
        correct: false,
        explanation: 'Sie sind wegen des thrombotischen Risikos kontraindiziert.',
      },
    ],
  },
  {
    id: 'as-mtf-5',
    type: 'mtf',
    stem: 'Zur postoperativen Opioidtherapie:',
    items: [
      {
        text: 'Starke postoperative Schmerzen werden nach dem umgekehrten WHO-Stufenschema behandelt.',
        correct: true,
        explanation: 'Beginn mit einem hochpotenten Opioid und schrittweiser Abbau.',
      },
      {
        text: 'Hochpotente Opioide haben eine Ceiling-Dosis.',
        correct: false,
        explanation: 'Eine Ceiling-Dosis haben die niedrigpotenten Opioide.',
      },
      {
        text: 'Die Analgesie setzt erst oberhalb der MEAC ein.',
        correct: true,
        explanation: 'Daher fraktionierte Titration.',
      },
      {
        text: 'Beim Wechsel des Opioids wird die äquianalgetische Dosis um etwa 30 % reduziert.',
        correct: true,
        explanation: 'Wegen unvollständiger Kreuztoleranz.',
      },
      {
        text: 'Langsame CYP2D6-Metabolisierer haben unter Tramadol besonders starke Analgesie.',
        correct: false,
        explanation: 'Sie bilden wenig aktiven Metaboliten und haben kaum Analgesie.',
      },
    ],
  },
  {
    id: 'as-mtf-6',
    type: 'mtf',
    stem: 'Zur patientenkontrollierten intravenösen Analgesie (PCIA):',
    items: [
      {
        text: 'Das Sperrintervall verhindert die nächste Gabe, bevor die vorige wirkt.',
        correct: true,
        explanation: 'Typisch 10–15 min.',
      },
      {
        text: 'Eine Basalrate wird bei opioidnaiven Patienten routinemäßig empfohlen.',
        correct: false,
        explanation: 'Sie hebt die Sicherheit der Selbstapplikation auf und ist opioidgewöhnten Patienten vorbehalten.',
      },
      {
        text: 'Angehörige sollen den Knopf drücken, wenn die Patientin schläft.',
        correct: false,
        explanation: 'Das umgeht den Regelkreis und gefährdet.',
      },
      {
        text: 'Zunehmende Sedierung kündigt die Atemdepression an.',
        correct: true,
        explanation: 'Sie ist der empfindlichere Überwachungsparameter.',
      },
      {
        text: 'Ein plötzlich steigender Bedarf kann eine chirurgische Komplikation anzeigen.',
        correct: true,
        explanation: 'Daher klinische Reevaluation.',
      },
    ],
  },
  {
    id: 'as-mtf-7',
    type: 'mtf',
    stem: 'Zu opioidgewöhnten Patienten:',
    items: [
      {
        text: 'Die Opioiddauermedikation wird am Operationstag weitergegeben.',
        correct: true,
        explanation: 'Zur Entzugsprophylaxe.',
      },
      {
        text: 'Die Dauermedikation deckt auch den Operationsschmerz.',
        correct: false,
        explanation: 'Der Operationsschmerz erfordert zusätzliche Analgesie.',
      },
      {
        text: 'Nalbuphin eignet sich als Zusatz zur Dauertherapie mit Morphin.',
        correct: false,
        explanation: 'Agonisten-Antagonisten lösen einen Entzug aus.',
      },
      {
        text: 'Ketamin kann Schmerz und Opioidbedarf senken.',
        correct: true,
        explanation: 'Besonders bei Opioidgewöhnung.',
      },
      {
        text: 'Ein Fentanylpflaster kann bei kurzen Eingriffen belassen werden.',
        correct: true,
        explanation: 'Auf Normothermie achten, weil die Resorption temperaturabhängig ist.',
      },
    ],
  },
  {
    id: 'as-sba-1',
    type: 'sba',
    stem: 'Ein opioidnaiver Patient hat nach Laparotomie eine Piritramid-PCIA. Auf Wunsch der Station wurde zusätzlich eine Basalrate von 3 mg/h eingestellt. Nach 6 h ist er schwer erweckbar, Atemfrequenz 8/min. Was ist die wahrscheinlichste Ursache?',
    options: [
      'Die Basalrate umgeht den Regelkreis der PCIA',
      'Zu kurzes Sperrintervall',
      'Zu kleiner Bolus',
      'Verlegter venöser Zugang',
      'Opioidtoleranz',
    ],
    answer: 0,
    explanation:
      'Die Basalrate läuft unabhängig vom Bedarf weiter; der sedierte Patient fordert keine Boli mehr an, die Opioidmenge steigt dennoch.',
  },
  {
    id: 'as-sba-2',
    type: 'sba',
    stem: 'Welches Analgetikum eignet sich am besten bei kolikartigen viszeralen Schmerzen nach einem urologischen Eingriff, wenn keine Kontraindikationen bestehen?',
    options: ['Metamizol', 'Paracetamol', 'Celecoxib', 'Tramadol', 'Pregabalin'],
    answer: 0,
    explanation: 'Metamizol ist stark analgetisch und als einziges Nichtopioid ausgeprägt spasmolytisch.',
  },
  {
    id: 'as-sba-3',
    type: 'sba',
    stem: 'Eine Patientin unter Substitution mit Methadon soll eine Hüftendoprothese erhalten. Welches Vorgehen ist richtig?',
    options: [
      'Methadon weitergeben und zusätzlich multimodal, bevorzugt regional analgesieren',
      'Methadon pausieren und Nalbuphin geben',
      'Opioide vollständig vermeiden',
      'Methadon durch Tilidin/Naloxon ersetzen',
      'Nur Paracetamol geben',
    ],
    answer: 0,
    explanation:
      'Die Substitution verhindert den Entzug, behandelt aber nicht den Operationsschmerz; Agonisten-Antagonisten würden einen Entzug auslösen.',
  },
  {
    id: 'as-mtf-8',
    type: 'mtf',
    stem: 'Zur Periduralanalgesie in der postoperativen Schmerztherapie:',
    items: [
      {
        text: 'Die Ausbreitung der Analgesie hängt vor allem vom Volumen des Lokalanästhetikums ab.',
        correct: true,
        explanation: 'Etwa 1,3 ml je Segment beim Erwachsenen; die Konzentration bestimmt dagegen die Blockadetiefe.',
      },
      {
        text: 'Eine motorische Blockade unter einer Analgesiedosis ist zu erwarten und unbedenklich.',
        correct: false,
        explanation: 'Sie ist ein Warnzeichen für eine Raumforderung im Spinalkanal und wird sofort abgeklärt.',
      },
      {
        text: 'Peridural gegebenes Morphin kann eine verzögerte Atemdepression nach 6–12 h auslösen.',
        correct: true,
        explanation: 'Die hydrophile Substanz steigt mit dem Liquorstrom nach kranial zu den Chemosensoren.',
      },
      {
        text: 'Der Juckreiz nach rückenmarknahen Opioiden ist histaminvermittelt und spricht auf Antihistaminika an.',
        correct: false,
        explanation: 'Er wird spinal über Opioidrezeptoren vermittelt; wirksam ist niedrig dosiertes Naloxon oder Nalbuphin.',
      },
      {
        text: 'Die thorakale Anlage verbessert nach Oberbaucheingriffen Darmmotilität und Atemfunktion.',
        correct: true,
        explanation: 'Durch Wegfall der hemmenden sympathischen Innervation und der schmerzbedingten Schonatmung.',
      },
    ],
  },
  {
    id: 'as-mtf-9',
    type: 'mtf',
    stem: 'Zur Schmerztherapie bei Kindern:',
    items: [
      {
        text: 'Codein ist nach Adenotonsillektomie im Kindesalter kontraindiziert.',
        correct: true,
        explanation: 'Ultraschnelle CYP2D6-Metabolisierer bilden so viel Morphin, dass eine Atemdepression droht.',
      },
      {
        text: 'Die KUSS wird bei Kindern ab etwa 8 Jahren zur Selbstauskunft eingesetzt.',
        correct: false,
        explanation: 'Sie ist eine Fremdbeurteilungsskala für Kinder bis etwa 4 Jahre; ab 8 Jahren genügt die NRS.',
      },
      {
        text: 'Die Kaudalanästhesie mit 1,0 ml/kg erreicht untere thorakale Segmente.',
        correct: true,
        explanation: '0,5 ml/kg deckt sakrale, 1,25 ml/kg mittlere thorakale Segmente ab.',
      },
      {
        text: 'Säuglinge unter 3 Monaten erhalten dieselbe gewichtsbezogene Opioiddosis wie Schulkinder.',
        correct: false,
        explanation: 'Die Dosis wird etwa halbiert, weil die Atemregulation unreif ist, und die Atmung wird überwacht.',
      },
      {
        text: 'Regionalverfahren werden bei Kindern in der Regel in Allgemeinanästhesie angelegt.',
        correct: true,
        explanation: 'Das Komplikationsrisiko ist dabei nicht höher als beim wachen Erwachsenen.',
      },
    ],
  },
  {
    id: 'as-mtf-10',
    type: 'mtf',
    stem: 'Zu Nichtopioidanalgetika und ihren Risiken:',
    items: [
      {
        text: 'Als toxisch gilt beim Erwachsenen eine Paracetamol-Einzeldosis über 150 mg/kg.',
        correct: true,
        explanation: 'Bei Mangelernährung, Alkoholkonsum und Enzyminduktion liegt die Schwelle niedriger.',
      },
      {
        text: 'Acetylcystein wirkt nur innerhalb der ersten 2 h nach Ingestion.',
        correct: false,
        explanation: 'Innerhalb von 8–10 h ist es nahezu vollständig wirksam und nützt auch später noch.',
      },
      {
        text: 'Die Kombination aus NSAR, ACE-Hemmer und Diuretikum erhöht das Risiko eines akuten Nierenversagens.',
        correct: true,
        explanation: 'Triple-Whammy-Konstellation: Die Autoregulation des Glomerulus fällt auf beiden Seiten aus.',
      },
      {
        text: 'Metamizol hemmt die Thrombozytenfunktion irreversibel.',
        correct: false,
        explanation: 'Es wirkt nicht relevant auf die Thrombozytenfunktion; die gefürchtete Nebenwirkung ist die Agranulozytose.',
      },
      {
        text: 'Ibuprofen kann die Thrombozytenhemmung durch niedrig dosiertes ASS aufheben.',
        correct: true,
        explanation: 'Wenn es vor ASS eingenommen wird, blockiert es dessen Zugang zur COX-1 reversibel.',
      },
    ],
  },
  {
    id: 'as-sba-4',
    type: 'sba',
    stem: 'Eine Patientin erhält nach Hemikolektomie eine thorakale Periduralanalgesie mit Ropivacain 0,2 % und Sufentanil. Am zweiten Tag klagt sie über neu aufgetretenen Rückenschmerz und kann das rechte Bein nur noch schwach anheben. Was ist der nächste Schritt?',
    options: [
      'Infusion stoppen, Rückbildung über 2 h prüfen, bei Persistenz sofort Magnetresonanztomographie',
      'Laufrate halbieren und am nächsten Morgen erneut beurteilen',
      'Katheter ziehen und die Analgesie auf eine PCIA umstellen',
      'Konzentration auf 0,1 % senken und Physiotherapie intensivieren',
      'Computertomographie der Lendenwirbelsäule und Gabe von Dexamethason',
    ],
    answer: 0,
    explanation:
      'Die Kombination aus neuem Rückenschmerz und motorischer Schwäche ist bis zum Beweis des Gegenteils eine Raumforderung im Spinalkanal. Zeitverlust entscheidet über die Prognose: Nach mehr als 8–12 h ab Symptombeginn ist eine bleibende Lähmung wahrscheinlich. Die Magnetresonanztomographie ist das Verfahren der Wahl.',
  },
  {
    id: 'as-sba-5',
    type: 'sba',
    stem: 'Ein Patient nimmt seit Jahren 2 × 60 mg Morphin retard oral täglich. Vor einer großen Bauchoperation soll die Dauermedikation intravenös ersetzt werden. Welche Tagesdosis Morphin i.v. entspricht ihr näherungsweise?',
    options: ['40 mg', '120 mg', '240 mg', '12 mg', '360 mg'],
    answer: 0,
    explanation:
      'Morphin oral zu intravenös verhält sich etwa wie 3 : 1. Aus 120 mg oral werden rund 40 mg i.v. pro Tag. Diese Menge deckt nur den Grundbedarf und verhindert den Entzug; der Operationsschmerz wird zusätzlich behandelt.',
  },
  {
    id: 'as-sba-6',
    type: 'sba',
    stem: 'Nach einer Operation unter hoch dosiertem Remifentanil klagt eine Patientin im Aufwachraum über starke, über das Operationsgebiet hinausreichende Schmerzen, die sich nach wiederholten Piritramidboli eher verstärken. Welche Erklärung ist am wahrscheinlichsten?',
    options: [
      'Opioidinduzierte Hyperalgesie',
      'Akute Opioidtoleranz',
      'Unzureichende Piritramiddosis bei normaler Nozizeption',
      'Neuropathischer Schmerz durch intraoperative Nervenläsion',
      'Entzugssyndrom bei vorbestehender Opioidabhängigkeit',
    ],
    answer: 0,
    explanation:
      'Eine Ausbreitung über das Operationsgebiet hinaus und eine Verschlechterung unter Opioidgabe sprechen für eine Hyperalgesie und nicht für eine Toleranz, bei der mehr Opioid den Schmerz bessern würde. Wirksam sind Nichtopioide, niedrig dosiertes Ketamin und ein Regionalverfahren.',
  },
]

export default questions
