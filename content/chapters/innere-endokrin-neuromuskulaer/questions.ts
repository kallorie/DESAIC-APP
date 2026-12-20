import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'ie-mtf-myasthenie',
    type: 'mtf',
    stem: 'Zur Anästhesie bei Myasthenia gravis:',
    items: [
      { text: 'Die Empfindlichkeit gegenüber Rocuronium ist erhöht.', correct: true, explanation: 'Der Sicherheitsfaktor der Übertragung ist aufgebraucht.' },
      { text: 'Die Empfindlichkeit gegenüber Succinylcholin ist erhöht.', correct: false, explanation: 'Es besteht eine relative Resistenz.' },
      { text: 'Pyridostigmin wird perioperativ fortgeführt.', correct: true, explanation: 'Absetzen kann eine Krise auslösen.' },
      { text: 'Aminoglykoside können die Schwäche verstärken.', correct: true, explanation: 'Sie hemmen die präsynaptische Freisetzung.' },
      { text: 'Sugammadex wirkt bei Myasthenie nicht.', correct: false, explanation: 'Es kapselt Rocuronium unabhängig von der Cholinesterase ab.' },
    ],
  },
  {
    id: 'ie-mtf-krise',
    type: 'mtf',
    stem: 'Unterscheidung myasthene und cholinerge Krise:',
    items: [
      { text: 'Hypersalivation und Bradykardie sprechen für eine cholinerge Krise.', correct: true, explanation: 'Muskarinerge Zeichen der Überdosierung.' },
      { text: 'Beide können zur Ateminsuffizienz führen.', correct: true, explanation: 'Nikotinerge Schwäche in beiden Fällen.' },
      { text: 'Eine myasthene Krise wird mit Immunglobulinen oder Plasmapherese behandelt.', correct: true, explanation: 'Dazu Atemunterstützung.' },
      { text: 'Miosis spricht für die myasthene Krise.', correct: false, explanation: 'Miosis ist ein muskarinerges Zeichen der cholinergen Krise.' },
      { text: 'Infekte sind häufige Auslöser einer myasthenen Krise.', correct: true, explanation: 'Neben Operation und Medikamenten.' },
    ],
  },
  {
    id: 'ie-mtf-lems',
    type: 'mtf',
    stem: 'Zum Lambert-Eaton-Syndrom:',
    items: [
      { text: 'Antikörper richten sich gegen präsynaptische Calciumkanäle.', correct: true, explanation: 'Spannungsabhängige Calciumkanäle vom P/Q-Typ.' },
      { text: 'Es ist häufig mit einem kleinzelligen Bronchialkarzinom verbunden.', correct: true, explanation: 'Paraneoplastisch.' },
      { text: 'Die Kraft nimmt bei wiederholter Anstrengung kurzzeitig zu.', correct: true, explanation: 'Calcium kumuliert in der Endigung.' },
      { text: 'Die Patienten sind resistent gegen Succinylcholin.', correct: false, explanation: 'Sie sind gegen beide Relaxansklassen empfindlich.' },
      { text: 'Cholinesterasehemmer wirken stark.', correct: false, explanation: 'Sie wirken schwach; 3,4-Diaminopyridin steigert die Freisetzung.' },
    ],
  },
  {
    id: 'ie-mtf-sux',
    type: 'mtf',
    stem: 'Succinylcholin kann eine lebensbedrohliche Hyperkaliämie auslösen bei:',
    items: [
      { text: 'Verbrennung vor 5 Tagen', correct: true, explanation: 'Ab etwa 24 h nach der Verbrennung.' },
      { text: 'Querschnittlähmung vor 3 Wochen', correct: true, explanation: 'Hochregulation extrajunktionaler Rezeptoren.' },
      { text: 'Myasthenia gravis', correct: false, explanation: 'Dort ist die Rezeptorzahl vermindert, nicht vermehrt.' },
      { text: 'Muskeldystrophie Duchenne', correct: true, explanation: 'Rhabdomyolyse mit Hyperkaliämie.' },
      { text: 'Polytrauma vor 6 h', correct: false, explanation: 'In den ersten 24 h noch nicht; danach ja.' },
    ],
  },
  {
    id: 'ie-mtf-dystrophie',
    type: 'mtf',
    stem: 'Zu Muskeldystrophien und Myotonien:',
    items: [
      { text: 'Bei myotoner Dystrophie kann Neostigmin eine Myotonie auslösen.', correct: true, explanation: 'Ebenso Succinylcholin, Kälte und Kältezittern.' },
      { text: 'Eine Myotonie lässt sich durch nichtdepolarisierende Relaxanzien lösen.', correct: false, explanation: 'Sie entsteht in der Muskelfaser selbst.' },
      { text: 'Die myotone Dystrophie geht mit Herzleitungsstörungen einher.', correct: true, explanation: 'Bis zum plötzlichen Herztod.' },
      { text: 'Die Central-Core-Erkrankung ist mit maligner Hyperthermie assoziiert.', correct: true, explanation: 'RYR1-Mutationen.' },
      { text: 'Duchenne-Patienten haben ein erhöhtes Risiko für MH im engeren Sinn.', correct: false, explanation: 'Sie haben ein Rhabdomyolyserisiko mit anderem Mechanismus.' },
    ],
  },
  {
    id: 'ie-mtf-ms',
    type: 'mtf',
    stem: 'Zu neurologischen Erkrankungen:',
    items: [
      { text: 'Hyperthermie kann Symptome der Multiplen Sklerose verschlechtern.', correct: true, explanation: 'Leitungsblock in demyelinisierten Fasern.' },
      { text: 'Epiduralanästhesie ist bei Multipler Sklerose kontraindiziert.', correct: false, explanation: 'Sie gilt als sicher.' },
      { text: 'Bei ALS ist Succinylcholin kontraindiziert.', correct: true, explanation: 'Denervierung mit Hyperkaliämierisiko.' },
      { text: 'Autonome Dysreflexie tritt bei Querschnitt oberhalb Th6 auf.', correct: true, explanation: 'Reize unterhalb der Läsion lösen massive Hypertonie aus.' },
      { text: 'Bei autonomer Neuropathie ist die Herzfrequenzvariabilität erhöht.', correct: false, explanation: 'Sie ist vermindert.' },
    ],
  },
  {
    id: 'ie-mtf-diabetes',
    type: 'mtf',
    stem: 'Zum perioperativen Diabetesmanagement:',
    items: [
      { text: 'Beim Typ-1-Diabetes wird das Basalinsulin auch bei Nüchternheit fortgeführt.', correct: true, explanation: 'Sonst droht eine Ketoazidose.' },
      { text: 'SGLT2-Hemmer werden in der Regel 3 Tage vor dem Eingriff pausiert.', correct: true, explanation: 'Ertugliflozin 4 Tage.' },
      { text: 'Die euglykäme Ketoazidose ist an hohen Blutzuckerwerten zu erkennen.', correct: false, explanation: 'Der Blutzucker ist normal oder nur leicht erhöht.' },
      { text: 'GLP-1-Rezeptoragonisten können trotz Nüchternheit zu Restmageninhalt führen.', correct: true, explanation: 'Durch verzögerte Magenentleerung.' },
      { text: 'Ein Zielwert von 4–6 mmol/l wird perioperativ angestrebt.', correct: false, explanation: 'Etwa 6–10 mmol/l; strengere Ziele erhöhen Hypoglykämien.' },
    ],
  },
  {
    id: 'ie-mtf-schilddruese',
    type: 'mtf',
    stem: 'Zu Eingriffen an der Schilddrüse:',
    items: [
      { text: 'Eine retrosternale Struma kann nach Relaxierung zum Atemwegskollaps führen.', correct: true, explanation: 'Daher Erhalt der Spontanatmung erwägen.' },
      { text: 'Für das Recurrens-Neuromonitoring wird nach Intubation auf Relaxanzien verzichtet.', correct: true, explanation: 'Oder mit Sugammadex antagonisiert.' },
      { text: 'Eine postoperative Hypokalzämie tritt typischerweise in der ersten Stunde auf.', correct: false, explanation: 'Meist nach 24–72 h.' },
      { text: 'Bei thyreotoxischer Krise wird Iod vor den Thyreostatika gegeben.', correct: false, explanation: 'Iod erst nach Thyreostatika, sonst Substrat für die Synthese.' },
      { text: 'Eine Nachblutung kann über Atemwegskompression lebensbedrohlich werden.', correct: true, explanation: 'Sofortige Eröffnung der Wunde.' },
    ],
  },
  {
    id: 'ie-mtf-phaeo',
    type: 'mtf',
    stem: 'Zum Phäochromozytom:',
    items: [
      { text: 'Die α-Blockade beginnt 10–14 Tage vor dem Eingriff.', correct: true, explanation: 'Phenoxybenzamin oder Doxazosin.' },
      { text: 'Ein Betablocker wird vor der α-Blockade begonnen.', correct: false, explanation: 'Ungehemmte α-Wirkung führt zur hypertensiven Krise.' },
      { text: 'Nach Ligatur der Tumorvenen droht Hypotonie.', correct: true, explanation: 'Plötzlicher Abfall der Katecholamine.' },
      { text: 'Postoperativ droht Hyperglykämie.', correct: false, explanation: 'Es droht Hypoglykämie durch Wegfall der Insulinhemmung.' },
      { text: 'Die arterielle Druckmessung wird vor der Einleitung angelegt.', correct: true, explanation: 'Krisen bei der Einleitung sind häufig.' },
    ],
  },
  {
    id: 'ie-sba-myasthenie',
    type: 'sba',
    stem: 'Ein Patient mit generalisierter Myasthenie soll eine Rapid Sequence Induction erhalten. Welches Vorgehen ist am günstigsten?',
    options: [
      'Succinylcholin 1 mg/kg',
      'Rocuronium in reduzierter Dosis mit Sugammadex bereit, Relaxometrie',
      'Atracurium in Standarddosis',
      'Vecuronium 0,1 mg/kg und Neostigmin zur Antagonisierung',
      'Kein Relaxans, Intubation unter Propofol allein ist immer zu empfehlen',
    ],
    answer: 1,
    explanation:
      'Rocuronium wirkt verstärkt, sodass eine reduzierte Dosis für gute Bedingungen reicht; Sugammadex sichert die Reversierung. Succinylcholin bräuchte wegen Resistenz eine höhere Dosis, und Pyridostigmin verlängert seine Wirkung. Neostigmin birgt das Risiko einer cholinergen Krise.',
  },
  {
    id: 'ie-sba-sux-verbrennung',
    type: 'sba',
    stem: 'Ein Patient mit 40 % verbrannter Körperoberfläche vor 6 Tagen muss notfallmäßig intubiert werden. Welches Relaxans ist zu wählen?',
    options: ['Succinylcholin 1,5 mg/kg', 'Rocuronium 1–1,2 mg/kg', 'Mivacurium', 'Atracurium 0,5 mg/kg', 'Kein Relaxans erforderlich'],
    answer: 1,
    explanation:
      'Ab etwa 24 h nach Verbrennung droht durch Succinylcholin eine lebensbedrohliche Hyperkaliämie. Rocuronium in hoher Dosis erlaubt eine schnelle Intubation; wegen der Hochregulation der Rezeptoren ist eher mehr nötig.',
  },
  {
    id: 'ie-sba-sglt2',
    type: 'sba',
    stem: 'Am ersten Tag nach einer Hemikolektomie ist eine Patientin mit Typ-2-Diabetes übel und tachypnoisch. Glukose 9 mmol/l, pH 7,21, Bikarbonat 11 mmol/l, Anionenlücke 24 mmol/l. Sie nahm Dapagliflozin bis zum Vortag. Was ist die wahrscheinlichste Diagnose?',
    options: ['Laktatazidose durch Anastomoseninsuffizienz', 'Euglykäme diabetische Ketoazidose', 'Hyperchlorämische Azidose durch NaCl', 'Hyperosmolares Syndrom', 'Respiratorische Azidose'],
    answer: 1,
    explanation:
      'Metabolische Azidose mit erhöhter Anionenlücke bei nahezu normalem Blutzucker nach SGLT2-Hemmer ohne Pause spricht für die euglykäme Ketoazidose; Ketone sichern die Diagnose. Eine Laktatazidose wird mit dem Laktatwert ausgeschlossen.',
  },
  {
    id: 'ie-sba-myotonie',
    type: 'sba',
    stem: 'Bei einem Patienten mit myotoner Dystrophie tritt nach der Einleitung eine generalisierte Muskelsteife auf, die die Beatmung erschwert. Welches Medikament hat sie am wahrscheinlichsten ausgelöst?',
    options: ['Propofol', 'Rocuronium', 'Succinylcholin', 'Remifentanil', 'Sugammadex'],
    answer: 2,
    explanation:
      'Succinylcholin depolarisiert die Membran und löst bei myotoner Dystrophie eine Myotonie aus, die sich durch nichtdepolarisierende Relaxanzien nicht lösen lässt. Neostigmin, Kälte und Kältezittern wirken ähnlich.',
  },
  {
    id: 'ie-mtf-epilepsie',
    type: 'mtf',
    stem: 'Zur Narkose beim Patienten mit Epilepsie:',
    items: [
      { text: 'Die Antiepileptika werden am Operationstag pausiert, um Wechselwirkungen zu vermeiden.', correct: false, explanation: 'Sie werden ohne Unterbrechung fortgeführt; eine ausgelassene Dosis kann einen Anfall auslösen.' },
      { text: 'Unter Carbamazepin ist der Bedarf an Rocuronium erhöht.', correct: true, explanation: 'Die Enzyminduktion beschleunigt den Abbau aminosteroidaler Relaxanzien; die Wirkung ist kürzer.' },
      { text: 'Propofol ist wegen seiner prokonvulsiven Wirkung kontraindiziert.', correct: false, explanation: 'Propofol ist antikonvulsiv und wird im Status eingesetzt; Myoklonien bei der Einleitung sind keine Anfälle.' },
      { text: 'Sevofluran kann in hoher Konzentration epileptiforme EEG-Muster erzeugen.', correct: true, explanation: 'Besonders bei Kindern unter Hyperventilation; eine schnelle Maskeneinleitung mit 8 % wird vermieden.' },
      { text: 'Bei ketogener Ernährung werden glukosehaltige Infusionen vermieden.', correct: true, explanation: 'Schon geringe Glukosemengen heben die Ketose und damit die Anfallskontrolle auf.' },
    ],
  },
  {
    id: 'ie-sba-la-krampf',
    type: 'sba',
    stem: 'Zwei Minuten nach Anlage eines Plexusblocks krampft die Patientin generalisiert. Was ist die wahrscheinlichste Ursache und der richtige erste Schritt?',
    options: [
      'Systemische Lokalanästhetikawirkung: Injektion stoppen, Atemweg sichern, Benzodiazepin geben, Lipidemulsion bereitstellen',
      'Entzugsanfall: Phenytoin aufsättigen',
      'Hypoglykämie: Glukose 40 % geben',
      'Erstmanifestation einer Epilepsie: neurologisches Konsil anfordern',
      'Psychogener Anfall: abwarten und beruhigen',
    ],
    answer: 0,
    explanation: 'Der Krampfanfall ist das typische erste Zeichen der systemischen Intoxikation und geht dem Kreislaufstillstand voraus.',
  },
  {
    id: 'ie-mtf-mito',
    type: 'mtf',
    stem: 'Zur Narkose bei mitochondrialer Erkrankung:',
    items: [
      { text: 'Lange Nüchternzeiten werden vermieden und früh Glukose infundiert.', correct: true, explanation: 'Katabolismus ist der wichtigste Auslöser einer Stoffwechselkrise.' },
      { text: 'Ringer-Laktat ist die Infusionslösung der Wahl.', correct: false, explanation: 'Laktathaltige Lösungen werden gemieden, weil die Verstoffwechslung gestört ist.' },
      { text: 'Die Empfindlichkeit gegenüber nicht depolarisierenden Relaxanzien ist erhöht.', correct: true, explanation: 'Deshalb wird relaxometrisch gesteuert und vollständig antagonisiert.' },
      { text: 'Es besteht eine erhöhte Neigung zur malignen Hyperthermie.', correct: false, explanation: 'Diese besteht nicht; Succinylcholin wird dennoch wegen der Myopathie gemieden.' },
      { text: 'Eine mehrstündige Propofolinfusion ist unproblematisch.', correct: false, explanation: 'Propofol hemmt die Atmungskette; eine kurze Gabe ist vertretbar, eine lange Infusion nicht.' },
    ],
  },
  {
    id: 'ie-sba-parkinson',
    type: 'sba',
    stem: 'Ein 74-jähriger Patient mit Morbus Parkinson klagt nach einer Hüftoperation über Übelkeit. Welches Mittel ist am besten geeignet?',
    options: [
      'Ondansetron',
      'Metoclopramid',
      'Haloperidol in niedriger Dosis',
      'Droperidol',
      'Promethazin',
    ],
    answer: 0,
    explanation: 'Dopaminantagonisten verschlechtern die Parkinsonsymptomatik. Ondansetron, Dexamethason und Domperidon sind geeignet.',
  },
]

export default questions
