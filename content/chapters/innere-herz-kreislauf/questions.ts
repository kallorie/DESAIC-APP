import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'ih-mtf-khk',
    type: 'mtf',
    stem: 'Zum perioperativen Management der stabilen koronaren Herzkrankheit:',
    items: [
      { text: 'Vor elektiven nichtkardialen Eingriffen wird routinemäßig revaskularisiert.', correct: false, explanation: 'Revaskularisation nur, wenn sie unabhängig vom Eingriff indiziert ist.' },
      { text: 'Tachykardie steigert den Sauerstoffbedarf und senkt das Angebot.', correct: true, explanation: 'Sie verkürzt die Diastole, in der der linke Ventrikel perfundiert wird.' },
      { text: 'Ein vorbestehender Betablocker wird perioperativ fortgeführt.', correct: true, explanation: 'Absetzen führt zu Rebound-Tachykardie.' },
      { text: 'Volatile Anästhetika verbessern durch Präkonditionierung das Outcome nach nichtkardialen Eingriffen.', correct: false, explanation: 'Ein klinischer Vorteil ist dort nicht belegt.' },
      { text: 'Der Koronarperfusionsdruck des linken Ventrikels ist die Differenz aus diastolischem Aortendruck und LVEDP.', correct: true, explanation: 'Ein hoher LVEDP mindert die subendokardiale Perfusion.' },
    ],
  },
  {
    id: 'ih-mtf-stent',
    type: 'mtf',
    stem: 'Ein Patient hat vor 4 Monaten nach elektiver PCI einen medikamentenfreisetzenden Stent erhalten und nimmt ASS und Clopidogrel. Zutreffend ist:',
    items: [
      { text: 'Eine elektive Hüftprothese sollte möglichst bis 6 Monate nach PCI verschoben werden.', correct: true, explanation: 'ESC 2022: elektive Eingriffe nach elektiver PCI frühestens nach 6 Monaten.' },
      { text: 'Ein zeitkritischer Tumoreingriff ist nach einem Monat DAPT vertretbar.', correct: true, explanation: 'Mit Fortführung von ASS und Abwägung des Blutungsrisikos.' },
      { text: 'ASS wird routinemäßig 7 Tage vor jedem Eingriff abgesetzt.', correct: false, explanation: 'ASS wird nach Stent möglichst fortgeführt.' },
      { text: 'Clopidogrel wird bei notwendiger Pause etwa 5 Tage vorher abgesetzt.', correct: true, explanation: 'Prasugrel 7 Tage, Ticagrelor 5 Tage.' },
      { text: 'Ein Bridging mit niedermolekularem Heparin schützt zuverlässig vor Stentthrombose.', correct: false, explanation: 'Heparin hemmt die Thrombozyten nicht und ersetzt die Plättchenhemmung nicht.' },
    ],
  },
  {
    id: 'ih-mtf-mins',
    type: 'mtf',
    stem: 'Zum Myokardschaden nach nichtkardialer Operation (MINS):',
    items: [
      { text: 'Die Mehrzahl verläuft ohne Brustschmerz.', correct: true, explanation: 'Über 80 % sind asymptomatisch, unter anderem wegen Analgesie.' },
      { text: 'MINS ist mit erhöhter 30-Tages-Letalität verbunden.', correct: true, explanation: 'Auch ohne Infarktkriterien.' },
      { text: 'Die Diagnose erfordert ST-Hebungen im EKG.', correct: false, explanation: 'Sie beruht auf dem Troponinanstieg ischämischer Ursache.' },
      { text: 'Bei Risikopatienten wird Troponin vor dem Eingriff und an den Tagen 1 und 2 gemessen.', correct: true, explanation: 'Empfehlung der ESC 2022.' },
      { text: 'Die häufigste Ursache ist eine Plaqueruptur.', correct: false, explanation: 'Häufiger ist ein Missverhältnis von Angebot und Bedarf (Typ 2).' },
    ],
  },
  {
    id: 'ih-mtf-hypertonie',
    type: 'mtf',
    stem: 'Zur arteriellen Hypertonie vor elektiven Eingriffen:',
    items: [
      { text: 'Ein Blutdruck von 165/95 mmHg rechtfertigt allein den Aufschub.', correct: false, explanation: 'Grad-1- und -2-Hypertonie sind kein Grund zum Verschieben.' },
      { text: 'Die zerebrale Autoregulation ist bei chronischer Hypertonie zu höheren Drücken verschoben.', correct: true, explanation: 'Blutdruckabfälle werden schlechter toleriert.' },
      { text: 'ACE-Hemmer werden häufig 24 h vor dem Eingriff pausiert.', correct: true, explanation: 'Um refraktäre Hypotonie nach Einleitung zu vermeiden.' },
      { text: 'Clonidin wird am Operationstag abgesetzt.', correct: false, explanation: 'Absetzen führt zu Rebound-Hypertonie.' },
      { text: 'Hypertoniker reagieren auf die Laryngoskopie oft mit überschießendem Blutdruckanstieg.', correct: true, explanation: 'Labilität ist typisch.' },
    ],
  },
  {
    id: 'ih-mtf-as',
    type: 'mtf',
    stem: 'Zur hochgradigen Aortenstenose:',
    items: [
      { text: 'Eine Vmax von 4,5 m/s entspricht einem Spitzengradienten von etwa 81 mmHg.', correct: true, explanation: '4 × 4,5² = 81 mmHg nach vereinfachter Bernoulli-Gleichung.' },
      { text: 'Eine Tachykardie verbessert die Koronarperfusion.', correct: false, explanation: 'Sie verkürzt die Diastole und erhöht den Bedarf.' },
      { text: 'Hypotonie wird frühzeitig mit einem α-Agonisten behandelt.', correct: true, explanation: 'Um den diastolischen Aortendruck zu halten.' },
      { text: 'Der Verlust des Sinusrhythmus kann zur raschen Dekompensation führen.', correct: true, explanation: 'Der steife Ventrikel ist auf die Vorhofkontraktion angewiesen.' },
      { text: 'Eine Single-Shot-Spinalanästhesie mit hoher Dosis ist das Verfahren der Wahl.', correct: false, explanation: 'Der abrupte Abfall des Systemwiderstands ist gefährlich; titrierte Verfahren sind vorzuziehen.' },
    ],
  },
  {
    id: 'ih-mtf-klappen',
    type: 'mtf',
    stem: 'Hämodynamische Ziele bei Klappenvitien:',
    items: [
      { text: 'Bei Aorteninsuffizienz ist eine Herzfrequenz von 80–100/min günstig.', correct: true, explanation: 'Eine kürzere Diastole verringert die Regurgitation.' },
      { text: 'Bei Mitralstenose ist Tachykardie günstig.', correct: false, explanation: 'Tachykardie verkürzt die Füllungszeit über die enge Klappe.' },
      { text: 'Bei Mitralinsuffizienz vergrößert ein Nachlastanstieg die Regurgitation.', correct: true, explanation: 'Mehr Blut fließt in den Vorhof zurück.' },
      { text: 'Bei Mitralstenose wird eine pulmonale Hypertonie durch Hypoxie und Hyperkapnie verschärft.', correct: true, explanation: 'Beide erhöhen den Lungengefäßwiderstand.' },
      { text: 'Bei Aortenstenose wird die Nachlast gesenkt.', correct: false, explanation: 'Sie wird hoch gehalten, um die Koronarperfusion zu sichern.' },
    ],
  },
  {
    id: 'ih-mtf-hocm',
    type: 'mtf',
    stem: 'Bei hypertropher obstruktiver Kardiomyopathie verschlechtert die Obstruktion:',
    items: [
      { text: 'Hypovolämie', correct: true, explanation: 'Ein kleiner Ventrikel verstärkt die Obstruktion.' },
      { text: 'Phenylephrin', correct: false, explanation: 'Es erhöht die Nachlast und vergrößert den Ventrikel; es bessert die Obstruktion.' },
      { text: 'Dobutamin', correct: true, explanation: 'Positive Inotropie verstärkt die Obstruktion.' },
      { text: 'Betablocker', correct: false, explanation: 'Sie senken Frequenz und Kontraktilität und bessern die Obstruktion.' },
      { text: 'Nitroglycerin', correct: true, explanation: 'Vorlastsenkung verkleinert den Ventrikel.' },
    ],
  },
  {
    id: 'ih-mtf-rhythmus',
    type: 'mtf',
    stem: 'Zu Rhythmus- und Leitungsstörungen:',
    items: [
      { text: 'Atropin ist bei AV-Block III. Grades mit breitem Ersatzrhythmus meist unwirksam.', correct: true, explanation: 'Der Block liegt infranodal.' },
      { text: 'Bei präexzitiertem Vorhofflimmern ist Verapamil Mittel der Wahl.', correct: false, explanation: 'AV-Knoten-Blocker können die Leitung über die akzessorische Bahn fördern.' },
      { text: 'Bei Torsade de pointes wird Magnesium gegeben.', correct: true, explanation: '2 g i. v., bei Pulslosigkeit Defibrillation.' },
      { text: 'Vor Eingriffen unter DOAK ist ein Bridging mit Heparin in der Regel erforderlich.', correct: false, explanation: 'Wegen der kurzen Halbwertszeit nicht vorgesehen.' },
      { text: 'Ein asymptomatischer bifaszikulärer Block erfordert präoperativ keinen temporären Schrittmacher.', correct: true, explanation: 'Das Progressionsrisiko perioperativ ist gering.' },
    ],
  },
  {
    id: 'ih-mtf-shunt',
    type: 'mtf',
    stem: 'Zu angeborenen Herzfehlern beim Erwachsenen:',
    items: [
      { text: 'Bei Eingriffen mit Rechts-links-Shunt ist ein Abfall des Systemwiderstands schädlich.', correct: true, explanation: 'Er vergrößert den Shunt und die Zyanose.' },
      { text: 'Beim Fontan-Kreislauf ist hoher PEEP günstig.', correct: false, explanation: 'Positiver intrathorakaler Druck behindert die passive Lungenperfusion.' },
      { text: 'Bei Rechts-links-Shunt fluten Inhalationsanästhetika langsamer an.', correct: true, explanation: 'Ein Teil des Blutes umgeht die Lunge.' },
      { text: 'Luftfilter in Infusionsleitungen sind bei Shunt sinnvoll.', correct: true, explanation: 'Gegen paradoxe Embolien.' },
      { text: 'Eine Hyperoxie verringert den Links-rechts-Shunt.', correct: false, explanation: 'Sie senkt den PVR und verstärkt die Lungenüberflutung.' },
    ],
  },
  {
    id: 'ih-mtf-endokarditis',
    type: 'mtf',
    stem: 'Eine Endokarditisprophylaxe ist vor einer Zahnextraktion indiziert bei:',
    items: [
      { text: 'Zustand nach biologischem Aortenklappenersatz', correct: true, explanation: 'Jeder Klappenersatz gilt als Hochrisiko.' },
      { text: 'Mitralklappenprolaps ohne Insuffizienz', correct: false, explanation: 'Kein Hochrisiko.' },
      { text: 'Frühere infektiöse Endokarditis', correct: true, explanation: 'Hochrisikogruppe.' },
      { text: 'Unkorrigiertem zyanotischem Herzfehler', correct: true, explanation: 'Hochrisikogruppe.' },
      { text: 'Koronarer Bypassoperation', correct: false, explanation: 'Kein Hochrisiko für Endokarditis.' },
    ],
  },
  {
    id: 'ih-sba-as',
    type: 'sba',
    stem: 'Ein 82-jähriger Patient mit hochgradiger Aortenstenose wird nach Einleitung hypoton (MAP 50 mmHg), Herzfrequenz 95/min. Was ist die beste erste Maßnahme?',
    options: ['Dobutamin', 'Phenylephrin oder Noradrenalin als Bolus', 'Nitroglycerin', 'Atropin', 'Esmolol vor Volumengabe'],
    answer: 1,
    explanation:
      'Der diastolische Aortendruck muss sofort angehoben werden, um die Koronarperfusion zu sichern; α-Agonisten tun das ohne Tachykardie. Inotropika erhöhen Frequenz und Bedarf, Nitroglycerin senkt Vorlast und Druck. Die Frequenz wird nach Wiederherstellung des Drucks gesenkt.',
  },
  {
    id: 'ih-sba-wpw',
    type: 'sba',
    stem: 'Intraoperativ tritt bei einem Patienten mit bekanntem WPW-Syndrom ein unregelmäßiger Breitkomplex-Rhythmus mit Frequenz 220/min auf, Blutdruck 70/40 mmHg. Was ist zu tun?',
    options: ['Adenosin 6 mg', 'Verapamil 5 mg', 'Synchronisierte elektrische Kardioversion', 'Digoxin', 'Metoprolol'],
    answer: 2,
    explanation:
      'Präexzitiertes Vorhofflimmern mit Instabilität wird kardiovertiert. Adenosin, Verapamil, Digoxin und Betablocker blockieren den AV-Knoten und können die Überleitung über die akzessorische Bahn bis zum Kammerflimmern steigern.',
  },
  {
    id: 'ih-sba-hypertonie',
    type: 'sba',
    stem: 'Bei einer Patientin wird vor einer elektiven Cholezystektomie ein Blutdruck von 172/98 mmHg gemessen, sie ist beschwerdefrei. Was ist das beste Vorgehen?',
    options: [
      'Eingriff absagen und in 6 Wochen neu planen',
      'Blutdruck vor der Einleitung mit Urapidil auf unter 140 mmHg senken',
      'Eingriff wie geplant, Dauermedikation fortführen und Einstellung nachbetreuen',
      'Nur in Regionalanästhesie operieren',
      'Vorher Echokardiographie und Belastungs-EKG',
    ],
    answer: 2,
    explanation:
      'Werte unter 180/110 mmHg sind kein Grund zum Aufschub. Eine akute Senkung vor der Einleitung schadet eher. Die Einstellung wird nach dem Eingriff optimiert.',
  },
  {
    id: 'ih-sba-hocm',
    type: 'sba',
    stem: 'Bei einem Patienten mit HOCM fällt nach Einleitung der Blutdruck, und das TEE zeigt eine systolische Vorwärtsbewegung des Mitralsegels. Welche Kombination ist am besten?',
    options: ['Dobutamin und Furosemid', 'Volumen und Phenylephrin', 'Nitroglycerin und Adrenalin', 'Milrinon und Volumen', 'Atropin und Dopamin'],
    answer: 1,
    explanation:
      'Volumen vergrößert den Ventrikel, Phenylephrin hebt die Nachlast ohne Inotropie; beides verringert die Obstruktion. Inotropika, Vasodilatatoren und Tachykardie verschlechtern sie.',
  },
]

export default questions
