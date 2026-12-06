import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-puffer',
    type: 'mtf',
    stem: 'Zu den Puffersystemen des Blutes:',
    items: [
      {
        text: 'Das Bikarbonatsystem stellt mehr als die Hälfte der Pufferkapazität des Blutes.',
        correct: true,
        explanation: 'Etwa 53 %; es folgen Hämoglobin mit 35 %, Plasmaproteine mit 7 % und Phosphat mit 5 %.',
      },
      {
        text: 'Ein Puffer wirkt am besten, wenn der pH weit vom pK′ entfernt liegt.',
        correct: false,
        explanation: 'Umgekehrt: Die Pufferkapazität ist maximal, wenn pH und pK′ übereinstimmen, also Säure und Base gleich konzentriert vorliegen.',
      },
      {
        text: 'Der Vorteil des Bikarbonatsystems liegt darin, dass es ein offenes System ist.',
        correct: true,
        explanation: 'CO₂ wird abgeatmet und Bikarbonat renal geregelt; beide Seiten sind unabhängig voneinander einstellbar, was den ungünstigen pK′ von 6,1 mehr als ausgleicht.',
      },
      {
        text: 'Desoxygeniertes Hämoglobin puffert schlechter als oxygeniertes.',
        correct: false,
        explanation: 'Es puffert besser (Haldane-Effekt), weshalb das Gewebe das dort anfallende CO₂ gut abfangen kann.',
      },
      {
        text: 'Der Normalwert des pH entspricht einer Protonenkonzentration von etwa 40 nmol/l.',
        correct: true,
        explanation: 'pH 7,4 bedeutet 40 nmol/l, also rund eine Million Mal weniger als die Natriumkonzentration.',
      },
    ],
  },
  {
    id: 'mtf-regulation',
    type: 'mtf',
    stem: 'Zur respiratorischen und renalen Regulation des Säure-Basen-Haushalts:',
    items: [
      {
        text: 'Die zentralen Chemorezeptoren messen unmittelbar den arteriellen pH.',
        correct: false,
        explanation: 'Sie messen den pH der Liquorflüssigkeit, der dem CO₂ folgt, weil CO₂ die Blut-Hirn-Schranke frei passiert, H⁺ und HCO₃⁻ jedoch kaum.',
      },
      {
        text: 'Der größte Teil des filtrierten Bikarbonats wird im proximalen Tubulus zurückgewonnen.',
        correct: true,
        explanation: '85 bis 90 %, vermittelt über den Na⁺/H⁺-Austauscher und die Kohlensäureanhydrase.',
      },
      {
        text: 'Die Ammoniumausscheidung ist bei chronischer Azidose steigerungsfähig.',
        correct: true,
        explanation: 'Aus Glutamin gebildeter Ammoniak bindet Protonen; dieser Weg nimmt über Tage auf ein Mehrfaches zu und trägt dann zwei Drittel der Netto-Säureausscheidung.',
      },
      {
        text: 'Täglich müssen etwa 15 000 mmol nichtflüchtiger Säuren renal ausgeschieden werden.',
        correct: false,
        explanation: '15 000 mmol betrifft das flüchtige CO₂ über die Lunge. Renal auszuscheiden sind 50 bis 100 mmol nichtflüchtiger Säuren.',
      },
      {
        text: 'Acetazolamid erzeugt eine metabolische Azidose mit normaler Anionenlücke.',
        correct: true,
        explanation: 'Die Hemmung der Kohlensäureanhydrase verhindert die proximale Bikarbonatrückresorption; Chlorid ersetzt die Ladung, der Urin wird alkalisch.',
      },
    ],
  },
  {
    id: 'mtf-primaerstoerungen',
    type: 'mtf',
    stem: 'Zu den Primärstörungen und ihrer Kompensation:',
    items: [
      {
        text: 'Bewegen sich pH und PaCO₂ in dieselbe Richtung, liegt eine metabolische Störung vor.',
        correct: true,
        explanation: 'Dann kompensiert der PaCO₂ nur. Bei gegenläufiger Bewegung ist er die Ursache, die Störung also respiratorisch.',
      },
      {
        text: 'Eine Kompensation kann den pH übersteigen und ins Gegenteil verkehren.',
        correct: false,
        explanation: 'Kompensation normalisiert den pH nie vollständig und überkompensiert nie. Ein normaler pH bei abweichenden Werten spricht für eine kombinierte Störung.',
      },
      {
        text: 'Bei einem Bikarbonat von 14 mmol/l erwartet die Winter-Formel einen PaCO₂ von etwa 29 mmHg.',
        correct: true,
        explanation: '1,5 · 14 + 8 = 29 mmHg, entsprechend etwa 3,9 kPa, mit einem Streubereich von ± 2 mmHg.',
      },
      {
        text: 'Bei chronischer respiratorischer Azidose steigt das Bikarbonat um etwa 1 mmol/l je 10 mmHg PaCO₂.',
        correct: false,
        explanation: 'Das gilt akut. Chronisch sind es etwa 4 mmol/l je 10 mmHg, weil die renale Kompensation Tage braucht, dann aber kräftig ist.',
      },
      {
        text: 'Die Schwangerschaft geht physiologisch mit einer kompensierten respiratorischen Alkalose einher.',
        correct: true,
        explanation: 'Progesteronbedingt fällt der PaCO₂ auf etwa 4,1 kPa, das Bikarbonat kompensatorisch auf 18 bis 22 mmol/l; die Pufferreserve ist dadurch vermindert.',
      },
    ],
  },
  {
    id: 'mtf-anionenluecke',
    type: 'mtf',
    stem: 'Zur Anionenlücke:',
    items: [
      {
        text: 'Sie berechnet sich als Natrium minus der Summe aus Chlorid und Bikarbonat.',
        correct: true,
        explanation: 'Normal 8 bis 16 mmol/l; sie bildet die nicht gemessenen Anionen ab, überwiegend die negative Ladung des Albumins.',
      },
      {
        text: 'Eine Hypalbuminämie vergrößert die Anionenlücke.',
        correct: false,
        explanation: 'Sie verkleinert die Ausgangslücke, weil Albumin ihr Hauptbestandteil ist. Je 10 g/l unter 40 g/l muss um 2,5 mmol/l nach oben korrigiert werden.',
      },
      {
        text: 'Eine Diarrhö führt typischerweise zu einer Azidose mit normaler Anionenlücke.',
        correct: true,
        explanation: 'Bikarbonat geht über den Darm verloren, Chlorid ersetzt die Ladung; es entsteht eine hyperchlorämische Azidose.',
      },
      {
        text: 'Eine Delta-Ratio von 0,3 spricht für eine reine Ketoazidose.',
        correct: false,
        explanation: 'Unter 0,4 spricht für eine überwiegend hyperchlorämische Azidose. Eine reine Additionsazidose liegt bei 1 bis 2.',
      },
      {
        text: 'Methanol und Ethylenglykol vergrößern sowohl die Anionen- als auch die osmolale Lücke.',
        correct: true,
        explanation: 'Die Muttersubstanz wirkt osmotisch, die sauren Metabolite vergrößern die Anionenlücke; im Frühstadium kann Letztere noch normal sein.',
      },
    ],
  },
  {
    id: 'mtf-stewart',
    type: 'mtf',
    stem: 'Zum Stewart-Ansatz:',
    items: [
      {
        text: 'Die unabhängigen Größen sind die starke Ionendifferenz, die schwachen Säuren und der PaCO₂.',
        correct: true,
        explanation: 'pH und Bikarbonat sind in diesem Modell abhängige Größen, also Folge und nicht Ursache.',
      },
      {
        text: 'NaCl 0,9 % hat eine starke Ionendifferenz von etwa 24 mmol/l.',
        correct: false,
        explanation: 'Sie beträgt null: 154 mmol Natrium stehen 154 mmol Chlorid gegenüber. Balancierte Lösungen erreichen nach Metabolisierung ihrer Anionen etwa 24 bis 30 mmol/l.',
      },
      {
        text: 'Eine Hypalbuminämie wirkt für sich genommen alkalotisch.',
        correct: true,
        explanation: 'Albumin ist eine schwache Säure; fehlt sie, verschiebt sich das Gleichgewicht zur alkalischen Seite. Beim kritisch Kranken maskiert das eine gleichzeitige Azidose.',
      },
      {
        text: 'Eine Lücke der starken Ionen über 2 mmol/l spricht für unbekannte starke Anionen.',
        correct: true,
        explanation: 'Sie berücksichtigt Albumin, Phosphat und Laktat bereits und weist damit zuverlässiger als die Anionenlücke auf Ketone, Salicylat oder Sepsisanionen hin.',
      },
      {
        text: 'Erbrechen senkt die starke Ionendifferenz.',
        correct: false,
        explanation: 'Der Chloridverlust erhöht sie und wirkt damit alkalotisch; das ist die Stewart-Erklärung der Magensaftalkalose.',
      },
    ],
  },
  {
    id: 'sba-bga-kombiniert',
    type: 'sba',
    stem: 'Eine Blutgasanalyse zeigt pH 7,30, PaCO₂ 3,3 kPa (25 mmHg), HCO₃⁻ 12 mmol/l, Natrium 140, Chlorid 100, Albumin 40 g/l. Wie lautet die Einordnung?',
    options: [
      'Reine metabolische Azidose mit vergrößerter Anionenlücke und erwartungsgemäßer Kompensation',
      'Metabolische Azidose mit normaler Anionenlücke',
      'Kombinierte metabolische und respiratorische Azidose',
      'Metabolische Azidose mit zusätzlicher respiratorischer Alkalose',
    ],
    answer: 0,
    explanation:
      'Die Anionenlücke beträgt 140 − (100 + 12) = 28 mmol/l, ist also deutlich vergrößert. Nach Winter wäre ein PaCO₂ von 1,5 · 12 + 8 = 26 mmHg zu erwarten; gemessen sind 25 mmHg, die Kompensation ist also erwartungsgemäß. Eine zusätzliche respiratorische Alkalose läge erst bei deutlich niedrigerem PaCO₂ vor.',
  },
  {
    id: 'sba-copd',
    type: 'sba',
    stem: 'Ein Patient mit bekannter COPD wird nach Aspiration beatmet. Blutgase: pH 7,36, PaCO₂ 8,0 kPa (60 mmHg), HCO₃⁻ 33 mmol/l. Was ist das richtige Vorgehen?',
    options: [
      'Atemminutenvolumen steigern, bis der PaCO₂ 5,3 kPa erreicht',
      'Beatmung auf den gewohnten PaCO₂ des Patienten ausrichten',
      'Natriumbikarbonat geben, da der pH noch im unteren Normbereich liegt',
      'Acetazolamid geben, um das Bikarbonat rasch zu senken',
    ],
    answer: 1,
    explanation:
      'Die Werte zeigen eine chronisch kompensierte respiratorische Azidose: Das Bikarbonat ist über Tage angehoben worden. Eine rasche Normoventilation ließe eine ausgeprägte metabolische Alkalose zurück, mit Linksverschiebung der Sauerstoffbindungskurve, Hypokaliämie und Krampfneigung. Bikarbonat wäre hier falsch; Acetazolamid kommt allenfalls bei ausgeprägter Alkalose im Verlauf in Betracht.',
  },
  {
    id: 'sba-stewart-infusion',
    type: 'sba',
    stem: 'Ein Patient erhält intraoperativ 4 l NaCl 0,9 %. Die Kontroll-Blutgasanalyse zeigt pH 7,29, PaCO₂ 5,1 kPa, HCO₃⁻ 18 mmol/l, Chlorid 116 mmol/l, Laktat 1,0 mmol/l. Welche Erklärung trifft zu?',
    options: [
      'Laktatazidose bei okkulter Minderperfusion',
      'Hyperchlorämische Azidose durch die niedrige starke Ionendifferenz der Infusionslösung',
      'Renal tubuläre Azidose',
      'Respiratorische Azidose bei Hypoventilation',
    ],
    answer: 1,
    explanation:
      'NaCl 0,9 % hat eine SID von null und senkt damit die SID des Plasmas; die Anionenlücke bleibt normal, das Chlorid steigt. Das Laktat ist normal, der PaCO₂ ebenfalls. Konsequenz ist der Wechsel auf eine balancierte Vollelektrolytlösung, nicht die Gabe von Bikarbonat.',
  },
  {
    id: 'sba-bikarbonat',
    type: 'sba',
    stem: 'Bei welcher Konstellation ist die Gabe von Natriumbikarbonat am ehesten gerechtfertigt?',
    options: [
      'Laktatazidose im septischen Schock bei pH 7,25 unter laufender Katecholamintherapie',
      'Diabetische Ketoazidose mit pH 7,15 unter Insulin- und Volumentherapie',
      'Hyperkaliämie von 7,0 mmol/l mit metabolischer Azidose bei pH 7,05',
      'Hyperchlorämische Azidose nach großen Mengen Kochsalzlösung',
    ],
    answer: 2,
    explanation:
      'Bei Hyperkaliämie mit metabolischer Azidose verschiebt Bikarbonat Kalium nach intrazellulär und behandelt zugleich die Azidose. Bei Laktat- und Ketoazidose wird die Ursache behandelt; Bikarbonat verbessert dort die Prognose nicht und kann über entstehendes CO₂ eine intrazelluläre Azidose verstärken. Die hyperchlorämische Azidose wird durch Wahl der Infusionslösung behandelt.',
  },
]

export default questions
