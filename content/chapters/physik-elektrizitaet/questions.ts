import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'elektro-mtf-1',
    type: 'mtf',
    stem: 'Zu elektrischen Grundgrößen und Stromwirkung:',
    items: [
      {
        text: 'Nach dem Ohmschen Gesetz fließen bei 230 V über einen Widerstand von 1 kΩ etwa 230 mA.',
        correct: true,
        explanation: 'I = U / R = 230 V / 1000 Ω = 0,23 A.',
      },
      {
        text: 'Netzfrequenter Wechselstrom von etwa 1 mA über die Haut wird gerade wahrgenommen.',
        correct: true,
        explanation: 'Die Wahrnehmungsschwelle liegt um 1 mA.',
      },
      {
        text: 'Ab etwa 15 mA kann ein umfasster Leiter oft nicht mehr losgelassen werden.',
        correct: true,
        explanation: 'Tonische Kontraktion der Beugemuskeln verhindert das Loslassen.',
      },
      {
        text: 'Für die Gefährdung ist die Spannung wichtiger als die Stromstärke.',
        correct: false,
        explanation: 'Entscheidend ist die Stromstärke, die über den Widerstand von der Spannung abhängt.',
      },
      {
        text: 'Trockene Haut hat einen geringeren Widerstand als feuchte Haut.',
        correct: false,
        explanation: 'Trockene Haut hat einen Widerstand um 100 kΩ, feuchte nur etwa 1 kΩ.',
      },
    ],
  },
  {
    id: 'elektro-mtf-2',
    type: 'mtf',
    stem: 'Zu Mikroschock und Frequenzabhängigkeit:',
    items: [
      {
        text: 'Beim Mikroschock können schon etwa 100 µA Kammerflimmern auslösen.',
        correct: true,
        explanation: 'Der Strom wirkt direkt am Myokard mit hoher Stromdichte.',
      },
      {
        text: 'Ein flüssigkeitsgefüllter zentraler Venenkatheter kann einen Weg für einen Mikroschock bilden.',
        correct: true,
        explanation: 'Leitfähige Flüssigkeitssäulen und Sonden leiten Strom direkt ans Herz.',
      },
      {
        text: 'Die Flimmerschwelle ist im Bereich der Netzfrequenz am niedrigsten.',
        correct: true,
        explanation: 'Bei 50–60 Hz ist das Herz am empfindlichsten.',
      },
      {
        text: 'Hochfrequenzströme von 1 MHz lösen bei gleicher Stärke leichter Kammerflimmern aus als 50-Hz-Ströme.',
        correct: false,
        explanation: 'Oberhalb von etwa 1 kHz steigt die Flimmerschwelle steil an.',
      },
      {
        text: 'Ein Fehlerstromschutzschalter schützt zuverlässig vor Mikroschock.',
        correct: false,
        explanation: 'Er löst typischerweise erst bei 30 mA aus; Mikroschockströme liegen weit darunter.',
      },
    ],
  },
  {
    id: 'elektro-mtf-3',
    type: 'mtf',
    stem: 'Zu Kondensator und Defibrillator:',
    items: [
      {
        text: 'Die gespeicherte Energie eines Kondensators wächst mit dem Quadrat der Spannung.',
        correct: true,
        explanation: 'E = ½ · C · U².',
      },
      {
        text: 'Ein Kondensator von 32 µF speichert bei 5000 V 400 J.',
        correct: true,
        explanation: '0,5 · 32 · 10⁻⁶ F · (5000 V)² = 400 J.',
      },
      {
        text: 'Die Entladung über einen Widerstand verläuft exponentiell mit τ = R · C.',
        correct: true,
        explanation: 'Nach einer Zeitkonstante ist die Spannung auf 37 % gefallen.',
      },
      {
        text: 'Biphasische Impulse benötigen in der Regel mehr Energie als monophasische.',
        correct: false,
        explanation: 'Biphasische Impulse sind bei geringerer Energie mindestens gleich wirksam.',
      },
      {
        text: 'Eine Induktivität im Entladekreis verkürzt den Defibrillationsimpuls.',
        correct: false,
        explanation: 'Die Induktivität verlängert den Impuls auf einige Millisekunden.',
      },
    ],
  },
  {
    id: 'elektro-mtf-4',
    type: 'mtf',
    stem: 'Zu Schutzklassen, Anwendungsteilen und Netzformen:',
    items: [
      {
        text: 'Geräte der Schutzklasse I besitzen einen Schutzleiter.',
        correct: true,
        explanation: 'Das leitfähige Gehäuse ist über den Schutzleiter geerdet.',
      },
      {
        text: 'Anwendungsteile vom Typ CF dürfen im Normalbetrieb einen Patientenableitstrom von höchstens 10 µA haben.',
        correct: true,
        explanation: 'Im ersten Fehlerfall sind höchstens 50 µA zulässig.',
      },
      {
        text: 'Im IT-Netz führt der erste Isolationsfehler nicht zum Stromfluss über einen geerdeten Patienten.',
        correct: true,
        explanation: 'Der Sekundärkreis des Trenntransformators hat keine Verbindung zur Erde.',
      },
      {
        text: 'Die Isolationsüberwachung schaltet beim ersten Fehler die Stromversorgung ab.',
        correct: false,
        explanation: 'Sie alarmiert nur; die Versorgung lebenswichtiger Geräte bleibt erhalten.',
      },
      {
        text: 'Typ-BF-Anwendungsteile sind für die direkte Anwendung am Herzen zugelassen.',
        correct: false,
        explanation: 'Nur Typ CF ist für die direkte kardiale Anwendung zugelassen.',
      },
    ],
  },
  {
    id: 'elektro-mtf-5',
    type: 'mtf',
    stem: 'Zur Hochfrequenzchirurgie:',
    items: [
      {
        text: 'Die Wirkung der Hochfrequenzchirurgie ist rein thermisch.',
        correct: true,
        explanation: 'Bei 0,3–3 MHz werden Nerven und Herz nicht erregt.',
      },
      {
        text: 'Die Erwärmung unter der Neutralelektrode steigt mit dem Quadrat der Stromdichte.',
        correct: true,
        explanation: 'Halbe Kontaktfläche bedeutet doppelte Stromdichte und vierfache Wärme.',
      },
      {
        text: 'Bei Schrittmacherpatienten ist die bipolare Technik zu bevorzugen.',
        correct: true,
        explanation: 'Der Stromweg ist auf das Gewebe zwischen den Branchen begrenzt.',
      },
      {
        text: 'Beim Koagulieren wird ein kontinuierlicher, unmodulierter Sinusstrom verwendet.',
        correct: false,
        explanation: 'Kontinuierlicher Strom schneidet; zum Koagulieren dient ein unterbrochener, modulierter Strom.',
      },
      {
        text: 'Die Neutralelektrode sollte möglichst über einem Knochenvorsprung platziert werden.',
        correct: false,
        explanation: 'Sie gehört auf gut durchblutete Muskulatur, fern von Knochenvorsprüngen und Implantaten.',
      },
    ],
  },
  {
    id: 'elektro-mtf-6',
    type: 'mtf',
    stem: 'Zu Biosignalen und Laser:',
    items: [
      {
        text: 'Der Differenzverstärker unterdrückt Störungen, die an beiden Eingängen gleich anliegen.',
        correct: true,
        explanation: 'Das Gleichtaktsignal hebt sich bei der Differenzbildung auf.',
      },
      {
        text: 'Eine Gleichtaktunterdrückung von 100 dB entspricht einem Faktor von 100 000.',
        correct: true,
        explanation: '20 dB entsprechen einem Faktor 10; 100 dB also 10⁵.',
      },
      {
        text: 'Der CO₂-Laser wird von Wasser absorbiert und wirkt oberflächlich.',
        correct: true,
        explanation: 'Er eignet sich für präzise Abtragung, etwa am Larynx.',
      },
      {
        text: 'Der Monitormodus des EKG ist für die ST-Strecken-Analyse am besten geeignet.',
        correct: false,
        explanation: 'Seine enge Bandbreite kann ST-Strecken verfälschen; dafür ist der diagnostische Modus nötig.',
      },
      {
        text: 'Lachgas ist bei Laseranwendungen in den Atemwegen unbedenklich, da es nicht brennbar ist.',
        correct: false,
        explanation: 'Lachgas unterhält die Verbrennung wie Sauerstoff und sollte vermieden werden.',
      },
    ],
  },
  {
    id: 'elektro-sba-1',
    type: 'sba',
    stem: 'Ein Patient mit liegendem zentralen Venenkatheter soll vor Mikroschock geschützt werden. Welche Maßnahme ist entscheidend?',
    options: [
      'Ein Fehlerstromschutzschalter mit 30 mA',
      'Verwendung von Geräten mit Anwendungsteilen vom Typ CF für intrakardiale Verbindungen',
      'Ein Trenntransformator allein',
      'Geräte der Schutzklasse I',
      'Erdung des Patienten über eine zusätzliche Elektrode',
    ],
    answer: 1,
    explanation:
      'Mikroschock entsteht durch sehr kleine Ströme im Bereich von etwa 100 µA, die direkt ans Herz gelangen. Nur Anwendungsteile vom Typ CF begrenzen den Patientenableitstrom auf 10 µA im Normalbetrieb und 50 µA im ersten Fehlerfall. Fehlerstromschutzschalter lösen erst bei Milliampere aus, der Trenntransformator schützt vor allem gegen Makroschock über die Erde, und eine zusätzliche Erdung des Patienten erhöht das Risiko.',
  },
  {
    id: 'elektro-sba-2',
    type: 'sba',
    stem: 'Nach einer Operation mit monopolarer Hochfrequenzchirurgie findet sich eine Verbrennung unter der Neutralelektrode. Welcher Mechanismus erklärt sie am besten?',
    options: [
      'Zu niedrige Frequenz des Generators',
      'Teilweise Ablösung der Elektrode mit erhöhter Stromdichte',
      'Zu großer Abstand zwischen aktiver Elektrode und OP-Gebiet',
      'Verwendung der bipolaren Technik',
      'Zu niedrige Ausgangsleistung',
    ],
    answer: 1,
    explanation:
      'Die Wärme entsteht proportional zum Quadrat der Stromdichte. Löst sich die Neutralelektrode teilweise ab, verteilt sich derselbe Strom auf eine kleinere Fläche; die Stromdichte steigt und die Erwärmung wächst überproportional. Geteilte Elektroden mit Kontaktqualitätsüberwachung erkennen diesen Zustand. Bipolare Technik benötigt gar keine Neutralelektrode.',
  },
  {
    id: 'elektro-sba-3',
    type: 'sba',
    stem: 'Welche Energie speichert ein Kondensator von 100 µF bei einer Spannung von 2000 V?',
    options: ['20 J', '100 J', '200 J', '400 J', '2000 J'],
    answer: 2,
    explanation:
      'E = ½ · C · U² = 0,5 · 100 · 10⁻⁶ F · (2000 V)² = 0,5 · 10⁻⁴ · 4 · 10⁶ = 200 J. Die Energie wächst mit dem Quadrat der Spannung; bei 4000 V wären es 800 J.',
  },
]

export default questions
