import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-adrenozeptoren',
    type: 'mtf',
    stem: 'Zu den Adrenozeptoren und ihren Signalwegen:',
    items: [
      {
        text: 'α₁-Rezeptoren koppeln über Gq an die Phospholipase C.',
        correct: true,
        explanation: 'IP₃ und DAG erhöhen das zytosolische Kalzium, die glatte Gefäßmuskulatur kontrahiert.',
      },
      {
        text: 'Die Aktivierung präsynaptischer α₂-Rezeptoren steigert die Noradrenalinfreisetzung.',
        correct: false,
        explanation: 'Sie hemmt die Freisetzung; auf diesem Autorezeptor beruht die Wirkung von Clonidin und Dexmedetomidin.',
      },
      {
        text: 'β₂-Stimulation senkt das Serumkalium.',
        correct: true,
        explanation: 'Sie steigert die Aufnahme von Kalium in die Zelle; das wird bei der Hyperkaliämie therapeutisch genutzt.',
      },
      {
        text: 'Ein Anstieg von cAMP wirkt am Herzen und an der glatten Gefäßmuskulatur gleichsinnig.',
        correct: false,
        explanation: 'Am Herzen steigert cAMP den Kalziumeinstrom und damit die Kraft, an der glatten Muskelzelle hemmt es die Myosin-Leichtketten-Kinase und führt zur Erschlaffung.',
      },
      {
        text: 'Der M₂-Rezeptor des Sinusknotens koppelt über Gi.',
        correct: true,
        explanation: 'Er senkt cAMP und öffnet Kaliumkanäle; daraus folgen negative Chronotropie und Dromotropie.',
      },
    ],
  },
  {
    id: 'mtf-katecholamine',
    type: 'mtf',
    stem: 'Zur Wirkung der Katecholamine:',
    items: [
      {
        text: 'Noradrenalin steigert vor allem den systemischen Gefäßwiderstand.',
        correct: true,
        explanation: 'Die α₁-Wirkung überwiegt; die Frequenz bleibt gleich oder fällt baroreflektorisch.',
      },
      {
        text: 'Dobutamin erhöht typischerweise den systemischen Gefäßwiderstand.',
        correct: false,
        explanation: 'Der β₂-Anteil senkt ihn eher; das Herzzeitvolumen steigt, der Mitteldruck kann fallen.',
      },
      {
        text: 'Adrenalin verschiebt sein Wirkprofil mit steigender Dosis von β nach α.',
        correct: true,
        explanation: 'Die β-Rezeptoren sprechen bei niedrigerer Konzentration an; in hoher Dosis überwiegt die Vasokonstriktion.',
      },
      {
        text: 'Niedrig dosiertes Dopamin schützt die Niere vor einer akuten Nierenschädigung.',
        correct: false,
        explanation: 'Es steigert Diurese und Nierendurchblutung, verbessert aber kein Behandlungsergebnis; die „Nierendosis“ gilt als verlassen.',
      },
      {
        text: 'Phenylephrin kann das Herzzeitvolumen senken.',
        correct: true,
        explanation: 'Die reine α₁-Wirkung erhöht die Nachlast, und die baroreflektorische Bradykardie senkt die Frequenz.',
      },
    ],
  },
  {
    id: 'mtf-inotropika',
    type: 'mtf',
    stem: 'Zu Inotropika und Inodilatatoren:',
    items: [
      {
        text: 'Milrinon wirkt auch unter wirksamer Betablockade.',
        correct: true,
        explanation: 'Es hemmt den Abbau von cAMP distal des Rezeptors und ist deshalb rezeptorunabhängig.',
      },
      {
        text: 'Levosimendan steigert die Kontraktilität durch eine Erhöhung des zytosolischen Kalziums.',
        correct: false,
        explanation: 'Es sensibilisiert Troponin C für das vorhandene Kalzium; die Bindung ist kalziumabhängig und löst sich in der Diastole.',
      },
      {
        text: 'Beide senken den systemischen und den pulmonalvaskulären Widerstand.',
        correct: true,
        explanation: 'Deshalb ist meist ein Vasopressor zur Sicherung des Perfusionsdrucks nötig.',
      },
      {
        text: 'Bei Digitalisintoxikation ist die Gabe von Kalzium angezeigt.',
        correct: false,
        explanation: 'Kalzium verstärkt die Toxizität; behandelt wird mit Kaliumausgleich, Magnesium und Antikörperfragmenten.',
      },
      {
        text: 'Eine Hypokaliämie verstärkt die Digitaliswirkung.',
        correct: true,
        explanation: 'Kalium und Digitalis konkurrieren um dieselbe Bindungsstelle an der Na⁺/K⁺-ATPase.',
      },
    ],
  },
  {
    id: 'mtf-betablocker',
    type: 'mtf',
    stem: 'Zu den Betablockern:',
    items: [
      {
        text: 'Esmolol wird durch Esterasen der Erythrozyten gespalten.',
        correct: true,
        explanation: 'Daraus folgt eine Halbwertszeit von etwa neun Minuten und eine gute Steuerbarkeit.',
      },
      {
        text: 'Die Kardioselektivität bleibt über den gesamten Dosisbereich erhalten.',
        correct: false,
        explanation: 'Sie ist relativ und nimmt mit steigender Dosis ab; beim Asthmatiker ist auch ein β₁-selektiver Blocker dann nicht sicher.',
      },
      {
        text: 'Eine bestehende Betablockertherapie wird perioperativ fortgeführt.',
        correct: true,
        explanation: 'Abruptes Absetzen führt über die Hochregulation der Rezeptoren zu Rebound-Tachykardie und Ischämie.',
      },
      {
        text: 'Ein am Operationstag neu und hoch dosiert begonnener Betablocker senkt die Gesamtsterblichkeit.',
        correct: false,
        explanation: 'Die POISE-Studie zeigte weniger Infarkte, aber mehr Schlaganfälle, mehr Hypotension und eine höhere Sterblichkeit.',
      },
      {
        text: 'Glukagon wirkt bei Betablockerintoxikation, weil es die Adenylatzyklase rezeptorunabhängig aktiviert.',
        correct: true,
        explanation: 'Es nutzt einen eigenen Rezeptor und umgeht damit die Blockade am β-Rezeptor.',
      },
    ],
  },
  {
    id: 'mtf-vasodilatatoren',
    type: 'mtf',
    stem: 'Zu den Vasodilatatoren:',
    items: [
      {
        text: 'Glyceroltrinitrat wirkt überwiegend venös.',
        correct: true,
        explanation: 'Die Vorlastsenkung verkleinert den Ventrikelradius, senkt die Wandspannung und damit den Sauerstoffverbrauch.',
      },
      {
        text: 'Nitroprussidnatrium hat einen langsamen Wirkeintritt und eine lange Wirkdauer.',
        correct: false,
        explanation: 'Es wirkt innerhalb von Sekunden und klingt ebenso rasch ab; deshalb ist eine invasive Blutdruckmessung nötig.',
      },
      {
        text: 'Urapidil löst kaum eine Reflextachykardie aus.',
        correct: true,
        explanation: 'Neben der α₁-Blockade wirkt es zentral über 5-HT1A-Rezeptoren sympathikolytisch.',
      },
      {
        text: 'Nitrate und PDE-5-Hemmer dürfen kombiniert werden, da sie an verschiedenen Stellen angreifen.',
        correct: false,
        explanation: 'Beide verstärken den cGMP-Weg; die Kombination kann eine therapierefraktäre Hypotension auslösen und ist kontraindiziert.',
      },
      {
        text: 'Dihydralazin ist bei Präeklampsie etabliert.',
        correct: true,
        explanation: 'Es dilatiert arteriolär; die ausgeprägte Reflextachykardie ist der Preis.',
      },
    ],
  },
  {
    id: 'sba-spinal-hypotonie',
    type: 'sba',
    stem: 'Nach Spinalanästhesie zur Sectio fällt der Blutdruck von 125/75 auf 80/45 mmHg bei einer Herzfrequenz von 95/min. Welche Substanz ist am ehesten angezeigt?',
    options: [
      'Phenylephrin',
      'Ephedrin',
      'Dobutamin',
      'Isoprenalin',
      'Nitroglycerin',
    ],
    answer: 0,
    explanation:
      'Die Ursache ist die Sympathikusblockade mit Verlust des Gefäßtonus, also ein Widerstandsproblem bei bereits erhöhter Frequenz. Phenylephrin hebt als reiner α₁-Agonist den Widerstand, hält den uterinen Perfusionsdruck und führt zu einem günstigeren Nabelschnur-pH als Ephedrin, das plazentagängig ist und beim Feten den Stoffwechsel steigert. Dobutamin und Isoprenalin senken den Widerstand weiter, Nitroglycerin verschlechtert die Lage.',
  },
  {
    id: 'sba-vasoplegie',
    type: 'sba',
    stem: 'Ein Patient im septischen Schock benötigt trotz 0,8 µg/kg/min Noradrenalin weiter Katecholamine; der pH liegt bei 7,18. Welches Vorgehen ist am ehesten sinnvoll?',
    options: [
      'Noradrenalin weiter steigern, bis der Zieldruck erreicht ist',
      'Vasopressin ergänzen',
      'Dobutamin ergänzen',
      'Dopamin statt Noradrenalin geben',
      'Phenylephrin statt Noradrenalin geben',
    ],
    answer: 1,
    explanation:
      'Azidose und Rezeptordesensibilisierung schwächen die Katecholaminwirkung. Vasopressin wirkt über den V₁-Rezeptor unabhängig vom Adrenozeptor, bleibt deshalb wirksam und erlaubt es, die Noradrenalindosis zu begrenzen. Eine weitere Dosissteigerung bringt bei desensibilisierten Rezeptoren wenig und erhöht die Nebenwirkungen; Dopamin ist arrhythmogener, Phenylephrin bietet keinen Vorteil und Dobutamin senkt den Widerstand zusätzlich.',
  },
  {
    id: 'sba-breitkomplex',
    type: 'sba',
    stem: 'Ein Patient mit bekannter Kardiomyopathie entwickelt eine regelmäßige Breitkomplextachykardie mit 160/min und stabilem Kreislauf. Welche Substanz ist angezeigt?',
    options: [
      'Verapamil',
      'Flecainid',
      'Amiodaron',
      'Adenosin als Dauerinfusion',
      'Digoxin',
    ],
    answer: 2,
    explanation:
      'Bei Breitkomplextachykardie unklarer Genese ist von einer ventrikulären Tachykardie auszugehen; Amiodaron ist auch bei struktureller Herzerkrankung sicher. Verapamil kann hier zu Kammerflimmern führen, Klasse-Ic-Substanzen sind bei struktureller Herzerkrankung nach der CAST-Studie kontraindiziert, Adenosin wirkt nur Sekunden und am AV-Knoten, und Digoxin ist zur Terminierung ungeeignet.',
  },
  {
    id: 'sba-aortenstenose',
    type: 'sba',
    stem: 'Bei einem Patienten mit hochgradiger Aortenstenose fällt nach Einleitung der Blutdruck. Welches Vorgehen ist richtig?',
    options: [
      'Nachlast mit Nitroglycerin senken, um den Auswurf zu erleichtern',
      'Perfusionsdruck mit Phenylephrin anheben und den Sinusrhythmus erhalten',
      'Herzzeitvolumen mit Dobutamin steigern',
      'Frequenz mit Atropin auf über 100/min anheben',
      'Volumen entziehen, um die Wandspannung zu senken',
    ],
    answer: 1,
    explanation:
      'Der Auswurf ist durch die Klappe begrenzt und kann einem Widerstandsabfall nicht folgen; Blutdruck und Koronarperfusion brechen ein. Richtig sind das Anheben des Perfusionsdrucks mit einem reinen Vasopressor, ausreichende Vorlast, Erhalt des Sinusrhythmus wegen des wichtigen Vorhofbeitrags und das Vermeiden von Tachykardie, die die Füllungszeit verkürzt.',
  },
  {
    id: 'hk-mtf-pulmonal',
    type: 'mtf',
    stem: 'Zu pulmonalen Vasodilatatoren:',
    items: [
      {
        text: 'Inhalatives Stickstoffmonoxid senkt den arteriellen Mitteldruck nur wenig.',
        correct: true,
        explanation: 'Es wird beim Übertritt ins Blut sofort an Hämoglobin gebunden und inaktiviert; die Wirkung bleibt auf die Lunge beschränkt.',
      },
      {
        text: 'Ein systemischer Vasodilatator verkleinert den Shunt.',
        correct: false,
        explanation: 'Er hebt die hypoxische pulmonale Vasokonstriktion auch in nicht belüfteten Abschnitten auf und vergrößert den Shunt.',
      },
      {
        text: 'Unter inhalativem Stickstoffmonoxid werden Methämoglobin und NO₂ überwacht.',
        correct: true,
        explanation: 'Beides entsteht dosisabhängig; die übliche Dosis liegt bei 5 bis 40 ppm.',
      },
      {
        text: 'Inhalatives Stickstoffmonoxid kann abrupt beendet werden.',
        correct: false,
        explanation: 'Der Rebound mit plötzlichem Druckanstieg kann schwerer sein als der Ausgangszustand; es wird über Stunden ausgeschlichen.',
      },
      {
        text: 'Iloprost wirkt nach Vernebelung etwa 30 bis 90 Minuten.',
        correct: true,
        explanation: 'Deshalb sind sechs bis neun Inhalationen am Tag nötig; ein spezielles Gerät braucht es nicht.',
      },
    ],
  },
  {
    id: 'hk-sba-rechtsherz',
    type: 'sba',
    stem: 'Nach Protamingabe steigt der pulmonalarterielle Druck, der Mitteldruck fällt auf 45 mmHg, die Echokardiographie zeigt einen dilatierten rechten Ventrikel. Was tun Sie zuerst?',
    options: [
      'Nitroglycerin, um den pulmonalen Widerstand zu senken.',
      'Noradrenalin, um den systemischen Druck und damit die rechte Koronarperfusion zu sichern.',
      'Einen Volumenbolus von 1000 ml.',
      'Furosemid zur Entlastung des rechten Ventrikels.',
      'Den PEEP erhöhen, um die Oxygenierung zu verbessern.',
    ],
    answer: 1,
    explanation:
      'Die rechte Koronararterie wird perfundiert, solange der arterielle Druck über dem rechtsventrikulären liegt. Erst nach dem Anheben des systemischen Drucks wird der pulmonale Widerstand gesenkt, bevorzugt inhalativ. Volumen verschlimmert die Dilatation, hoher PEEP erhöht den pulmonalen Widerstand.',
  },
  {
    id: 'hk-mtf-laufrate',
    type: 'mtf',
    stem: 'Zur Dosierung von Katecholaminen über Spritzenpumpen:',
    items: [
      {
        text: 'Bei 5 mg Noradrenalin auf 50 ml beträgt die Konzentration 100 µg/ml.',
        correct: true,
        explanation: '5 mg sind 5000 µg, verteilt auf 50 ml.',
      },
      {
        text: 'Nitroglycerin wird üblicherweise in µg/kg/min titriert.',
        correct: false,
        explanation: 'Vasodilatatoren werden gewichtsunabhängig in µg/min gesteuert.',
      },
      {
        text: 'Bei 2 ml/h braucht 1 ml Totraum 30 Minuten, bis er durchgespült ist.',
        correct: true,
        explanation: 'Deshalb wirkt jede Änderung der Rate verzögert; der Schenkel wird kurz und patientennah gewählt.',
      },
      {
        text: 'Eine Spülung des Katecholaminschenkels ist unbedenklich.',
        correct: false,
        explanation: 'Sie gibt den Inhalt der Leitung als Bolus und kann eine schwere Hypertonie auslösen.',
      },
      {
        text: 'Eine Mitinfusion mit wechselnder Rate im selben Schenkel verändert die tatsächliche Katecholaminzufuhr.',
        correct: true,
        explanation: 'Sie beschleunigt oder verlangsamt den Transport durch den Totraum; Katecholamine laufen deshalb über einen eigenen Schenkel.',
      },
    ],
  },
  {
    id: 'hk-sba-rate',
    type: 'sba',
    stem: 'Eine 80 kg schwere Patientin soll 0,1 µg/kg/min Noradrenalin erhalten. Die Spritze enthält 5 mg auf 50 ml. Welche Laufrate stellen Sie ein?',
    options: ['1,2 ml/h', '2,4 ml/h', '4,8 ml/h', '9,6 ml/h', '12 ml/h'],
    answer: 2,
    explanation:
      '0,1 µg/kg/min × 80 kg sind 8 µg/min, also 480 µg/h. Bei 100 µg/ml ergibt das 4,8 ml/h. Der Rechenweg lautet allgemein: Dosis × Gewicht × 60 geteilt durch die Konzentration in µg/ml.',
  },
]

export default questions
