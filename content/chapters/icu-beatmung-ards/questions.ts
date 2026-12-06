import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-typ-ii',
    type: 'mtf',
    stem: 'Zum hyperkapnischen (Typ-II-)Versagen:',
    items: [
      { text: 'Der A-a-Gradient ist bei reinem Ventilationsversagen erhöht.', correct: false, explanation: 'Bei gesunder Lunge bleibt der Gradient normal; die Hypoxämie folgt aus dem erhöhten alveolären CO₂ nach der alveolären Gasgleichung.' },
      { text: 'Eine Hypophosphatämie kann zur Erschöpfung der Atempumpe beitragen.', correct: true, explanation: 'Phosphatmangel schwächt die Zwerchfellkontraktion; ebenso Hypokaliämie und Hypomagnesiämie.' },
      { text: 'Eine dynamische Überblähung erhöht die Atemarbeit.', correct: true, explanation: 'Der intrinsische PEEP muss vor jedem Atemzug überwunden werden, und das abgeflachte Zwerchfell arbeitet ungünstiger.' },
      { text: 'Bei chronischer Hyperkapnie ist ein SpO₂-Ziel von 94 bis 98 Prozent anzustreben.', correct: false, explanation: 'Ziel sind 88 bis 92 Prozent, weil hohe O₂-Gaben den paCO₂ über Aufhebung der hypoxischen Vasokonstriktion und den Haldane-Effekt steigern.' },
      { text: 'Die NIV senkt bei der hyperkapnischen COPD-Exazerbation die Letalität.', correct: true, explanation: 'Gut belegte Indikation, besonders bei pH 7,25 bis 7,35.' },
    ],
  },
  {
    id: 'mtf-druecke',
    type: 'mtf',
    stem: 'Unter volumenkontrollierter Beatmung steigt der Spitzendruck von 25 auf 40 cmH₂O, der Plateaudruck bleibt bei 20 cmH₂O. Mögliche Ursachen:',
    items: [
      { text: 'Bronchospasmus', correct: true, explanation: 'Erhöhte Resistance vergrößert nur die Differenz zwischen Spitzen- und Plateaudruck.' },
      { text: 'Spannungspneumothorax', correct: false, explanation: 'Die Compliance sinkt, Spitzen- und Plateaudruck steigen gemeinsam.' },
      { text: 'Sekretverlegung des Tubus', correct: true, explanation: 'Resistanceproblem: Plateau unverändert.' },
      { text: 'Intubation des rechten Hauptbronchus', correct: false, explanation: 'Das gesamte Volumen geht in eine Lunge, die Compliance halbiert sich, beide Drücke steigen.' },
      { text: 'Erhöhung des Inspirationsflusses', correct: true, explanation: 'Der resistive Druckanteil ist Fluss mal Resistance und steigt mit dem Fluss.' },
    ],
  },
  {
    id: 'mtf-protektiv',
    type: 'mtf',
    stem: 'Zur lungenprotektiven Beatmung:',
    items: [
      { text: 'Das Tidalvolumen wird auf das tatsächliche Körpergewicht bezogen.', correct: false, explanation: 'Bezug ist das ideale Körpergewicht aus Größe und Geschlecht, weil die Lungengröße nicht mit dem Gewicht wächst.' },
      { text: 'Der Driving Pressure entspricht dem Tidalvolumen geteilt durch die Compliance.', correct: true, explanation: 'ΔP = Pplat − PEEP = VT/C; er bezieht das Volumen auf die belüftete Lunge.' },
      { text: 'Permissive Hyperkapnie ist bei erhöhtem intrakraniellem Druck unproblematisch.', correct: false, explanation: 'CO₂ erweitert die Hirngefäße und steigert den Hirndruck; das ist eine Kontraindikation.' },
      { text: 'Atelektrauma entsteht durch zyklisches Öffnen und Schließen von Alveolen.', correct: true, explanation: 'PEEP soll dieses Öffnen und Schließen verhindern.' },
      { text: 'Ein Plateaudruck bis 30 cmH₂O gilt als obere Grenze.', correct: true, explanation: 'Grenze aus den ARDSNet-Daten; bei Adipositas ist der transpulmonale Druck aussagekräftiger.' },
    ],
  },
  {
    id: 'mtf-ards-def',
    type: 'mtf',
    stem: 'Zur Definition des ARDS:',
    items: [
      { text: 'Die Symptomatik beginnt innerhalb einer Woche nach dem auslösenden Ereignis.', correct: true, explanation: 'Zeitkriterium der Berlin- und der globalen Definition.' },
      { text: 'Ein Wedge-Druck über 18 mmHg schließt ein ARDS aus.', correct: false, explanation: 'Das Kriterium wurde 2012 gestrichen; ARDS und Linksherzinsuffizienz können zusammen bestehen.' },
      { text: 'Die globale Definition lässt die Lungensonographie als Bildgebung zu.', correct: true, explanation: 'Damit ist die Diagnose auch ohne Röntgen oder CT möglich.' },
      { text: 'Ein paO₂/FiO₂ von 180 mmHg unter PEEP 10 entspricht einem moderaten ARDS.', correct: true, explanation: 'Moderat: 101 bis 200 mmHg.' },
      { text: 'Pankreatitis ist eine direkte Ursache des ARDS.', correct: false, explanation: 'Indirekt (extrapulmonal) wie Sepsis, Trauma oder Massivtransfusion.' },
    ],
  },
  {
    id: 'sba-bauchlage',
    type: 'sba',
    stem: 'Ein Patient mit Pneumonie-bedingtem ARDS wird seit 12 Stunden mit 6 ml/kg, PEEP 14 und FiO₂ 0,7 beatmet; paO₂ 85 mmHg, Plateau 27 cmH₂O. Welche Maßnahme ist am besten belegt?',
    options: [
      'Inhalatives Stickstoffmonoxid',
      'Bauchlagerung für mindestens 16 Stunden täglich',
      'Hochfrequenzoszillation',
      'Rekrutierungsmanöver mit 45 cmH₂O für zwei Minuten',
      'Sofortige vv-ECMO',
    ],
    answer: 1,
    explanation: 'P/F = 121 mmHg, also unter 150: Die frühe, lange Bauchlage senkte in PROSEVA die Letalität. NO verbessert nur die Oxygenierung, Hochfrequenzoszillation und lange Rekrutierungsmanöver haben geschadet, ECMO ist erst nach Ausschöpfen der konventionellen Therapie und bei schlechteren Werten indiziert.',
  },
  {
    id: 'sba-autopeep',
    type: 'sba',
    stem: 'Ein beatmeter Asthmatiker wird nach Erhöhung der Atemfrequenz hypoton. In der Flusskurve erreicht der exspiratorische Fluss vor dem nächsten Atemzug nicht null. Erste Maßnahme?',
    options: [
      'Volumenbolus und Noradrenalin',
      'PEEP auf 15 cmH₂O erhöhen',
      'Diskonnektion vom Gerät und Verlängerung der Exspirationszeit',
      'Tidalvolumen erhöhen',
      'Thoraxdrainage beidseits',
    ],
    answer: 2,
    explanation: 'Dynamische Überblähung mit intrinsischem PEEP drosselt den venösen Rückstrom. Kurzes Diskonnektieren lässt das gefangene Volumen entweichen; danach Frequenz und Tidalvolumen senken, Inspirationsfluss erhöhen, Bronchospasmus behandeln.',
  },
  {
    id: 'sba-hfno',
    type: 'sba',
    stem: 'Welcher Mechanismus trägt nicht zur Wirkung von High-Flow-Sauerstoff über die Nase bei?',
    options: [
      'Auswaschen des anatomischen Totraums',
      'Geringer flussabhängiger PEEP',
      'Verlässliche FiO₂ durch Fluss über dem inspiratorischen Spitzenfluss',
      'Garantiertes Tidalvolumen',
      'Erwärmung und Anfeuchtung des Atemgases',
    ],
    answer: 3,
    explanation: 'HFNO gibt weder ein Volumen noch eine Druckunterstützung vor; das Tidalvolumen bestimmt der Patient.',
  },
  {
    id: 'mtf-weaning',
    type: 'mtf',
    stem: 'Zur Entwöhnung von der Beatmung:',
    items: [
      { text: 'Tägliche Sedierungspause und Spontanatmungsversuch verkürzen die Beatmungsdauer.', correct: true, explanation: 'Gekoppelte Protokolle (wake up and breathe) sind am besten belegt.' },
      { text: 'Ein rapid shallow breathing index von 60/min/l spricht gegen einen erfolgreichen Versuch.', correct: false, explanation: 'Werte unter 105/min/l sprechen für einen Erfolg.' },
      { text: 'Der Übergang zur Spontanatmung kann ein Lungenödem auslösen.', correct: true, explanation: 'Negativer intrathorakaler Druck steigert Vorlast und linksventrikuläre Nachlast.' },
      { text: 'Prolongierte Entwöhnung bedeutet mehr als drei Versuche oder mehr als sieben Tage.', correct: true, explanation: 'Einteilung der internationalen Konsensuskonferenz: einfach, schwierig, prolongiert.' },
      { text: 'Bei Risikopatienten senkt eine prophylaktische NIV oder HFNO nach Extubation die Reintubationsrate.', correct: true, explanation: 'Belegt bei Hyperkapnie, Adipositas, Herzinsuffizienz und höherem Alter.' },
    ],
  },
  {
    id: 'mtf-asynchronien',
    type: 'mtf',
    stem: 'Zu Asynchronien zwischen Patient und Beatmungsgerät:',
    items: [
      {
        text: 'Die häufigste Ursache einer frustranen Triggerung ist ein intrinsischer PEEP.',
        correct: true,
        explanation: 'Der Patient muss den intrinsischen PEEP erst überwinden, bevor seine Anstrengung die Triggerschwelle erreicht.',
      },
      {
        text: 'Bei frustraner Triggerung ist das Empfindlicherstellen des Triggers die ursächliche Maßnahme.',
        correct: false,
        explanation: 'Das behandelt nur das Symptom und führt leicht zur Autotriggerung. Ursächlich ist, den externen PEEP auf etwa 80 % des intrinsischen anzuheben und die Exspiration zu verlängern.',
      },
      {
        text: 'Eine Doppeltriggerung kann das effektive Tidalvolumen verdoppeln.',
        correct: true,
        explanation: 'Wird der zweite Hub vor vollständiger Exspiration geliefert, addieren sich die Volumina; aus zweimal 6 ml/kg wird ein Atemzug von 12 ml/kg bei unveränderter Geräteeinstellung.',
      },
      {
        text: 'Flow-Hunger zeigt sich im volumenkontrollierten Modus als eingedellte Druckkurve.',
        correct: true,
        explanation: 'Der Fluss ist die geregelte Größe und bleibt konstant; die Anstrengung des Patienten wirkt sich deshalb nur im Atemwegsdruck aus.',
      },
      {
        text: 'Autotriggerung ist eine bekannte Fehlerquelle bei der Apnoetestung im Rahmen der Hirntoddiagnostik.',
        correct: true,
        explanation: 'Kardiale Oszillationen oder ein Leck können Hübe auslösen, die als Eigenatmung fehlgedeutet werden.',
      },
    ],
  },
  {
    id: 'sba-druckkurve-delle',
    type: 'sba',
    stem: 'Bei volumenkontrollierter Beatmung ist die inspiratorische Druckkurve regelmäßig eingedellt, Fluss und Tidalvolumen sind unverändert. Was liegt vor?',
    options: ['Bronchospasmus', 'Flow-Hunger', 'Autotriggerung', 'Abgeknickter Tubus'],
    answer: 1,
    explanation:
      'Die Anstrengung des Patienten zieht den Atemwegsdruck nach unten, während der Fluss geregelt bleibt. Bronchospasmus und abgeknickter Tubus erhöhen den Spitzendruck und vergrößern den Abstand zum Plateaudruck. Autotriggerung erzeugt zusätzliche Hübe, keine Delle.',
  },
]

export default questions
