import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'iv-mtf-1',
    type: 'mtf',
    stem: 'Zum GABA-A-Rezeptor und den intravenösen Anästhetika:',
    items: [
      {
        text: 'Benzodiazepine erhöhen die Empfindlichkeit für GABA, öffnen den Kanal aber nicht selbst.',
        correct: true,
        explanation: 'Sie sind reine positive Modulatoren; daraus folgt die Obergrenze ihrer Wirkung.',
      },
      {
        text: 'Propofol kann den Chloridkanal in hoher Konzentration auch ohne GABA öffnen.',
        correct: true,
        explanation: 'Die direkte Öffnung erklärt, warum Propofol allein eine Narkose erzeugt und keine Wirkobergrenze hat.',
      },
      {
        text: 'Ketamin wirkt über eine Verstärkung der GABAergen Hemmung.',
        correct: false,
        explanation: 'Ketamin blockiert nichtkompetitiv den Ionenkanal des NMDA-Rezeptors, also die erregende Übertragung.',
      },
      {
        text: 'Flumazenil verdrängt Benzodiazepine kompetitiv von ihrer Bindungsstelle.',
        correct: true,
        explanation: 'Es hebt die Linksverschiebung der Kurve auf, wirkt aber kürzer als die meisten Benzodiazepine.',
      },
      {
        text: 'Etomidat bindet an der α-γ-Schnittstelle wie die Benzodiazepine.',
        correct: false,
        explanation: 'Etomidat und Propofol binden an β2- und β3-Untereinheiten, Benzodiazepine zwischen α und γ.',
      },
    ],
  },
  {
    id: 'iv-mtf-2',
    type: 'mtf',
    stem: 'Zur Kinetik der Einleitungssubstanzen:',
    items: [
      {
        text: 'Die kurze Wirkdauer einer Einzeldosis Thiopental beruht auf der Umverteilung.',
        correct: true,
        explanation: 'Die Eliminationshalbwertszeit liegt bei etwa zehn Stunden, die Wirkung endet nach fünf bis zehn Minuten.',
      },
      {
        text: 'Ein großes ke0 bedeutet, dass der Wirkort dem Plasma rasch folgt.',
        correct: true,
        explanation: 'Für Propofol beträgt ke0 etwa 1,2 min⁻¹, der Höchstwert am Effektort wird nach rund 90 Sekunden erreicht.',
      },
      {
        text: 'Die Clearance von Propofol liegt unterhalb der Leberdurchblutung.',
        correct: false,
        explanation: 'Sie beträgt 1,5 bis 2 l/min und übersteigt damit die Leberdurchblutung; es gibt einen außerhepatischen Abbau.',
      },
      {
        text: 'Die kontextsensitive Halbwertszeit von Remimazolam bleibt über Stunden nahezu konstant.',
        correct: true,
        explanation: 'Gewebsesterasen arbeiten unabhängig vom gefüllten peripheren Speicher.',
      },
      {
        text: 'Beim älteren Patienten setzt die Wirkung schneller ein, weil das Verteilungsvolumen kleiner ist.',
        correct: false,
        explanation: 'Das niedrigere Herzzeitvolumen verzögert den Anschlag; zugleich ist die nötige Dosis kleiner.',
      },
    ],
  },
  {
    id: 'iv-mtf-3',
    type: 'mtf',
    stem: 'Zu Propofol:',
    items: [
      {
        text: 'Die Einleitungsdosis beim gesunden Erwachsenen beträgt 1,5 bis 2,5 mg/kg.',
        correct: true,
        explanation: 'Im Alter werden 1 bis 1,5 mg/kg verwendet, bei Kindern eher mehr.',
      },
      {
        text: 'Propofol wirkt analgetisch und kann bei der TIVA ein Opioid ersetzen.',
        correct: false,
        explanation: 'Propofol hat keine analgetische Wirkung; eine TIVA ohne Opioid führt zu vegetativen Reaktionen und Awareness.',
      },
      {
        text: 'Das Infusionssyndrom wird ab etwa 4 mg/kg/h über mehr als 48 Stunden beobachtet.',
        correct: true,
        explanation: 'Risikofaktoren sind zusätzlich Kindesalter, Sepsis, Schädel-Hirn-Trauma und Katecholamintherapie.',
      },
      {
        text: 'Erste Zeichen des Infusionssyndroms sind metabolische Azidose und Bradykardie.',
        correct: true,
        explanation: 'Dazu kommen Rhabdomyolyse, Hypertriglyzeridämie und Nierenversagen; behandelt wird durch sofortiges Absetzen.',
      },
      {
        text: 'Propofol senkt die Krampfschwelle und ist bei Epilepsie kontraindiziert.',
        correct: false,
        explanation: 'Propofol wirkt antikonvulsiv und wird im Status epilepticus eingesetzt; Myoklonien bei der Einleitung sind kein Krampfanfall.',
      },
    ],
  },
  {
    id: 'iv-mtf-4',
    type: 'mtf',
    stem: 'Zu Thiopental und Etomidat:',
    items: [
      {
        text: 'Thiopental ist bei akuter intermittierender Porphyrie kontraindiziert.',
        correct: true,
        explanation: 'Barbiturate induzieren die δ-Aminolävulinsäure-Synthase und können eine Krise auslösen.',
      },
      {
        text: 'Thiopental löst bei versehentlich intraarterieller Injektion schwere Gefäßspasmen aus.',
        correct: true,
        explanation: 'Die stark alkalische Lösung kristallisiert im sauren Blut; die Schädigung kann irreversibel sein.',
      },
      {
        text: 'Etomidat hemmt die 11β-Hydroxylase der Nebennierenrinde.',
        correct: true,
        explanation: 'Schon eine Einleitungsdosis dämpft die Kortisolantwort auf den Reiz für Stunden.',
      },
      {
        text: 'Etomidat senkt den Blutdruck stärker als Propofol.',
        correct: false,
        explanation: 'Etomidat ist das kreislaufstabilste Einleitungsmittel; Propofol senkt den Druck um etwa ein Viertel.',
      },
      {
        text: 'Beim septischen Schock ist Etomidat gegenüber Ketamin zu bevorzugen.',
        correct: false,
        explanation:
          'Kohortendaten zeigen für Etomidat eine höhere Krankenhaussterblichkeit (adjustierte Odds Ratio 1,28), und randomisierte Studien mehr Nebenniereninsuffizienz.',
      },
    ],
  },
  {
    id: 'iv-mtf-5',
    type: 'mtf',
    stem: 'Zu Ketamin:',
    items: [
      {
        text: 'Zur Einleitung werden 1 bis 2 mg/kg des Racemats intravenös gegeben.',
        correct: true,
        explanation: 'Esketamin braucht mit 0,5 bis 1 mg/kg die halbe Dosis.',
      },
      {
        text: 'Der Atemantrieb bleibt weitgehend erhalten, die Schutzreflexe sind jedoch nicht verlässlich.',
        correct: true,
        explanation: 'Aspiration ist möglich; Hypersalivation kommt hinzu.',
      },
      {
        text: 'Ketamin senkt regelmäßig den Blutdruck durch direkte Vasodilatation.',
        correct: false,
        explanation:
          'Über den Sympathikus steigen Druck und Frequenz. Nur beim erschöpften Patienten überwiegt die direkte negativ inotrope Wirkung.',
      },
      {
        text: 'Ketamin wirkt bronchodilatatorisch und ist beim Status asthmaticus nützlich.',
        correct: true,
        explanation: 'Die Kombination aus Bronchodilatation und erhaltenem Atemantrieb ist hier der entscheidende Vorteil.',
      },
      {
        text: 'Indexmonitore zeigen unter Ketamin regelmäßig zu niedrige Werte an.',
        correct: false,
        explanation: 'Sie zeigen zu hohe Werte, weil die hochfrequente Aktivität des EEG unter Ketamin zunimmt.',
      },
    ],
  },
  {
    id: 'iv-mtf-6',
    type: 'mtf',
    stem: 'Zu Benzodiazepinen, Remimazolam und der Zielsteuerung:',
    items: [
      {
        text: 'Midazolam wird über CYP3A4 zu einem wirksamen Metaboliten abgebaut.',
        correct: true,
        explanation: '1-Hydroxymidazolam und sein Glucuronid häufen sich bei Niereninsuffizienz an und verlängern das Erwachen.',
      },
      {
        text: 'Remimazolam wird von der Plasmacholinesterase gespalten.',
        correct: false,
        explanation: 'Unspezifische Gewebsesterasen spalten es zum unwirksamen CNS7054; die Plasmacholinesterase spaltet Succinylcholin und Mivacurium.',
      },
      {
        text: 'Flumazenil hat eine kürzere Wirkdauer als die meisten Benzodiazepine.',
        correct: true,
        explanation: 'Nach der Antagonisierung ist eine Nachsedierung möglich, weshalb weiter überwacht werden muss.',
      },
      {
        text: 'Das Schnider-Modell verwendet die Magermasse als Kovariate.',
        correct: true,
        explanation: 'Marsh benutzt nur das Körpergewicht, Eleveld zusätzlich Alter, Geschlecht und allometrische Skalierung.',
      },
      {
        text: 'Die von der Pumpe angezeigte Konzentration ist eine Messung.',
        correct: false,
        explanation: 'Sie ist eine Modellrechnung und weicht regelmäßig um etwa ein Viertel von der gemessenen Konzentration ab.',
      },
    ],
  },
  {
    id: 'iv-sba-1',
    type: 'sba',
    stem: 'Ein 68-jähriger Patient im septischen Schock soll notfallmäßig intubiert werden. Noradrenalin läuft, der Blutdruck beträgt 85/45 mmHg. Welches Einleitungsmittel ist am ehesten geeignet?',
    options: [
      'Propofol 2 mg/kg',
      'Etomidat 0,3 mg/kg',
      'Ketamin 0,5 bis 1 mg/kg',
      'Thiopental 4 mg/kg',
    ],
    answer: 2,
    explanation:
      'Ketamin erhält den Sympathikus und greift nicht in die Kortisolsynthese ein; wegen der bereits maximalen Sympathikusaktivierung wird die Dosis reduziert. Propofol und Thiopental senken den Druck erheblich. Etomidat ist zwar kreislaufstabil, hemmt aber die 11β-Hydroxylase, und Kohortendaten zeigen beim kritisch kranken Patienten eine höhere Sterblichkeit als unter Ketamin.',
  },
  {
    id: 'iv-sba-2',
    type: 'sba',
    stem: 'Ein Patient wird seit drei Tagen mit Propofol 5 mg/kg/h sediert. Neu aufgetreten sind eine metabolische Azidose mit Laktat 6 mmol/l, eine Bradykardie von 42/min und eine Kreatinkinase von 4200 U/l. Was ist der erste Schritt?',
    options: [
      'Propofoldosis halbieren und Verlauf abwarten',
      'Propofol sofort absetzen und auf eine andere Substanzklasse wechseln',
      'Natriumbikarbonat geben und die Sedierung fortführen',
      'Schrittmacher anlegen und die Sedierung unverändert lassen',
    ],
    answer: 1,
    explanation:
      'Die Befunde erfüllen das Bild des Propofol-Infusionssyndroms bei Rate und Dauer oberhalb der bekannten Schwellen. Die Behandlung beginnt mit dem sofortigen Absetzen, nicht mit einer Dosisreduktion; parallel werden Kreislauf, Elektrolyte und Säure-Basen-Haushalt stabilisiert und eine Nierenersatztherapie erwogen.',
  },
  {
    id: 'iv-sba-3',
    type: 'sba',
    stem: 'Welche Aussage zur zielgesteuerten Propofolinfusion trifft zu?',
    options: [
      'Gesteuert wird heute üblicherweise die Konzentration am Effektort, nicht im Plasma.',
      'Das Marsh-Modell berücksichtigt Alter und Magermasse.',
      'Die Zielkonzentration zum Erwachen liegt bei 4 bis 6 µg/ml.',
      'Die angezeigte Konzentration wird kontinuierlich im Blut gemessen.',
    ],
    answer: 0,
    explanation:
      'Moderne Pumpen steuern die Konzentration am Effektort und nehmen dafür eine vorübergehend höhere Plasmakonzentration in Kauf. Marsh benutzt nur das Körpergewicht, 4 bis 6 µg/ml ist der Bereich für die Einleitung, und die Anzeige ist stets eine Modellrechnung.',
  },
  {
    id: 'iv-mtf-7',
    type: 'mtf',
    stem: 'Zu den α₂-Agonisten Clonidin und Dexmedetomidin:',
    items: [
      {
        text: 'Der sedierende Effekt entsteht über präsynaptische α₂-Rezeptoren im Locus coeruleus.',
        correct: true,
        explanation: 'Die gehemmte Noradrenalinfreisetzung erzeugt einen dem Non-REM-Schlaf ähnlichen Zustand mit Spindeln und langsamen Wellen im EEG.',
      },
      {
        text: 'Ein rascher Bolus Dexmedetomidin kann zunächst den Blutdruck erhöhen.',
        correct: true,
        explanation: 'Bei hoher Konzentration werden postsynaptische α₂B-Rezeptoren der Gefäßmuskulatur besetzt: Vasokonstriktion mit Reflexbradykardie, danach überwiegt die zentrale Sympathikolyse.',
      },
      {
        text: 'Die dosislimitierende Nebenwirkung ist die Atemdepression.',
        correct: false,
        explanation: 'Weil kein GABA-A-Rezeptor beteiligt ist, fehlt die Atemdepression weitgehend; dosislimitierend ist die Bradykardie.',
      },
      {
        text: 'Dexmedetomidin ist deutlich α₂-selektiver als Clonidin.',
        correct: true,
        explanation: 'Rund 1600:1 gegenüber etwa 200:1; zusammen mit der Halbwertszeit von zwei Stunden statt zwölf macht das die bessere Steuerbarkeit aus.',
      },
      {
        text: 'Clonidin kann nach tagelanger Gabe ohne Weiteres abrupt abgesetzt werden.',
        correct: false,
        explanation: 'Es droht eine Rebound-Hypertonie; die Dosis wird ausgeschlichen oder auf eine transdermale Form umgestellt.',
      },
    ],
  },
  {
    id: 'iv-mtf-8',
    type: 'mtf',
    stem: 'Zur Dosierung intravenöser Anästhetika bei Adipositas:',
    items: [
      {
        text: 'Die Einleitungsdosis von Propofol wird nach der Magermasse bemessen.',
        correct: true,
        explanation: 'Für die Einleitung zählt das initiale Verteilungsvolumen, das vom gut durchbluteten mageren Gewebe bestimmt wird.',
      },
      {
        text: 'Rocuronium wird nach dem tatsächlichen Körpergewicht dosiert.',
        correct: false,
        explanation: 'Es ist hydrophil und verteilt sich kaum ins Fettgewebe; nach tatsächlichem Gewicht dosiert wirkt es unnötig lange. Bezug ist das Idealgewicht.',
      },
      {
        text: 'Succinylcholin wird nach dem tatsächlichen Körpergewicht dosiert.',
        correct: true,
        explanation: 'Plasmacholinesterase-Aktivität und extrazelluläres Volumen nehmen mit der Gesamtmasse zu; es ist die Ausnahme unter den Gewichtsbezügen.',
      },
      {
        text: 'Das angepasste Gewicht addiert zum Idealgewicht 40 Prozent des Übergewichts.',
        correct: true,
        explanation: 'Damit wird abgebildet, dass auch Fettgewebe durchblutet ist und Substanz aufnimmt; es ist der Bezug für die Erhaltungsdosis.',
      },
      {
        text: 'Das Idealgewicht nach Devine wird aus Gewicht und Alter berechnet.',
        correct: false,
        explanation: 'Es ergibt sich allein aus der Körpergröße: 50 bzw. 45,5 kg plus 0,91 kg je Zentimeter über 152,4 cm.',
      },
    ],
  },
  {
    id: 'iv-sba-4',
    type: 'sba',
    stem: 'Für eine wache fiberoptische Intubation soll ein Patient mit Schlafapnoe sediert werden. Welches Vorgehen passt am besten?',
    options: [
      'Dexmedetomidin als Infusion ohne Bolus, titriert nach Erweckbarkeit',
      'Dexmedetomidin 1 µg/kg als Bolus über zehn Minuten, dann Infusion',
      'Midazolam 0,1 mg/kg als Bolus',
      'Propofol als zielgesteuerte Infusion mit 2 µg/ml am Effektort',
    ],
    answer: 0,
    explanation:
      'Gebraucht werden Spontanatmung und Kooperation; genau das leistet die erweckbare Sedierung durch α₂-Agonisten. Der Bolus würde paradoxe Hypertonie und ausgeprägte Bradykardie auslösen und ist nach heutiger Praxis verlassen. Midazolam und Propofol dämpfen bei einem Patienten mit Schlafapnoe die Atmung und die obere Atemwegsmuskulatur.',
  },
  {
    id: 'iv-sba-5',
    type: 'sba',
    stem: 'Ein 84-jähriger Patient benötigt zur Einleitung deutlich weniger Propofol als ein junger. Was erklärt die Dosisreduktion überwiegend?',
    options: [
      'Die erhöhte Empfindlichkeit des Gehirns gegenüber derselben Wirkortkonzentration',
      'Die verminderte hepatische Clearance',
      'Die geringere Plasmaeiweißbindung durch niedriges Albumin',
      'Das vergrößerte Fettkompartiment',
    ],
    answer: 0,
    explanation:
      'Die Dosisreduktion um 30 bis 50 Prozent beruht in erster Linie auf der Pharmakodynamik: Dieselbe Konzentration am Wirkort erzeugt eine tiefere Narkose. Kleineres zentrales Verteilungsvolumen und geringere Clearance tragen bei, erklären die Größenordnung aber nicht. Die verlängerte Kreislaufzeit verführt zusätzlich zur Nachinjektion; die Antwort darauf ist langsame Titration.',
  },
  {
    id: 'iv-sba-6',
    type: 'sba',
    stem: 'Ein polytraumatisierter Patient im hämorrhagischen Schock muss narkotisiert werden. Welche Aussage trifft zu?',
    options: [
      'Dosis und Injektionsgeschwindigkeit sind wichtiger als die Wahl der Substanz',
      'Etomidat ist wegen der Kreislaufstabilität ohne Dosisanpassung einsetzbar',
      'Ketamin erhöht im Schock zuverlässig den Blutdruck, eine Dosisreduktion erübrigt sich',
      'Die übliche Einleitungsdosis gilt, weil das Verteilungsvolumen im Schock vergrößert ist',
    ],
    answer: 0,
    explanation:
      'Im Schock ist das zentrale Verteilungsvolumen verkleinert, und ein größerer Anteil des Herzzeitvolumens fließt zum Gehirn: Die Substanz flutet schneller und höher konzentriert an. Üblich dosiert führen auch Etomidat und Ketamin zum Kreislaufeinbruch, bei Ketamin zusätzlich, weil die sympathische Reserve bereits ausgeschöpft ist. Die Regel lautet ein Viertel bis die Hälfte der Dosis, langsam, mit vorbereitetem Vasopressor.',
  },
]

export default questions
