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
  {
    id: 'phasen-mtf-7',
    type: 'mtf',
    stem: 'Zum fetalen Kreislauf:',
    items: [
      { text: 'Der Ductus venosus leitet Nabelvenenblut an der Leber vorbei.', correct: true, explanation: 'Etwa die Hälfte des oxygenierten Blutes erreicht so direkt die untere Hohlvene.' },
      { text: 'Über den Ductus arteriosus fließt Blut aus der Aorta in den Truncus pulmonalis.', correct: false, explanation: 'Fetal fließt es umgekehrt, vom Truncus pulmonalis in die Aorta descendens, weil der Lungenwiderstand hoch ist.' },
      { text: 'Das Foramen ovale lenkt sauerstoffreiches Blut zum linken Vorhof.', correct: true, explanation: 'So erhalten Herz und Gehirn das am besten gesättigte Blut.' },
      { text: 'Fetal arbeiten beide Ventrikel in Reihe wie beim Erwachsenen.', correct: false, explanation: 'Sie arbeiten über die Shunts parallel in ein gemeinsames Stromgebiet (kombiniertes Herzzeitvolumen).' },
      { text: 'Der Ductus arteriosus verschließt sich funktionell innerhalb von etwa 10 bis 15 Stunden.', correct: true, explanation: 'Anatomisch dauert es zwei bis drei Wochen; er wird zum Lig. arteriosum.' },
    ],
  },
  {
    id: 'phasen-mtf-8',
    type: 'mtf',
    stem: 'Zur plazentaren Übertragung von Medikamenten:',
    items: [
      { text: 'Muskelrelaxanzien erreichen den Feten nur in geringem Umfang.', correct: true, explanation: 'Sie sind quartäre, geladene Moleküle und passieren die Membran kaum.' },
      { text: 'Der Übertritt erfolgt überwiegend durch aktiven Transport.', correct: false, explanation: 'Für Anästhetika ist die einfache Diffusion entlang des Konzentrationsgefälles maßgeblich.' },
      { text: 'Bei fetaler Azidose reichern sich Lokalanästhetika im Feten an.', correct: true, explanation: 'Als schwache Basen liegen sie dort vermehrt ionisiert vor und können nicht zurückdiffundieren (Ion Trapping).' },
      { text: 'Glycopyrronium passiert die Plazenta besser als Atropin.', correct: false, explanation: 'Umgekehrt: Atropin ist tertiär und plazentagängig, Glycopyrronium als quartäres Ammonium kaum.' },
      { text: 'Was die Blut-Hirn-Schranke überwindet, überwindet in der Regel auch die Plazenta.', correct: true, explanation: 'Beide Barrieren verlangen kleine, lipophile, nicht ionisierte Moleküle.' },
    ],
  },
  {
    id: 'phasen-mtf-9',
    type: 'mtf',
    stem: 'Zur uteroplazentaren Durchblutung und zum Sauerstofftransport:',
    items: [
      { text: 'Der uterine Blutfluss beträgt am Termin etwa 700–900 ml/min.', correct: true, explanation: 'Das entspricht rund einem Zehntel des mütterlichen Herzzeitvolumens.' },
      { text: 'Die uteroplazentaren Gefäße sind gut autoreguliert.', correct: false, explanation: 'Sie sind weitgehend maximal dilatiert; der Fluss folgt passiv dem Perfusionsdruck.' },
      { text: 'Fetales Hämoglobin hat einen niedrigeren Halbsättigungsdruck als Hämoglobin A.', correct: true, explanation: 'Etwa 19 statt 27 mmHg, weil 2,3-Bisphosphoglycerat schlechter bindet.' },
      { text: 'Eine ausgeprägte mütterliche Hyperventilation verbessert die fetale Oxygenierung.', correct: false, explanation: 'Hypokapnie senkt die uteroplazentare Durchblutung und verschiebt die Bindungskurve nach links.' },
      { text: 'Während einer Wehe fällt der uterine Blutfluss vorübergehend stark ab.', correct: true, explanation: 'Die Spiralarterien durchziehen das Myometrium und werden komprimiert.' },
    ],
  },
  {
    id: 'phasen-sba-4',
    type: 'sba',
    stem: 'Ein Neugeborenes ist 12 h nach der Geburt zyanotisch; die Sättigung beträgt an der rechten Hand 95 %, am Fuß 80 %, die Gabe von Sauerstoff bessert sie kaum. Was erklärt den Befund am ehesten?',
    options: [
      'Methämoglobinämie',
      'Rechts-links-Shunt über den Ductus arteriosus bei hohem Lungengefäßwiderstand',
      'Aspiration',
      'Pneumothorax links',
      'Anämie',
    ],
    answer: 1,
    explanation:
      'Die prä- zu postduktale Differenz spricht für einen Rechts-links-Shunt über den Ductus arteriosus, wie er bei persistierender pulmonaler Hypertonie des Neugeborenen entsteht. Auslöser sind Hypoxie, Azidose, Hypothermie und Sepsis; behandelt wird mit Wärme, Normoxie, Normokapnie und gegebenenfalls inhalativem Stickstoffmonoxid.',
  },
  {
    id: 'phasen-sba-5',
    type: 'sba',
    stem: 'Eine Mutter fragt nach einer Allgemeinanästhesie für eine Handoperation, wann sie wieder stillen darf. Was ist richtig?',
    options: [
      'Nach 24 Stunden',
      'Nach zweimaligem Abpumpen und Verwerfen der Milch',
      'Sobald sie wach und orientiert ist',
      'Erst nach Abklingen aller Opioidwirkungen über 48 Stunden',
      'Stillen ist nach einer Allgemeinanästhesie nicht mehr möglich',
    ],
    answer: 2,
    explanation:
      'Die über die Milch übertragenen Mengen der üblichen Anästhetika liegen weit unter einer relativen Säuglingsdosis von 10 %. Sobald die Mutter wach und orientiert ist, kann sie stillen; Abpumpen und Verwerfen ist nicht nötig. Zurückhaltung gilt für wiederholte Gaben von Codein und Tramadol.',
  },
  {
    id: 'phasen-sba-6',
    type: 'sba',
    stem: 'Welcher Vasopressor wird bei Hypotonie nach Spinalanästhesie zur Sectio bevorzugt?',
    options: ['Ephedrin', 'Phenylephrin', 'Dopamin', 'Dobutamin', 'Adrenalin'],
    answer: 1,
    explanation:
      'Phenylephrin (alternativ Noradrenalin) hält den mütterlichen Druck und damit die druckpassive uteroplazentare Durchblutung, ohne über eine β-Stimulation den fetalen Stoffwechsel anzuregen. Ephedrin passiert die Plazenta stärker und führt häufiger zu einer fetalen Azidose.',
  },
]

export default questions
