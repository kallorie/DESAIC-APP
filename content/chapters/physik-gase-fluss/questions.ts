import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'gasfluss-mtf-1',
    type: 'mtf',
    stem: 'Zu den Gasgesetzen:',
    items: [
      {
        text: 'Das Boyle-Mariotte-Gesetz gilt bei konstanter Temperatur.',
        correct: true,
        explanation: 'Bei konstanter Temperatur ist das Produkt aus Druck und Volumen konstant.',
      },
      {
        text: 'Nach Gay-Lussac (Charles) ist das Volumen der absoluten Temperatur proportional.',
        correct: true,
        explanation: 'Bei konstantem Druck steigt das Volumen linear mit der absoluten Temperatur.',
      },
      {
        text: 'In der allgemeinen Gasgleichung darf die Temperatur in Grad Celsius eingesetzt werden.',
        correct: false,
        explanation: 'Es muss stets die absolute Temperatur in Kelvin verwendet werden.',
      },
      {
        text: 'Nach Avogadro enthalten gleiche Volumina bei gleichem Druck und gleicher Temperatur gleich viele Teilchen.',
        correct: true,
        explanation: 'Ein Mol eines idealen Gases nimmt bei Normbedingungen etwa 22,4 Liter ein.',
      },
      {
        text: 'Bei Boyle-Mariotte ist das Volumen dem Druck direkt proportional.',
        correct: false,
        explanation: 'Druck und Volumen sind umgekehrt proportional; die Kurve ist eine Hyperbel.',
      },
    ],
  },
  {
    id: 'gasfluss-mtf-2',
    type: 'mtf',
    stem: 'Zur kritischen Temperatur und zu Druckgasen:',
    items: [
      {
        text: 'Oberhalb der kritischen Temperatur lässt sich ein Gas durch Druck allein nicht verflüssigen.',
        correct: true,
        explanation: 'Dann existiert nur die Gasphase, unabhängig vom angelegten Druck.',
      },
      {
        text: 'Sauerstoff liegt im Zylinder bei Raumtemperatur als Flüssigkeit vor.',
        correct: false,
        explanation: 'Die kritische Temperatur von Sauerstoff liegt bei −118 °C; er wird als komprimiertes Gas gelagert.',
      },
      {
        text: 'Lachgas liegt im Zylinder als Flüssigkeit mit darüber stehendem Dampf vor.',
        correct: true,
        explanation: 'Seine kritische Temperatur von 36,5 °C liegt über der Raumtemperatur.',
      },
      {
        text: 'Der Sättigungsdampfdruck hängt von der vorhandenen Flüssigkeitsmenge ab.',
        correct: false,
        explanation: 'Er hängt allein von der Temperatur ab und bleibt konstant, solange Flüssigkeit vorhanden ist.',
      },
      {
        text: 'Das Manometer eines Sauerstoffzylinders zeigt den Inhalt zuverlässig an.',
        correct: true,
        explanation: 'Beim komprimierten Gas fällt der Druck linear mit dem Inhalt.',
      },
    ],
  },
  {
    id: 'gasfluss-mtf-3',
    type: 'mtf',
    stem: 'Zum Lachgaszylinder und zum Füllungsverhältnis:',
    items: [
      {
        text: 'Der Druck eines Lachgaszylinders ist kein Maß für den verbleibenden Inhalt.',
        correct: true,
        explanation: 'Er bleibt konstant, solange Flüssigkeit vorhanden ist; der Vorrat wird durch Wägung bestimmt.',
      },
      {
        text: 'Der Druckabfall tritt beim Lachgaszylinder früh, bei noch fast vollem Inhalt auf.',
        correct: false,
        explanation: 'Der Druck fällt erst, wenn die gesamte Flüssigkeit verdampft ist — ein spätes Warnsignal.',
      },
      {
        text: 'Das Füllungsverhältnis begrenzt die eingefüllte Masse relativ zum Fassungsvermögen.',
        correct: true,
        explanation: 'In gemäßigten Klimazonen etwa 0,75, um Druckanstieg bei Erwärmung zu vermeiden.',
      },
      {
        text: 'Für die Verdampfung von Lachgas wird keine Energie benötigt.',
        correct: false,
        explanation: 'Die latente Verdampfungswärme kühlt den Zylinder ab; es kann sich Reif bilden.',
      },
      {
        text: 'Ein vollständig mit Flüssigkeit gefüllter Zylinder wäre bei Erwärmung gefährlich.',
        correct: true,
        explanation: 'Die Ausdehnung der Flüssigkeit könnte einen gefährlichen Druckanstieg verursachen.',
      },
    ],
  },
  {
    id: 'gasfluss-mtf-4',
    type: 'mtf',
    stem: 'Zum Daltonschen Gesetz der Partialdrücke:',
    items: [
      {
        text: 'Der Gesamtdruck ist die Summe der Partialdrücke der Bestandteile.',
        correct: true,
        explanation: 'Jeder Bestandteil übt den Druck aus, den er allein im Gesamtvolumen hätte.',
      },
      {
        text: 'Der Sauerstoffpartialdruck trockener Luft auf Meereshöhe beträgt rund 160 mmHg.',
        correct: true,
        explanation: '21 % von 760 mmHg ergeben etwa 160 mmHg.',
      },
      {
        text: 'In großer Höhe sinkt der Sauerstoffvolumenanteil der Luft.',
        correct: false,
        explanation: 'Der Volumenanteil bleibt 21 %; es sinkt der Gesamtdruck und damit der Partialdruck.',
      },
      {
        text: 'Für die Diffusion ist der Partialdruck maßgeblich, nicht der Volumenanteil.',
        correct: true,
        explanation: 'Der Partialdruckgradient treibt Diffusion und Aufnahme eines Gases.',
      },
      {
        text: 'Wasserdampf in den Atemwegen erhöht den für die übrigen Gase verfügbaren Druck.',
        correct: false,
        explanation: 'Der Wasserdampf-Partialdruck (47 mmHg bei Körpertemperatur) mindert den für die übrigen Gase verbleibenden Druck.',
      },
    ],
  },
  {
    id: 'gasfluss-mtf-5',
    type: 'mtf',
    stem: 'Zur Strömung und zum Gesetz von Hagen-Poiseuille:',
    items: [
      {
        text: 'Laminarer Fluss ist der Druckdifferenz direkt proportional.',
        correct: true,
        explanation: 'Turbulenter Fluss steigt dagegen nur mit der Wurzel der Druckdifferenz.',
      },
      {
        text: 'Der laminare Fluss ist der vierten Potenz des Radius proportional.',
        correct: true,
        explanation: 'Eine Verdopplung des Radius erhöht den Fluss auf das Sechzehnfache.',
      },
      {
        text: 'Der laminare Fluss steigt mit der Länge des Rohrs.',
        correct: false,
        explanation: 'Er ist umgekehrt proportional zur Länge und zur Viskosität.',
      },
      {
        text: 'Turbulente Strömung hat ein parabolisches Geschwindigkeitsprofil.',
        correct: false,
        explanation: 'Das parabolische Profil ist laminar; turbulente Strömung hat ein flaches, ungeordnetes Profil.',
      },
      {
        text: 'Eine kurze, großlumige Kanüle liefert einen höheren Fluss als ein langer dünner Katheter.',
        correct: true,
        explanation: 'Wegen der r⁴-Abhängigkeit und der umgekehrten Längenabhängigkeit.',
      },
    ],
  },
  {
    id: 'gasfluss-mtf-6',
    type: 'mtf',
    stem: 'Zur Reynolds-Zahl, zu Bernoulli und zur Diffusion:',
    items: [
      {
        text: 'Die Reynolds-Zahl ist dimensionslos.',
        correct: true,
        explanation: 'Sie setzt Trägheitskräfte ins Verhältnis zu viskosen Kräften.',
      },
      {
        text: 'Eine Reynolds-Zahl über etwa 4000 spricht für turbulente Strömung.',
        correct: true,
        explanation: 'Unterhalb etwa 2000 bleibt die Strömung laminar, dazwischen liegt der Übergang.',
      },
      {
        text: 'Heliox erhöht die Reynolds-Zahl und fördert dadurch die Oxygenierung.',
        correct: false,
        explanation: 'Heliox senkt durch geringe Dichte die Reynolds-Zahl und hält die Strömung laminar.',
      },
      {
        text: 'Nach Bernoulli sinkt der statische Druck, wo die Geschwindigkeit steigt.',
        correct: true,
        explanation: 'Die Summe aus statischem und dynamischem Druck bleibt konstant.',
      },
      {
        text: 'Nach Graham diffundieren schwere Moleküle schneller als leichte.',
        correct: false,
        explanation: 'Die Diffusionsrate ist umgekehrt proportional zur Wurzel der Molekülmasse; leichte Gase diffundieren schneller.',
      },
    ],
  },
  {
    id: 'gasfluss-sba-1',
    type: 'sba',
    stem: 'Warum ist der Manometerdruck eines Lachgaszylinders kein Maß für den Inhalt?',
    options: [
      'Weil Lachgas die Membran des Manometers angreift',
      'Weil das Manometer nur den konstanten Sättigungsdampfdruck über der Flüssigkeit misst',
      'Weil Lachgas sich bei Entnahme erwärmt',
      'Weil der Druck mit dem Inhalt linear fällt',
      'Weil Lachgas als komprimiertes Gas gelagert wird',
    ],
    answer: 1,
    explanation:
      'Lachgas liegt im Zylinder als Flüssigkeit mit darüber stehendem Dampf vor. Das Manometer misst den Sättigungsdampfdruck dieses Dampfes, der allein von der Temperatur abhängt und konstant bleibt, solange noch Flüssigkeit vorhanden ist. Erst wenn die Flüssigkeit vollständig verdampft ist, fällt der Druck. Der tatsächliche Vorrat wird durch Wägung bestimmt.',
  },
  {
    id: 'gasfluss-sba-2',
    type: 'sba',
    stem: 'Der Innenradius eines Katheters wird verdoppelt, Länge und Druckdifferenz bleiben gleich. Wie ändert sich der laminare Fluss?',
    options: [
      'Er verdoppelt sich',
      'Er vervierfacht sich',
      'Er steigt auf das Achtfache',
      'Er steigt auf das Sechzehnfache',
      'Er bleibt unverändert',
    ],
    answer: 3,
    explanation:
      'Nach Hagen-Poiseuille ist der laminare Fluss der vierten Potenz des Radius proportional (Q ∝ r⁴). Eine Verdopplung des Radius erhöht den Fluss daher auf das 2⁴ = 16-fache. Das macht den Radius zur mit Abstand wichtigsten Determinante des Strömungswiderstands.',
  },
  {
    id: 'gasfluss-sba-3',
    type: 'sba',
    stem: 'Auf welchem physikalischen Prinzip beruht die feste Sauerstoffkonzentration einer Venturi-Maske?',
    options: [
      'Auf dem Daltonschen Gesetz der Partialdrücke',
      'Auf dem Bernoulli-Prinzip: In der Engstelle fällt der Druck und saugt Umgebungsluft an',
      'Auf dem Gesetz von Henry zur Löslichkeit',
      'Auf der laminaren Strömung nach Hagen-Poiseuille',
      'Auf dem Boyle-Mariotte-Gesetz',
    ],
    answer: 1,
    explanation:
      'In der Engstelle der Venturi-Maske beschleunigt der Sauerstoffstrom, wodurch nach dem Bernoulli-Prinzip der statische Druck fällt und eine definierte Menge Umgebungsluft angesaugt wird (Venturi-Effekt). Die feste Düsengeometrie legt das Mischungsverhältnis und damit eine von der Atmung des Patienten unabhängige Sauerstoffkonzentration fest.',
  },
  {
    id: 'gasfluss-mtf-7',
    type: 'mtf',
    stem: 'Zu Druckeinheiten und Druckmessung:',
    items: [
      { text: '1 kPa entspricht etwa 7,5 mmHg.', correct: true, explanation: 'Und etwa 10,2 cmH₂O; 1 atm sind 101,3 kPa oder 760 mmHg.' },
      { text: 'Ein Flaschenmanometer mit 200 bar zeigt den Absolutdruck an.', correct: false, explanation: 'Es zeigt den Überdruck; der Absolutdruck liegt etwa 1 bar höher.' },
      { text: 'Ein Druckaufnehmer 10 cm unterhalb der Herzhöhe zeigt einen um etwa 7,5 mmHg zu hohen Wert.', correct: true, explanation: '10 cm Wassersäule entsprechen knapp 1 kPa, also etwa 7,5 mmHg.' },
      { text: 'Das Bourdon-Manometer benötigt eine elektrische Energiequelle.', correct: false, explanation: 'Es arbeitet rein mechanisch über die Streckung eines gebogenen Rohrs.' },
      { text: 'Mit einer kleinen Spritze erzeugt dieselbe Kraft einen höheren Injektionsdruck als mit einer großen.', correct: true, explanation: 'Druck ist Kraft pro Fläche; die kleine Kolbenfläche ergibt den höheren Druck.' },
    ],
  },
  {
    id: 'gasfluss-mtf-8',
    type: 'mtf',
    stem: 'Zur Befeuchtung der Atemgase:',
    items: [
      { text: 'Gesättigtes Gas enthält bei 37 °C etwa 44 mg/l Wasser.', correct: true, explanation: 'Das entspricht einem Wasserdampfpartialdruck von 47 mmHg.' },
      { text: 'Die isotherme Sättigungsgrenze liegt beim Gesunden im Nasopharynx.', correct: false, explanation: 'Sie liegt etwa 5 cm unterhalb der Carina; nach Intubation weiter distal.' },
      { text: 'Ein HME liefert typischerweise mehr Feuchte als ein beheizter aktiver Befeuchter.', correct: false, explanation: 'HME erreichen etwa 25–35 mg/l, aktive Befeuchter 33–44 mg/l.' },
      { text: 'Ein HME vergrößert den apparativen Totraum.', correct: true, explanation: 'Um 30–90 ml, was bei kleinen Kindern relevante Rückatmung verursacht.' },
      { text: 'Niedrige Frischgasflüsse im Kreissystem verbessern die Befeuchtung.', correct: true, explanation: 'Das rückgeatmete Gas ist feucht und warm, und der CO₂-Absorber erzeugt Wasser und Wärme.' },
    ],
  },
  {
    id: 'gasfluss-mtf-9',
    type: 'mtf',
    stem: 'Zu Entonox, Venturi-Masken und Lachgas:',
    items: [
      { text: 'Unterhalb von etwa −5,5 °C kann sich Entonox entmischen.', correct: true, explanation: 'Unter der pseudokritischen Temperatur verflüssigt sich Lachgas; zunächst wird sauerstoffreiches, später hypoxisches Gas abgegeben.' },
      { text: 'Eine Venturi-Maske für 28 % saugt etwa 10 l Luft pro Liter Sauerstoff an.', correct: true, explanation: 'Luft/O₂ = (1 − 0,28)/(0,28 − 0,21) ≈ 10.' },
      { text: 'Bei hohen Ziel-FiO₂ liefern Venturi-Masken einen höheren Gesamtfluss als bei niedrigen.', correct: false, explanation: 'Das Mitreißverhältnis sinkt, und der Gesamtfluss kann unter den Spitzenfluss des Patienten fallen.' },
      { text: 'Lachgas vergrößert einen Pneumothorax, weil es besser löslich ist als Stickstoff.', correct: true, explanation: 'Es ist etwa 34-mal löslicher und strömt schneller ein, als Stickstoff austritt.' },
      { text: 'Ein Rotameter für Luft misst Heliox korrekt.', correct: false, explanation: 'Rotameter sind gasspezifisch kalibriert, da Viskosität und Dichte den Schwebekörper bestimmen.' },
    ],
  },
  {
    id: 'gasfluss-sba-4',
    type: 'sba',
    stem: 'Wie lange reicht eine 10-l-Sauerstoffflasche mit 100 bar Manometeranzeige bei einem Fluss von 10 l/min ungefähr?',
    options: ['10 min', '50 min', '100 min', '200 min', '1.000 min'],
    answer: 2,
    explanation:
      'Nach Boyle-Mariotte enthält die Flasche etwa 10 l × 100 bar = 1.000 l Sauerstoff unter Normaldruck. Bei 10 l/min reicht das rund 100 min; im Transport wird mit Reserve geplant.',
  },
  {
    id: 'gasfluss-sba-5',
    type: 'sba',
    stem: 'Warum steigt der Atemwegswiderstand bei einem Tubuswechsel von 8,0 auf 7,0 mm Innendurchmesser bei laminarer Strömung um etwa 70 %?',
    options: [
      'Weil der Widerstand linear mit dem Radius sinkt',
      'Weil der Widerstand mit der vierten Potenz des Radius steigt, wenn dieser kleiner wird',
      'Weil die Strömung immer turbulent wird',
      'Weil die Viskosität des Gases im engeren Tubus steigt',
      'Weil die Tubuslänge zunimmt',
    ],
    answer: 1,
    explanation:
      'Nach Hagen-Poiseuille ist der Widerstand umgekehrt proportional zur vierten Potenz des Radius: (8/7)⁴ ≈ 1,71. Bei turbulenter Strömung wäre der Anstieg sogar noch größer, etwa mit der fünften Potenz.',
  },
  {
    id: 'gasfluss-sba-6',
    type: 'sba',
    stem: 'Ein beatmeter Patient erhält über Stunden trockenes Gas aus der Wandversorgung ohne Befeuchtung. Welche Folge ist am wahrscheinlichsten?',
    options: [
      'Hyperthermie durch Kondensationswärme',
      'Eingedicktes Sekret und gestörte mukoziliäre Clearance',
      'Lungenödem durch Wasserübertritt',
      'Hyperkapnie durch verminderte CO₂-Diffusion',
      'Barotrauma durch erhöhten Gasdruck',
    ],
    answer: 1,
    explanation:
      'Trockenes Gas entzieht der Schleimhaut Wasser und Wärme, bis es auf 37 °C und 44 mg/l gebracht ist. Nach wenigen Stunden leidet die Zilienfunktion, Sekret dickt ein, und Tubusverlegung und Atelektasen werden wahrscheinlicher.',
  },
]

export default questions
