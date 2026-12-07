import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'phasen-mtf-1',
    type: 'mtf',
    stem: 'Zur kardiovaskulären und hämatologischen Umstellung in der Schwangerschaft:',
    items: [
      {
        text: 'Das Herzzeitvolumen steigt bis zum dritten Trimenon auf etwa das Anderthalbfache.',
        correct: true,
        explanation: 'Getragen von Herzfrequenz und Schlagvolumen; es schafft eine Reserve für den Blutverlust unter der Geburt.',
      },
      {
        text: 'Die Anämie der Schwangerschaft beruht überwiegend auf einem Verlust an Erythrozytenmasse.',
        correct: false,
        explanation: 'Sie ist eine Verdünnung: Das Plasmavolumen steigt stärker als die Erythrozytenmasse, die absolut sogar zunimmt.',
      },
      {
        text: 'Unmittelbar nach der Geburt kann das Herzzeitvolumen kurzzeitig weiter ansteigen.',
        correct: true,
        explanation: 'Blut aus dem kontrahierenden Uterus strömt zurück; das kann ein herzkrankes Myokard belasten.',
      },
      {
        text: 'Ein Hämoglobin um 11 bis 12 g/dl am Termin ist pathologisch.',
        correct: false,
        explanation: 'Dieser Wert ist physiologisch und Folge der Verdünnung; die Sauerstofftransportkapazität bleibt durch das Volumen erhalten.',
      },
      {
        text: 'Der systemische Gefäßwiderstand sinkt in der Schwangerschaft.',
        correct: true,
        explanation: 'Das senkt vor allem den diastolischen Druck; der niedrige Widerstand entlastet das erhöhte Herzzeitvolumen.',
      },
    ],
  },
  {
    id: 'phasen-mtf-2',
    type: 'mtf',
    stem: 'Zur aortokavalen Kompression und zur Atmung in der Schwangerschaft:',
    items: [
      {
        text: 'Ab etwa der 20. Woche komprimiert der Uterus in Rückenlage die V. cava inferior.',
        correct: true,
        explanation: 'Der venöse Rückstrom und das Herzzeitvolumen fallen; die Linksseitenlage oder ein Keil entlastet.',
      },
      {
        text: 'Die uteroplazentare Durchblutung ist streng autoreguliert.',
        correct: false,
        explanation: 'Sie ist druckpassiv; jeder Abfall des maternalen Blutdrucks senkt direkt die fetale Versorgung.',
      },
      {
        text: 'Die funktionelle Residualkapazität fällt in der Schwangerschaft um etwa 20 %.',
        correct: true,
        explanation: 'Der Zwerchfellhochstand verkleinert den Sauerstoffspeicher und verkürzt die Apnoetoleranz.',
      },
      {
        text: 'Der arterielle CO₂-Partialdruck ist in der Schwangerschaft erhöht.',
        correct: false,
        explanation: 'Er ist durch die Mehrventilation gesenkt (kompensierte respiratorische Alkalose, etwa 32 mmHg).',
      },
      {
        text: 'Die Schwangere entsättigt in der Apnoe rascher als die Nichtschwangere.',
        correct: true,
        explanation: 'Kleiner Speicher und hoher Verbrauch; eine sorgfältige Präoxygenierung vor Einleitung ist Pflicht.',
      },
    ],
  },
  {
    id: 'phasen-mtf-3',
    type: 'mtf',
    stem: 'Zu den anästhesiologischen Konsequenzen der Schwangerschaft:',
    items: [
      {
        text: 'Das Aspirationsrisiko ist erhöht, daher ist die Rapid Sequence Induction Standard.',
        correct: true,
        explanation: 'Verzögerte Magenentleerung und gesenkter Sphinktertonus begründen das Vorgehen ab dem zweiten Trimenon.',
      },
      {
        text: 'Die MAC volatiler Anästhetika ist in der Schwangerschaft erhöht.',
        correct: false,
        explanation: 'Sie ist um 30 bis 40 % gesenkt, bedingt durch Progesteron und endogene Opioide; Dosierungen werden reduziert.',
      },
      {
        text: 'Muskelrelaxanzien passieren die Plazenta nur in geringem Maße.',
        correct: true,
        explanation: 'Sie sind groß und geladen; lipophile Anästhetika, Opioide und Benzodiazepine erreichen dagegen den Fetus.',
      },
      {
        text: 'Der obere Atemweg ist in der Schwangerschaft meist leichter zu sichern.',
        correct: false,
        explanation: 'Schleimhautschwellung und Mehrdurchblutung erschweren Maskenbeatmung und Intubation und erhöhen die Blutungsneigung.',
      },
      {
        text: 'Ein stabiler maternaler Blutdruck sichert die fetale Versorgung am besten.',
        correct: true,
        explanation: 'Weil die uteroplazentare Perfusion druckpassiv ist, sind Normotonie und Normokapnie der Mutter entscheidend.',
      },
    ],
  },
  {
    id: 'phasen-mtf-4',
    type: 'mtf',
    stem: 'Zum Atemweg und zur Atmung beim Kind:',
    items: [
      {
        text: 'Beim jungen Kind liegt die engste Stelle des Atemwegs subglottisch am Ringknorpel.',
        correct: true,
        explanation: 'Deshalb kann ein Tubus die Glottis passieren und subglottisch klemmen; Ödemgefahr und Tubusgröße sind kritisch.',
      },
      {
        text: 'Der Larynx des Säuglings steht tiefer und weiter dorsal als beim Erwachsenen.',
        correct: false,
        explanation: 'Er steht höher und weiter ventral; das erschwert die Sicht auf die Glottis.',
      },
      {
        text: 'Der Sauerstoffverbrauch des Neugeborenen je Kilogramm ist etwa doppelt so hoch wie beim Erwachsenen.',
        correct: true,
        explanation: 'Etwa 6 gegenüber 3 ml/kg/min; zusammen mit kleiner FRC folgt die kurze Apnoetoleranz.',
      },
      {
        text: 'Die Apnoetoleranz des Neugeborenen ist länger als die des Erwachsenen.',
        correct: false,
        explanation: 'Sie ist viel kürzer; nach Präoxygenierung bleiben oft nur Sekunden für die Intubation.',
      },
      {
        text: 'Ein gerader Spatel kann die lange, U-förmige Epiglottis des Säuglings besser aufladen.',
        correct: true,
        explanation: 'Die Form der Epiglottis macht den geraden Spatel beim jungen Kind oft günstiger.',
      },
    ],
  },
  {
    id: 'phasen-mtf-5',
    type: 'mtf',
    stem: 'Zu Kreislauf, Flüssigkeit und Wärme beim Kind:',
    items: [
      {
        text: 'Das Herzzeitvolumen des Neugeborenen ist überwiegend frequenzabhängig.',
        correct: true,
        explanation: 'Das unreife Myokard kann das Schlagvolumen kaum steigern; eine Bradykardie senkt das HZV sofort.',
      },
      {
        text: 'Beim Kind ist die Tachykardie der gefährlichere Notfall als die Bradykardie.',
        correct: false,
        explanation: 'Die Bradykardie ist der Notfall; sie ist meist hypoxisch und wird mit Sauerstoff, Beatmung und ggf. Atropin behandelt.',
      },
      {
        text: 'Das Blutvolumen je Kilogramm ist beim Neugeborenen höher als beim Erwachsenen.',
        correct: true,
        explanation: 'Etwa 85 gegenüber 70 ml/kg; das absolute Volumen ist aber klein, sodass Verluste anteilig groß sind.',
      },
      {
        text: 'Der Anteil des Körperwassers ist beim Neugeborenen niedriger als beim Erwachsenen.',
        correct: false,
        explanation: 'Er ist höher (etwa 75 %) und fällt mit dem Alter; das vergrößert das Verteilungsvolumen hydrophiler Substanzen.',
      },
      {
        text: 'Der große Oberflächen-Masse-Quotient fördert die rasche Auskühlung des Kindes.',
        correct: true,
        explanation: 'Zusammen mit der fehlenden Zitterfähigkeit des Neugeborenen erfordert das konsequente aktive Erwärmung.',
      },
    ],
  },
  {
    id: 'phasen-mtf-6',
    type: 'mtf',
    stem: 'Zur Physiologie und Pharmakologie im Alter:',
    items: [
      {
        text: 'Das Kennzeichen des Alterns ist die abnehmende funktionelle Reserve bei oft normalem Ruhewert.',
        correct: true,
        explanation: 'Perioperativer Stress trifft auf eine schmale Reserve; die Kompensation ist begrenzt.',
      },
      {
        text: 'Die MAC volatiler Anästhetika steigt mit dem Alter.',
        correct: false,
        explanation: 'Sie fällt um etwa 6 % je Lebensjahrzehnt; der Anästhetikabedarf sinkt insgesamt.',
      },
      {
        text: 'Das alte Herz ist durch die diastolische Steifigkeit stärker vorlastabhängig.',
        correct: true,
        explanation: 'Es reagiert empfindlich auf Volumenmangel wie auf Volumenüberladung; der Kreislauf wird labil.',
      },
      {
        text: 'Lang wirksame Benzodiazepine senken das Risiko für ein postoperatives Delir.',
        correct: false,
        explanation: 'Sie erhöhen es und werden gemieden; ebenso anticholinerge Substanzen.',
      },
      {
        text: 'Die verminderte Leber- und Nierenfunktion verlängert im Alter die Wirkung vieler Medikamente.',
        correct: true,
        explanation: 'Die verzögerte Elimination begründet die Regel weniger und langsamer zu dosieren.',
      },
    ],
  },
  {
    id: 'phasen-sba-1',
    type: 'sba',
    stem: 'Welche Maßnahme ist ab etwa der 20. Schwangerschaftswoche zur Vermeidung der aortokavalen Kompression angezeigt?',
    options: [
      'flache Rückenlage mit erhöhtem Oberkörper',
      'Linksseitenlage oder Keil unter die rechte Hüfte',
      'Kopftieflage',
      'Rechtsseitenlage',
      'Bauchlage',
    ],
    answer: 1,
    explanation:
      'Die Linksverlagerung des Uterus durch Linksseitenlage oder einen Keil unter die rechte Hüfte (etwa 15°) entlastet V. cava und Aorta und stellt den venösen Rückstrom wieder her. Besonders nach rückenmarknaher Anästhesie zur Sectio ist sie zwingend.',
  },
  {
    id: 'phasen-sba-2',
    type: 'sba',
    stem: 'Warum entsättigt ein Neugeborenes in der Apnoe deutlich rascher als ein Erwachsener?',
    options: [
      'höhere funktionelle Residualkapazität je Kilogramm',
      'niedrigerer Sauerstoffverbrauch je Kilogramm',
      'hoher Sauerstoffverbrauch je Kilogramm bei kleiner funktioneller Residualkapazität',
      'höhere Hämoglobinkonzentration',
      'langsamere Herzfrequenz',
    ],
    answer: 2,
    explanation:
      'Der Sauerstoffverbrauch liegt beim Neugeborenen bei etwa 6 ml/kg/min gegenüber 3 ml/kg/min beim Erwachsenen, während die funktionelle Residualkapazität je Kilogramm kleiner ist. Großer Verbrauch und kleiner Speicher verkürzen die Apnoetoleranz auf einen Bruchteil.',
  },
  {
    id: 'phasen-sba-3',
    type: 'sba',
    stem: 'Wie ändert sich der Bedarf an volatilem Anästhetikum mit dem Alter?',
    options: [
      'Die MAC steigt um etwa 6 % je Jahrzehnt.',
      'Die MAC bleibt über das Erwachsenenalter konstant.',
      'Die MAC fällt um etwa 6 % je Jahrzehnt.',
      'Die MAC verdoppelt sich bis zum 80. Lebensjahr.',
      'Die MAC ist unabhängig vom Alter.',
    ],
    answer: 2,
    explanation:
      'Die MAC fällt um etwa 6 % je Lebensjahrzehnt und steht stellvertretend für den allgemein geringeren Anästhetikabedarf im Alter. Auch intravenöse Hypnotika und Opioide sind zu reduzieren und langsamer zu titrieren.',
  },
]

export default questions
