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
  {
    id: 'mtf-laktat',
    type: 'mtf',
    stem: 'Zum Laktatstoffwechsel:',
    items: [
      {
        text: 'Die Umwandlung von Pyruvat zu Laktat setzt ein Proton frei.',
        correct: false,
        explanation: 'Sie verbraucht ein Proton. Die Protonen der Azidose stammen aus der Hydrolyse von ATP zu ADP und anorganischem Phosphat, nicht aus der Laktatbildung.',
      },
      {
        text: 'Die Leber baut den größten Teil des anfallenden Laktats ab.',
        correct: true,
        explanation: 'Etwa 60 %, überwiegend als Gluconeogenese im Cori-Zyklus; die Niere trägt rund 30 % bei, Herz- und Skelettmuskel verbrennen Laktat als Substrat.',
      },
      {
        text: 'Ein Laktat von 3 mmol/l erklärt eine Basenabweichung von −10 mmol/l.',
        correct: false,
        explanation: 'Dafür ist der Beitrag zu klein. Bis in die Nähe von 10 mmol/l verschiebt Laktat die Basenabweichung kaum; eine deutliche Azidose bei mäßiger Hyperlaktatämie spricht für eine zweite Ursache.',
      },
      {
        text: 'Salbutamol kann das Laktat ohne Minderperfusion ansteigen lassen.',
        correct: true,
        explanation: 'Die β₂-Stimulation steigert Glykogenolyse und Na⁺/K⁺-ATPase-Aktivität und damit den glykolytischen Fluss; der Anstieg liegt typischerweise bei 1 bis 3 mmol/l, der pH ändert sich wenig. Das entspricht Typ B2 nach Cohen und Woods.',
      },
      {
        text: 'In der Sepsis kann das Laktat durch eine gehemmte Pyruvatdehydrogenase steigen.',
        correct: true,
        explanation: 'Zytokine und Endotoxin hemmen das Enzym, sodass Pyruvat trotz ausreichendem Sauerstoffangebot zu Laktat reduziert wird. Das Laktat ist deshalb ein Marker des gestörten Stoffwechsels und kein Beweis für Gewebehypoxie.',
      },
    ],
  },
  {
    id: 'mtf-alphastat',
    type: 'mtf',
    stem: 'Zur Temperaturabhängigkeit der Blutgase:',
    items: [
      {
        text: 'Kühlt Blut ab, steigt der pH.',
        correct: true,
        explanation: 'Die Dissoziation ist endotherm; bei Abkühlung verschiebt sich das Gleichgewicht zur undissoziierten Säure. Je °C steigt der pH um etwa 0,015 Einheiten.',
      },
      {
        text: 'Das Blutgasgerät misst die Probe bei der Temperatur des Patienten.',
        correct: false,
        explanation: 'Es thermostatisiert jede Probe auf 37 °C. Beim gekühlten Patienten weist es deshalb einen zu niedrigen pH und zu hohe Partialdrücke aus.',
      },
      {
        text: 'Bei Alpha-stat wird der bei 37 °C gemessene Wert als Zielwert genommen.',
        correct: true,
        explanation: 'Ziel sind pH 7,40 und PaCO₂ 5,3 kPa im Gerätewert. Der pH beim gekühlten Patienten liegt dann höher, der Ladungszustand der Imidazolgruppen bleibt aber erhalten.',
      },
      {
        text: 'pH-stat erfordert in der Hypothermie eine Zufuhr von CO₂ oder eine Hypoventilation.',
        correct: true,
        explanation: 'Weil der pH beim gekühlten Patienten von sich aus steigt, muss CO₂ zugeführt werden, um ihn auf 7,40 zu halten. Das erhöht die Hirndurchblutung, was bei Mikroembolien nachteilig ist.',
      },
      {
        text: 'Der Sauerstoffgehalt des Blutes fällt in der Hypothermie in demselben Maß wie der PaO₂.',
        correct: false,
        explanation: 'Nein. Löslichkeit und Hämoglobinaffinität steigen in der Kälte erheblich, sodass der Gehalt nahezu gleich bleibt, obwohl der Partialdruck deutlich fällt. Die Sättigung ist dort der verlässlichere Orientierungswert.',
      },
    ],
  },
  {
    id: 'sba-urin-anionenluecke',
    type: 'sba',
    stem: 'Eine Patientin hat eine metabolische Azidose mit normaler Anionenlücke. Im Urin: Natrium 55, Kalium 25, Chlorid 45 mmol/l, Urin-pH 6,0. Welche Deutung trifft zu?',
    options: [
      'Bikarbonatverlust über den Darm, da der Urin-pH nicht sauer ist',
      'Distale renal tubuläre Azidose, da die Urin-Anionenlücke positiv ist',
      'Hyperchlorämische Azidose nach Kochsalzinfusion',
      'Additionsazidose durch Ketone, da der Urin-pH über 5,5 liegt',
    ],
    answer: 1,
    explanation:
      'Die Urin-Anionenlücke beträgt (55 + 25) − 45 = +35 mmol/l. Bei erhaltener renaler Säureausscheidung wäre sie negativ, weil viel Ammonium zusammen mit Chlorid ausgeschieden wird. Eine positive Lücke zeigt die fehlende Ammoniumausscheidung der distalen renal tubulären Azidose. Der Urin-pH allein trägt hier nicht, weil er auch bei intestinalem Verlust nahezu neutral sein kann.',
  },
  {
    id: 'sba-kopenhagen',
    type: 'sba',
    stem: 'Warum sollen die Regeln der Boston-Schule nicht mit dem Standard-Basenüberschuss gerechnet werden?',
    options: [
      'Weil der Standard-Basenüberschuss nur bei respiratorischen Störungen gilt',
      'Weil der Standard-Basenüberschuss schon auf einen PaCO₂ von 40 mmHg bezogen ist und die Korrektur sonst zweimal eingeht',
      'Weil die Boston-Formeln aus theoretischen Ableitungen stammen und der Basenüberschuss aus Messungen',
      'Weil der Standard-Basenüberschuss keine metabolische Komponente abbildet',
    ],
    answer: 1,
    explanation:
      'Boston rechnet mit dem aktuellen Bikarbonat, Kopenhagen mit dem auf 5,3 kPa bezogenen Standard-Basenüberschuss. Setzt man letzteren in eine Boston-Formel ein, wird die CO₂-Korrektur doppelt gerechnet, und der Fehler wächst mit der Abweichung des PaCO₂. Umgekehrt sind die Boston-Formeln die empirischen, aus Messreihen gewonnenen, die Kopenhagener die rechnerisch abgeleiteten.',
  },
  {
    id: 'mtf-metabolische-alkalose',
    type: 'mtf',
    stem: 'Metabolische Alkalose:',
    items: [
      { text: 'Sie besteht nur fort, wenn ein Faktor die renale Bikarbonatausscheidung verhindert.', correct: true, explanation: 'Volumenmangel, Chloridmangel, Kaliummangel oder Mineralokortikoidüberschuss unterhalten sie.' },
      { text: 'Ein Urinchlorid unter 20 mmol/l spricht für die chloridsensible Form.', correct: true, explanation: 'Erbrechen, Magensonde, posthyperkapnisch; sie spricht auf Natriumchlorid und Kalium an.' },
      { text: 'Das Urinnatrium ist bei Erbrechen zuverlässiger als das Urinchlorid.', correct: false, explanation: 'Natrium wird zusammen mit Bikarbonat ausgeschieden und kann trotz Volumenmangel hoch sein.' },
      { text: 'Der PaCO₂ steigt kompensatorisch um etwa 0,09 kPa je mmol/l Bikarbonat über der Norm.', correct: true, explanation: 'Oberhalb von etwa 7,5 kPa wird kaum kompensiert, weil die Hypoxie die Hypoventilation bremst.' },
      { text: 'Natriumchlorid 0,9 % ist bei metabolischer Alkalose kontraindiziert.', correct: false, explanation: 'Es ist beim chloridsensiblen Typ die Behandlung: SID von null, Ausgleich des Chloridmangels.' },
    ],
  },
  {
    id: 'sba-alkalose-ursache',
    type: 'sba',
    stem: 'Beatmeter Patient, pH 7,52, HCO₃⁻ 36 mmol/l, Kalium 2,9 mmol/l, Urinchlorid 42 mmol/l, kein Diuretikum seit Tagen. Welche Einordnung passt?',
    options: [
      'Chloridresistente Alkalose; Kalium und Magnesium ersetzen, Mineralokortikoidüberschuss klären.',
      'Chloridsensible Alkalose; Natriumchlorid 0,9 % behebt die Störung.',
      'Respiratorische Alkalose mit metabolischer Kompensation.',
      'Zu erwarten ist ein PaCO₂ von 4,0 kPa.',
      'Der Befund ist ohne klinische Bedeutung.',
    ],
    answer: 0,
    explanation: 'Ein Urinchlorid über 20 mmol/l ohne laufende Diuretikatherapie spricht für die chloridresistente Form, hier bei schwerer Hypokaliämie. Erwartet wird ein erhöhter PaCO₂ um 6,4 kPa. Die Alkalose erschwert die Entwöhnung und verschiebt die Sauerstoffbindungskurve nach links.',
  },
  {
    id: 'mtf-alkalose-folgen',
    type: 'mtf',
    stem: 'Folgen einer ausgeprägten Alkalose:',
    items: [
      { text: 'Die Sauerstoffbindungskurve verschiebt sich nach links.', correct: true, explanation: 'Das Hämoglobin gibt im Gewebe weniger Sauerstoff ab.' },
      { text: 'Der zerebrale Blutfluss nimmt bei respiratorischer Alkalose ab.', correct: true, explanation: 'Der Blutfluss folgt dem PaCO₂; genau das nutzt die Hyperventilation beim erhöhten Hirndruck.' },
      { text: 'Das Serumkalium steigt.', correct: false, explanation: 'Kalium wandert gegen Protonen nach intrazellulär, je 0,1 pH-Einheiten um etwa 0,4 mmol/l.' },
      { text: 'Das ionisierte Kalzium fällt.', correct: true, explanation: 'Albumin gibt Protonen ab und bindet dafür Kalzium; es drohen Parästhesien und Tetanie.' },
      { text: 'Die Krampfschwelle steigt.', correct: false, explanation: 'Sie sinkt; zusammen mit der Vasokonstriktion begünstigt das zerebrale Krampfanfälle.' },
    ],
  },
  {
    id: 'sba-zitrat',
    type: 'sba',
    stem: 'Zitrat aus Transfusion oder regionaler Antikoagulation: Welche Aussage trifft zu?',
    options: [
      'Bei erhaltener Leberfunktion entsteht eine Alkalose, bei Leberversagen eine Zitratakkumulation mit Azidose und Hypokalzämie.',
      'Zitrat führt immer zur Azidose.',
      'Zitrat wird renal unverändert ausgeschieden.',
      'Ein Verhältnis von Gesamt- zu ionisiertem Kalzium über 2,5 schließt eine Zitratakkumulation aus.',
      'Die Leberfunktion spielt für den Zitratstoffwechsel keine Rolle.',
    ],
    answer: 0,
    explanation: 'Zitrat wird in der Leber zu Bikarbonat verstoffwechselt, je drei Millimol zu drei Millimol. Versagt dieser Abbau, akkumuliert Zitrat, bindet ionisiertes Kalzium und erzeugt eine Azidose; das Verhältnis von Gesamt- zu ionisiertem Kalzium über 2,5 ist der Hinweis darauf.',
  },
]

export default questions
