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
]

export default questions
