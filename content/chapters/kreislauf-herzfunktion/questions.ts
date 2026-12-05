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
]

export default questions
