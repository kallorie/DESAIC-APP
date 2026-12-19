import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'sepsis-mtf-1',
    type: 'mtf',
    stem: 'Zur Definition der Sepsis nach Sepsis-3:',
    items: [
      {
        text: 'Sepsis ist eine lebensbedrohliche Organdysfunktion durch eine fehlregulierte Wirtsantwort auf eine Infektion.',
        correct: true,
        explanation: 'So lautet die Definition von 2016.',
      },
      {
        text: 'Ein akuter Anstieg des SOFA-Scores um mindestens 2 Punkte zeigt die Organdysfunktion an.',
        correct: true,
        explanation: 'Ohne bekannte Vorerkrankung gilt ein Ausgangswert von 0.',
      },
      {
        text: 'Zwei positive SIRS-Kriterien bei Infektion definieren eine Sepsis.',
        correct: false,
        explanation: 'SIRS gehört seit Sepsis-3 nicht mehr zur Definition.',
      },
      {
        text: 'Der septische Schock erfordert Vasopressoren für einen MAP ≥ 65 mmHg und ein Laktat über 2 mmol/l trotz Volumengabe.',
        correct: true,
        explanation: 'Beide Kriterien müssen erfüllt sein.',
      },
      {
        text: 'Die Krankenhausletalität des septischen Schocks liegt unter 10 %.',
        correct: false,
        explanation: 'Sie liegt über 40 %.',
      },
    ],
  },
  {
    id: 'sepsis-mtf-2',
    type: 'mtf',
    stem: 'Zu Screening und Diagnostik:',
    items: [
      {
        text: 'Der qSOFA wird als alleiniger Suchtest im Krankenhaus empfohlen.',
        correct: false,
        explanation: 'NEWS/NEWS2, MEWS oder SIRS werden dem qSOFA allein vorgezogen.',
      },
      {
        text: 'Zum qSOFA gehört eine Atemfrequenz ≥ 22/min.',
        correct: true,
        explanation: 'Dazu Bewusstseinsänderung und systolischer Druck ≤ 100 mmHg.',
      },
      {
        text: 'Blutkulturen werden möglichst vor dem Antibiotikum abgenommen, ohne es zu verzögern.',
        correct: true,
        explanation: 'Mindestens zwei Paare.',
      },
      {
        text: 'Ein normales Procalcitonin schließt eine Sepsis aus.',
        correct: false,
        explanation: 'Kein einzelner Biomarker bestätigt oder schließt eine Sepsis aus.',
      },
      {
        text: 'Laktat wird bei möglicher Sepsis gemessen und bei erhöhtem Wert wiederholt.',
        correct: true,
        explanation: 'Es ist prognostisch bedeutsam und dient der Verlaufskontrolle.',
      },
    ],
  },
  {
    id: 'sepsis-mtf-3',
    type: 'mtf',
    stem: 'Zur Pathophysiologie der Sepsis:',
    items: [
      {
        text: 'Toll-like-Rezeptoren erkennen Erregerbestandteile wie Lipopolysaccharid.',
        correct: true,
        explanation: 'Sie gehören zu den Mustererkennungsrezeptoren des angeborenen Immunsystems.',
      },
      {
        text: 'Der Abbau der Glykokalyx vermindert die Gefäßdurchlässigkeit.',
        correct: false,
        explanation: 'Er erhöht sie und fördert das Kapillarleck.',
      },
      {
        text: 'Stickstoffmonoxid aus der induzierbaren NO-Synthase trägt zur Vasoplegie bei.',
        correct: true,
        explanation: 'NO relaxiert die glatte Gefäßmuskulatur.',
      },
      {
        text: 'Eine Immunparalyse kann Sekundärinfektionen begünstigen.',
        correct: true,
        explanation: 'Durch überwiegende antiinflammatorische Gegenregulation.',
      },
      {
        text: 'Organversagen in der Sepsis beruht ausschließlich auf vermindertem Sauerstoffangebot.',
        correct: false,
        explanation: 'Auch die mitochondriale Dysfunktion stört die Sauerstoffverwertung.',
      },
    ],
  },
  {
    id: 'sepsis-mtf-4',
    type: 'mtf',
    stem: 'Zur Erstbehandlung nach SSC 2026:',
    items: [
      {
        text: 'Beim septischen Schock wird das Antibiotikum möglichst innerhalb von 1 h gegeben.',
        correct: true,
        explanation: 'Die Verzögerung ist mit erhöhter Letalität verbunden.',
      },
      {
        text: 'Bei möglicher Sepsis ohne Schock ist eine zeitlich begrenzte Abklärung mit Antibiotikum innerhalb von 3 h vertretbar.',
        correct: true,
        explanation: 'Wenn der Infektionsverdacht fortbesteht.',
      },
      {
        text: 'Bei Hypoperfusion werden in den ersten 3 h mindestens 30 ml/kg Kristalloid gegeben.',
        correct: true,
        explanation: 'Danach individualisiert nach Volumenreagibilität.',
      },
      {
        text: 'Vasopressoren dürfen erst nach Anlage eines zentralen Venenkatheters beginnen.',
        correct: false,
        explanation: 'Der Beginn über einen peripheren Zugang wird vorgeschlagen.',
      },
      {
        text: 'Die Volumentherapie wird fortgesetzt, bis das Laktat normalisiert ist.',
        correct: false,
        explanation: 'Nach dem Initialbolus wird individualisiert; das Laktat ist kein alleiniges Ziel.',
      },
    ],
  },
  {
    id: 'sepsis-mtf-5',
    type: 'mtf',
    stem: 'Zur antiinfektiven Therapie:',
    items: [
      {
        text: 'β-Laktame wirken zeitabhängig.',
        correct: true,
        explanation: 'Entscheidend ist die Zeit der freien Konzentration über der MHK.',
      },
      {
        text: 'Nach Aufsättigung wird eine verlängerte oder kontinuierliche β-Laktam-Infusion empfohlen.',
        correct: true,
        explanation: 'Starke Empfehlung in den Leitlinien von 2026.',
      },
      {
        text: 'Die erste Antibiotikadosis wird bei Nierenversagen halbiert.',
        correct: false,
        explanation: 'Die erste Dosis wird wegen des vergrößerten Verteilungsvolumens nie reduziert.',
      },
      {
        text: 'Antimykotika gehören zur routinemäßigen kalkulierten Therapie.',
        correct: false,
        explanation: 'Nur bei speziellen Risiken.',
      },
      {
        text: 'Nach Erregernachweis mit Empfindlichkeit wird deeskaliert.',
        correct: true,
        explanation: 'Schmaleres Spektrum oder Beenden der Kombination.',
      },
    ],
  },
  {
    id: 'sepsis-mtf-6',
    type: 'mtf',
    stem: 'Zur Kreislauftherapie im septischen Schock:',
    items: [
      {
        text: 'Noradrenalin ist der Vasopressor der ersten Wahl.',
        correct: true,
        explanation: 'Vor Dopamin, Adrenalin, Vasopressin und Angiotensin II.',
      },
      {
        text: 'Bei Patienten ab 65 Jahren wird ein MAP von 60–65 mmHg vorgeschlagen.',
        correct: true,
        explanation: 'Höhere Ziele zeigten keinen Vorteil.',
      },
      {
        text: 'Hydroxyethylstärke wird für die Volumentherapie empfohlen.',
        correct: false,
        explanation: 'Sie ist wegen Nierenversagen und erhöhter Letalität kontraindiziert.',
      },
      {
        text: 'Bei steigendem Noradrenalinbedarf wird Vasopressin ergänzt.',
        correct: true,
        explanation: 'Es wirkt über V₁-Rezeptoren unabhängig von Katecholaminrezeptoren.',
      },
      {
        text: 'Levosimendan wird bei septischer Kardiomyopathie empfohlen.',
        correct: false,
        explanation: 'Es wird nicht empfohlen; Dobutamin oder Adrenalin sind die Optionen.',
      },
    ],
  },
  {
    id: 'sepsis-mtf-7',
    type: 'mtf',
    stem: 'Zu Organunterstützung und Narkose:',
    items: [
      {
        text: 'Insulin wird ab einem Blutzucker von 180 mg/dl begonnen.',
        correct: true,
        explanation: 'Entspricht 10 mmol/l.',
      },
      {
        text: 'Hochdosiertes Vitamin C wird zur Sepsistherapie empfohlen.',
        correct: false,
        explanation: 'Es wird nicht empfohlen.',
      },
      {
        text: 'Natriumbicarbonat kann bei pH ≤ 7,2 mit akuter Nierenschädigung erwogen werden.',
        correct: true,
        explanation: 'Nicht dagegen zur reinen Kreislaufstabilisierung.',
      },
      {
        text: 'Etomidat hemmt kurzzeitig die Cortisolsynthese.',
        correct: true,
        explanation: 'Über die 11β-Hydroxylase.',
      },
      {
        text: 'Bei septischen Patienten werden Hypnotika in normaler Dosis rasch injiziert.',
        correct: false,
        explanation: 'Sie werden reduziert und titriert.',
      },
    ],
  },
  {
    id: 'sepsis-sba-1',
    type: 'sba',
    stem: 'Ein 70-jähriger Patient mit Pneumonie hat nach 30 ml/kg Kristalloid einen MAP von 55 mmHg und ein Laktat von 4 mmol/l. Welche Maßnahme ist jetzt vorrangig?',
    options: [
      'Weitere 30 ml/kg Kristalloid, bis das Laktat normal ist',
      'Noradrenalin über einen peripheren Zugang beginnen, Ziel-MAP 60–65 mmHg',
      'Abwarten der Anlage eines zentralen Venenkatheters',
      'Hydroxyethylstärke 500 ml',
      'Dopamin als Vasopressor der ersten Wahl',
    ],
    answer: 1,
    explanation:
      'Es liegt ein septischer Schock vor. Noradrenalin ist erste Wahl und kann peripher begonnen werden; bei Patienten ab 65 Jahren wird ein MAP von 60–65 mmHg vorgeschlagen. Weitere Volumengabe richtet sich nach der Reagibilität, nicht nach dem Laktat; Hydroxyethylstärke ist kontraindiziert.',
  },
  {
    id: 'sepsis-sba-2',
    type: 'sba',
    stem: 'Warum wird ein β-Laktam in der Sepsis nach einer Aufsättigungsdosis bevorzugt als verlängerte Infusion gegeben?',
    options: [
      'Weil dadurch die Spitzenkonzentration steigt',
      'Weil seine Wirkung von der Zeit über der minimalen Hemmkonzentration abhängt',
      'Weil es dann nicht renal eliminiert wird',
      'Weil die Nephrotoxizität konzentrationsabhängig ist',
      'Weil es konzentrationsabhängig wirkt wie Aminoglykoside',
    ],
    answer: 1,
    explanation:
      'β-Laktame töten zeitabhängig ab. Bei gleicher Tagesdosis hält eine verlängerte oder kontinuierliche Infusion die freie Konzentration länger über der MHK. Die Spitzenkonzentration sinkt dabei; Aminoglykoside wirken dagegen konzentrationsabhängig.',
  },
  {
    id: 'sepsis-sba-3',
    type: 'sba',
    stem: 'Ein septischer Patient mit Peritonitis und Kalium 6,3 mmol/l benötigt eine Notfalllaparotomie. Welche Einleitung ist am besten geeignet?',
    options: [
      'Propofol 2,5 mg/kg rasch, Succinylcholin',
      'Ileuseinleitung mit reduziertem, titriertem Hypnotikum und Rocuronium bei laufender Noradrenalininfusion',
      'Inhalationseinleitung mit Sevofluran',
      'Einleitung ohne Muskelrelaxans mit Maskenbeatmung',
      'Thiopental 5 mg/kg und Succinylcholin',
    ],
    answer: 1,
    explanation:
      'Wegen Aspirationsgefahr ist eine Ileuseinleitung angezeigt. Succinylcholin ist bei Hyperkaliämie kontraindiziert, daher Rocuronium. Das Hypnotikum wird wegen Vasoplegie und verzögerter Anflutung reduziert und titriert, der Kreislauf mit Noradrenalin gestützt.',
  },
  {
    id: 'sepsis-mtf-fokus',
    type: 'mtf',
    stem: 'Zur Fokussuche und Fokussanierung bei Sepsis:',
    items: [
      { text: 'Ein sanierungsbedürftiger Fokus soll spätestens 6 bis 12 Stunden nach der Diagnose angegangen werden.', correct: true, explanation: 'So früh wie möglich, spätestens in diesem Fenster; die nekrotisierende Fasziitis und die mesenteriale Ischämie dulden keinen Aufschub von Stunden.' },
      { text: 'Bei gleicher Erfolgsaussicht wird die Laparotomie der perkutanen Drainage vorgezogen.', correct: false, explanation: 'Umgekehrt: Es gilt der Grundsatz der geringsten Eingriffstiefe, weil der septische Patient große Eingriffe schlecht toleriert.' },
      { text: 'Bei einer infizierten Pankreasnekrose kann ein Abwarten von Wochen das Ergebnis verbessern.', correct: true, explanation: 'Die Demarkierung erleichtert den Eingriff; dies ist die wichtigste Ausnahme vom Grundsatz der frühen Sanierung.' },
      { text: 'Bei etwa einem Fünftel der Patienten bleibt der Fokus unbekannt.', correct: true, explanation: 'Das ist prognostisch ungünstig und ein Grund, die Suche im Verlauf zu wiederholen.' },
      { text: 'Bei einer Katheterinfektion durch Staphylococcus aureus kann der Katheter unter Antibiotikatherapie belassen werden.', correct: false, explanation: 'Bei Staphylococcus aureus, Candida und Pseudomonas wird der Katheter immer entfernt.' },
    ],
  },
  {
    id: 'sepsis-sba-fokus-unklar',
    type: 'sba',
    stem: 'Ein Patient mit abdomineller Sepsis erhält seit 72 Stunden ein wirksames Antibiotikum nach Antibiogramm, bleibt aber vasopressorpflichtig und fiebert. Was ist der nächste Schritt?',
    options: [
      'Das Antibiotikum auf ein Reservemittel eskalieren',
      'Erneut nach einem nicht sanierten Fokus suchen, mit Computertomogramm und chirurgischer Mitbeurteilung',
      'Hydrocortison auf 400 mg pro Tag erhöhen',
      'Ein Antimykotikum empirisch hinzufügen',
      'Immunglobuline geben',
    ],
    answer: 1,
    explanation:
      'Bleibt der Zustand unter adäquater Therapie unverändert, lautet die erste Frage nicht „welches Antibiotikum“, sondern „welcher Fokus ist nicht saniert“. Eine Eskalation ohne Erregerbefund, eine höhere Steroiddosis und Immunglobuline sind nicht begründet; ein Antimykotikum wird erst nach Risikoabschätzung erwogen.',
  },
  {
    id: 'sepsis-mtf-mre',
    type: 'mtf',
    stem: 'Zu multiresistenten Erregern und Hygiene auf der Intensivstation:',
    items: [
      { text: 'MRSA ist auch gegen Cephalosporine resistent.', correct: true, explanation: 'Das veränderte Penicillin-bindende Protein PBP2a macht alle β-Laktame unwirksam, Cephalosporine eingeschlossen; Ausnahme sind die MRSA-wirksamen Ceftarolin und Ceftobiprol.' },
      { text: 'Bei 3MRGN sind Carbapeneme noch wirksam.', correct: true, explanation: 'Erst bei 4MRGN kommt eine Carbapenemase hinzu; dann bleiben nur Reservemittel wie Ceftazidim-Avibactam oder Cefiderocol.' },
      { text: 'Die alkoholische Händedesinfektion tötet Sporen von Clostridioides difficile ab.', correct: false, explanation: 'Sporen sind alkoholfest; nötig sind Händewaschen mit Wasser und Seife und eine sporozide Flächendesinfektion.' },
      { text: 'Daptomycin ist zur Behandlung einer MRSA-Pneumonie geeignet.', correct: false, explanation: 'Daptomycin wird durch Surfactant inaktiviert und ist bei Pneumonie unwirksam; dort kommen Vancomycin oder Linezolid zum Einsatz.' },
      { text: 'Die meisten nosokomialen Infektionen entstehen endogen aus der eigenen Flora.', correct: true, explanation: 'Das erklärt, warum keine Hygienemaßnahme die Rate auf null senkt und warum das Vermeiden unnötiger Zugänge und Antibiotika zur Hygiene gehört.' },
    ],
  },
  {
    id: 'sepsis-mtf-stewardship',
    type: 'mtf',
    stem: 'Zum Antibiotic Stewardship:',
    items: [
      { text: 'Eine asymptomatische Bakteriurie beim Katheterträger wird behandelt.', correct: false, explanation: 'Sie ist keine Infektion; behandelt wird nur bei Symptomen oder vor urologischen Eingriffen mit Schleimhautverletzung.' },
      { text: 'Für die meisten Infektionen mit saniertem Fokus genügen sieben Tage.', correct: true, explanation: 'Ausnahmen sind unter anderem Endokarditis, Osteomyelitis und die Staphylococcus-aureus-Bakteriämie.' },
      { text: 'Procalcitonin eignet sich besser zum Beenden als zum Beginnen einer Therapie.', correct: true, explanation: 'Der belegte Nutzen liegt in der Verkürzung der Therapiedauer, nicht in der Indikationsstellung.' },
      { text: 'Deeskaliert wird in der Regel nach 48 bis 72 Stunden.', correct: true, explanation: 'Dann liegt das Antibiogramm vor; deeskaliert wird auf das schmalste wirksame Mittel.' },
    ],
  },
  {
    id: 'sepsis-mtf-candida',
    type: 'mtf',
    stem: 'Zu invasiven Candidainfektionen auf der Intensivstation:',
    items: [
      { text: 'Candida im Trachealsekret ist eine Behandlungsindikation.', correct: false, explanation: 'Das ist eine Kolonisation; beweisend ist der Nachweis aus Blut oder anderem sterilem Material.' },
      { text: 'Beim instabilen Patienten ist ein Echinocandin das Mittel der ersten Wahl.', correct: true, explanation: 'Es wirkt auch gegen Candida glabrata und Candida krusei; Fluconazol bleibt dem stabilen Patienten ohne Azolvorbehandlung vorbehalten.' },
      { text: 'Ein wiederholt negatives 1,3-β-D-Glucan macht eine invasive Candidainfektion unwahrscheinlich.', correct: true, explanation: 'Die Stärke des Tests liegt im hohen negativen Vorhersagewert; er erlaubt, eine empirische Therapie zu beenden.' },
      { text: 'Zu jeder Candidämie gehört eine Spiegelung des Augenhintergrunds.', correct: true, explanation: 'Wegen der Endophthalmitis; außerdem werden zentrale Katheter entfernt und Blutkulturen bis zur Negativierung abgenommen.' },
      { text: 'Echinocandine sind bei Candidurie mit Behandlungsindikation das Mittel der Wahl.', correct: false, explanation: 'Sie erreichen Urin und Auge schlecht; dort kommen Fluconazol oder Amphotericin B zum Einsatz.' },
    ],
  },
  {
    id: 'sepsis-sba-steroid',
    type: 'sba',
    stem: 'Welche Aussage zu Kortikosteroiden im septischen Schock trifft nach heutigem Stand zu?',
    options: [
      'Methylprednisolon 30 mg/kg verbessert das Überleben',
      'Der ACTH-Test entscheidet darüber, wer behandelt wird',
      'Hydrocortison verkürzt die Schockdauer; ein Überlebensvorteil zeigt sich vor allem bei hohem Vasopressorbedarf',
      'Kortikosteroide sind bei jeder Sepsis ohne Schock indiziert',
      'Die wichtigste Nebenwirkung ist die Hypoglykämie',
    ],
    answer: 2,
    explanation:
      'ADRENAL zeigte eine schnellere Schockumkehr ohne Letalitätsunterschied, APROCCHSS bei kränkeren Patienten einen Überlebensvorteil. Die hohe Dosis der 1980er Jahre ist wegen fehlenden Nutzens und mehr Sekundärinfektionen verlassen; der ACTH-Test grenzt seit CORTICUS keine behandelbare Gruppe ab; ohne Schock besteht keine Indikation; die typische Nebenwirkung ist die Hyperglykämie.',
  },
  {
    id: 'sepsis-mtf-immunparalyse',
    type: 'mtf',
    stem: 'Zur sepsisinduzierten Immunparalyse:',
    items: [
      { text: 'Eine fallende HLA-DR-Expression auf Monozyten zeigt sie an.', correct: true, explanation: 'Die Antigenpräsentation versagt; zusätzlich fallen die Lymphozyten durch Apoptose ab.' },
      { text: 'Sie erklärt Sekundärinfektionen und die Reaktivierung von Zytomegalie- und Herpesviren.', correct: true, explanation: 'Typisch sind Erreger geringer Virulenz und nicht heilende Wunden.' },
      { text: 'GM-CSF und Interferon-γ haben in Studien einen Überlebensvorteil gezeigt.', correct: false, explanation: 'Sie stellen Marker der Immunfunktion wieder her, ein Überlebensvorteil ist nicht belegt.' },
      { text: 'Der Zytokinsturm der ersten Tage erklärt den gesamten Verlauf der Sepsis.', correct: false, explanation: 'Wer die Frühphase überlebt, ist in der zweiten Phase durch die Immunsuppression gefährdet.' },
    ],
  },
]

export default questions
