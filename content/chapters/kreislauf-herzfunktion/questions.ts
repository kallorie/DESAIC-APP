import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-pv-schleife',
    type: 'mtf',
    stem: 'Zur Druck-Volumen-Schleife des linken Ventrikels:',
    items: [
      {
        text: 'Die Fläche innerhalb der Schleife entspricht der Schlagarbeit des Ventrikels.',
        correct: true,
        explanation: 'Druck mal Volumenänderung ergibt Arbeit; die eingeschlossene Fläche ist die externe Schlagarbeit.',
      },
      {
        text: 'Die Steigung der endsystolischen Druck-Volumen-Beziehung ist ein lastunabhängiges Maß der Kontraktilität.',
        correct: true,
        explanation: 'Ees (maximale Elastance) ändert sich nicht mit Vorlast oder Nachlast und ist deshalb der Referenzparameter.',
      },
      {
        text: 'Eine reine Zunahme der Nachlast verkleinert das endsystolische Volumen.',
        correct: false,
        explanation: 'Umgekehrt: Der Ventrikel wirft gegen den höheren Druck weniger aus, das endsystolische Volumen steigt.',
      },
      {
        text: 'Die isovolumetrische Kontraktion entspricht der aufsteigenden Seite der Schleife bei konstantem Volumen.',
        correct: true,
        explanation: 'Beide Klappen sind geschlossen, der Druck steigt bei gleichbleibendem Volumen, hier liegt dp/dt max.',
      },
      {
        text: 'Die Auswurffraktion ist unabhängig von der Vorlast.',
        correct: false,
        explanation: 'Mehr Vorlast erhöht die EF, mehr Nachlast senkt sie. Lastunabhängig ist nur Ees.',
      },
    ],
  },
  {
    id: 'mtf-koronarperfusion',
    type: 'mtf',
    stem: 'Zur Koronardurchblutung:',
    items: [
      {
        text: 'Der linke Ventrikel wird überwiegend während der Diastole perfundiert.',
        correct: true,
        explanation: 'In der Systole komprimiert die Wandspannung die intramuralen Gefäße nahezu vollständig.',
      },
      {
        text: 'Der Koronarperfusionsdruck des linken Ventrikels ergibt sich aus mittlerem Aortendruck minus zentralem Venendruck.',
        correct: false,
        explanation: 'Maßgeblich sind der diastolische Aortendruck und der linksventrikuläre enddiastolische Druck (LVEDP).',
      },
      {
        text: 'Die myokardiale Sauerstoffextraktion beträgt in Ruhe etwa 70 Prozent.',
        correct: true,
        explanation: 'Deshalb kann Mehrbedarf fast nur über gesteigerte Durchblutung gedeckt werden, nicht über mehr Extraktion.',
      },
      {
        text: 'Der rechte Ventrikel wird in Systole und Diastole durchblutet.',
        correct: true,
        explanation: 'Der intramurale Druck ist dort viel niedriger, die Perfusion folgt dem Aortendruckverlauf.',
      },
      {
        text: 'Eine Tachykardie verbessert das Sauerstoffangebot des Myokards, weil mehr Blut pro Minute fließt.',
        correct: false,
        explanation: 'Die Diastole verkürzt sich überproportional, das Angebot sinkt, während der Verbrauch gleichzeitig steigt.',
      },
    ],
  },
  {
    id: 'sba-nachlast-insuffizienz',
    type: 'sba',
    stem: 'Bei einem Patienten mit schwer eingeschränkter linksventrikulärer Funktion steigt der systemische Gefäßwiderstand akut an. Welche Folge ist am ehesten zu erwarten?',
    options: [
      'Das Schlagvolumen bleibt dank des Frank-Starling-Mechanismus unverändert',
      'Das Schlagvolumen fällt anteilig deutlich stärker als beim Gesunden',
      'Die Auswurffraktion steigt, weil der Perfusionsdruck steigt',
      'Das endsystolische Volumen sinkt',
      'Der myokardiale Sauerstoffverbrauch sinkt',
    ],
    answer: 1,
    explanation:
      'Bei flacher ESPVR, also niedriger Kontraktilität, kostet derselbe Nachlastanstieg einen viel größeren Anteil des Schlagvolumens als beim gesunden Herzen. Endsystolisches Volumen und Wandspannung steigen, damit auch der Sauerstoffverbrauch. Das ist die Begründung für Nachlastsenkung bei Herzinsuffizienz.',
  },
  {
    id: 'sba-svr',
    type: 'sba',
    stem: 'Ein Patient hat einen Blutdruck von 120/60 mmHg, einen ZVD von 5 mmHg und ein Herzzeitvolumen von 8 l/min. Wie ist der systemische Gefäßwiderstand einzuordnen?',
    options: [
      'Etwa 450 dyn·s·cm⁻⁵, deutlich erniedrigt',
      'Etwa 750 dyn·s·cm⁻⁵, niedrig normal bei hohem Auswurf',
      'Etwa 1100 dyn·s·cm⁻⁵, normal',
      'Etwa 1600 dyn·s·cm⁻⁵, erhöht',
      'Ohne pulmonalarteriellen Katheter nicht abschätzbar',
    ],
    answer: 1,
    explanation:
      'MAP = 60 + (120 − 60)/3 = 80 mmHg. SVR = (80 − 5) · 80 / 8 = 750 dyn·s·cm⁻⁵, also am unteren Rand des Normbereichs von 800 bis 1200, bei gleichzeitig hohem Herzzeitvolumen. Diese Kombination aus hohem Fluss und niedrigem Widerstand passt zu einer vasodilatierten Kreislaufsituation wie Sepsis, Anaphylaxie oder Leberversagen.',
  },
  {
    id: 'mtf-vorlast',
    type: 'mtf',
    stem: 'Zu Vorlast und venösem Rückstrom:',
    items: [
      {
        text: 'Der zentrale Venendruck ist ein verlässliches Maß für die Volumenreagibilität.',
        correct: false,
        explanation:
          'Zwischen Druck und Volumen steht die Compliance des Ventrikels. Statische Füllungsdrücke sagen die Volumenreaktion schlecht vorher; dynamische Parameter sind besser.',
      },
      {
        text: 'Etwa 70 Prozent des Blutvolumens befinden sich im venösen System.',
        correct: true,
        explanation: 'Die Venen sind das Reservoir; Venokonstriktion mobilisiert Blut aus dem ungespannten Volumen.',
      },
      {
        text: 'Ein hoher PEEP vermindert den venösen Rückstrom.',
        correct: true,
        explanation: 'Der erhöhte intrathorakale Druck hebt den rechtsatrialen Druck und verkleinert den Rückstromgradienten.',
      },
      {
        text: 'Der Frank-Starling-Mechanismus benötigt eine intakte autonome Innervation.',
        correct: false,
        explanation:
          'Er ist ein rein intrinsischer Mechanismus des Myokards und funktioniert auch am denervierten, transplantierten Herzen.',
      },
      {
        text: 'Die Vorhofkontraktion trägt beim Gesunden etwa 20 bis 30 Prozent zur ventrikulären Füllung bei.',
        correct: true,
        explanation: 'Beim steifen, hypertrophierten Ventrikel ist der Anteil deutlich größer, weshalb Vorhofflimmern dort schlecht toleriert wird.',
      },
    ],
  },
  {
    id: 'sba-o2-bilanz',
    type: 'sba',
    stem: 'Ein Patient mit koronarer Herzkrankheit wird intraoperativ tachykard (120/min) und hypoton (85/45 mmHg). Was verbessert die myokardiale Sauerstoffbilanz am ehesten?',
    options: [
      'Dobutamin zur Steigerung des Herzzeitvolumens',
      'Nitroglycerin zur Senkung der Vorlast',
      'Frequenzsenkung und Anheben des diastolischen Drucks',
      'Volumenbolus zur Steigerung der Vorlast',
      'Vertiefung der Narkose mit einem volatilen Anästhetikum',
    ],
    answer: 2,
    explanation:
      'Die Frequenz wirkt auf beide Seiten der Bilanz: Sie verkürzt die Diastole, also das Angebot, und steigert den Verbrauch. Zusammen mit einem Vasopressor, der den diastolischen Aortendruck und damit den Koronarperfusionsdruck anhebt, ist das der direkteste Weg. Dobutamin verschlechtert die Bilanz, Nitroglycerin senkt zwar den LVEDP, aber auch den Perfusionsdruck, und eine tiefere Narkose verstärkt die Hypotonie.',
  },
  {
    id: 'mtf-venoeser-rueckstrom',
    type: 'mtf',
    stem: 'Zum venösen Rückstrom und zum Arbeitspunkt des Kreislaufs:',
    items: [
      {
        text: 'Der mittlere systemische Füllungsdruck ist der Druck, der sich ohne Fluss im Gefäßsystem einstellen würde.',
        correct: true,
        explanation: 'Beim Menschen etwa 8 bis 12 mmHg, unter Noradrenalin 14 bis 15. Er bildet den Nullpunkt der Rückstromkurve, weil bei gleichem rechtsatrialem Druck kein Gradient mehr besteht.',
      },
      {
        text: 'Etwa 85 % des Blutvolumens sind gespanntes Volumen und erzeugen diesen Druck.',
        correct: false,
        explanation: 'Umgekehrt: Nur etwa 15 % sind gespanntes Volumen. Die übrigen 85 % füllen die Venen, ohne nennenswerten Wanddruck zu erzeugen. Venokonstriktion verschiebt Volumen vom ungespannten in das gespannte Reservoir.',
      },
      {
        text: 'Ein Inotropikum hebt das Herzzeitvolumen und senkt dabei den rechtsatrialen Druck.',
        correct: true,
        explanation: 'Die Herzfunktionskurve wandert nach oben, der Arbeitspunkt verschiebt sich entlang der unveränderten Rückstromkurve nach links oben. Volumengabe dagegen hebt beides zugleich.',
      },
      {
        text: 'Unterhalb eines rechtsatrialen Drucks von etwa 0 mmHg steigt der venöse Rückstrom weiter an.',
        correct: false,
        explanation: 'Die Kurve flacht ab, weil die großen Venen am Thoraxeingang kollabieren, statt sich aufzusaugen. Ein weiter sinkender Druck bringt deshalb keinen zusätzlichen Fluss.',
      },
      {
        text: 'Überdruckbeatmung verschiebt die Herzfunktionskurve nach rechts.',
        correct: true,
        explanation: 'Für die Füllung zählt der transmurale Druck. Der gemessene rechtsatriale Druck steigt, während der Fluss fällt — der häufigste Grund dafür, dass ein hoher ZVD keine gute Füllung anzeigt.',
      },
    ],
  },
  {
    id: 'sba-zvd-deutung',
    type: 'sba',
    stem: 'Bei einem beatmeten Patienten steigt der ZVD nach Erhöhung des PEEP von 5 auf 12 mbar von 8 auf 14 mmHg, das Herzzeitvolumen fällt von 5,2 auf 4,0 l/min. Wie ist das zu deuten?',
    options: [
      'Der Patient ist jetzt ausreichend gefüllt, da der ZVD gestiegen ist',
      'Der erhöhte intrathorakale Druck senkt den transmuralen Füllungsdruck; der hohe ZVD zeigt keine bessere Füllung an',
      'Es liegt eine akute Rechtsherzinsuffizienz vor, da ZVD und Fluss gegenläufig sind',
      'Der venöse Widerstand ist gestiegen, da der ZVD steigt',
    ],
    answer: 1,
    explanation:
      'Der PEEP hebt den Druck um das Herz herum und verschiebt damit die Herzfunktionskurve nach rechts: Bei gleichem gemessenem Druck steht weniger transmuraler Füllungsdruck zur Verfügung. Der Arbeitspunkt wandert auf der Rückstromkurve nach rechts unten, der Fluss fällt. Dieselbe Richtung zeigt auch die Kontraktilitätsstörung, weshalb der ZVD allein nicht unterscheidet; hier macht der zeitliche Zusammenhang mit der PEEP-Erhöhung die Deutung.',
  },
  {
    id: 'an-mtf-koronar',
    type: 'mtf',
    stem: 'Zur Koronaranatomie:',
    items: [
      { text: 'Beim Rechtsversorgungstyp entspringt der R. interventricularis posterior aus der RCA.', correct: true, explanation: 'Der Versorgungstyp wird nach dem Ursprung dieses Asts benannt; etwa 80 % sind rechtsversorgt.' },
      { text: 'Der AV-Knoten wird meist aus dem RIVA versorgt.', correct: false, explanation: 'Meist aus der RCA (etwa 85 %); daher AV-Blockierungen beim Hinterwandinfarkt.' },
      { text: 'Der linke Ventrikel wird überwiegend in der Diastole perfundiert.', correct: true, explanation: 'In der Systole übersteigt der intramurale Druck den Perfusionsdruck.' },
      { text: 'Eine Ischämie im RIVA-Gebiet zeigt sich in V1–V4.', correct: true, explanation: 'Anteroseptal; mit Diagonalästen auch lateral.' },
      { text: 'Der Sinus coronarius mündet in den linken Vorhof.', correct: false, explanation: 'Er mündet in den rechten Vorhof nahe dem AV-Knoten.' },
    ],
  },
  {
    id: 'an-sba-hinterwand',
    type: 'sba',
    stem: 'Ein Patient entwickelt intraoperativ ST-Hebungen in II, III und aVF mit neu aufgetretenem AV-Block II. Grades. Welches Gefäß ist am wahrscheinlichsten betroffen?',
    options: ['Linker Hauptstamm', 'RIVA proximal', 'R. circumflexus beim Rechtsversorgungstyp', 'Rechte Koronararterie', 'Erster Diagonalast'],
    answer: 3,
    explanation:
      'Inferiore Ableitungen und AV-Block sprechen für die RCA, die bei etwa 85 % den AV-Knoten versorgt. Der RCX versorgt die Hinterwand nur beim Linksversorgungstyp. RIVA und Diagonalast zeigen sich in den Brustwandableitungen.',
  },
  {
    id: 'kreis-mtf-starling',
    type: 'mtf',
    stem: 'Zum Flüssigkeitsaustausch an der systemischen Kapillare:',
    items: [
      { text: 'Im stationären Zustand resorbiert die Kapillare am venösen Ende Flüssigkeit zurück.', correct: false, explanation: 'Nach dem revidierten Modell filtriert sie auf ganzer Länge; der Rückweg aus dem Gewebe führt über die Lymphe.' },
      { text: 'Der wirksame onkotische Gegendruck entsteht zwischen Plasma und dem Spalt unter der Glykokalyx.', correct: true, explanation: 'Der Spalt wird durch den Filtrationsstrom eiweißfrei gespült, sodass der Gegendruck dort niedrig bleibt.' },
      { text: 'Eine dauerhafte Rückresorption findet in den peritubulären Kapillaren der Niere statt.', correct: true, explanation: 'Dort und in den Darmzotten liegen die Konzentrationsverhältnisse anders; dies sind die Ausnahmen vom No-Absorption-Prinzip.' },
      { text: 'Der Kapillardruck hängt stärker vom venösen als vom arteriellen Druck ab.', correct: true, explanation: 'Deshalb treibt ein hoher zentraler Venendruck die Filtration stärker als ein hoher Mitteldruck.' },
      { text: 'Albumin kann bestehende Ödeme ins Gefäß zurückziehen.', correct: false, explanation: 'Es kann die Filtration verlangsamen, aber keine Rückresorption erzwingen; bei niedrigem σ wirkt es gar nicht mehr.' },
    ],
  },
  {
    id: 'kreis-sba-glykokalyx',
    type: 'sba',
    stem: 'Welcher Zusammenhang erklärt am besten, warum eine zu großzügige Volumentherapie sich selbst verstärkt?',
    options: [
      'Die Infusion verdünnt das Albumin und senkt dadurch den Filtrationskoeffizienten',
      'Akute Hypervolämie setzt atriales natriuretisches Peptid frei, das die Glykokalyx abbaut und σ senkt',
      'Der erhöhte Mitteldruck steigert die glomeruläre Filtration und damit den Volumenbedarf',
      'Kristalloide erhöhen den onkotischen Druck im Interstitium',
      'Die Hämodilution senkt die Viskosität und erhöht den Kapillardruck',
    ],
    answer: 1,
    explanation:
      'Die Dehnung der Vorhöfe setzt ANP frei, das die Glykokalyx abbaut. Der Reflexionskoeffizient fällt, Eiweiß tritt über, und der gleichzeitig erhöhte Kapillardruck treibt mehr Flüssigkeit ins Interstitium – genau die Barriere, die das ausgleichen müsste, ist geschädigt. Eine Verdünnung des Albumins senkt πc, nicht Kf.',
  },
  {
    id: 'kreis-mtf-pvr',
    type: 'mtf',
    stem: 'Zum pulmonalen Gefäßwiderstand:',
    items: [
      { text: 'Er ist am niedrigsten nahe der funktionellen Residualkapazität.', correct: true, explanation: 'Die alveolären Gefäße werden bei großem, die extraalveolären bei kleinem Volumen eingeengt; die Summe hat dort ihr Minimum.' },
      { text: 'Sowohl Atelektase als auch Überblähung erhöhen ihn.', correct: true, explanation: 'Das ist die unmittelbare Folge des U-förmigen Verlaufs und zugleich ein Argument für PEEP und gegen zu viel davon.' },
      { text: 'Er steigt, wenn das Herzzeitvolumen zunimmt.', correct: false, explanation: 'Er fällt durch Rekrutierung und Distension; deshalb kann das Herzzeitvolumen verdreifacht werden, ohne dass der Druck nennenswert steigt.' },
      { text: 'Ein mittlerer Pulmonalarteriendruck von 30 mmHg beweist einen erhöhten Widerstand.', correct: false, explanation: 'Steigt zugleich der Wedge-Druck, ist die Ursache postkapillär; der Widerstand errechnet sich aus (mPAP − PAWP) / HZV.' },
      { text: 'Hypoxie, Azidose und Hyperkapnie erhöhen ihn.', correct: true, explanation: 'Dazu kommen Sympathikusaktivierung und eine Reihe von Mediatoren; die hypoxische Vasokonstriktion ist der Euler-Liljestrand-Mechanismus.' },
    ],
  },
  {
    id: 'kreis-sba-rechtsherz',
    type: 'sba',
    stem: 'Ein Patient entwickelt nach Protamingabe einen akuten Druckanstieg in der Pulmonalarterie mit Rechtsherzversagen. Welches Vorgehen ist richtig?',
    options: [
      'Großzügige Volumengabe, da der rechte Ventrikel eine Volumenpumpe ist',
      'Nachlast senken (Oxygenierung, Normokapnie, PEEP prüfen), Perfusionsdruck mit Noradrenalin halten, mit Volumen zurückhaltend sein',
      'PEEP erhöhen, um die Oxygenierung zu verbessern',
      'Vasodilatatoren systemisch, um die Nachlast beider Ventrikel zu senken',
      'Betablocker, um den Sauerstoffverbrauch des rechten Ventrikels zu senken',
    ],
    answer: 1,
    explanation:
      'Der dilatierte rechte Ventrikel verträgt kein weiteres Volumen: Es verschiebt das Septum und verschlechtert die linksventrikuläre Füllung. Hoher PEEP steigert die Nachlast. Systemische Vasodilatatoren senken den Aortendruck und damit die rechtskoronare Perfusion, die bei hohem rechtsventrikulärem Druck ohnehin nur noch diastolisch erfolgt.',
  },
  {
    id: 'kreis-mtf-interdependenz',
    type: 'mtf',
    stem: 'Zur ventrikulären Interdependenz:',
    items: [
      { text: 'Der Pulsus paradoxus ist ein inspiratorischer Abfall des systolischen Drucks über 10 mmHg.', correct: true, explanation: 'Bei Tamponade oder Konstriktion kann sich der rechte Ventrikel nur auf Kosten des linken weiten.' },
      { text: 'Unter kontrollierter Beatmung steigt der venöse Rückstrom in der Inspiration.', correct: false, explanation: 'Der positive Beatmungsdruck senkt ihn; deshalb kehrt sich das Vorzeichen gegenüber der Spontanatmung um.' },
      { text: 'Eine Pulsdruckvariation über etwa 12 Prozent sagt eine Volumenreagibilität voraus.', correct: true, explanation: 'Voraussetzung ist, dass der Ventrikel auf dem steilen Teil der Frank-Starling-Kurve arbeitet.' },
      { text: 'Die Pulsdruckvariation ist bei Vorhofflimmern und offenem Thorax verwertbar.', correct: false, explanation: 'Sie setzt Sinusrhythmus, kontrollierte Beatmung mit ausreichendem Tidalvolumen, geschlossenen Thorax und normalen intraabdominellen Druck voraus.' },
    ],
  },
  {
    id: 'kreis-sba-rv-perfusion',
    type: 'sba',
    stem: 'Warum verliert der rechte Ventrikel bei akuter Drucksteigerung seine systolische Koronarperfusion?',
    options: [
      'Weil die rechte Koronararterie bei Tachykardie nicht mehr ausreichend gefüllt wird',
      'Weil sein Wanddruck normalerweise unter dem Aortendruck liegt und bei Drucksteigerung diesen erreicht',
      'Weil die Sauerstoffextraktion rechts bereits maximal ist',
      'Weil der Koronarsinus bei Dilatation komprimiert wird',
      'Weil der rechte Ventrikel überwiegend aus dem Ramus circumflexus versorgt wird',
    ],
    answer: 1,
    explanation:
      'Der rechte Ventrikel wird im Gegensatz zum linken normalerweise in Systole und Diastole durchblutet, weil sein Wanddruck niedrig ist. Steigt der rechtsventrikuläre Druck, fällt die systolische Perfusion weg; das ist ein Glied der Spirale aus Dilatation, Septumverschiebung, Mitteldruckabfall und weiterem Pumpversagen.',
  },
]

export default questions
