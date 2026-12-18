import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-asa',
    type: 'mtf',
    stem: 'Zur ASA-Klassifikation:',
    items: [
      {
        text: 'Ein Patient mit gut eingestellter arterieller Hypertonie ohne Funktionseinschränkung entspricht ASA II.',
        correct: true,
        explanation: 'Leichte Systemerkrankung ohne Einschränkung der Leistungsfähigkeit ist die Definition von ASA II.',
      },
      {
        text: 'Das Alter des Patienten geht direkt in die ASA-Klasse ein.',
        correct: false,
        explanation: 'Die ASA-Klasse beschreibt allein den körperlichen Zustand; Alter, Eingriff und Dringlichkeit sind nicht Teil der Definition.',
      },
      {
        text: 'Ein Myokardinfarkt vor sechs Wochen führt in der Regel zur Einstufung ASA IV.',
        correct: true,
        explanation: 'Infarkt, Stent oder zerebrovaskuläres Ereignis innerhalb von drei Monaten gelten als ständige Lebensbedrohung (ASA IV).',
      },
      {
        text: 'Der Zusatz „E“ kennzeichnet einen Notfalleingriff.',
        correct: true,
        explanation: 'E steht für emergency und wird jeder Klasse angefügt, z. B. ASA III E.',
      },
      {
        text: 'ASA VI bezeichnet den moribunden Patienten, der ohne Operation nicht überleben wird.',
        correct: false,
        explanation: 'Das ist ASA V. ASA VI ist der hirntote Organspender.',
      },
    ],
  },
  {
    id: 'sba-rcri',
    type: 'sba',
    stem: 'Ein 72-jähriger Patient mit insulinpflichtigem Diabetes und Z. n. TIA soll eine laparoskopische Sigmaresektion erhalten. Wie viele Punkte ergibt der Revised Cardiac Risk Index in der Originalfassung?',
    options: ['0 Punkte', '1 Punkt', '2 Punkte', '3 Punkte', '4 Punkte'],
    answer: 3,
    explanation:
      'Insulinpflichtiger Diabetes (1), zerebrovaskuläre Erkrankung (1) und intraperitonealer Hochrisikoeingriff im Sinne des Originalscores (1) ergeben 3 Punkte, entsprechend einem MACE-Risiko von etwa 11 %. Das Alter ist kein RCRI-Faktor.',
  },
  {
    id: 'mtf-biomarker',
    type: 'mtf',
    stem: 'Kardiale Biomarker in der präoperativen Evaluation (DGAI/DGCH/DGIM 2024):',
    items: [
      {
        text: 'Bei Patienten mit kardiovaskulären Risikofaktoren sollte hs-Troponin vor sowie 24 und 48 h nach Eingriffen mit mittlerem oder hohem Risiko bestimmt werden.',
        correct: true,
        explanation: 'So wird eine meist asymptomatische myokardiale Schädigung nach nichtkardialer Operation (MINS) erkannt.',
      },
      {
        text: 'Bei gesunden Patienten vor Eingriffen mit niedrigem Risiko sollen Biomarker routinemäßig bestimmt werden.',
        correct: false,
        explanation: 'Hier soll ausdrücklich keine Bestimmung erfolgen (Empfehlungsgrad A gegen die Maßnahme).',
      },
      {
        text: 'NT-proBNP spiegelt vor allem die myokardiale Wandspannung wider.',
        correct: true,
        explanation: 'Natriuretische Peptide werden bei erhöhter Wandspannung freigesetzt, Troponin bei Myozytenschädigung.',
      },
      {
        text: 'Ein erhöhtes präoperatives hs-Troponin ist ohne prognostische Bedeutung, solange keine Angina besteht.',
        correct: false,
        explanation: 'Erhöhte Werte sind mit deutlich höherer perioperativer Letalität verbunden (6,9 gegenüber 1,2 % bei hsTnT über 14 ng/l).',
      },
      {
        text: 'Ein Grenzwert von 300 pg/ml für NT-proBNP trennt Gruppen mit unterschiedlicher perioperativer Letalität.',
        correct: true,
        explanation: 'Oberhalb von 300 pg/ml lag die Letalität bei 4,8 % gegenüber 1,4 %.',
      },
    ],
  },
  {
    id: 'sba-tte',
    type: 'sba',
    stem: 'Bei welchem Patienten ist eine präoperative transthorakale Echokardiographie am ehesten indiziert?',
    options: [
      'Stabile, bekannte Herzinsuffizienz NYHA II mit Echo vor 6 Monaten vor Leistenhernien-OP',
      'Neu aufgetretenes systolisches Herzgeräusch mit Belastungsdyspnoe vor Hüft-TEP',
      'Asymptomatischer 70-Jähriger mit Hypertonie vor Kataraktoperation',
      'Bekannte KHK mit Stent vor 3 Jahren, beschwerdefrei, vor Arthroskopie',
      'Routinebestimmung der LV-Funktion vor jeder Operation mit hohem Risiko',
    ],
    answer: 1,
    explanation:
      'Ein neues Herzgeräusch mit Symptomen soll echokardiographisch abgeklärt werden (z. B. Aortenstenose). Eine stabile Herzinsuffizienz oder KHK allein ist keine Indikation, und eine Routineevaluation der LV-Funktion soll nicht erfolgen.',
  },
  {
    id: 'mtf-dauermedikation',
    type: 'mtf',
    stem: 'Zum präoperativen Umgang mit der Dauermedikation:',
    items: [
      {
        text: 'Eine bestehende Betablockertherapie soll perioperativ fortgeführt werden.',
        correct: true,
        explanation: 'Absetzen führt zu Rebound-Tachykardie, Ischämie und erhöhter Letalität.',
      },
      {
        text: 'Ein Betablocker sollte routinemäßig am Vortag einer großen Operation neu begonnen werden.',
        correct: false,
        explanation: 'In POISE führte der kurzfristige Beginn zu mehr Schlaganfällen und höherer Letalität; ein Routinebeginn soll nicht erfolgen.',
      },
      {
        text: 'SGLT-2-Hemmer sollten vor mittleren und großen Eingriffen mindestens 72 h pausiert werden.',
        correct: true,
        explanation: 'Grund ist die euglykämische Ketoazidose; vor kleinen Eingriffen genügen 24–48 h.',
      },
      {
        text: 'Wöchentlich verabreichte GLP-1-Rezeptoragonisten werden am OP-Tag pausiert.',
        correct: false,
        explanation: 'Die letzte Gabe sollte eine Woche vor dem Eingriff liegen; nur tägliche Präparate werden am OP-Tag pausiert.',
      },
      {
        text: 'Parkinsonmedikation soll auch am OP-Tag gegeben werden.',
        correct: true,
        explanation: 'Absetzen kann Rigor bis zur akinetischen Krise mit Schluck- und Atemstörung auslösen.',
      },
    ],
  },
  {
    id: 'sba-dapt',
    type: 'sba',
    stem: 'Ein Patient erhielt vor 4 Monaten nach NSTEMI einen medikamentenbeschichteten Stent und nimmt ASS und Ticagrelor. Geplant ist eine elektive Hüft-TEP. Welches Vorgehen ist am ehesten richtig?',
    options: [
      'Operation wie geplant, ASS und Ticagrelor 7 Tage vorher absetzen',
      'Operation wie geplant unter Bridging mit niedermolekularem Heparin',
      'Elektiven Eingriff bis 12 Monate nach dem akuten Koronarsyndrom verschieben',
      'Ticagrelor durch Prasugrel ersetzen und sofort operieren',
      'ASS absetzen, Ticagrelor fortführen und operieren',
    ],
    answer: 2,
    explanation:
      'Nach akutem Koronarsyndrom mit dualer Plättchenhemmung sollen elektive Eingriffe um 12 Monate verschoben werden (nach elektiver PCI 6 Monate). Heparin ersetzt keine Plättchenhemmung.',
  },
  {
    id: 'mtf-doak',
    type: 'mtf',
    stem: 'Perioperatives Management direkter oraler Antikoagulanzien vor elektiven Eingriffen:',
    items: [
      {
        text: 'Bei niedrigem Blutungsrisiko kann der Eingriff 12 bis 24 h nach der letzten Einnahme erfolgen.',
        correct: true,
        explanation: 'Die Therapie wird nicht unterbrochen, nur die letzte Dosis zeitlich abgestimmt.',
      },
      {
        text: 'Dabigatran muss bei eingeschränkter Nierenfunktion länger pausiert werden als Apixaban.',
        correct: true,
        explanation: 'Dabigatran wird zu etwa 80 % renal eliminiert; bei GFR 30–49 ml/min und hohem Blutungsrisiko mehr als 96 h.',
      },
      {
        text: 'Ein Bridging mit niedermolekularem Heparin ist Standard.',
        correct: false,
        explanation: 'Bridging erhöht Blutungen, ohne Thromboembolien zu senken; es bleibt Einzelfällen vorbehalten.',
      },
      {
        text: 'Vor Eingriffen mit hohem Blutungsrisiko werden Faktor-Xa-Hemmer bei GFR > 30 ml/min mindestens 48 h pausiert.',
        correct: true,
        explanation: 'Das entspricht Tab. 10 der DGAI-Empfehlung.',
      },
      {
        text: 'Die Halbwertszeit der DOAK liegt bei etwa 100 Stunden.',
        correct: false,
        explanation: 'Sie beträgt 9 bis 14 h; 100 h entspricht Phenprocoumon.',
      },
    ],
  },
  {
    id: 'sba-nuechtern',
    type: 'sba',
    stem: 'Ein gesunder 4-jähriger Junge ist für eine elektive Adenotomie um 9 Uhr geplant. Welche Aufnahme ist nach aktueller ESAIC-Empfehlung zulässig?',
    options: [
      'Toastbrot um 6 Uhr',
      'Kuhmilch um 6:30 Uhr',
      'Apfelsaft ohne Fruchtfleisch um 7:45 Uhr',
      'Fettreiches Abendessen um 1 Uhr',
      'Formulamilch um 7 Uhr',
    ],
    answer: 2,
    explanation:
      'Klare Flüssigkeit ist bei Kindern bis 1 h vor Einleitung erlaubt. Feste Nahrung braucht 6 h, Kuh- und Formulamilch 4 h; fettreiche Mahlzeiten 8 h.',
  },
  {
    id: 'mtf-labor',
    type: 'mtf',
    stem: 'Präoperative Labor- und apparative Diagnostik:',
    items: [
      {
        text: 'Ein Routinelabor vor jeder elektiven Operation soll nicht durchgeführt werden.',
        correct: true,
        explanation: 'Screening erzeugt falsch-positive Befunde ohne Nutzen; Labor nur bei gezielter Fragestellung.',
      },
      {
        text: 'Eine normale aPTT schließt die häufigsten angeborenen Blutungsneigungen aus.',
        correct: false,
        explanation: 'Thrombozytenfunktionsstörungen und das von-Willebrand-Syndrom werden von aPTT, INR und Thrombozytenzahl oft nicht erfasst.',
      },
      {
        text: 'Vor Operationen mit hohem eingriffsbezogenem Risiko sollte das Serumkreatinin bekannt sein.',
        correct: true,
        explanation: 'Das Kreatinin ist der einzige Parameter, der unabhängig von Vorerkrankungen vor Hochrisikoeingriffen empfohlen wird.',
      },
      {
        text: 'Bei lungengesunden Patienten wird ab 60 Jahren ein Röntgenthorax empfohlen.',
        correct: false,
        explanation: 'Feste Altersgrenzen sind nicht belegt; Röntgen nur bei Verdachtsdiagnose mit Konsequenz.',
      },
      {
        text: 'Bei Patienten mit ICD soll präoperativ ein 12-Kanal-EKG abgeleitet werden.',
        correct: true,
        explanation: 'ICD-Träger gehören zu den Gruppen mit Soll-Empfehlung, Schrittmacherträger ohne Symptome dagegen nicht.',
      },
    ],
  },
  {
    id: 'sba-stopbang',
    type: 'sba',
    stem: 'Ein 58-jähriger Mann mit Hypertonie, lautem Schnarchen und BMI 33 kg/m² wird vor einer Schulteroperation befragt. Halsumfang 42 cm, keine Tagesmüdigkeit, keine beobachteten Apnoen. Wie ist das OSA-Risiko nach STOP-BANG einzuordnen?',
    options: ['niedrig, 2 Punkte', 'intermediär, 3 Punkte', 'intermediär, 4 Punkte', 'hoch, 5 Punkte', 'hoch, 6 Punkte'],
    answer: 3,
    explanation:
      'Snoring, Pressure, Age > 50, Neck > 40 cm und Gender männlich ergeben 5 Punkte; der BMI liegt unter 35. Ab 5 Punkten gilt das Risiko als hoch.',
  },
  {
    id: 'mtf-praemedikation',
    type: 'mtf',
    stem: 'Medikamentöse Prämedikation:',
    items: [
      {
        text: 'Oral gegebenes Midazolam sollte etwa 20 bis 30 min vor der Einleitung eingenommen werden.',
        correct: true,
        explanation: 'So ist die maximale Wirkung zum Einleitungszeitpunkt erreicht.',
      },
      {
        text: 'Benzodiazepine sind beim älteren Patienten ein Risikofaktor für ein postoperatives Delir.',
        correct: true,
        explanation: 'Sie stehen auf den Listen potenziell inadäquater Medikation und sollten im Alter vermieden werden.',
      },
      {
        text: 'Atropin gehört zur Routineprämedikation, um Bradykardien vorzubeugen.',
        correct: false,
        explanation: 'Bei heutigen Anästhetika ist eine generelle Atropingabe nicht sinnvoll; Indikationen sind Bradykardie und Sekretionshemmung.',
      },
      {
        text: 'Bei Schlafapnoe sind Benzodiazepine zur Prämedikation relativ kontraindiziert.',
        correct: true,
        explanation: 'Sie verstärken Atemwegsobstruktion und Atemdepression.',
      },
      {
        text: 'Clonidin senkt in der Routineprämedikation nachweislich die Rate perioperativer Myokardinfarkte.',
        correct: false,
        explanation: 'In POISE-2 fand sich kein Effekt auf Infarkte, aber mehr Hypotonien und nichttödliche Herzstillstände.',
      },
    ],
  },
  {
    id: 'sba-aufklaerung',
    type: 'sba',
    stem: 'Welche Aussage zur Anästhesieaufklärung trifft nach deutscher Rechtsprechung zu?',
    options: [
      'Zwischen Aufklärung und Einwilligung muss mindestens 24 h Bedenkzeit liegen.',
      'Eine Aufklärung bleibt unbegrenzt wirksam, wenn sich der Gesundheitszustand nicht ändert.',
      'Eine Aufklärung, die mehr als sechs Monate zurückliegt, muss vollständig erneuert werden.',
      'Der Aufklärungsbogen ersetzt das ärztliche Gespräch.',
      'Fernaufklärung ist grundsätzlich unzulässig.',
    ],
    answer: 2,
    explanation:
      'Eine feste Sperrfrist gibt es nicht. Bis sechs Wochen gilt die Einwilligung als wirksam, ab drei Monaten kritisch, nach mehr als sechs Monaten ist eine vollständig neue Aufklärung nötig. Bei einfachen Eingriffen ist eine Fernaufklärung möglich.',
  },
  {
    id: 'mtf-nikotinkarenz',
    type: 'mtf',
    stem: 'Nikotinkarenz vor einem elektiven Eingriff:',
    items: [
      { text: 'Kohlenmonoxid und Nikotin sind nach 12 bis 24 Stunden eliminiert.', correct: true, explanation: 'Damit bessert sich das Sauerstoffangebot schon am ersten Tag.' },
      { text: 'In den ersten ein bis zwei Wochen nimmt die Sekretproduktion vorübergehend zu.', correct: true, explanation: 'Deshalb fällt das pulmonale Risiko in dieser Zeit noch nicht.' },
      { text: 'Ein kurzfristiger Rauchstopp ist schädlicher als Weiterrauchen.', correct: false, explanation: 'Metaanalysen haben das nicht bestätigt; es gibt keinen Zeitpunkt, zu dem vom Rauchstopp abzuraten wäre.' },
      { text: 'Nach etwa vier Wochen bessern sich Zilienfunktion und Wundheilung messbar.', correct: true, explanation: 'Nach acht Wochen nähert sich das pulmonale Risiko dem des Nichtrauchers.' },
      { text: 'Eine Nikotinersatztherapie ist perioperativ kontraindiziert.', correct: false, explanation: 'Sie wird bei Abhängigkeit angeboten und unterstützt die Karenz.' },
    ],
  },
  {
    id: 'sba-verschiebung',
    type: 'sba',
    stem: 'Welche Aussage zur präoperativen Risikomodifikation trifft zu?',
    options: [
      'Eine Verschiebung nützt nur, wenn in der gewonnenen Zeit tatsächlich behandelt wird.',
      'Eine am Aufnahmetag begonnene antihypertensive Therapie senkt das perioperative Risiko.',
      'Ein elektiver Eingriff wird bei einem Blutdruck von 165/95 mmHg wegen der Hypertonie verschoben.',
      'Orales Eisen ist bei entzündlicher Grunderkrankung das Mittel der Wahl.',
      'Eine Ernährungstherapie wirkt erst nach mehreren Monaten.',
    ],
    answer: 0,
    explanation: 'Unter 180/110 mmHg wird nicht wegen der Hypertonie verschoben, und eine am Vortag begonnene Therapie bringt keinen Nutzen. Bei Entzündung blockiert Hepcidin die enterale Eisenaufnahme, sodass intravenöses Eisen nötig ist; es wirkt in zwei bis drei Wochen. Sieben bis vierzehn Tage Ernährungstherapie senken bereits die Komplikationsrate.',
  },
  {
    id: 'mtf-anaesthesieanamnese',
    type: 'mtf',
    stem: 'Anästhesieanamnese in der Prämedikationsambulanz:',
    items: [
      { text: 'Ein Anästhesieausweis über einen schwierigen Atemweg ist ein Befund und ändert die Planung.', correct: true, explanation: 'Er benennt idealerweise das gescheiterte und das erfolgreiche Verfahren.' },
      { text: 'Eine familiäre Häufung ungeklärter Narkosezwischenfälle spricht für eine maligne Hyperthermie.', correct: true, explanation: 'Bis zur Klärung wird triggerfrei anästhesiert, mit vorbereitetem Dantrolen.' },
      { text: 'Übelkeit nach einem Opioid ist eine Allergie.', correct: false, explanation: 'Das ist eine Nebenwirkung; nur die echte Soforttypreaktion ändert die Substanzwahl.' },
      { text: 'Eine verlängerte Wirkung von Succinylcholin in der Familie spricht für einen Pseudocholinesterasemangel.', correct: true, explanation: 'Nachweis über die Dibucainzahl; auch Mivacurium wirkt verlängert.' },
      { text: 'Ein angegebenes Penicillinlabel sollte unverändert übernommen werden.', correct: false, explanation: 'Über 90 % dieser Patienten vertragen Betalaktame; das Label führt sonst zu schlechteren Antibiotika und mehr Wundinfektionen.' },
    ],
  },
  {
    id: 'sba-anaphylaxie-abklaerung',
    type: 'sba',
    stem: 'Nach einer perioperativen Anaphylaxie: Welches Vorgehen ist richtig?',
    options: [
      'Tryptase unmittelbar und ein bis zwei Stunden nach dem Ereignis, Ausgangswert nach Tagen, allergologische Abklärung nach etwa sechs Wochen.',
      'Eine Abklärung erübrigt sich, wenn der Patient den Zwischenfall überlebt hat.',
      'Die Tryptase wird nur als Ausgangswert vor der nächsten Narkose bestimmt.',
      'Die Hauttestung erfolgt am Tag nach dem Ereignis.',
      'Muskelrelaxanzien sind als Auslöser praktisch ausgeschlossen.',
    ],
    answer: 0,
    explanation: 'Ohne Identifikation des Auslösers wiederholt sich das Ereignis bei der nächsten Narkose. Die Hauttestung braucht Abstand, weil die Mediatorspeicher erschöpft sind. Muskelrelaxanzien gehören zusammen mit Latex, Chlorhexidin und Antibiotika zu den häufigsten Auslösern.',
  },
]

export default questions
