import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'pacu-mtf-1',
    type: 'mtf',
    stem: 'Zur Organisation des Aufwachraums:',
    items: [
      {
        text: 'Eine Pflegekraft betreut etwa drei Patienten.',
        correct: true,
        explanation: 'Bei intensivmedizinischem Überwachungsbedarf etwa zwei.',
      },
      {
        text: 'Eine Anästhesistin oder ein Anästhesist muss ständig im Raum anwesend sein.',
        correct: false,
        explanation: 'Gefordert ist sofortige Erreichbarkeit, nicht ständige Anwesenheit.',
      },
      {
        text: 'Auch auf kurzen Transportwegen wird Sauerstoff gegeben.',
        correct: true,
        explanation: 'Bei Raumluft fällt die Sättigung während des Transports häufig unter 90 %.',
      },
      {
        text: 'Pulsoxymetrie und EKG werden kontinuierlich abgeleitet.',
        correct: true,
        explanation: 'Ergänzt durch NIBP und mindestens eine Temperaturmessung.',
      },
      {
        text: 'Über die Verlegung entscheidet die Pflege allein.',
        correct: false,
        explanation: 'Die Verantwortung liegt bis zur Verlegung bei der Anästhesie.',
      },
    ],
  },
  {
    id: 'pacu-mtf-2',
    type: 'mtf',
    stem: 'Zur Hypoxämie im Aufwachraum:',
    items: [
      {
        text: 'Häufigste Ursache ist ein erhöhter intrapulmonaler Shunt durch Abnahme der FRC.',
        correct: true,
        explanation: 'Atelektasen in abhängigen Lungenabschnitten.',
      },
      {
        text: 'Die FRC erreicht nach Oberbaucheingriffen innerhalb von 2 h wieder den Ausgangswert.',
        correct: false,
        explanation: 'Sie erholt sich erst über Tage.',
      },
      {
        text: 'Unter Sauerstoffgabe erkennt die Pulsoxymetrie eine Hypoventilation zuverlässig.',
        correct: false,
        explanation: 'Die Sättigung bleibt lange normal; die Hyperkapnie wird übersehen.',
      },
      {
        text: 'Shivering kann eine Hypoxämie verstärken.',
        correct: true,
        explanation: 'Durch gesteigerten Sauerstoffverbrauch und niedrigere gemischtvenöse Sättigung.',
      },
      {
        text: 'Masken-CPAP kann atelektatische Bezirke wieder eröffnen.',
        correct: true,
        explanation: 'Und so den Shunt senken.',
      },
    ],
  },
  {
    id: 'pacu-mtf-3',
    type: 'mtf',
    stem: 'Zur Sauerstoffgabe:',
    items: [
      {
        text: 'Über eine Nasensonde steigt die FiO₂ um etwa 4 % je Liter Flow.',
        correct: true,
        explanation: 'Faustregel bis etwa 6 l/min.',
      },
      {
        text: 'Eine einfache Gesichtsmaske wird mit mindestens 5 l/min betrieben.',
        correct: true,
        explanation: 'Sonst wird Kohlendioxid rückgeatmet.',
      },
      {
        text: 'Mit einer Nasensonde lassen sich bei 10 l/min etwa 80 % erreichen.',
        correct: false,
        explanation: 'Über etwa 6 l/min steigt die FiO₂ kaum weiter, die Schleimhaut trocknet aus.',
      },
      {
        text: 'Bei Hypoxämie trotz etwa 50 % Sauerstoff sind CPAP oder PEEP angezeigt.',
        correct: true,
        explanation: 'Der Shunt reagiert kaum auf höhere FiO₂.',
      },
      {
        text: 'Bei chronischer Hyperkapnie wird die Sauerstoffgabe nach Sättigung gesteuert.',
        correct: true,
        explanation: 'Um eine Verstärkung der Hyperkapnie zu vermeiden.',
      },
    ],
  },
  {
    id: 'pacu-mtf-4',
    type: 'mtf',
    stem: 'Zur Restrelaxierung und ihrer Antagonisierung:',
    items: [
      {
        text: 'Ein unauffälliges Kopfheben über 5 s schließt eine Restblockade aus.',
        correct: false,
        explanation: 'Klinische Tests sind spezifisch, aber wenig sensitiv.',
      },
      {
        text: 'Bei einer TOF-Ratio unter 0,9 wird antagonisiert.',
        correct: true,
        explanation: 'Quantitatives Monitoring ist nach jeder Relaxansgabe gefordert.',
      },
      {
        text: 'Neostigmin wird mit 0,04 mg/kg dosiert, maximal 5 mg.',
        correct: true,
        explanation: 'Wirkeintritt nach 2–5 min, kombiniert mit einem Anticholinergikum.',
      },
      {
        text: 'Sugammadex antagonisiert auch Atracurium.',
        correct: false,
        explanation: 'Es bindet nur Aminosteroide, vor allem Rocuronium, eingeschränkt Vecuronium.',
      },
      {
        text: 'Nach Antagonisierung wird mindestens 60 min im Aufwachraum überwacht.',
        correct: true,
        explanation: 'Die Wirkung des Antagonisten kann kürzer sein als die des Relaxans.',
      },
    ],
  },
  {
    id: 'pacu-mtf-5',
    type: 'mtf',
    stem: 'Zum Opioidüberhang:',
    items: [
      {
        text: 'Typisch ist eine langsame, oft tiefe Atmung.',
        correct: true,
        explanation: 'Bei Restrelaxierung ist die Atmung dagegen schnell und flach.',
      },
      {
        text: 'Naloxon wird verdünnt in kleinen Schritten titriert.',
        correct: true,
        explanation: 'Damit die Analgesie erhalten bleibt.',
      },
      {
        text: 'Ein hoher Naloxonbolus kann Lungenödem und Myokardischämie auslösen.',
        correct: true,
        explanation: 'Durch abrupten Schmerz und Sympathikusaktivierung.',
      },
      {
        text: 'Naloxon wirkt länger als Morphin.',
        correct: false,
        explanation: 'Naloxon wirkt nur etwa 30–45 min; daher droht eine Remorphinisierung.',
      },
      {
        text: 'Propofol und volatile Anästhetika lassen sich mit Flumazenil antagonisieren.',
        correct: false,
        explanation: 'Flumazenil wirkt nur gegen Benzodiazepine.',
      },
    ],
  },
  {
    id: 'pacu-mtf-6',
    type: 'mtf',
    stem: 'Zu Kreislaufstörungen im Aufwachraum:',
    items: [
      {
        text: 'Häufigste Ursache der Hypotension ist die Hypovolämie.',
        correct: true,
        explanation: 'Durch Blutung, Drainageverluste oder unzureichenden Ersatz.',
      },
      {
        text: 'Die Wiedererwärmung kann einen Volumenmangel demaskieren.',
        correct: true,
        explanation: 'Die Vasokonstriktion der Hypothermie lässt nach.',
      },
      {
        text: 'Als therapiebedürftig gilt eine Abweichung um mehr als 20 % vom Ausgangswert.',
        correct: true,
        explanation: 'Bei kardiovaskulär Vorerkrankten wird früher behandelt.',
      },
      {
        text: 'Nifedipin sublingual ist das Mittel der Wahl bei postoperativer Hypertension.',
        correct: false,
        explanation: 'Es ist wegen unkontrollierter Blutdrucksenkung obsolet.',
      },
      {
        text: 'Eine volle Harnblase kann eine Hypertension verursachen.',
        correct: true,
        explanation: 'Vor dem Antihypertensivum wird die Ursache behandelt.',
      },
    ],
  },
  {
    id: 'pacu-mtf-7',
    type: 'mtf',
    stem: 'Zu postoperativer Übelkeit und Erbrechen:',
    items: [
      {
        text: 'Rauchen ist ein Risikofaktor für PONV.',
        correct: false,
        explanation: 'Nichtraucher haben ein höheres Risiko.',
      },
      {
        text: 'Bei vier Apfel-Faktoren liegt das Risiko bei etwa 80 %.',
        correct: true,
        explanation: '0–4 Faktoren: etwa 10, 21, 39, 61, 79 %.',
      },
      {
        text: 'Dexamethason wird wegen des verzögerten Wirkeintritts nach der Einleitung gegeben.',
        correct: true,
        explanation: '5-HT₃-Antagonisten dagegen am Ende des Eingriffs.',
      },
      {
        text: 'Droperidol ist bei Parkinson-Krankheit kontraindiziert.',
        correct: true,
        explanation: 'Als D₂-Antagonist; außerdem bei verlängertem QT-Intervall.',
      },
      {
        text: 'Zur Therapie wird dieselbe Substanzklasse wie zur Prophylaxe wiederholt.',
        correct: false,
        explanation: 'Wirksam ist eine Substanz aus einer anderen Klasse.',
      },
    ],
  },
  {
    id: 'pacu-mtf-8',
    type: 'mtf',
    stem: 'Zum zentralen anticholinergen Syndrom:',
    items: [
      {
        text: 'Es kann als agitierte oder als somnolente Form auftreten.',
        correct: true,
        explanation: 'Somnolenz bis Koma ist eine Differenzialdiagnose des verzögerten Erwachens.',
      },
      {
        text: 'Zur Diagnose gehören mindestens ein zentrales und zwei periphere Zeichen.',
        correct: true,
        explanation: 'Nach Ausschluss anderer Ursachen.',
      },
      {
        text: 'Neostigmin ist das Mittel der Wahl.',
        correct: false,
        explanation: 'Neostigmin ist quartär und nicht liquorgängig; wirksam ist Physostigmin.',
      },
      {
        text: 'Die Wirkung von Physostigmin hält etwa 20–25 min an.',
        correct: true,
        explanation: 'Daher mindestens 2 h Überwachung.',
      },
      {
        text: 'Typisch sind Miosis und feuchte Haut.',
        correct: false,
        explanation: 'Typisch sind Mydriasis und trockene, gerötete Haut.',
      },
    ],
  },
  {
    id: 'pacu-mtf-9',
    type: 'mtf',
    stem: 'Zu Hypothermie, Shivering und Harnverhalt:',
    items: [
      {
        text: 'Shivering steigert den Sauerstoffverbrauch erheblich.',
        correct: true,
        explanation: 'Gefährlich bei koronarer Herzkrankheit.',
      },
      {
        text: 'Pethidin ist zur Therapie des Shivering wirksam.',
        correct: true,
        explanation: '0,35–0,7 mg/kg, beim Erwachsenen meist 25 mg.',
      },
      {
        text: 'Shivering tritt nur bei Hypothermie auf.',
        correct: false,
        explanation: 'Es kommt auch bei normothermen Patienten vor.',
      },
      {
        text: 'Die Sonographie unterscheidet Harnverhalt und Anurie.',
        correct: true,
        explanation: 'Volle Blase gegenüber fehlender Urinproduktion.',
      },
      {
        text: 'Eine milde Hypothermie verkürzt die Wirkung von Muskelrelaxanzien.',
        correct: false,
        explanation: 'Sie verlängert die Wirkung.',
      },
    ],
  },
  {
    id: 'pacu-mtf-10',
    type: 'mtf',
    stem: 'Zu Verlegungs- und Entlassungskriterien:',
    items: [
      {
        text: 'Beim Aldrete-Score mit fünf Kategorien ist eine Verlegung ab 9 Punkten möglich.',
        correct: true,
        explanation: 'Bei maximal 10 Punkten.',
      },
      {
        text: 'Beim erweiterten Aldrete-Score darf eine Kategorie 0 Punkte haben, wenn die Summe 12 erreicht.',
        correct: false,
        explanation: 'Keine Kategorie darf mit 0 Punkten bewertet sein.',
      },
      {
        text: 'Nach Spinalanästhesie muss die motorische Blockade unter Bromage II liegen.',
        correct: true,
        explanation: 'Rückläufige Blockade als Verlegungskriterium.',
      },
      {
        text: 'Für die ambulante Entlassung nach PADSS sind mindestens 9 von 10 Punkten erforderlich.',
        correct: true,
        explanation: 'Zusätzlich Begleitperson und schriftliche Verhaltensregeln.',
      },
      {
        text: 'Ambulante Patienten dürfen nach Erreichen des PADSS selbst nach Hause fahren.',
        correct: false,
        explanation: 'Für 24 h kein Autofahren, Begleitperson erforderlich.',
      },
    ],
  },
  {
    id: 'pacu-sba-1',
    type: 'sba',
    stem: 'Ein 58-jähriger Patient ist 20 min nach Laparotomie im Aufwachraum unruhig, bewegt sich unkoordiniert und atmet schnell und flach. SpO₂ 91 % unter 4 l/min O₂. Rocuronium wurde vor 40 min nachdosiert. Was ist der nächste Schritt?',
    options: [
      'Quantitative Relaxometrie und bei TOF-Ratio unter 0,9 Sugammadex',
      'Naloxon 0,4 mg als Bolus',
      'Midazolam 2 mg zur Beruhigung',
      'Physostigmin 2 mg',
      'Furosemid 20 mg',
    ],
    answer: 0,
    explanation:
      'Schnelle, flache Atmung und unkoordinierte Bewegungen sprechen für eine Restrelaxierung; sie wird mit dem Relaxometer bestätigt und mit Sugammadex behandelt. Sedierung wäre gefährlich.',
  },
  {
    id: 'pacu-sba-2',
    type: 'sba',
    stem: 'Eine Patientin erhielt nach Hüftendoprothese wegen Atemdepression unter Morphin 80 µg Naloxon und ist wach. Was ist richtig?',
    options: [
      'Verlängerte Überwachung, weil die Atemdepression nach etwa 30–45 min zurückkehren kann',
      'Sofortige Verlegung auf die Normalstation',
      'Gabe von Flumazenil zur Sicherheit',
      'Pausierung jeder weiteren Analgesie für 24 h',
      'Gabe von Neostigmin',
    ],
    answer: 0,
    explanation: 'Naloxon wirkt kürzer als Morphin; nach Abklingen droht eine Remorphinisierung.',
  },
  {
    id: 'pacu-sba-3',
    type: 'sba',
    stem: 'Eine 32-jährige Nichtraucherin mit Reisekrankheit wird laparoskopisch operiert; postoperativ sind Opioide zu erwarten. Welche PONV-Strategie entspricht ihrem Risiko am besten?',
    options: [
      'TIVA mit Propofol und Kombination aus Dexamethason, 5-HT₃-Antagonist und einer weiteren Klasse',
      'Keine Prophylaxe, Therapie bei Bedarf',
      'Ondansetron allein',
      'Metoclopramid 10 mg allein',
      'Volatile Anästhesie mit Lachgas und Droperidol',
    ],
    answer: 0,
    explanation: 'Vier Apfel-Faktoren entsprechen einem Risiko von etwa 80 %; empfohlen sind Risikoreduktion und drei bis vier Maßnahmen.',
  },
  {
    id: 'pacu-sba-4',
    type: 'sba',
    stem: 'Ein 70-jähriger Patient ist nach Narkose mit Scopolamin-Prämedikation 45 min nach Ende der Operation somnolent, hat weite Pupillen, eine trockene, gerötete Haut und eine Herzfrequenz von 115/min. Blutzucker, Sättigung und pCO₂ sind normal. Welche Maßnahme ist am geeignetsten?',
    options: [
      'Physostigmin 0,04 mg/kg langsam i.v. mit anschließender Überwachung',
      'Neostigmin 2,5 mg mit Atropin',
      'Naloxon 0,4 mg',
      'Flumazenil 0,5 mg',
      'Haloperidol 5 mg',
    ],
    answer: 0,
    explanation:
      'Ein zentrales Zeichen und mehrere periphere anticholinerge Zeichen sprechen für ein ZAS; nur das liquorgängige Physostigmin wirkt.',
  },
  {
    id: 'pacu-sba-5',
    type: 'sba',
    stem: 'Nach Thyreoidektomie entwickelt eine Patientin im Aufwachraum zunehmenden Stridor und eine Schwellung am Hals. Was hat Vorrang?',
    options: [
      'Eröffnung der Wunde zur Entlastung des Hämatoms',
      'Inhalation von Adrenalin',
      'Gabe von Dexamethason und Abwarten',
      'Röntgenaufnahme des Halses',
      'Gabe von Furosemid',
    ],
    answer: 0,
    explanation: 'Ein Halshämatom komprimiert die Trachea; die sofortige Eröffnung der Wunde entlastet den Atemweg.',
  },
  {
    id: 'pacu-mtf-11',
    type: 'mtf',
    stem: 'Zur Opioidtitration im Aufwachraum:',
    items: [
      {
        text: 'Piritramid erreicht sein Wirkmaximum nach etwa 15 Minuten.',
        correct: true,
        explanation: 'Deshalb wird nach jedem Bolus abgewartet; Morphin braucht etwa 20 Minuten.',
      },
      {
        text: 'Eine Nachinjektion alle fünf Minuten beschleunigt den Wirkeintritt.',
        correct: false,
        explanation: 'Sie staffelt die Wirkung: Die Spitzen addieren sich, und der Patient wird später sediert.',
      },
      {
        text: 'Nichtopioide nach festem Schema sparen etwa ein Drittel des Opioidbedarfs.',
        correct: true,
        explanation: 'Metamizol, Paracetamol oder ein nichtsteroidales Antirheumatikum; nicht als Bedarfsmedikation.',
      },
      {
        text: 'Schmerz, der auf übliche Dosen nicht anspricht, erfordert zuerst eine höhere Dosis.',
        correct: false,
        explanation: 'Zuerst wird nach einer Ursache gesucht: volle Blase, Lagerung, Ischämie, Kompartmentsyndrom, chirurgische Komplikation.',
      },
      {
        text: 'Nach jedem Bolus werden Schmerzstärke, Atemfrequenz und Sedierungsgrad dokumentiert.',
        correct: true,
        explanation: 'Die Sedierung geht der Atemdepression voraus und ist das empfindlichere Zeichen.',
      },
    ],
  },
  {
    id: 'pacu-mtf-12',
    type: 'mtf',
    stem: 'Zur Antagonisierung einer neuromuskulären Blockade:',
    items: [
      {
        text: 'Eine sichere Erholung ist erst ab einem Vier-Fach-Quotienten von 0,9 anzunehmen.',
        correct: true,
        explanation: 'Darunter sind Schluckakt und Atemwegsschutz gestört, auch bei unauffälliger Klinik.',
      },
      {
        text: 'Neostigmin wirkt auch bei tiefer Blockade zuverlässig.',
        correct: false,
        explanation: 'Es braucht freie Rezeptoren und hat eine Wirkobergrenze; gegeben wird es ab zählbarer vierter Reizantwort.',
      },
      {
        text: 'Sugammadex hebt eine Blockade durch Atracurium nicht auf.',
        correct: true,
        explanation: 'Es bindet Steroidmuskelrelaxanzien, nicht Benzylisochinoline oder Succinylcholin.',
      },
      {
        text: 'Nach Sugammadex wirkt eine erneute Gabe von Rocuronium in üblicher Dosis unverändert.',
        correct: false,
        explanation: 'Für etwa 24 Stunden sind deutlich höhere Dosen nötig, oder es wird auf ein Benzylisochinolin ausgewichen.',
      },
      {
        text: 'Neostigmin wird mit einem Anticholinergikum kombiniert.',
        correct: true,
        explanation: 'Sonst drohen Bradykardie, Bronchokonstriktion und Speichelfluss.',
      },
    ],
  },
  {
    id: 'pacu-mtf-13',
    type: 'mtf',
    stem: 'Zum Aufwachraum bei Kindern:',
    items: [
      {
        text: 'Atemwegskomplikationen sind die häufigste Ursache kritischer Ereignisse.',
        correct: true,
        explanation: 'Laryngospasmus, Sekret, Blut, Atelektasen; erhöht nach Atemwegsinfekt und Adenotonsillektomie.',
      },
      {
        text: 'Beim Emergence Delirium nimmt das Kind die Bezugsperson wahr und lässt sich trösten.',
        correct: false,
        explanation: 'Gerade das Gegenteil unterscheidet es vom Schmerz: fehlender Blickkontakt, Untröstbarkeit.',
      },
      {
        text: 'Die PAED-Skala umfasst fünf Beobachtungen; ab 10 von 20 Punkten gilt ein Delir als wahrscheinlich.',
        correct: true,
        explanation: 'Blickkontakt, zielgerichtetes Handeln, Wahrnehmung der Umgebung, Unruhe, Untröstbarkeit.',
      },
      {
        text: 'Trinken ist eine Voraussetzung für die Entlassung nach einem ambulanten Eingriff.',
        correct: false,
        explanation: 'Erzwungenes Trinken erhöht die Erbrechensrate; es ist keine Voraussetzung mehr.',
      },
      {
        text: 'Ehemalige Frühgeborene werden bis etwa 60 Wochen postkonzeptionell stationär überwacht.',
        correct: true,
        explanation: 'Wegen des Apnoerisikos mindestens zwölf Stunden mit Pulsoxymetrie; keine ambulante Operation.',
      },
    ],
  },
  {
    id: 'pacu-sba-6',
    type: 'sba',
    stem: 'Eine Patientin gibt 20 min nach Ankunft im Aufwachraum starke Schmerzen an und hat bereits 6 mg Piritramid in zwei Boli erhalten, der letzte vor 4 min. Was ist der nächste Schritt?',
    options: [
      'Das Wirkmaximum abwarten und begleitend ein Nichtopioid geben',
      'Sofort weitere 5 mg Piritramid',
      'Naloxon vorbereiten und auf weitere Analgesie verzichten',
      'Auf orale Medikation umstellen',
      'Umgehende Verlegung auf die Station',
    ],
    answer: 0,
    explanation:
      'Piritramid wirkt erst nach etwa 15 min maximal. Weitere Boli vor diesem Zeitpunkt staffeln die Wirkung; ein Nichtopioid wirkt ergänzend.',
  },
  {
    id: 'pacu-sba-7',
    type: 'sba',
    stem: 'Ein Patient klagt nach Unterschenkelosteosynthese über zunehmende, auf 15 mg Piritramid kaum ansprechende Schmerzen; die Zehen schmerzen bei passiver Dehnung stark. Was ist zu tun?',
    options: [
      'Umgehend die Operateurin oder den Operateur hinzuziehen und den Verband öffnen',
      'Weitere 10 mg Piritramid',
      'Ketamin 0,5 mg/kg',
      'Regionalanästhesie zur Schmerzkontrolle anlegen',
      'Beruhigung und Verlegung auf die Station',
    ],
    answer: 0,
    explanation:
      'Unverhältnismäßiger, dehnungsabhängiger Schmerz ist ein Kompartmentsyndrom bis zum Beweis des Gegenteils. Eine Blockade würde das Leitsymptom verschleiern.',
  },
  {
    id: 'pacu-sba-8',
    type: 'sba',
    stem: 'Ein vierjähriges Kind ist 10 min nach einer Sevoflurannarkose für eine Leistenhernie unruhig, hat keinen Blickkontakt, nimmt die Mutter nicht wahr und ist untröstbar. SpO₂ 99 %, Blutzucker normal, Blase leer, Kaudalblock wirksam. Was ist am wahrscheinlichsten?',
    options: [
      'Emergence Delirium',
      'Unzureichende Analgesie',
      'Zentrales anticholinerges Syndrom',
      'Hypoxie',
      'Lokalanästhetikaintoxikation',
    ],
    answer: 0,
    explanation:
      'Fehlender Blickkontakt und Untröstbarkeit bei wirksamer Analgesie sprechen für das Delir nach Sevofluran. Therapie: Reizabschirmung, bei Bedarf Propofol 0,5–1 mg/kg.',
  },
]

export default questions
