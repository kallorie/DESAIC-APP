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
]

export default questions
