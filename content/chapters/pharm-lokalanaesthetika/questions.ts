import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'la-mtf-1',
    type: 'mtf',
    stem: 'Zur Wirkung am Natriumkanal:',
    items: [
      {
        text: 'Die Bindungsstelle liegt im Inneren des Kanals und ist nur vom Zytoplasma her erreichbar.',
        correct: true,
        explanation: 'Deshalb muss die ungeladene Base die Membran durchdringen und wird innen wieder protoniert.',
      },
      {
        text: 'Lokalanästhetika senken das Ruhemembranpotenzial.',
        correct: false,
        explanation: 'Die Ruhespannung bleibt unverändert; verhindert wird der schnelle Natriumeinstrom beim Aufstrich.',
      },
      {
        text: 'Die Bindung erfolgt bevorzugt am offenen und am inaktivierten Kanal.',
        correct: true,
        explanation: 'Daraus folgt die frequenzabhängige Blockade.',
      },
      {
        text: 'Bupivacain löst sich zwischen zwei Herzaktionen vollständig vom Kanal.',
        correct: false,
        explanation: 'Es braucht dafür über eine Sekunde und sammelt sich deshalb bei höherer Frequenz an.',
      },
      {
        text: 'Lidocain wirkt wegen derselben Frequenzabhängigkeit auch antiarrhythmisch.',
        correct: true,
        explanation: 'Es trifft bevorzugt schnell erregte und depolarisierte Zellen.',
      },
    ],
  },
  {
    id: 'la-mtf-2',
    type: 'mtf',
    stem: 'Zu pKa und Gewebe-pH:',
    items: [
      {
        text: 'Alle gebräuchlichen Lokalanästhetika haben einen pKa über 7,4.',
        correct: true,
        explanation: 'Deshalb liegt bei physiologischem pH stets weniger als die Hälfte als Base vor.',
      },
      {
        text: 'Je niedriger der pKa, desto höher der Anteil der Base und desto schneller der Anschlag.',
        correct: true,
        explanation: 'Mepivacain mit pKa 7,6 schlägt daher schneller an als Bupivacain mit 8,1.',
      },
      {
        text: 'Im entzündeten Gewebe wirkt eine Infiltration besser, weil die Durchblutung erhöht ist.',
        correct: false,
        explanation: 'Der niedrige pH lässt fast alles als Kation vorliegen; die Wirkung bleibt aus.',
      },
      {
        text: 'Ein Zusatz von Bikarbonat beschleunigt den Anschlag.',
        correct: true,
        explanation: 'Der höhere pH verschiebt das Gleichgewicht zur membrangängigen Base.',
      },
      {
        text: 'Die Lipophilie bestimmt den Anschlag, der pKa die Wirkstärke.',
        correct: false,
        explanation: 'Es ist umgekehrt: pKa für den Anschlag, Lipophilie für die Wirkstärke, Proteinbindung für die Dauer.',
      },
    ],
  },
  {
    id: 'la-mtf-3',
    type: 'mtf',
    stem: 'Zum Differenzialblock:',
    items: [
      {
        text: 'Die präganglionär sympathischen B-Fasern werden als Erste blockiert.',
        correct: true,
        explanation: 'Daraus folgen das Wärmegefühl und der Blutdruckabfall zu Beginn der Blockade.',
      },
      {
        text: 'Die motorischen Aα-Fasern brauchen die höchste Konzentration.',
        correct: true,
        explanation: 'Deshalb ist eine verdünnte Lösung in der Geburtshilfe motorisch schonend.',
      },
      {
        text: 'Die sympathische Blockade reicht bei der Spinalanästhesie tiefer als die sensible.',
        correct: false,
        explanation: 'Sie reicht zwei bis vier Segmente höher, nicht tiefer.',
      },
      {
        text: 'Eine myelinisierte Faser muss über mindestens drei Schnürringe blockiert werden.',
        correct: true,
        explanation: 'Sonst überspringt die Erregung den blockierten Abschnitt.',
      },
      {
        text: 'Druckempfinden verschwindet vor dem Schmerzempfinden.',
        correct: false,
        explanation: 'Die Aβ-Fasern für Berührung und Druck fallen später aus als die Schmerzfasern.',
      },
    ],
  },
  {
    id: 'la-mtf-4',
    type: 'mtf',
    stem: 'Zu Dosierung und Resorption:',
    items: [
      {
        text: 'Eine einprozentige Lösung enthält 10 mg/ml.',
        correct: true,
        explanation: '1 % bedeutet 1 g pro 100 ml.',
      },
      {
        text: 'Derselbe Milligrammwert erzeugt interkostal einen höheren Spiegel als subkutan.',
        correct: true,
        explanation: 'Der Interkostalraum ist stark durchblutet und bietet eine große Oberfläche.',
      },
      {
        text: 'Adrenalin 1:200 000 senkt den Spitzenspiegel um etwa ein Drittel.',
        correct: true,
        explanation: 'Zugleich verlängert es die Wirkung und zeigt eine intravasale Lage an.',
      },
      {
        text: 'Die Höchstdosis von Bupivacain beträgt 4,5 mg/kg ohne Adrenalinzusatz.',
        correct: false,
        explanation: 'Für Bupivacain gelten 2 mg/kg; 4,5 mg/kg ist der Wert für Lidocain.',
      },
      {
        text: 'Bei der Tumeszenzanästhesie sind Lidocaindosen bis 35 mg/kg üblich.',
        correct: true,
        explanation: 'Die Resorption aus dem verdünnt infiltrierten Fettgewebe ist sehr langsam; der Spitzenspiegel kommt erst nach Stunden.',
      },
    ],
  },
  {
    id: 'la-mtf-5',
    type: 'mtf',
    stem: 'Zur systemischen Toxizität und ihrer Behandlung:',
    items: [
      {
        text: 'Periorale Taubheit und metallischer Geschmack sind frühe Warnzeichen.',
        correct: true,
        explanation: 'Sie treten bei Lidocain ab etwa 1 µg/ml auf und werden oft vom wachen Patienten berichtet.',
      },
      {
        text: 'Der Abstand zwischen Krampfschwelle und Herzstillstand ist bei Bupivacain am größten.',
        correct: false,
        explanation: 'Er ist bei Bupivacain am kleinsten; die Vorwarnzeit ist daher am kürzesten.',
      },
      {
        text: 'Hypoxie und Azidose verstärken die Toxizität.',
        correct: true,
        explanation: 'Deshalb steht die Oxygenierung vor allen anderen Maßnahmen.',
      },
      {
        text: 'Vasopressin gehört zur Behandlung des Kreislaufversagens bei dieser Vergiftung.',
        correct: false,
        explanation: 'Es ist ausdrücklich zu vermeiden, ebenso Kalziumantagonisten und Betablocker.',
      },
      {
        text: 'Die Lipidemulsion wird mit 1,5 ml/kg als Bolus und anschließend 0,25 ml/kg/min gegeben.',
        correct: true,
        explanation: 'Obergrenze etwa 12 ml/kg in der ersten halben Stunde.',
      },
    ],
  },
  {
    id: 'la-mtf-6',
    type: 'mtf',
    stem: 'Zu besonderen Substanzen und Situationen:',
    items: [
      {
        text: 'Prilocain kann über den Metaboliten o-Toluidin eine Methämoglobinämie auslösen.',
        correct: true,
        explanation: 'Behandelt wird mit Methylenblau 1 bis 2 mg/kg.',
      },
      {
        text: 'Die Pulsoxymetrie zeigt bei schwerer Methämoglobinämie Werte um 85 %.',
        correct: true,
        explanation: 'Methämoglobin absorbiert beide Wellenlängen ähnlich stark; gemessen wird mit der CO-Oxymetrie.',
      },
      {
        text: 'Echte Allergien betreffen überwiegend die Amide.',
        correct: false,
        explanation: 'Sie betreffen fast nur die Ester über den Metaboliten para-Aminobenzoesäure.',
      },
      {
        text: 'In der Schwangerschaft wird die Dosis um etwa ein Drittel reduziert.',
        correct: true,
        explanation: 'Die Nerven sind empfindlicher und der Epiduralraum durch die gestauten Venen kleiner.',
      },
      {
        text: 'Chloroprocain wird in der Leber abgebaut.',
        correct: false,
        explanation: 'Es ist ein Ester und wird von der Plasmacholinesterase gespalten, mit einer Halbwertszeit unter einer Minute.',
      },
    ],
  },
  {
    id: 'la-sba-1',
    type: 'sba',
    stem: 'Zwei Minuten nach einer Plexusblockade mit 30 ml Ropivacain 0,75 % klagt die Patientin über Ohrensausen und einen metallischen Geschmack, danach zuckt sie periodisch. Was ist der erste Schritt?',
    options: [
      'Lipidemulsion 20 % als Bolus geben',
      'Injektion beenden, Hilfe rufen und mit 100 % Sauerstoff beatmen',
      'Propofol 2 mg/kg zur Durchbrechung des Krampfanfalls',
      'Adrenalin 1 mg intravenös',
      'Natriumbikarbonat zur Pufferung',
    ],
    answer: 1,
    explanation:
      'Die Reihenfolge der Checkliste beginnt mit dem Beenden der Zufuhr, dem Rufen von Hilfe und der Oxygenierung; Hypoxie und Azidose verschlimmern jede weitere Maßnahme. Die Lipidemulsion folgt unmittelbar danach, der Krampfanfall wird mit einem Benzodiazepin behandelt, und Adrenalin wird in kleinen Dosen unter 1 µg/kg gegeben.',
  },
  {
    id: 'la-sba-2',
    type: 'sba',
    stem: 'Ein Patient mit einem entzündeten Panaritium am Zeigefinger soll zur Inzision anästhesiert werden. Welches Vorgehen ist am sinnvollsten?',
    options: [
      'Infiltration des entzündeten Bezirks mit Lidocain 1 %',
      'Infiltration mit Bupivacain 0,5 %, da stärker wirksam',
      'Leitungsanästhesie proximal des entzündeten Bezirks',
      'Zusatz von Adrenalin, um die Resorption zu verzögern',
      'Höhere Konzentration von Lidocain 2 % in den Entzündungsherd',
    ],
    answer: 2,
    explanation:
      'Im sauren Gewebe liegt fast alles als Kation vor, das die Membran nicht durchdringt; eine Infiltration bleibt deshalb unwirksam, unabhängig von Substanz und Konzentration. Die Leitungsanästhesie außerhalb des entzündeten Bezirks umgeht das Problem.',
  },
  {
    id: 'la-sba-3',
    type: 'sba',
    stem: 'Für einen 80 kg schweren Patienten soll eine Infiltration mit Lidocain ohne Adrenalinzusatz erfolgen. Wie viel Milliliter einer einprozentigen Lösung dürfen höchstens gegeben werden?',
    options: ['16 ml', '24 ml', '36 ml', '56 ml', '72 ml'],
    answer: 2,
    explanation:
      'Die Höchstdosis beträgt 4,5 mg/kg, also 360 mg. Eine einprozentige Lösung enthält 10 mg/ml, es sind also 36 ml. Mit Adrenalinzusatz wären es 7 mg/kg, also 560 mg oder 56 ml.',
  },
  {
    id: 'la-mtf-7',
    type: 'mtf',
    stem: 'Zur Plasmaproteinbindung und Elimination der Lokalanästhetika:',
    items: [
      {
        text: 'Lokalanästhetika werden überwiegend an α₁-saures Glykoprotein gebunden.',
        correct: true,
        explanation: 'Albumin bindet mit hoher Kapazität, aber niedriger Affinität und trägt weniger bei.',
      },
      {
        text: 'Eine Azidose erhöht den freien Anteil im Plasma.',
        correct: true,
        explanation: 'Sie löst die Substanz von der Proteinbindung und verschiebt zugleich das Gleichgewicht zur geladenen Form.',
      },
      {
        text: 'Beim Neugeborenen ist der freie Anteil bei gleicher Gesamtkonzentration niedriger als beim Erwachsenen.',
        correct: false,
        explanation: 'Er ist höher, weil das α₁-saure Glykoprotein erst nach Monaten Erwachsenenwerte erreicht.',
      },
      {
        text: 'Die Clearance von Lidocain hängt wesentlich von der Leberdurchblutung ab.',
        correct: true,
        explanation: 'Hohe hepatische Extraktion; bei Herzinsuffizienz und unter Betablockade sinkt sie deutlich.',
      },
      {
        text: 'Die Ester werden bei Leberinsuffizienz verzögert abgebaut.',
        correct: false,
        explanation: 'Sie werden von der Plasmacholinesterase gespalten; verzögert ist der Abbau nur bei Cholinesterasemangel.',
      },
    ],
  },
  {
    id: 'la-mtf-8',
    type: 'mtf',
    stem: 'Zu Zusätzen und zur Dauer peripherer Blockaden:',
    items: [
      {
        text: 'Dexamethason 8 mg intravenös verlängert eine periphere Blockade fast so stark wie die perineurale Gabe.',
        correct: true,
        explanation: 'Und ist dafür zugelassen, anders als die perineurale Anwendung.',
      },
      {
        text: 'Natriumbikarbonat verlängert die Wirkdauer der Blockade.',
        correct: false,
        explanation: 'Es beschleunigt nur den Anschlag, indem es den Anteil der freien Base erhöht.',
      },
      {
        text: 'Perineural gegebene Opioide verlängern die Blockade peripherer Nerven kaum.',
        correct: true,
        explanation: 'Periphere Nerven tragen kaum Opioidrezeptoren; eine Ausnahme ist Buprenorphin.',
      },
      {
        text: 'Adrenalin verlängert Bupivacain stärker als Lidocain.',
        correct: false,
        explanation: 'Umgekehrt: Bei langwirksamen Substanzen bestimmt die Gewebebindung die Dauer, der Zugewinn ist gering.',
      },
      {
        text: 'Eine Tachyphylaxie spricht gegen wiederholte Bolusgaben nach Bedarf und für eine kontinuierliche Infusion.',
        correct: true,
        explanation: 'Das Wiederauftreten des Schmerzes vor der nächsten Gabe bahnt die nozizeptive Übertragung.',
      },
    ],
  },
  {
    id: 'la-mtf-9',
    type: 'mtf',
    stem: 'Zur Oberflächenanästhesie und zur intravenösen Regionalanästhesie:',
    items: [
      {
        text: 'EMLA erreicht unter Okklusion nach 60 min eine Tiefe von etwa 3 mm.',
        correct: true,
        explanation: 'Nach 120 min etwa 5 mm; das genügt für Venen- und Lumbalpunktion.',
      },
      {
        text: 'EMLA erzeugt in der ersten Stunde eine Hyperämie und erleichtert damit die Venenpunktion.',
        correct: false,
        explanation: 'Zunächst entsteht eine Vasokonstriktion; die Hyperämie folgt erst nach Entfernen der Creme.',
      },
      {
        text: 'Nach trachealer Applikation entspricht der Spitzenspiegel annähernd dem einer intravenösen Gabe.',
        correct: true,
        explanation: 'Deshalb muss die applizierte Menge in die Höchstdosis eingerechnet werden.',
      },
      {
        text: 'Für die intravenöse Regionalanästhesie ist Bupivacain wegen der langen Wirkdauer besonders geeignet.',
        correct: false,
        explanation: 'Es ist verboten: Bei gelöster Manschette drohen therapierefraktäre Kammerarrhythmien. Verwendet wird Prilocain.',
      },
      {
        text: 'Die Manschette wird frühestens nach 20–30 min und dann in Intervallen geöffnet.',
        correct: true,
        explanation: 'So steigt der Plasmaspiegel nicht schlagartig an.',
      },
    ],
  },
  {
    id: 'la-sba-4',
    type: 'sba',
    stem: 'Eine Patientin am Termin erhält eine Periduralanalgesie. Warum wird die Dosis gegenüber der nicht schwangeren Frau um etwa ein Drittel reduziert?',
    options: [
      'Geringere Konzentration des α₁-sauren Glykoproteins, erhöhte Nervenempfindlichkeit und kleineres Epiduralvolumen',
      'Erhöhte Konzentration des α₁-sauren Glykoproteins bei gleichzeitig verminderter hepatischer Clearance',
      'Verminderte Plasmacholinesteraseaktivität mit verlängerter Wirkung der Amide',
      'Erhöhter Liquordruck mit beschleunigter kranialer Ausbreitung',
      'Vermehrte Bindung an fetales Albumin über die Plazenta',
    ],
    answer: 0,
    explanation:
      'Drei unabhängige Gründe wirken zusammen: Die Plasmaexpansion verdünnt das Bindungsprotein und erhöht den freien Anteil, Progesteron steigert die Empfindlichkeit der Nerven, und die gefüllten epiduralen Venengeflechte verkleinern den Epiduralraum.',
  },
  {
    id: 'la-sba-5',
    type: 'sba',
    stem: 'Ein 70 kg schwerer Patient erhält seit zwei Tagen eine kontinuierliche Infusion von Ropivacain 0,2 % über einen Interskalenuskatheter mit 14 ml/h. Er wird zunehmend unruhig und klagt über Ohrensausen. Was ist der erste Schritt?',
    options: [
      'Infusion stoppen und den Patienten überwachen',
      'Lipidemulsion 1,5 ml/kg als Bolus geben',
      'Haloperidol gegen das Delir geben',
      'Katheter ziehen und Lagekontrolle mit Kontrastmittel',
      'Laufrate auf 20 ml/h erhöhen, weil der Block nachlässt',
    ],
    answer: 0,
    explanation:
      '14 ml/h Ropivacain 0,2 % sind 28 mg/h, also 0,4 mg/kg/h – im oberen Bereich. Ohrensausen und Unruhe sind Frühzeichen der systemischen Toxizität, die sich bei Dauerinfusion erst nach ein bis zwei Tagen zeigen kann. Die Infusion wird gestoppt; der Spiegel fällt dann innerhalb von Stunden. Eine Lipidemulsion ist erst bei Krampfanfall oder kardialen Zeichen indiziert.',
  },
  {
    id: 'la-sba-6',
    type: 'sba',
    stem: 'Welcher Zusatz zu einer Lidocainlösung verkürzt den Anschlag einer Blockade am stärksten?',
    options: [
      'Natriumbikarbonat 8,4 %, 1 ml auf 10 ml',
      'Dexamethason 4 mg',
      'Clonidin 1 µg/kg',
      'Adrenalin 1 : 200 000',
      'Buprenorphin 0,3 mg',
    ],
    answer: 0,
    explanation:
      'Die Alkalisierung erhöht den Anteil der membrangängigen freien Base und verkürzt den Anschlag um einige Minuten. Bei Bupivacain sind nur 0,1 ml auf 10 ml möglich, weil die Base sonst ausfällt. Die übrigen Zusätze verlängern die Dauer, beschleunigen aber den Anschlag nicht.',
  },
]

export default questions
