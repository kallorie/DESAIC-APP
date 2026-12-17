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
  {
    id: 'thermo-mtf-7',
    type: 'mtf',
    stem: 'Zum postoperativen Kältezittern:',
    items: [
      {
        text: 'Der Sauerstoffverbrauch steigt auf das Zwei- bis Vierfache.',
        correct: true,
        explanation: 'Die unwillkürliche Muskelarbeit erzeugt Wärme auf Kosten des Stoffwechsels; die Kohlendioxidproduktion steigt entsprechend und kann bei eingeschränkter Atemreserve zur Hyperkapnie führen.',
      },
      {
        text: 'Jedes Zittern nach einer Narkose beruht auf einer Hypothermie.',
        correct: false,
        explanation: 'Schmerz, Pyrogene, eine beginnende Transfusionsreaktion und die Enthemmung spinaler Reflexe nach volatilen Anästhetika lösen es auch bei normaler Kerntemperatur aus.',
      },
      {
        text: 'Pethidin 0,35 mg/kg ist die wirksamste medikamentöse Einzelmaßnahme.',
        correct: true,
        explanation: 'Die Wirkung wird dem κ-Opioidrezeptor zugeschrieben; die Kombination mit Monoaminoxidasehemmern ist verboten.',
      },
      {
        text: 'Die Hautaufwärmung wirkt innerhalb weniger Sekunden auf die Zitterschwelle.',
        correct: false,
        explanation: 'Die Haut trägt etwa zwanzig Prozent zur Regelgröße bei und verbessert den Komfort rasch, die eigentliche Erwärmung des Kerns dauert jedoch Stunden.',
      },
      {
        text: 'Eine Vorwärmung vor der Einleitung schwächt den Umverteilungsabfall ab.',
        correct: true,
        explanation: 'Sie verkleinert den Kern-Schale-Gradienten, sodass beim Wegfall des Gefäßtonus weniger Wärme vom Kern in die Peripherie abfließt.',
      },
    ],
  },
  {
    id: 'thermo-mtf-8',
    type: 'mtf',
    stem: 'Zur Abklärung der Veranlagung zur malignen Hyperthermie:',
    items: [
      {
        text: 'Der In-vitro-Kontrakturtest ist nahezu hundertprozentig sensitiv.',
        correct: true,
        explanation: 'Deshalb dient er dem Ausschluss; seine Spezifität liegt mit etwa 80 bis 94 Prozent niedriger, sodass falsch positive Befunde vorkommen.',
      },
      {
        text: 'Ein unauffälliger Gentest schließt die Veranlagung aus.',
        correct: false,
        explanation: 'Nicht alle ursächlichen Varianten sind bekannt; der Gentest sichert die Diagnose nur bei Nachweis einer bereits als ursächlich belegten Variante in RYR1 oder CACNA1S.',
      },
      {
        text: 'Lachgas gilt bei Veranlagung als sicher.',
        correct: true,
        explanation: 'Trigger sind allein volatile Anästhetika und Succinylcholin; Lachgas, intravenöse Anästhetika, Opioide, nicht depolarisierende Relaxanzien und alle Regionalverfahren sind unbedenklich.',
      },
      {
        text: 'Die Duchenne-Muskeldystrophie ist eine Form der malignen Hyperthermie.',
        correct: false,
        explanation: 'Sie beruht auf einem Dystrophinmangel; Succinylcholin löst dort eine Rhabdomyolyse mit Hyperkaliämie aus, die klinisch ähnlich aussieht, aber nicht auf dem Ryanodinrezeptor beruht.',
      },
      {
        text: 'Aktivkohlefilter verkürzen die Vorbereitung des Narkosegeräts auf wenige Minuten.',
        correct: true,
        explanation: 'Sie binden Volatile im In- und Exspirationsschenkel, sodass die sonst langwierige Spülung moderner Geräte mit viel Kunststoffmaterial entfällt.',
      },
    ],
  },
  {
    id: 'thermo-mtf-9',
    type: 'mtf',
    stem: 'Zur Therapie der malignen Hyperthermie mit Dantrolen:',
    items: [
      {
        text: 'Die Initialdosis beträgt 2,5 mg/kg und wird bis zum Sistieren wiederholt.',
        correct: true,
        explanation: 'Üblich sind kumulativ bis 10 mg/kg alle fünf bis zehn Minuten; in Einzelfällen ist mehr nötig.',
      },
      {
        text: 'Kalziumantagonisten ergänzen die Therapie sinnvoll.',
        correct: false,
        explanation: 'Zusammen mit Dantrolen können sie schwere Hyperkaliämien und eine Kreislaufdepression auslösen; Rhythmusstörungen werden stattdessen mit Amiodaron behandelt.',
      },
      {
        text: 'Die klassische Zubereitung wird mit je 60 ml Aqua je 20-mg-Flasche gelöst.',
        correct: true,
        explanation: 'Bei einem Erwachsenen sind rasch mehr als dreißig Flaschen nötig, sodass mehrere Helfer allein mit dem Auflösen beschäftigt sind.',
      },
      {
        text: 'Nach erfolgreicher Behandlung kann der Patient direkt auf die Normalstation verlegt werden.',
        correct: false,
        explanation: 'In bis zu einem Viertel der Fälle tritt ein Rezidiv auf, weshalb mindestens 24 Stunden intensivmedizinisch überwacht wird.',
      },
      {
        text: 'Gekühlt wird bis etwa 38,5 °C.',
        correct: true,
        explanation: 'Darunter wird die Kühlung beendet, um ein Überschießen in die Hypothermie mit Gerinnungsstörungen und Rhythmusstörungen zu vermeiden.',
      },
    ],
  },
  {
    id: 'thermo-sba-4',
    type: 'sba',
    stem: 'Ein Patient zittert 15 Minuten nach einer Allgemeinanästhesie heftig; die Kerntemperatur beträgt 35,2 °C, der Blutdruck ist stabil. Welche Maßnahme ist am ehesten richtig?',
    options: [
      'Nur abwarten, bis sich der Patient von selbst erwärmt',
      'Pethidin 0,35 mg/kg intravenös und gleichzeitig Konvektionswärmer',
      'Paracetamol intravenös',
      'Succinylcholin zur Unterbrechung der Muskelaktivität',
    ],
    answer: 1,
    explanation: 'Pethidin senkt die Zitterschwelle innerhalb von Minuten, der Wärmer beseitigt die Ursache. Abwarten verlängert die Belastung für Herz und Atmung, Paracetamol wirkt nur beim Fieber mit erhöhtem Sollwert, und ein Relaxans ohne Narkose ist grob fehlerhaft.',
  },
  {
    id: 'thermo-sba-5',
    type: 'sba',
    stem: 'Für einen 80 kg schweren Patienten mit maligner Hyperthermie wird die kumulative Höchstdosis Dantrolen in der klassischen Zubereitung benötigt. Wie viele Durchstechflaschen zu 20 mg sind dafür etwa aufzulösen?',
    options: ['8', '20', '40', '100'],
    answer: 2,
    explanation: '10 mg/kg mal 80 kg ergeben 800 mg, also 40 Flaschen zu 20 mg und insgesamt 2,4 Liter Aqua. Das erklärt, warum das Auflösen mehrere Helfer bindet und die nanokristalline Zubereitung mit 250 mg je Flasche erhebliche Zeit spart.',
  },
  {
    id: 'thermo-sba-6',
    type: 'sba',
    stem: 'Bei einem Kind mit bekannter Central-Core-Erkrankung steht eine Leistenhernienoperation an. Welches Vorgehen ist am ehesten richtig?',
    options: [
      'Sevofluran-Einleitung, danach triggerfreie Aufrechterhaltung',
      'Triggerfreie Narkose mit Propofol und Remifentanil, Gerät mit Aktivkohlefiltern vorbereitet, Dantrolen verfügbar',
      'Succinylcholin nur zur Intubation, da die Exposition kurz ist',
      'Regionalanästhesie ist bei dieser Erkrankung kontraindiziert',
    ],
    answer: 1,
    explanation: 'Die Central-Core-Erkrankung beruht auf RYR1-Varianten und gilt als Veranlagung; schon eine kurze Triggerexposition kann eine Krise auslösen, auch bei der Einleitung. Regionalverfahren einschließlich adrenalinhaltiger Lokalanästhetika sind dagegen unbedenklich und hier sogar vorteilhaft.',
  },
]

export default questions
