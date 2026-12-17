import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'gerinnung-mtf-1',
    type: 'mtf',
    stem: 'Zur Wirkung und Steuerung der Heparine:',
    items: [
      {
        text: 'Heparin wirkt über die Aktivierung von Antithrombin.',
        correct: true,
        explanation: 'Heparin bindet an Antithrombin und beschleunigt dessen Hemmung von Thrombin und Faktor Xa um ein Vielfaches.',
      },
      {
        text: 'Unfraktioniertes Heparin hemmt Faktor IIa und Xa etwa gleich stark.',
        correct: true,
        explanation: 'Nur die langen Ketten bilden den Ternärkomplex mit Thrombin; deshalb hemmt UFH beide Faktoren gleich.',
      },
      {
        text: 'Niedermolekulares Heparin wird über die aPTT gesteuert.',
        correct: false,
        explanation: 'NMH benötigt meist kein Monitoring; wenn, dann über die Anti-Xa-Aktivität, da es die aPTT kaum verändert.',
      },
      {
        text: 'Fondaparinux hemmt ausschließlich Faktor Xa.',
        correct: true,
        explanation: 'Das kurze Pentasaccharid kann Thrombin nicht überbrücken und wirkt antithrombinvermittelt nur auf Xa.',
      },
      {
        text: 'Protamin antagonisiert niedermolekulares Heparin vollständig.',
        correct: false,
        explanation: 'Protamin neutralisiert NMH nur partiell (etwa 60 % der Anti-Xa-Wirkung) und Fondaparinux gar nicht.',
      },
    ],
  },
  {
    id: 'gerinnung-mtf-2',
    type: 'mtf',
    stem: 'Zu den direkten oralen Antikoagulanzien:',
    items: [
      {
        text: 'Dabigatran ist ein direkter Thrombinhemmer.',
        correct: true,
        explanation: 'Dabigatran bindet unmittelbar und reversibel an Faktor IIa (Thrombin).',
      },
      {
        text: 'Rivaroxaban, Apixaban und Edoxaban hemmen Faktor Xa.',
        correct: true,
        explanation: 'Die „-xabane" sind direkte Faktor-Xa-Hemmer.',
      },
      {
        text: 'Dabigatran wird überwiegend hepatisch eliminiert.',
        correct: false,
        explanation: 'Dabigatran wird zu etwa 80 % renal eliminiert und kumuliert bei Niereninsuffizienz am stärksten.',
      },
      {
        text: 'Idarucizumab hebt die Wirkung von Dabigatran spezifisch auf.',
        correct: true,
        explanation: 'Der monoklonale Antikörper bindet Dabigatran mit sofortiger Wirkung.',
      },
      {
        text: 'Die DOAK benötigen ein engmaschiges Routinemonitoring der Gerinnung.',
        correct: false,
        explanation: 'Ihre vorhersagbare Dosis-Wirkungs-Beziehung macht ein Routinemonitoring entbehrlich.',
      },
    ],
  },
  {
    id: 'gerinnung-mtf-3',
    type: 'mtf',
    stem: 'Zu den Vitamin-K-Antagonisten:',
    items: [
      {
        text: 'Sie hemmen die Vitamin-K-Epoxid-Reduktase (VKORC1).',
        correct: true,
        explanation: 'Dadurch fehlt reduziertes Vitamin K für die γ-Carboxylierung der Faktoren II, VII, IX und X.',
      },
      {
        text: 'Der frühe INR-Anstieg wird vor allem durch den Abfall von Faktor VII bestimmt.',
        correct: true,
        explanation: 'Faktor VII hat mit etwa sechs Stunden die kürzeste Halbwertszeit und fällt zuerst ab.',
      },
      {
        text: 'Die antithrombotische Wirkung tritt sofort mit dem INR-Anstieg ein.',
        correct: false,
        explanation: 'Sie folgt erst mit dem Abfall von Faktor II (Halbwertszeit etwa 60 Stunden) nach mehreren Tagen.',
      },
      {
        text: 'Der frühe Abfall von Protein C kann zu Beginn eine Hyperkoagulabilität auslösen.',
        correct: true,
        explanation: 'Deshalb wird bei hohem Thromboserisiko überlappend mit Heparin antikoaguliert (Bridging).',
      },
      {
        text: 'Im Blutungsnotfall wirkt Vitamin K schneller als PPSB.',
        correct: false,
        explanation: 'PPSB ersetzt die Faktoren sofort; Vitamin K stellt die Synthese erst nach Stunden wieder her.',
      },
    ],
  },
  {
    id: 'gerinnung-mtf-4',
    type: 'mtf',
    stem: 'Zu den Thrombozytenaggregationshemmern:',
    items: [
      {
        text: 'Acetylsalicylsäure hemmt die Cyclooxygenase-1 irreversibel.',
        correct: true,
        explanation: 'Die Acetylierung hält für die gesamte Lebensdauer des kernlosen Thrombozyten von 7 bis 10 Tagen an.',
      },
      {
        text: 'Clopidogrel ist ein reversibler P2Y₁₂-Hemmer.',
        correct: false,
        explanation: 'Clopidogrel ist ein Prodrug und bindet irreversibel; reversibel wirkt dagegen Ticagrelor.',
      },
      {
        text: 'Ticagrelor klingt schneller ab als Clopidogrel.',
        correct: true,
        explanation: 'Die reversible Bindung führt zu einer kürzeren Erholungszeit der Thrombozytenfunktion.',
      },
      {
        text: 'GP-IIb/IIIa-Antagonisten hemmen die Thromboxansynthese.',
        correct: false,
        explanation: 'Sie blockieren die finale Fibrinogen-vermittelte Quervernetzung; die Thromboxansynthese hemmt ASS.',
      },
      {
        text: 'Acetylsalicylsäure wird perioperativ häufig fortgeführt.',
        correct: true,
        explanation: 'In Monotherapie überwiegt oft der kardiovaskuläre Schutz gegenüber dem Blutungsrisiko.',
      },
    ],
  },
  {
    id: 'gerinnung-mtf-5',
    type: 'mtf',
    stem: 'Zu Fibrinolytika und Antifibrinolytika:',
    items: [
      {
        text: 'Fibrinolytika aktivieren Plasminogen zu Plasmin.',
        correct: true,
        explanation: 'Plasmin baut Fibrin zu Spaltprodukten (D-Dimere) ab und löst den Thrombus auf.',
      },
      {
        text: 'Die wichtigste Komplikation der Fibrinolyse ist die Blutung.',
        correct: true,
        explanation: 'Besonders gefürchtet ist die intrakranielle Blutung.',
      },
      {
        text: 'Tranexamsäure aktiviert die Fibrinolyse.',
        correct: false,
        explanation: 'Tranexamsäure wirkt antifibrinolytisch, indem sie die Lysin-Bindungsstelle des Plasminogens blockiert.',
      },
      {
        text: 'Tranexamsäure senkt den Blutverlust bei Trauma und großen Eingriffen.',
        correct: true,
        explanation: 'Sie reduziert nachweislich Blutverlust und Transfusionsbedarf.',
      },
      {
        text: 'Alteplase wirkt bevorzugt am freien, nicht fibringebundenen Plasminogen.',
        correct: false,
        explanation: 'rt-PA aktiviert bevorzugt das fibringebundene Plasminogen, was eine gewisse Fibrinspezifität bedingt.',
      },
    ],
  },
  {
    id: 'gerinnung-mtf-6',
    type: 'mtf',
    stem: 'Zum perioperativen Management und zur rückenmarknahen Anästhesie:',
    items: [
      {
        text: 'Bei hohem Thromboserisiko wird die Pause eines Vitamin-K-Antagonisten mit Heparin überbrückt.',
        correct: true,
        explanation: 'Das Bridging hält den Schutz aufrecht, bis der INR wieder im Zielbereich liegt.',
      },
      {
        text: 'Direkte orale Antikoagulanzien benötigen in der Regel ein Bridging.',
        correct: false,
        explanation: 'Dank ihres raschen Wirkeintritts werden sie nur rechtzeitig pausiert und wieder angesetzt.',
      },
      {
        text: 'Ein spinales oder epidurales Hämatom kann eine bleibende Querschnittlähmung verursachen.',
        correct: true,
        explanation: 'Deshalb gelten strenge Karenzzeiten vor Punktion und Katheterentfernung.',
      },
      {
        text: 'Acetylsalicylsäure in Monotherapie ist eine Kontraindikation gegen eine rückenmarknahe Anästhesie.',
        correct: false,
        explanation: 'ASS allein stellt keine Kontraindikation dar; Kombinationen und P2Y₁₂-Hemmer hingegen schon.',
      },
      {
        text: 'Die Karenzzeiten verlängern sich bei eingeschränkter Nierenfunktion.',
        correct: true,
        explanation: 'Da viele Antikoagulanzien renal eliminiert werden, steigt bei Niereninsuffizienz die Kumulationsgefahr.',
      },
    ],
  },
  {
    id: 'gerinnung-sba-1',
    type: 'sba',
    stem: 'Warum hemmt unfraktioniertes Heparin Thrombin stärker als niedermolekulares Heparin?',
    options: [
      'Es bindet mit höherer Affinität an Faktor Xa.',
      'Nur seine langen Ketten können Antithrombin und Thrombin gleichzeitig umschließen.',
      'Es aktiviert zusätzlich Protein C.',
      'Es wird langsamer renal eliminiert.',
      'Es bindet direkt an Thrombin ohne Antithrombin.',
    ],
    answer: 1,
    explanation:
      'Die Hemmung von Thrombin (IIa) erfordert einen Ternärkomplex, in dem das Heparinmolekül Antithrombin und Thrombin gemeinsam bindet. Nur die langen Ketten des unfraktionierten Heparins sind dafür ausreichend; die kurzen niedermolekularen Heparine erreichen überwiegend nur die Hemmung von Faktor Xa.',
  },
  {
    id: 'gerinnung-sba-2',
    type: 'sba',
    stem: 'Ein Patient mit mechanischer Herzklappe soll von Phenprocoumon auf einen Eingriff vorbereitet werden. Warum ist ein Bridging mit Heparin sinnvoll?',
    options: [
      'Weil Phenprocoumon die Thrombozytenfunktion hemmt.',
      'Weil der INR erst nach Tagen abfällt und in dieser Zeit kein Schutz besteht.',
      'Weil Heparin die VKORC1 reaktiviert.',
      'Weil Protamin sonst nicht wirkt.',
      'Weil Faktor VII die längste Halbwertszeit besitzt.',
    ],
    answer: 1,
    explanation:
      'Nach Absetzen des Vitamin-K-Antagonisten normalisiert sich der INR erst über Tage, da die Faktoren neu synthetisiert werden müssen. In dieser Phase besteht bei hohem Thromboserisiko kein ausreichender Schutz; ein rasch wirksames Heparin überbrückt die Lücke, bis vor dem Eingriff ein sicherer INR erreicht ist und postoperativ der VKA wieder aufgebaut wird.',
  },
  {
    id: 'gerinnung-sba-3',
    type: 'sba',
    stem: 'Welches Vorgehen ist bei lebensbedrohlicher Blutung unter Dabigatran korrekt?',
    options: [
      'Gabe von Protamin',
      'Gabe von Andexanet alfa',
      'Gabe von Idarucizumab',
      'Gabe von Vitamin K',
      'Gabe von Tranexamsäure als alleinige Maßnahme',
    ],
    answer: 2,
    explanation:
      'Idarucizumab ist der spezifische Antikörper gegen den direkten Thrombinhemmer Dabigatran und hebt dessen Wirkung sofort auf. Andexanet alfa wirkt dagegen gegen die Faktor-Xa-Hemmer, Protamin gegen Heparin und Vitamin K gegen Vitamin-K-Antagonisten. Tranexamsäure kann ergänzend eingesetzt werden, ersetzt aber nicht das spezifische Antidot.',
  },
  {
    id: 'gerinnung-mtf-7',
    type: 'mtf',
    stem: 'Zur heparininduzierten Thrombozytopenie:',
    items: [
      { text: 'Die Antikörper richten sich gegen den Komplex aus Plättchenfaktor 4 und Heparin.', correct: true, explanation: 'Die IgG-Antikörper aktivieren über Fcγ-Rezeptoren Thrombozyten und lösen eine Thrombinbildung aus.' },
      { text: 'Die Hauptgefahr ist die Blutung durch die Thrombozytopenie.', correct: false, explanation: 'Der Nadir liegt meist über 20/nl; gefährlich sind venöse und arterielle Thrombosen.' },
      { text: 'Bei Heparinexposition in den letzten 30 Tagen kann die HIT innerhalb von 24 h auftreten.', correct: true, explanation: 'Noch zirkulierende Antikörper reagieren sofort; sonst beginnt die HIT an Tag 5–10.' },
      { text: 'Ein niedriger 4T-Score schließt eine HIT mit hoher Sicherheit aus.', correct: true, explanation: 'Der negative prädiktive Wert liegt über 99 %; eine Labortestung ist dann nicht nötig.' },
      { text: 'Bei gesicherter HIT wird sofort mit Phenprocoumon antikoaguliert.', correct: false, explanation: 'Vitamin-K-Antagonisten werden erst nach Erholung der Thrombozyten über 150/nl begonnen, sonst droht eine venöse Gliedmaßengangrän.' },
    ],
  },
  {
    id: 'gerinnung-mtf-8',
    type: 'mtf',
    stem: 'Zur präoperativen Pause der direkten oralen Antikoagulanzien:',
    items: [
      { text: 'Apixaban wird bei normaler Nierenfunktion vor einem Eingriff mit hohem Blutungsrisiko 48 h vorher pausiert.', correct: true, explanation: 'Nach EHRA 2021 genügen 24 h bei niedrigem und 48 h bei hohem Blutungsrisiko.' },
      { text: 'Dabigatran benötigt bei einer Kreatinin-Clearance von 40 ml/min eine längere Pause als Apixaban.', correct: true, explanation: 'Dabigatran wird zu etwa 80 % renal eliminiert; bei 30–49 ml/min sind es bis zu 96 h vor Eingriffen mit hohem Blutungsrisiko.' },
      { text: 'Während der DOAK-Pause wird routinemäßig mit niedermolekularem Heparin überbrückt.', correct: false, explanation: 'Wegen der kurzen Halbwertszeit ist kein Bridging nötig; es erhöht nur das Blutungsrisiko.' },
      { text: 'Eine normale aPTT schließt eine relevante Rivaroxabanwirkung aus.', correct: false, explanation: 'Globale Tests sind für Xa-Hemmer unzuverlässig; gemessen wird die kalibrierte Anti-Xa-Aktivität.' },
      { text: 'Dabigatran ist dialysierbar.', correct: true, explanation: 'Es hat eine geringe Proteinbindung; die Xa-Hemmer dagegen nicht.' },
    ],
  },
  {
    id: 'gerinnung-mtf-9',
    type: 'mtf',
    stem: 'Zu koronaren Stents und Thrombozytenhemmung:',
    items: [
      { text: 'Nach elektiver Stentimplantation werden elektive Eingriffe frühestens nach sechs Monaten durchgeführt.', correct: true, explanation: 'Nach akutem Koronarsyndrom nach zwölf Monaten, zeitkritische Eingriffe frühestens nach einem Monat (ESC 2022).' },
      { text: 'Acetylsalicylsäure wird bei Stentträgern perioperativ in der Regel fortgeführt.', correct: true, explanation: 'Nur bei sehr hohem Blutungsrisiko, etwa in der Neurochirurgie, wird sie pausiert.' },
      { text: 'Clopidogrel wird über CYP2C19 aktiviert.', correct: true, explanation: 'Funktionsverlustallele und Omeprazol vermindern die Wirkung.' },
      { text: 'Thrombozytenkonzentrate heben die Ticagrelorwirkung in den ersten 24 h zuverlässig auf.', correct: false, explanation: 'Der frei zirkulierende Wirkstoff hemmt auch die transfundierten Thrombozyten.' },
      { text: 'Prasugrel wird 3 Tage vor Eingriffen mit hohem Blutungsrisiko abgesetzt.', correct: false, explanation: 'Prasugrel wird 7 Tage, Clopidogrel 5 und Ticagrelor 3–5 Tage vorher pausiert.' },
    ],
  },
  {
    id: 'gerinnung-sba-4',
    type: 'sba',
    stem: 'Am 7. postoperativen Tag nach Hüftendoprothese unter unfraktioniertem Heparin fallen die Thrombozyten von 260 auf 90/nl, am Unterschenkel zeigt sich eine neue Thrombose. Was ist zu tun?',
    options: [
      'Heparin fortführen, Thrombozyten in 24 h kontrollieren',
      'Auf Enoxaparin umstellen',
      'Heparin stoppen und Argatroban therapeutisch beginnen',
      'Thrombozytenkonzentrat transfundieren',
      'Phenprocoumon beginnen und Heparin nach 5 Tagen absetzen',
    ],
    answer: 2,
    explanation:
      'Abfall über 50 % mit Nadir über 20/nl (2), Tag 5–10 (2), neue Thrombose (2) und keine andere Ursache ergeben einen hohen 4T-Score. Heparin wird in jeder Form gestoppt, auch niedermolekulares wegen Kreuzreaktivität, und heparinfrei therapeutisch antikoaguliert. Thrombozytenkonzentrate verstärken die Thrombosen, Vitamin-K-Antagonisten sind in der Akutphase kontraindiziert.',
  },
  {
    id: 'gerinnung-sba-5',
    type: 'sba',
    stem: 'Ein Patient nimmt Apixaban wegen Vorhofflimmerns, die Kreatinin-Clearance beträgt 70 ml/min. Für eine Knieendoprothese ist eine Spinalanästhesie geplant. Wann sollte die letzte Einnahme erfolgen?',
    options: ['12 h vorher', '24 h vorher', '48 h vorher', '72 h vorher', '7 Tage vorher'],
    answer: 3,
    explanation:
      'Für rückenmarknahe Verfahren empfehlen ESAIC und ESRA 2022 bei therapeutischer Dosis der Xa-Hemmer eine Pause von 72 h. Für den Eingriff allein mit hohem Blutungsrisiko würden 48 h genügen. Ein Bridging ist nicht nötig.',
  },
  {
    id: 'gerinnung-sba-6',
    type: 'sba',
    stem: 'Welcher Patient unter Phenprocoumon benötigt vor einer elektiven Kolonresektion ein Bridging mit therapeutischem Heparin?',
    options: [
      'Vorhofflimmern, CHA₂DS₂-VASc 2',
      'Biologische Aortenklappe seit 5 Jahren',
      'Mechanische Mitralklappe',
      'Lungenembolie vor 2 Jahren',
      'Tiefe Beinvenenthrombose vor 18 Monaten',
    ],
    answer: 2,
    explanation:
      'Ein Bridging ist nur bei hohem Thromboserisiko sinnvoll: mechanische Mitralklappe, Schlaganfall oder venöse Thromboembolie in den letzten drei Monaten, schwere Thrombophilie. Bei Vorhofflimmern mit niedrigem Score und länger zurückliegender Thromboembolie erhöht es nach der BRIDGE-Studie nur die Blutungen.',
  },
]

export default questions
