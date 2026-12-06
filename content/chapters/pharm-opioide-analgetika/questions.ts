import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-rezeptoren',
    type: 'mtf',
    stem: 'Zu den Opioidrezeptoren und ihrer zellulären Wirkung:',
    items: [
      {
        text: 'Opioidrezeptoren sind G-Protein-gekoppelte Rezeptoren mit sieben Transmembrandomänen.',
        correct: true,
        explanation: 'μ, κ, δ und NOP gehören alle zu dieser Familie und koppeln an Gαi/o.',
      },
      {
        text: 'Präsynaptisch erhöhen Opioide den Calciumeinstrom.',
        correct: false,
        explanation: 'Sie hemmen spannungsabhängige Calciumkanäle; dadurch wird weniger Glutamat und Substanz P freigesetzt.',
      },
      {
        text: 'Postsynaptisch führt die gesteigerte Kaliumleitfähigkeit zu einer Hyperpolarisation.',
        correct: true,
        explanation: 'Der Kaliumausstrom entfernt die Zelle vom Schwellenpotenzial und erschwert die Erregung.',
      },
      {
        text: 'Analgesie und Atemdepression werden über verschiedene Rezeptorsubtypen vermittelt und lassen sich deshalb trennen.',
        correct: false,
        explanation: 'Beide laufen überwiegend über den μ-Rezeptor; eine pharmakologische Trennung ist bislang nicht gelungen.',
      },
      {
        text: 'Die Hemmung der Adenylatzyklase senkt das intrazelluläre cAMP.',
        correct: true,
        explanation: 'Das ist der dritte der drei Effekte neben Calcium- und Kaliumwirkung; die Gegenregulation trägt zur Toleranz bei.',
      },
    ],
  },
  {
    id: 'mtf-atemdepression',
    type: 'mtf',
    stem: 'Zur opioidbedingten Atemdepression:',
    items: [
      {
        text: 'Die CO₂-Antwortkurve flacht ab und verschiebt sich nach rechts.',
        correct: true,
        explanation: 'Die Steigung fällt, die extrapolierte Apnoeschwelle steigt von etwa 37 mmHg in Richtung 50 mmHg.',
      },
      {
        text: 'Die Pulsoxymetrie zeigt die beginnende Atemdepression früher an als die Atemfrequenz.',
        correct: false,
        explanation: 'Unter Sauerstoffgabe bleibt die Sättigung lange normal, während der paCO₂ bereits steigt.',
      },
      {
        text: 'Ein fortbestehender Schmerzreiz wirkt als Atemantrieb.',
        correct: true,
        explanation: 'Entfällt er nach einer Regionalblockade oder nach dem Ende der Operation, kann die Atemdepression demaskiert werden.',
      },
      {
        text: 'Nach rückenmarknaher Morphingabe ist eine Atemdepression nur in den ersten 30 Minuten zu erwarten.',
        correct: false,
        explanation: 'Das hydrophile Morphin wandert im Liquor nach rostral und kann noch nach Stunden eine Atemdepression auslösen.',
      },
      {
        text: 'Eine Niereninsuffizienz verstärkt die Atemdepression durch Morphin.',
        correct: true,
        explanation: 'Morphin-6-Glukuronid wird renal eliminiert, ist selbst wirksam und kumuliert.',
      },
    ],
  },
  {
    id: 'mtf-kinetik',
    type: 'mtf',
    stem: 'Zur Pharmakokinetik der Opioide:',
    items: [
      {
        text: 'Nach einem einzelnen Bolus beendet die Umverteilung die Wirkung, nicht die Elimination.',
        correct: true,
        explanation: 'Deshalb sagt die Eliminationshalbwertszeit über die Dauer einer einzelnen Gabe wenig aus.',
      },
      {
        text: 'Die kontextsensitive Halbwertszeit von Remifentanil steigt mit der Infusionsdauer deutlich an.',
        correct: false,
        explanation: 'Sie bleibt bei drei bis vier Minuten, weil unspezifische Esterasen organunabhängig und konzentrationsnah spalten.',
      },
      {
        text: 'Alfentanil flutet trotz geringerer Lipophilie schneller an als Fentanyl.',
        correct: true,
        explanation: 'Sein niedriger pKa lässt bei pH 7,4 einen hohen nichtionisierten Anteil zu, und das kleine Verteilungsvolumen hilft zusätzlich.',
      },
      {
        text: 'Fentanyl ist auch nach mehrstündiger Infusion ein kurz wirksames Opioid.',
        correct: false,
        explanation: 'Die peripheren Kompartimente sättigen sich; nach acht Stunden liegt die kontextsensitive Halbwertszeit bei mehreren Stunden.',
      },
      {
        text: 'Remifentanil erfordert eine rechtzeitig begonnene Anschlussanalgesie.',
        correct: true,
        explanation: 'Mit dem Abstellen der Infusion endet die Wirkung innerhalb von Minuten, und der Patient ist ohne Analgesie.',
      },
    ],
  },
  {
    id: 'mtf-nichtopioide',
    type: 'mtf',
    stem: 'Zu den Nichtopioidanalgetika:',
    items: [
      {
        text: 'Acetylsalicylsäure hemmt die COX-1 der Thrombozyten irreversibel.',
        correct: true,
        explanation: 'Durch Acetylierung; da der Thrombozyt kernlos ist, bleibt die Funktion bis zur Neubildung über etwa eine Woche gestört.',
      },
      {
        text: 'Coxibe sind wegen der fehlenden Thrombozytenhemmung auch bei eingeschränkter Nierenfunktion unbedenklich.',
        correct: false,
        explanation: 'Die renale Prostaglandinsynthese läuft wesentlich über COX-2; die Nierenwirkung bleibt bestehen.',
      },
      {
        text: 'Metamizol wirkt gut gegen viszerale Koliken und kaum auf die plasmatische Gerinnung.',
        correct: true,
        explanation: 'Es wirkt zusätzlich spasmolytisch; die seltene Agranulozytose ist die entscheidende Gefahr.',
      },
      {
        text: 'Paracetamol wirkt antiphlogistisch wie die NSAR.',
        correct: false,
        explanation: 'Es wirkt analgetisch und antipyretisch, peripher jedoch praktisch nicht antiphlogistisch.',
      },
      {
        text: 'Die Hemmung der COX-1 im Magen erklärt Ulkus und Blutung.',
        correct: true,
        explanation: 'Prostaglandin E₂ erhält Schleim, Bikarbonat und Durchblutung; fehlt es, überwiegt die Säurewirkung.',
      },
    ],
  },
  {
    id: 'mtf-multimodal',
    type: 'mtf',
    stem: 'Zur multimodalen Analgesie und zu den Ko-Analgetika:',
    items: [
      {
        text: 'Ketamin wirkt als NMDA-Antagonist gegen zentrale Sensibilisierung und Hyperalgesie.',
        correct: true,
        explanation: 'Deshalb ist es bei opioidgewöhnten Patienten und nach hohen Remifentanildosen sinnvoll.',
      },
      {
        text: 'Eine Basalrate in der patientenkontrollierten Analgesie erhöht bei opioidnaiven Patienten die Sicherheit.',
        correct: false,
        explanation: 'Sie hebt den Schutzmechanismus auf: Ein sedierter Patient fordert keinen Bolus mehr an, die Infusion läuft weiter.',
      },
      {
        text: 'Dexamethason verlängert periphere Nervenblockaden und wirkt zugleich antiemetisch.',
        correct: true,
        explanation: 'Zu bedenken ist der Blutzuckeranstieg, besonders beim Diabetiker.',
      },
      {
        text: 'α₂-Agonisten wie Clonidin wirken analgetisch, führen aber regelhaft zur Atemdepression.',
        correct: false,
        explanation: 'Sie sedieren und senken den Opioidbedarf ohne wesentliche Atemdepression; Bradykardie und Hypotension sind die Grenzen.',
      },
      {
        text: 'Basisanalgetika wirken am besten nach festem Zeitschema statt nach Bedarf.',
        correct: true,
        explanation: 'Die regelmäßige Gabe hält den Spiegel, während die Bedarfsgabe dem Schmerz hinterherläuft.',
      },
    ],
  },
  {
    id: 'sba-naloxon',
    type: 'sba',
    stem: 'Eine Patientin atmet im Aufwachraum nach Piritramid mit einer Frequenz von 5 je Minute und ist schwer erweckbar. Welches Vorgehen ist richtig?',
    options: [
      'Naloxon 0,4 mg als Bolus intravenös, danach Verlegung auf Station',
      'Naloxon in Schritten von etwa 0,04 mg titrieren, bis ein ausreichendes Atemmuster besteht, und weiter überwachen',
      'Flumazenil geben, da eine Mischintoxikation wahrscheinlich ist',
      'Abwarten unter Sauerstoffgabe, da die Sättigung normal ist',
      'Doxapram als Atemstimulans geben',
    ],
    answer: 1,
    explanation:
      'Ziel der Antagonisierung ist ein ausreichendes Atemmuster, nicht ein wacher und schmerzgeplagter Patient; deshalb wird in Schritten von etwa 0,04 mg titriert. Ein voller Bolus hebt die Analgesie auf und löst Schmerz, Hypertonie und Tachykardie aus. Da Naloxon höchstens etwa 60 min wirkt und damit kürzer als Piritramid, ist eine weitere Überwachung nötig. Flumazenil wirkt nur an Benzodiazepinrezeptoren, und die Sauerstoffgabe verschleiert die Hypoventilation, während der paCO₂ weiter steigt.',
  },
  {
    id: 'sba-rotation',
    type: 'sba',
    stem: 'Ein Patient erhält 60 mg Morphin oral am Tag und soll wegen Übelkeit auf Hydromorphon oral umgestellt werden. Welche Startdosis ist am ehesten angemessen?',
    options: [
      'Etwa 8 mg am Tag, die errechnete äquianalgetische Dosis',
      'Etwa 6 mg am Tag, also die errechnete Dosis um rund ein Viertel vermindert, danach titrieren',
      'Etwa 24 mg am Tag, da Hydromorphon oral schwächer wirkt als Morphin oral',
      'Etwa 60 mg am Tag, da die Substanzen äquipotent sind',
      'Umstellung ohne Umrechnung nach Wirkung, beginnend mit der üblichen Einzeldosis bei opioidnaiven Patienten',
    ],
    answer: 1,
    explanation:
      '60 mg Morphin oral entsprechen etwa 20 mg Morphin i.v. und damit rechnerisch etwa 8 mg Hydromorphon oral (Potenz 7,5 gegenüber Morphin i.v.). Wegen unvollständiger Kreuztoleranz wird diese Dosis um 25 bis 50 % vermindert, also auf etwa 6 mg am Tag, und danach titriert, mit einer Bedarfsdosis von etwa einem Sechstel der Tagesdosis. Hydromorphon oral ist potenter als Morphin oral, nicht schwächer.',
  },
  {
    id: 'sba-buprenorphin',
    type: 'sba',
    stem: 'Welche Aussage zu Buprenorphin trifft zu?',
    options: [
      'Es ist ein voller Agonist am μ-Rezeptor mit besonders kurzer Wirkdauer',
      'Wegen der hohen Rezeptoraffinität ist eine Antagonisierung nur mit hohen, titrierten Naloxondosen möglich',
      'Es führt dosisunabhängig zu einer linear zunehmenden Atemdepression',
      'Die sublinguale Gabe ist unwirksam, da der First-Pass-Effekt die Substanz entfernt',
      'Vor einer Operation soll die Substitutionsdosis grundsätzlich abgesetzt werden',
    ],
    answer: 1,
    explanation:
      'Buprenorphin ist Partialagonist am μ- und Antagonist am κ-Rezeptor, wirkt sechs bis acht Stunden und zeigt einen Ceiling-Effekt, auch für die Atemdepression. Seine hohe Rezeptoraffinität verdrängt Naloxon in üblicher Dosis nicht, sodass eine Antagonisierung hohe, titrierte Dosen und meist eine Infusion erfordert. Die sublinguale Gabe ist der übliche Weg, weil sie den First-Pass-Effekt umgeht; eine Substitution wird perioperativ fortgeführt.',
  },
  {
    id: 'sba-hyperalgesie',
    type: 'sba',
    stem: 'Nach einer achtstündigen Operation mit hoch dosiertem Remifentanil klagt der Patient über starke Schmerzen, die auf steigende Opioiddosen kaum ansprechen. Was erklärt den Befund am besten?',
    options: [
      'Eine opioidinduzierte Hyperalgesie mit gesenkter Schmerzschwelle',
      'Eine Kumulation von Remifentanil in den peripheren Kompartimenten',
      'Ein Ceiling-Effekt des Remifentanils',
      'Eine Antagonisierung durch den aktiven Metaboliten',
      'Eine unerkannte Niereninsuffizienz mit Kumulation aktiver Metaboliten',
    ],
    answer: 0,
    explanation:
      'Nach hoch dosiertem Remifentanil treten akute Toleranz und opioidinduzierte Hyperalgesie früh auf. Die Hyperalgesie senkt die Schmerzschwelle und spricht nicht auf eine Dosissteigerung an, sondern auf Dosisreduktion, Ketamin und Regionalverfahren. Remifentanil kumuliert nicht, hat als voller Agonist kein Ceiling, und sein Metabolit Remifentanilsäure ist praktisch unwirksam.',
  },
]

export default questions
