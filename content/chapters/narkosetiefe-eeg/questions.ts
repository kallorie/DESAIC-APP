import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-komponenten',
    type: 'mtf',
    stem: 'Zu den Komponenten der Allgemeinanästhesie und ihren MAC-Werten:',
    items: [
      {
        text: 'MAC-awake liegt bei etwa einem Drittel der MAC.',
        correct: true,
        explanation: 'MAC-awake beträgt etwa 0,34 MAC; bei dieser Konzentration reagiert die Hälfte der Patienten nicht mehr auf Ansprache.',
      },
      {
        text: 'MAC-BAR bezeichnet die Konzentration, bei der die Hälfte der Patienten sich beim Hautschnitt nicht bewegt.',
        correct: false,
        explanation: 'Das ist die Definition der MAC selbst. MAC-BAR (etwa 1,5 MAC) beschreibt die Blockade der vegetativen Reaktion auf den Schnitt.',
      },
      {
        text: 'Die Immobilität entsteht überwiegend am Rückenmark.',
        correct: true,
        explanation: 'Tierexperimente mit getrennter Perfusion von Gehirn und Rückenmark zeigen, dass die MAC der Immobilität spinal bestimmt wird, die Hypnose dagegen thalamokortikal.',
      },
      {
        text: 'Ein Opioid senkt MAC-awake in ähnlichem Maß wie die MAC.',
        correct: false,
        explanation: 'Opioide senken MAC und MAC-BAR stark, MAC-awake nur wenig. Daraus entsteht die Konstellation „bewegungslos, aber nicht sicher bewusstlos“.',
      },
      {
        text: 'Ein Muskelrelaxans beeinflusst die hypnotische Komponente nicht.',
        correct: true,
        explanation: 'Es erzeugt Immobilität an der Endplatte und ändert nichts an der Hypnose; es entfernt lediglich die Bewegung als klinisches Warnzeichen.',
      },
    ],
  },
  {
    id: 'mtf-propofol-signatur',
    type: 'mtf',
    stem: 'Zur EEG-Signatur von Propofol:',
    items: [
      {
        text: 'In chirurgischer Narkose finden sich Slow-Delta-Wellen zusammen mit frontalem Alpha.',
        correct: true,
        explanation: 'Das ist die typische Signatur der Erhaltungsphase unter GABAergen Anästhetika.',
      },
      {
        text: 'Mit dem Bewusstseinsverlust wandert das Alpha von frontal nach okzipital.',
        correct: false,
        explanation: 'Es ist umgekehrt: Das wache Alpha ist okzipital, mit dem Bewusstseinsverlust tritt es frontal auf. Diese Anteriorisierung gehört zur Signatur.',
      },
      {
        text: 'Das frontale Alpha ist über die Stirn hinweg kohärent, die langsamen Wellen sind es nicht.',
        correct: true,
        explanation: 'Hochdichte Ableitungen zeigen genau diesen Unterschied; die inkohärenten langsamen Wellen begrenzen die neuronale Entladung lokal.',
      },
      {
        text: 'Niedrige Propofoldosen können eine paradoxe Exzitation mit Beta-Oszillationen auslösen.',
        correct: true,
        explanation: 'Euphorie oder Dysphorie mit Bewegungen unter sedierender Dosis; im EEG zeigt sich eine Beta-Oszillation.',
      },
      {
        text: 'Ein zusätzlicher Einleitungsbolus kann die langsame Oszillation in Burst Suppression überführen.',
        correct: true,
        explanation: 'Besonders bei alten Patienten innerhalb von Sekunden; im Spektrogramm erscheinen senkrechte Streifen.',
      },
    ],
  },
  {
    id: 'mtf-signaturen-vergleich',
    type: 'mtf',
    stem: 'Zu den EEG-Signaturen verschiedener Anästhetika:',
    items: [
      {
        text: 'Ab etwa 1 MAC erzeugt Sevofluran einen zusätzlichen Theta-Anteil.',
        correct: true,
        explanation: 'Das Theta füllt die Lücke zwischen Delta und Alpha und zeigt eine tiefere Bewusstlosigkeit und verlässliche Immobilität an.',
      },
      {
        text: 'Ketamin erzeugt Beta-Gamma-Oszillationen.',
        correct: true,
        explanation: 'Die NMDA-Blockade trifft bevorzugt inhibitorische Interneurone; die Enthemmung erzeugt schnelle Oszillationen etwa zwischen 25 und 32 Hz.',
      },
      {
        text: 'Dexmedetomidin-Spindeln haben mehr Leistung als das Propofol-Alpha.',
        correct: false,
        explanation: 'Sie liegen in einem ähnlichen Frequenzbereich, sind aber deutlich leistungsärmer, intermittierend und klar begrenzt. Der Patient bleibt erweckbar.',
      },
      {
        text: 'Beim Umschalten auf über 70 % Lachgas treten vorübergehend große Slow-Delta-Wellen auf.',
        correct: true,
        explanation: 'Für etwa vier Minuten, mit nahezu vollständigem Verlust der Leistung über 10 Hz; danach erscheinen die erwarteten Beta-Gamma-Oszillationen.',
      },
      {
        text: 'Bei der Ausleitung nehmen Amplitude und Frequenz gemeinsam ab.',
        correct: false,
        explanation: 'Die Frequenz steigt, die Amplitude fällt. Im Spektrogramm entsteht das Bild eines sich öffnenden Reißverschlusses.',
      },
    ],
  },
  {
    id: 'mtf-burst-suppression',
    type: 'mtf',
    stem: 'Zur Burst Suppression:',
    items: [
      {
        text: 'Die Suppression Ratio gibt den Zeitanteil an, in dem das EEG unterdrückt ist.',
        correct: true,
        explanation: 'Sie ist ein Zeitanteil zwischen 0 und 1 beziehungsweise in Prozent, keine Amplitude.',
      },
      {
        text: 'Neu aufgetretene Burst Suppression beweist eine Überdosierung des Hypnotikums.',
        correct: false,
        explanation: 'Dasselbe Bild entsteht durch Hypothermie, Hypoglykämie, schwere Hyperkapnie, Ischämie, Hypoxämie, Anämie und Hirnschädigung. Die Ursache muss geklärt werden.',
      },
      {
        text: 'Innerhalb der Bursts bleibt häufig das Muster erhalten, das vor dem Übergang bestand.',
        correct: true,
        explanation: 'Lag vorher Slow-Delta mit Alpha vor, findet sich dasselbe Muster in den Bursts wieder.',
      },
      {
        text: 'Im Spektrogramm zeigen sich die Suppressionsphasen als senkrechte Streifen mit Leistungsverlust über alle Frequenzen.',
        correct: true,
        explanation: 'Deshalb sind sie am Monitor leicht zu erkennen, auf den meisten Geräten als blaue oder schwarze Balken.',
      },
      {
        text: 'Absichtlich erzeugte und unbeabsichtigte Burst Suppression haben dieselbe prognostische Bedeutung.',
        correct: false,
        explanation: 'Absichtlich erzeugte hat ihren Platz bei Status epilepticus und Hirndruck. Unbeabsichtigte ist mit höherer Sterblichkeit und mit Delir assoziiert, wahrscheinlich als Anzeiger der Krankheitsschwere.',
      },
    ],
  },
  {
    id: 'mtf-index-grenzen',
    type: 'mtf',
    stem: 'Zu den Grenzen prozessierter EEG-Indices:',
    items: [
      {
        text: 'Ketamin und Lachgas heben den Indexwert, ohne die Narkose flacher zu machen.',
        correct: true,
        explanation: 'Beide erzeugen Beta-Gamma-Oszillationen, die der Algorithmus als Wachheit liest. Folgt man der Zahl, überdosiert man das Hypnotikum.',
      },
      {
        text: 'Die Gabe eines Muskelrelaxans senkt den Indexwert.',
        correct: true,
        explanation: 'Weil das Muskelartefakt im Beta-Band wegfällt. Die Hypnose bleibt unverändert; der Abfall bedeutet keine tiefere Narkose.',
      },
      {
        text: 'Indexwerte sind bei Kindern unter einem Jahr validiert.',
        correct: false,
        explanation: 'Die Alpha-Signatur, auf der die Algorithmen beruhen, erscheint erst im vierten bis fünften Lebensmonat und ist im Säuglingsalter nicht verwertbar.',
      },
      {
        text: 'Ein Wert im Zielbereich 40 bis 60 schließt Awareness aus.',
        correct: false,
        explanation: 'Weder schließt ein Wert im Zielbereich Awareness aus, noch beweist ein Wert außerhalb sie. Der Index beschreibt nur die hypnotische Komponente und das mit Verzögerung.',
      },
      {
        text: 'Die Differenz aus Response Entropy und State Entropy weist auf frontale Muskelaktivität hin.',
        correct: true,
        explanation: 'Die Response Entropy berücksichtigt Frequenzen bis 47 Hz und damit das Elektromyogramm; die Differenz gilt als Hinweis auf Nozizeption.',
      },
    ],
  },
  {
    id: 'mtf-awareness',
    type: 'mtf',
    stem: 'Zur akzidentellen Awareness unter Allgemeinanästhesie:',
    items: [
      {
        text: 'Die spontan berichtete Häufigkeit liegt insgesamt bei etwa 1 : 19 600.',
        correct: true,
        explanation: 'So das fünfte nationale Audit in Großbritannien und Irland; die Zahl bezieht sich auf gemeldete, nicht auf aktiv erfragte Fälle.',
      },
      {
        text: 'Muskelrelaxanzien erhöhen das Risiko etwa um den Faktor fünfzehn.',
        correct: true,
        explanation: '1 : 8 200 mit gegen 1 : 135 900 ohne Relaxans. Die Bewegung als einziges verbleibendes Warnzeichen fällt weg.',
      },
      {
        text: 'Die Sectio caesarea in Allgemeinanästhesie gehört zu den Situationen mit dem höchsten Risiko.',
        correct: true,
        explanation: 'Etwa 1 : 670, bedingt durch niedrige Dosis, schnelle Einleitung und Relaxierung.',
      },
      {
        text: 'Die meisten Episoden treten während der Erhaltungsphase auf.',
        correct: false,
        explanation: 'Einleitung und Ausleitung sind die Hauptphasen, also die Zeiten raschen Wirkungswechsels und lückenhafter Konzentrationsüberwachung.',
      },
      {
        text: 'Mit der Technik des isolierten Arms lässt sich zeigen, dass die Reaktionsfähigkeit nach Intubation deutlich häufiger ist als spätere Erinnerungen.',
        correct: true,
        explanation: 'Etwa 4,6 % folgen einem Befehl, ohne sich später zu erinnern. Erinnerungsbildung wird bei niedrigeren Konzentrationen gehemmt als die Reaktionsfähigkeit.',
      },
    ],
  },
  {
    id: 'sba-theta',
    type: 'sba',
    stem: 'Unter Sevofluran zeigt das Spektrogramm neben Slow-Delta und Alpha einen kräftigen Anteil bei 5 bis 7 Hz. Was bedeutet dieser Befund?',
    options: [
      'Ein Hinweis auf eine zerebrale Ischämie',
      'Eine Konzentration um oder über 1 MAC mit tieferer Bewusstlosigkeit und verlässlicher Immobilität',
      'Ein Muskelartefakt der Stirnmuskulatur',
      'Beginnende Awareness mit drohender Erinnerung',
      'Eine Signatur, die nur unter Dexmedetomidin auftritt',
    ],
    answer: 1,
    explanation:
      'Der Theta-Anteil erscheint bei den Ether-Derivaten ab etwa 1 MAC und füllt die Lücke zwischen Delta und Alpha. Er zeigt eine tiefere Bewusstlosigkeit und sichere Immobilität an und verschwindet als erstes, wenn die Konzentration gesenkt wird. Eine Ischämie verschiebt die Leistung insgesamt nach unten und senkt sie breitbandig; Muskelartefakte sind breitbandig und hochamplitudig; Spindeln unter Dexmedetomidin liegen bei 9 bis 15 Hz.',
  },
  {
    id: 'sba-bis-neu-tief',
    type: 'sba',
    stem: 'Eine 39-jährige Patientin ist auf der Intensivstation mit unverändert 20 µg · kg⁻¹ · min⁻¹ Propofol sediert. Das frontale EEG wechselt von Slow-Delta mit Alpha in Burst Suppression, immer dann, wenn der arterielle Mitteldruck unter 70 mmHg fällt. Der zentrale Venendruck ist über 24 h angestiegen. Was ist der nächste Schritt?',
    options: [
      'Propofol weiter reduzieren, weil Burst Suppression immer Überdosierung bedeutet',
      'Die Elektroden wechseln, weil der Befund ein Artefakt sein muss',
      'Herzfunktion und zerebralen Perfusionsdruck beurteilen und den Kreislauf behandeln',
      'Ein Antikonvulsivum beginnen',
      'Nichts ändern, solange der Mitteldruck über 65 mmHg bleibt',
    ],
    answer: 2,
    explanation:
      'Bei unveränderter Dosis und zeitlicher Kopplung an den Blutdruck liegt eine Störung der Sauerstoffbilanz nahe. Der zerebrale Perfusionsdruck ist der Mitteldruck minus dem größeren Wert von Hirndruck oder zentralem Venendruck; bei Rechtsherzversagen mit hohem Venendruck kann er kritisch werden, obwohl der Mitteldruck über 65 mmHg liegt. Die Behandlung richtet sich daher auf Herzfunktion und Perfusionsdruck, nicht auf die Sedierung. Zusätzlich kann ein gesunkenes Herzzeitvolumen die Propofolkonzentration erhöhen.',
  },
  {
    id: 'sba-tiva-relaxiert',
    type: 'sba',
    stem: 'Bei einem relaxierten Patienten unter total intravenöser Anästhesie zeigt das frontale EEG unerwartet kräftige Beta- und Gamma-Oszillationen. Welche Maßnahme ist zuerst richtig?',
    options: [
      'Den Befund als Muskelartefakt einordnen und nichts ändern',
      'Die Hypnotikumdosis erhöhen und Zugang, Pumpe und Verbindung überprüfen',
      'Die Hypnotikumdosis senken, weil hohe Frequenzen für eine zu tiefe Narkose sprechen',
      'Ein Antikonvulsivum verabreichen',
      'Auf ein volatiles Anästhetikum umstellen, ohne die aktuelle Dosis zu ändern',
    ],
    answer: 1,
    explanation:
      'Unter Relaxierung sind Muskelartefakte als Erklärung unwahrscheinlich, und es fehlt jede klinische Rückmeldung. Beta und Gamma sprechen für Arousal und damit für drohende Awareness mit Erinnern; das Vorgehen ist Dosiserhöhung und gleichzeitig die Suche nach der technischen Ursache, weil bei TIVA die Verbindung vom Perfusor zum Patienten die typische Schwachstelle ist. Hohe Frequenzen bedeuten nie eine zu tiefe Narkose.',
  },
  {
    id: 'mtf-nozizeptionsmonitore',
    type: 'mtf',
    stem: 'Monitore der Nozizeption:',
    items: [
      { text: 'Sie messen das Verhältnis von chirurgischem Reiz und Opioidwirkung, nicht den Schmerz.', correct: true, explanation: 'Derselbe Indexwert kann aus sehr verschiedenen Kombinationen entstehen.' },
      { text: 'Der Analgesia Nociception Index braucht einen regelmäßigen Sinusrhythmus.', correct: true, explanation: 'Vorhofflimmern, Schrittmacherstimulation, Atropin und Betablocker machen ihn unbrauchbar.' },
      { text: 'Der Surgical Pleth Index ist unabhängig von Vasopressoren.', correct: false, explanation: 'Er beruht auf der Pulswelle und reagiert auf alles, was die periphere Durchblutung ändert.' },
      { text: 'Die Pupillometrie nutzt den Dilatationsreflex auf einen standardisierten Reiz.', correct: true, explanation: 'Je geringer die Opioidwirkung, desto stärker die Erweiterung.' },
      { text: 'Für Letalität und Verweildauer ist ein Vorteil belegt.', correct: false, explanation: 'Belegt sind geringerer Opioidverbrauch und weniger Bewegungen, nicht die harten Endpunkte.' },
    ],
  },
  {
    id: 'sba-index-niedrig',
    type: 'sba',
    stem: 'Der Nozizeptionsindex liegt seit zehn Minuten sehr niedrig. Welche Deutung ist richtig?',
    options: [
      'Der Wert kann eine ruhige Operationsphase oder eine Überdosierung anzeigen; beides wird klinisch eingeordnet.',
      'Der Patient hat sicher eine ausreichende Analgesie und braucht keine weitere Beobachtung.',
      'Ein niedriger Wert zeigt immer eine zu flache Narkose an.',
      'Der Wert misst die Opioidkonzentration im Plasma.',
      'Ein niedriger Wert schließt eine Awareness aus.',
    ],
    answer: 0,
    explanation: 'Der Index bildet das Verhältnis von Reiz und Analgesie ab. Fällt der chirurgische Reiz weg, sinkt er ebenso wie bei einer Überdosierung. Über die hypnotische Komponente und über eine Erinnerungsbildung sagt er nichts.',
  },
  {
    id: 'mtf-eeg-vs-nozizeption',
    type: 'mtf',
    stem: 'Hypnose- und Nozizeptionsmonitoring:',
    items: [
      { text: 'EEG-basierte Indices bilden die hypnotische Komponente ab.', correct: true, explanation: 'Sie sagen nichts über die Analgesie.' },
      { text: 'Ein Verzicht auf Opioide erhöht den Hypnotikabedarf.', correct: true, explanation: 'Ohne analgetische Komponente muss die hypnotische die Reizantwort allein unterdrücken.' },
      { text: 'Anticholinergika verändern Nozizeptionsindices nicht.', correct: false, explanation: 'Atropin hebt die Herzfrequenzvariabilität auf und erweitert die Pupille.' },
      { text: 'Die opioidfreie Anästhesie ist in Studien ohne Risiko geblieben.', correct: false, explanation: 'Die POFA-Studie wurde wegen schwerer Bradykardien unter hoch dosiertem Dexmedetomidin vorzeitig beendet.' },
      { text: 'Beide Monitorformen zusammen beschreiben die Narkose besser als jede für sich.', correct: true, explanation: 'Sie messen verschiedene Komponenten und ersetzen einander nicht.' },
    ],
  },
  {
    id: 'sba-opioidsparend',
    type: 'sba',
    stem: 'Welche Aussage zur opioidsparenden Anästhesie trifft zu?',
    options: [
      'Regionalverfahren, Nichtopioidanalgetika, Ketamin, Lidocain und Alpha-2-Agonisten ersetzen einen Teil der Opioidwirkung.',
      'Opioidinduzierte Hyperalgesie ist nur nach Morphin beschrieben.',
      'Opioidfreie Anästhesie ist der Standard bei allen großen Eingriffen.',
      'Der Hypnotikabedarf sinkt, wenn auf Opioide verzichtet wird.',
      'Magnesium hat in diesem Zusammenhang keine Bedeutung.',
    ],
    answer: 0,
    explanation: 'Die Hyperalgesie ist vor allem nach hoch dosiertem Remifentanil beschrieben. Ein Verzicht auf Opioide erhöht den Hypnotikabedarf, und die opioidfreie Anästhesie ist kein Standard; Magnesium gehört zu den eingesetzten Koanalgetika.',
  },
  {
    id: 'mtf-eeg-fragen-ergaenzung',
    type: 'mtf',
    stem: 'Grenzen der prozessierten Indices:',
    items: [
      { text: 'Ketamin und Lachgas können den Index trotz tiefer Narkose erhöhen.', correct: true, explanation: 'Sie erzeugen schnelle Frequenzen, die der Algorithmus als Wachheit deutet.' },
      { text: 'Elektromyographische Aktivität kann den Index fälschlich anheben.', correct: true, explanation: 'Deshalb steigt er gelegentlich nach dem Abklingen der Relaxierung.' },
      { text: 'Der Index zeigt eine Erinnerungsbildung zuverlässig an.', correct: false, explanation: 'Er ist auf das Fehlen der Erinnerung kalibriert, misst sie aber nicht.' },
      { text: 'Die Berechnung beruht auf wenigen Sekunden zurückliegenden Daten.', correct: true, explanation: 'Daraus folgt die Verzögerung gegenüber einer plötzlichen Änderung der Narkosetiefe.' },
      { text: 'Beim alten Patienten gelten dieselben Zielwerte wie beim jungen.', correct: false, explanation: 'Die Alphaleistung nimmt mit dem Alter ab; der Index führt dann leicht zu einer zu tiefen Narkose.' },
    ],
  },
]

export default questions
