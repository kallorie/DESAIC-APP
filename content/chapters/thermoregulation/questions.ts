import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'thermo-mtf-1',
    type: 'mtf',
    stem: 'Zur Wärmebilanz und zum Kern-Schale-Modell:',
    items: [
      {
        text: 'Der Körperkern wird enger geregelt als die Schale.',
        correct: true,
        explanation: 'Der Kern aus Hirn und Rumpforganen wird um 37 °C gehalten; die Schale schwankt mit der Umgebung und isoliert.',
      },
      {
        text: 'Die Schale kühlt in kühler Umgebung ab und bildet ein kühles Blutreservoir.',
        correct: true,
        explanation: 'Dieses periphere Reservoir ist die Grundlage der Umverteilungshypothermie bei Narkosebeginn.',
      },
      {
        text: 'Ein Nettowärmeverlust senkt sofort die Kerntemperatur.',
        correct: false,
        explanation: 'Zunächst puffert die Schale; der Kern fällt erst, wenn der Puffer erschöpft ist oder Wärme umverteilt wird.',
      },
      {
        text: 'Die Wärmeproduktion stammt aus Grundumsatz und Muskelarbeit.',
        correct: true,
        explanation: 'Beide speisen die Wärmebilanz, der die vier physikalischen Verlustwege gegenüberstehen.',
      },
      {
        text: 'Der Kern umfasst nur etwa ein Drittel der Körpermasse.',
        correct: false,
        explanation: 'Der Kern umfasst etwa zwei Drittel, die Schale das übrige Drittel.',
      },
    ],
  },
  {
    id: 'thermo-mtf-2',
    type: 'mtf',
    stem: 'Zu den Wegen des Wärmeverlusts:',
    items: [
      {
        text: 'Strahlung und Konvektion machen perioperativ den größten Anteil aus.',
        correct: true,
        explanation: 'Zusammen etwa 70 %; darauf zielen warmer Saal, Abdeckung und Konvektionswärmer.',
      },
      {
        text: 'Strahlung erfordert direkten Kontakt mit einer kühlen Fläche.',
        correct: false,
        explanation: 'Strahlung überträgt Infrarot an jede kältere Fläche, unabhängig vom Kontakt. Der Kontakt kennzeichnet die Konduktion.',
      },
      {
        text: 'Evaporation steigt bei weit eröffneten Körperhöhlen und ausgedehnter Spülung.',
        correct: true,
        explanation: 'Die Verdunstung über das Operationsfeld entzieht dann viel Wärme; angewärmte Lösungen begrenzen den Verlust.',
      },
      {
        text: 'Ein Liter raumtemperierter Infusion hebt die Kerntemperatur an.',
        correct: false,
        explanation: 'Er senkt sie um etwa 0,25 °C, weil er auf Körpertemperatur erwärmt werden muss.',
      },
      {
        text: 'Konduktion bezeichnet die Leitung an kühle Kontaktflächen wie den Tisch.',
        correct: true,
        explanation: 'Isolierende Unterlagen und angewärmte Flächen begrenzen diesen Weg.',
      },
    ],
  },
  {
    id: 'thermo-mtf-3',
    type: 'mtf',
    stem: 'Zur physiologischen Gegenregulation:',
    items: [
      {
        text: 'Bei Abkühlung reagiert zuerst die Vasokonstriktion, dann das Zittern.',
        correct: true,
        explanation: 'Die Konstriktion drosselt den Schalenverlust; reicht das nicht, erzeugt Zittern Wärme.',
      },
      {
        text: 'Zittern kann den Sauerstoffverbrauch auf ein Mehrfaches steigern.',
        correct: true,
        explanation: 'Deshalb ist postoperatives Zittern bei koronarer oder respiratorischer Einschränkung gefährlich.',
      },
      {
        text: 'Das Neugeborene erzeugt Wärme vor allem durch Zittern.',
        correct: false,
        explanation: 'Neugeborene können kaum zittern; sie nutzen die nicht-zitternde Thermogenese über braunes Fettgewebe.',
      },
      {
        text: 'Der interthreshold range ist wach etwa 0,2 °C breit.',
        correct: true,
        explanation: 'In dieser engen Spanne zwischen Schwitz- und Vasokonstriktionsschwelle läuft keine Gegenregulation.',
      },
      {
        text: 'Gegen Überwärmung reagiert der Körper mit Vasokonstriktion.',
        correct: false,
        explanation: 'Gegen Wärme reagiert er mit Vasodilatation und Schwitzen. Die Vasokonstriktion ist eine Kälteantwort.',
      },
    ],
  },
  {
    id: 'thermo-mtf-4',
    type: 'mtf',
    stem: 'Zur Thermoregulation unter Anästhesie und zur Umverteilung:',
    items: [
      {
        text: 'Anästhetika weiten den interthreshold range auf 2 bis 4 °C.',
        correct: true,
        explanation: 'Sie senken die kalte Schwelle stark und heben die warme leicht; der Körper kühlt passiv in dieser Spanne aus.',
      },
      {
        text: 'Der frühe Kernabfall entsteht überwiegend durch Verlust nach außen.',
        correct: false,
        explanation: 'Er entsteht überwiegend durch Umverteilung: warmes Kernblut fließt in die vasodilatierte Peripherie.',
      },
      {
        text: 'In der ersten Stunde fällt der Kern durch Umverteilung um etwa 1 °C.',
        correct: true,
        explanation: 'Der Gesamtwärmegehalt bleibt zunächst gleich; die Wärme wird nur vom Kern in die Schale verlagert.',
      },
      {
        text: 'Ein nach Einleitung angelegter Konvektionswärmer verhindert die Umverteilung.',
        correct: false,
        explanation: 'Er wirkt gegen den linearen Verlust der zweiten Phase. Gegen die Umverteilung hilft nur das Vorwärmen vor Einleitung.',
      },
      {
        text: 'Rückenmarknahe Regionalanästhesie fördert ebenfalls die Auskühlung.',
        correct: true,
        explanation: 'Sie blockiert in den betroffenen Segmenten Afferenz und efferente Vasokonstriktion.',
      },
    ],
  },
  {
    id: 'thermo-mtf-5',
    type: 'mtf',
    stem: 'Zu den Folgen und zur Vermeidung der perioperativen Hypothermie:',
    items: [
      {
        text: 'Schon eine milde Hypothermie hemmt die Gerinnung und erhöht den Blutverlust.',
        correct: true,
        explanation: 'Enzym- und Thrombozytenfunktion sind temperaturabhängig; der Transfusionsbedarf steigt.',
      },
      {
        text: 'Die milde Hypothermie senkt die Rate an Wundinfektionen.',
        correct: false,
        explanation: 'Sie erhöht sie: Vasokonstriktion mindert Perfusion und Sauerstoffangebot im Gewebe.',
      },
      {
        text: 'Jedes Grad unter der Norm senkt den Sauerstoffverbrauch um etwa 8 %.',
        correct: true,
        explanation: 'Dieser gedrosselte Stoffwechsel wirkt bei kontrollierter Hypothermie organprotektiv.',
      },
      {
        text: 'Nur das Vorwärmen vor Einleitung mildert die Umverteilung.',
        correct: true,
        explanation: 'Es verkleinert den Kern-Schale-Gradienten; andere Maßnahmen setzen erst nach Einleitung an.',
      },
      {
        text: 'Postoperatives Zittern senkt den myokardialen Sauerstoffbedarf.',
        correct: false,
        explanation: 'Es hebt ihn stark an und kann bei koronarer Herzkrankheit eine Ischämie auslösen.',
      },
    ],
  },
  {
    id: 'thermo-mtf-6',
    type: 'mtf',
    stem: 'Zur malignen Hyperthermie und zu den Hyperthermie-Syndromen:',
    items: [
      {
        text: 'Auslöser der malignen Hyperthermie sind volatile Anästhetika und Succinylcholin.',
        correct: true,
        explanation: 'Bei RyR1-Veranlagung lösen sie eine unkontrollierte Kalziumfreisetzung im Skelettmuskel aus.',
      },
      {
        text: 'Die Hyperthermie ist das früheste Zeichen der malignen Hyperthermie.',
        correct: false,
        explanation: 'Frühestes und empfindlichstes Zeichen ist der Anstieg des endexspiratorischen CO₂. Die Hyperthermie ist spät.',
      },
      {
        text: 'Dantrolen hemmt die Kalziumfreisetzung am Ryanodinrezeptor.',
        correct: true,
        explanation: 'Es wird mit 2,5 mg/kg gegeben und bis zum Sistieren wiederholt, bis zu 10 mg/kg.',
      },
      {
        text: 'Propofol und Opioide sind bei bekannter Veranlagung sichere Mittel.',
        correct: true,
        explanation: 'Eine triggerfreie Narkose nutzt intravenöse Hypnotika, Opioide, nicht-depolarisierende Relaxanzien und Regionalanästhesie.',
      },
      {
        text: 'Fieber und Hyperthermie beruhen beide auf einem angehobenen Sollwert.',
        correct: false,
        explanation: 'Nur beim Fieber ist der Sollwert angehoben. Bei der Hyperthermie übersteigt die Wärmelast die Abgabe bei normalem Sollwert.',
      },
    ],
  },
  {
    id: 'thermo-sba-1',
    type: 'sba',
    stem: 'Welcher Mechanismus erklärt den größten Teil des Kerntemperaturabfalls in der ersten Stunde einer Allgemeinanästhesie?',
    options: [
      'Strahlungsverlust an die Umgebung',
      'Umverteilung von Kernwärme in die Peripherie',
      'Verdunstung über das Operationsfeld',
      'kalte Infusionslösungen',
      'gedrosselte Wärmeproduktion durch die Narkose',
    ],
    answer: 1,
    explanation:
      'Die anästhesiebedingte Vasodilatation lässt warmes Kernblut in die kühle Schale strömen. Der Kern fällt um etwa 1 °C, obwohl der Gesamtwärmegehalt zunächst gleich bleibt. Deshalb mildert nur das Vorwärmen vor Einleitung diesen Sturz.',
  },
  {
    id: 'thermo-sba-2',
    type: 'sba',
    stem: 'Welches ist das früheste und empfindlichste Zeichen der malignen Hyperthermie?',
    options: [
      'Anstieg der Kerntemperatur',
      'Masseterspasmus',
      'Anstieg des endexspiratorischen CO₂',
      'Hyperkaliämie',
      'Myoglobinurie',
    ],
    answer: 2,
    explanation:
      'Der unerklärte Anstieg des endexspiratorischen CO₂ bei unveränderter Beatmung tritt am frühesten auf und ist am empfindlichsten. Die Hyperthermie ist ein spätes Zeichen und darf nicht abgewartet werden.',
  },
  {
    id: 'thermo-sba-3',
    type: 'sba',
    stem: 'Welche Maßnahme ist die einzige, die die Umverteilungshypothermie wirksam mildert?',
    options: [
      'Konvektionswärmer nach Einleitung',
      'angewärmte Infusionen während der Operation',
      'isolierende Decken intraoperativ',
      'Vorwärmen der Peripherie vor der Einleitung',
      'Anheben der Saaltemperatur nach Hautschnitt',
    ],
    answer: 3,
    explanation:
      'Nur das Vorwärmen der Peripherie für 10 bis 20 min vor Einleitung verkleinert den Kern-Schale-Gradienten und damit die Umverteilung. Alle anderen Maßnahmen wirken erst nach der Einleitung und können den frühen Sturz nicht verhindern.',
  },
]

export default questions
