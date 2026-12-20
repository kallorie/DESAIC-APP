import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'ob-mtf-1',
    type: 'mtf',
    stem: 'Zur Plazentapassage von Anästhetika:',
    items: [
      {
        text: 'Muskelrelaxanzien passieren die Plazenta kaum.',
        correct: true,
        explanation: 'Als stark polare quartäre Ammoniumverbindungen erreichen sie keine relevanten fetalen Spiegel.',
      },
      {
        text: 'Lipophile, nichtionisierte Substanzen mit kleinem Molekulargewicht treten bevorzugt über.',
        correct: true,
        explanation: 'Der Übertritt folgt der einfachen Diffusion.',
      },
      {
        text: 'Pethidin hat unter den systemischen Opioiden eine besonders niedrige F/M-Ratio.',
        correct: false,
        explanation: 'Es hat mit etwa 1,0 die höchste; dazu kommt der lang wirksame Metabolit Norpethidin.',
      },
      {
        text: 'Bei fetaler Azidose reichern sich Lokalanästhetika im Feten an.',
        correct: true,
        explanation: 'Ionenfalle: Der ionisierte Anteil kann nicht zurückdiffundieren.',
      },
      {
        text: 'Eine Narkose in der Schwangerschaft ist eine Indikation zum Schwangerschaftsabbruch.',
        correct: false,
        explanation: 'Die gebräuchlichen Anästhetika gelten als nicht teratogen.',
      },
    ],
  },
  {
    id: 'ob-mtf-2',
    type: 'mtf',
    stem: 'Zum Geburtsschmerz und seiner Behandlung:',
    items: [
      {
        text: 'Der Schmerz der Eröffnungsphase erreicht das Rückenmark über Th10–L1.',
        correct: true,
        explanation: 'Viszeral über marklose C-Fasern.',
      },
      {
        text: 'Der Schmerz der Austreibungsphase wird über den N. pudendus (S2–S4) geleitet.',
        correct: true,
        explanation: 'Somatisch über Aδ-Fasern.',
      },
      {
        text: 'Eine Periduralanalgesie wird erst ab einer Muttermundweite von 5 cm angelegt.',
        correct: false,
        explanation: 'Sie wird auf Wunsch unabhängig von der Muttermundweite angelegt.',
      },
      {
        text: 'Die Periduralanalgesie erhöht die Sectiorate.',
        correct: false,
        explanation: 'Weder Sectiorate noch instrumentelle Entbindungen nehmen relevant zu.',
      },
      {
        text: 'Programmierte intermittierende Boli verbessern die Ausbreitung gegenüber kontinuierlicher Infusion.',
        correct: true,
        explanation: 'Der höhere Injektionsdruck verteilt das Lokalanästhetikum besser.',
      },
    ],
  },
  {
    id: 'ob-mtf-3',
    type: 'mtf',
    stem: 'Zur Spinalanästhesie für die Sectio caesarea:',
    items: [
      {
        text: 'Für die Operation ist eine sensible Blockade bis Th4 erforderlich.',
        correct: true,
        explanation: 'Peritoneum und Eingeweide reichen weit nach kranial.',
      },
      {
        text: 'Niedrige Bupivacaindosen mit Sufentanil senken die Hypotonierate.',
        correct: true,
        explanation: 'Und verkürzen die motorische Blockade.',
      },
      {
        text: 'Spinales Morphin 100–150 µg verbessert die postoperative Analgesie.',
        correct: true,
        explanation: 'Die Wirkung hält bis zu 18 h an.',
      },
      {
        text: 'Eine Vorabinfusion vor der Punktion ist wirksamer als die Kohydratation.',
        correct: false,
        explanation: 'Die schnelle Gabe während der Punktion ist überlegen.',
      },
      {
        text: 'Juckreiz nach spinalen Opioiden wird wirksam mit Antihistaminika behandelt.',
        correct: false,
        explanation: 'Er ist nicht histaminvermittelt; Ondansetron oder Naloxon helfen.',
      },
    ],
  },
  {
    id: 'ob-mtf-4',
    type: 'mtf',
    stem: 'Zur Hypotonie nach Spinalanästhesie zur Sectio:',
    items: [
      {
        text: 'Als behandlungsbedürftig gilt ein Abfall des systolischen Drucks um mehr als 20 % oder unter 100 mmHg.',
        correct: true,
        explanation: 'So die gebräuchliche Definition.',
      },
      {
        text: 'Phenylephrin ist Vasopressor der Wahl.',
        correct: true,
        explanation: 'Ephedrin ist mit fetaler Azidose verbunden.',
      },
      {
        text: 'Phenylephrin kann eine Reflexbradykardie auslösen.',
        correct: true,
        explanation: 'Durch den Anstieg des systemischen Widerstands.',
      },
      {
        text: 'Der internationale Konsensus rät von einer prophylaktischen Vasopressorinfusion ab.',
        correct: false,
        explanation: 'Er empfiehlt eine prophylaktische Phenylephrin-Infusion mit dem Ziel von mindestens 90 % des Ausgangswerts.',
      },
      {
        text: 'Die Rückenlage ohne Linksneigung verstärkt den Druckabfall.',
        correct: true,
        explanation: 'Durch aortokavale Kompression.',
      },
    ],
  },
  {
    id: 'ob-mtf-5',
    type: 'mtf',
    stem: 'Zur Allgemeinanästhesie zur Sectio:',
    items: [
      {
        text: 'Die Schwangere gilt ab etwa der 20. Woche als aspirationsgefährdet.',
        correct: true,
        explanation: 'Die Einleitung erfolgt als RSI.',
      },
      {
        text: 'Natriumcitrat wird unmittelbar vor der Einleitung gegeben, wenn H₂-Blocker zeitlich nicht mehr wirken.',
        correct: true,
        explanation: '30 ml per os.',
      },
      {
        text: 'Die Einleitung beginnt vor dem sterilen Abwaschen, um Zeit zu sparen.',
        correct: false,
        explanation: 'Sie beginnt erst, wenn das Team schnittbereit ist, um die Exposition des Kindes zu verkürzen.',
      },
      {
        text: 'Volatile Anästhetika werden zur Vermeidung von Awareness mit etwa 1 MAC gegeben.',
        correct: true,
        explanation: 'Eine relevante Uterusrelaxation tritt erst darüber auf.',
      },
      {
        text: 'Nach fehlgeschlagener Intubation sind wiederholte Intubationsversuche das Mittel der Wahl.',
        correct: false,
        explanation: 'Oxygenierung über Maske oder supraglottischen Atemweg hat Vorrang.',
      },
    ],
  },
  {
    id: 'ob-mtf-6',
    type: 'mtf',
    stem: 'Zu Präeklampsie und HELLP-Syndrom:',
    items: [
      {
        text: 'Ödeme gehören nicht mehr zur Definition der Präeklampsie.',
        correct: true,
        explanation: 'Sie sind auch bei gesunden Schwangeren häufig.',
      },
      {
        text: 'Die Patientinnen sind trotz Ödemen häufig intravasal hypovoläm.',
        correct: true,
        explanation: 'Eine aggressive Volumengabe fördert dennoch das Lungenödem.',
      },
      {
        text: 'Ketamin eignet sich zur Einleitung bei schwerer Präeklampsie.',
        correct: false,
        explanation: 'Es ist wegen des Blutdruckanstiegs kontraindiziert.',
      },
      {
        text: 'Magnesium verlängert die Wirkung nichtdepolarisierender Muskelrelaxanzien.',
        correct: true,
        explanation: 'Daher Relaxometrie und vorsichtige Dosierung.',
      },
      {
        text: 'Ein HELLP-Syndrom kann sich noch bis 48 h nach der Geburt entwickeln.',
        correct: true,
        explanation: 'Etwa 70 % treten vor der Geburt auf.',
      },
    ],
  },
  {
    id: 'ob-mtf-7',
    type: 'mtf',
    stem: 'Zur postpartalen Hämorrhagie:',
    items: [
      {
        text: 'Die häufigste Ursache ist die Uterusatonie.',
        correct: true,
        explanation: 'Tonus ist das erste der vier T.',
      },
      {
        text: 'Oxytocin wird zur Wirkungsbeschleunigung als schneller Bolus gegeben.',
        correct: false,
        explanation: 'Der Bolus verursacht Hypotonie, Tachykardie und Myokardischämie.',
      },
      {
        text: 'Sulproston hat eine Höchstdosis von 500 µg/h.',
        correct: true,
        explanation: 'Und höchstens 1500 µg pro Tag.',
      },
      {
        text: 'Ein Fibrinogen von 2 g/l ist am Termin ein normaler Wert.',
        correct: false,
        explanation: 'Fibrinogen ist in der Schwangerschaft erhöht; 2 g/l ist bei Blutung bereits kritisch niedrig.',
      },
      {
        text: 'Tranexamsäure gehört früh in die Therapie.',
        correct: true,
        explanation: 'Übliche Dosis 1 g.',
      },
    ],
  },
  {
    id: 'ob-sba-1',
    type: 'sba',
    stem: 'Eine Gebärende erhält nach Spinalanästhesie zur Sectio Phenylephrin. Der Blutdruck liegt bei 115/70 mmHg (Ausgangswert 120/75), die Herzfrequenz fällt auf 48/min. Welche Maßnahme ist am sinnvollsten?',
    options: [
      'Phenylephrin-Infusion reduzieren',
      'Ephedrin 30 mg als Bolus',
      'Adrenalin 100 µg',
      'Sofortige Allgemeinanästhesie',
      'Volumenbolus 2 l Kristalloid',
    ],
    answer: 0,
    explanation:
      'Die Bradykardie ist eine Reflexantwort auf den erhöhten systemischen Widerstand bei normalem Druck. Die Phenylephrin-Infusion wird reduziert; ein Anticholinergikum ist erst bei begleitender Hypotonie indiziert.',
  },
  {
    id: 'ob-sba-2',
    type: 'sba',
    stem: 'Eine Patientin mit schwerer Präeklampsie unter Magnesiumtherapie hat erloschene Patellarsehnenreflexe und eine Atemfrequenz von 8/min. Was ist neben dem Stopp der Zufuhr zu tun?',
    options: ['Calciumgluconat i.v.', 'Naloxon i.v.', 'Furosemid i.v.', 'Neostigmin i.v.', 'Magnesiumdosis halbieren'],
    answer: 0,
    explanation: 'Calcium antagonisiert die Magnesiumwirkung an der Membran; dazu Atemunterstützung und Spiegelkontrolle.',
  },
  {
    id: 'ob-sba-3',
    type: 'sba',
    stem: 'Drei Tage nach Periduralanalgesie mit akzidenteller Duraperforation hat eine Wöchnerin einen im Stehen zunehmenden Kopfschmerz, der trotz Analgetika und Koffein seit 48 h anhält. Welche Maßnahme ist angezeigt?',
    options: [
      'Periduraler Blutpatch',
      'Strenge Bettruhe für eine Woche',
      'Intrathekaler Katheter',
      'Lumbalpunktion zur Druckmessung',
      'Abwarten ohne Therapie',
    ],
    answer: 0,
    explanation: 'Nach Versagen der konservativen Therapie wird ein periduraler Blutpatch mit 15–25 ml Eigenblut angelegt.',
  },
  {
    id: 'ob-mtf-ctg',
    type: 'mtf',
    stem: 'Zur Beurteilung des Kardiotokogramms:',
    items: [
      {
        text: 'Eine Basisfrequenz von 145/min ist normal.',
        correct: true,
        explanation: 'Der Normbereich liegt zwischen 110 und 160 Schlägen je Minute.',
      },
      {
        text: 'Frühe Dezelerationen sprechen für eine uteroplazentare Minderversorgung.',
        correct: false,
        explanation: 'Sie verlaufen spiegelbildlich zur Wehe, beruhen auf der Kopfkompression und sind harmlos; gefährlich sind späte Dezelerationen.',
      },
      {
        text: 'Eine fehlende Variabilität kann auch durch Opioide oder Magnesium bedingt sein.',
        correct: true,
        explanation: 'Ebenso durch den Schlaf des Kindes für bis zu 40 Minuten; die Azidose ist die gefährliche Ursache.',
      },
      {
        text: 'Ein pH-Wert aus der kindlichen Kopfhaut unter 7,20 erlaubt das Abwarten.',
        correct: false,
        explanation: 'Unter 7,20 besteht die Indikation zur raschen Entbindung; 7,20 bis 7,25 wird nach 30 Minuten kontrolliert.',
      },
      {
        text: 'Ein auffälliges Kardiotokogramm nach Spinalanästhesie beruht häufig auf einer mütterlichen Hypotonie.',
        correct: true,
        explanation: 'Sie ist die häufigste behebbare Ursache und wird sofort mit einem Vasopressor behandelt.',
      },
    ],
  },
  {
    id: 'ob-sba-intrauterin',
    type: 'sba',
    stem: 'Fünf Minuten nach Spinalanästhesie zur Sectio treten späte Dezelerationen auf, der systolische Druck beträgt 85 mmHg. Was tun Sie zuerst?',
    options: [
      'Sauerstoff über eine Maske mit Reservoir geben.',
      'Den Blutdruck mit einem Vasopressor anheben und den Uterus nach links verlagern.',
      'Sofort in Allgemeinanästhesie umsteigen.',
      'Eine Mikroblutuntersuchung veranlassen.',
      'Die Oxytocininfusion erhöhen.',
    ],
    answer: 1,
    explanation:
      'Die Hypotonie nach Spinalanästhesie ist die häufigste und am schnellsten behebbare Ursache. Sauerstoff hat ohne mütterliche Hypoxämie keinen belegten Nutzen, eine Mikroblutuntersuchung ist hier nicht möglich, und Oxytocin würde die Lage verschlechtern.',
  },
  {
    id: 'ob-mtf-tokolyse',
    type: 'mtf',
    stem: 'Zu Tokolyse, Lungenreife und Neuroprotektion:',
    items: [
      {
        text: 'Atosiban ist bei kardial kranker Mutter das Mittel der Wahl.',
        correct: true,
        explanation: 'Als Oxytocinrezeptor-Antagonist ist es kaum kreislaufwirksam.',
      },
      {
        text: 'Unter β₂-Mimetika droht ein Lungenödem, besonders mit Kortikosteroiden und viel Volumen.',
        correct: true,
        explanation: 'Deshalb sind sie heute Reservemittel und die Infusionstherapie wird zurückhaltend geführt.',
      },
      {
        text: 'Magnesium zur Neuroprotektion wird bis zur 37. Woche gegeben.',
        correct: false,
        explanation: 'Der Nutzen ist für die Geburt vor der 32. Woche belegt.',
      },
      {
        text: 'Magnesium verlängert die Wirkung nichtdepolarisierender Relaxanzien.',
        correct: true,
        explanation: 'Die Dosis wird reduziert und die Relaxometrie ist Pflicht; Succinylcholin bleibt weitgehend unbeeinflusst.',
      },
      {
        text: 'Die Tokolyse verlängert die Schwangerschaft um mehrere Wochen.',
        correct: false,
        explanation: 'Sie gewinnt Tage; der Nutzen liegt in Lungenreife, Transport und Neuroprotektion.',
      },
    ],
  },
  {
    id: 'ob-sba-nitro',
    type: 'sba',
    stem: 'Bei Beckenendlage ist der kindliche Kopf eingeklemmt, der Uterus kontrahiert kräftig. Welche Maßnahme erschlafft ihn am schnellsten?',
    options: [
      'Atosiban als Bolus intravenös.',
      'Nitroglycerin 50 bis 100 µg intravenös.',
      'Nifedipin 20 mg oral.',
      'Magnesiumsulfat 4 g über 20 Minuten.',
      'Indometacin rektal.',
    ],
    answer: 1,
    explanation:
      'Nitroglycerin wirkt innerhalb etwa einer Minute und nur wenige Minuten lang. Auf den Blutdruckabfall muss man vorbereitet sein, und anschließend droht eine Atonie, weshalb Oxytocin bereitliegt.',
  },
]

export default questions
