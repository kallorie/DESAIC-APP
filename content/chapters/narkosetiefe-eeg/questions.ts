import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-eeg-grundlagen',
    type: 'mtf',
    stem: 'Zum Oberflächen-EEG und seiner Ableitung in der Anästhesie:',
    items: [
      {
        text: 'Das EEG entsteht überwiegend aus summierten postsynaptischen Potenzialen kortikaler Pyramidenzellen.',
        correct: true,
        explanation: 'Die parallel angeordneten Dendriten der Pyramidenzellen bilden Dipole; einzelne Aktionspotenziale tragen wegen ihrer kurzen Dauer kaum bei.',
      },
      {
        text: 'Thalamische Potenziale sind an der Kopfhaut wegen ihrer Größe direkt gut messbar.',
        correct: false,
        explanation: 'Das Feld nimmt mit dem Quadrat des Abstands ab; subkortikale Strukturen werden nur indirekt über ihre Wirkung auf die Rinde sichtbar.',
      },
      {
        text: 'Das Alpha-Band umfasst nach der gebräuchlichen Einteilung etwa 9 bis 12 Hz.',
        correct: true,
        explanation: 'Slow < 1, Delta 1–4, Theta 5–8, Alpha 9–12, Beta 13–25, Gamma > 25 Hz.',
      },
      {
        text: 'Ein frontales Narkose-EEG erkennt eine fokale Ischämie im okzipitalen Kortex zuverlässig.',
        correct: false,
        explanation: 'Die frontale Ableitung erfasst globale Veränderungen, fokale Läsionen außerhalb des Stirnhirns entgehen ihr.',
      },
      {
        text: 'Muskelaktivität der Stirn überlagert vor allem den Frequenzbereich oberhalb von etwa 30 Hz.',
        correct: true,
        explanation: 'Das EMG ist breitbandig und überlappt mit dem Gamma-Band; Monitore werten es deshalb leicht als Wachheit.',
      },
    ],
  },
  {
    id: 'sba-sef',
    type: 'sba',
    stem: 'Welche Aussage beschreibt die spektrale Eckfrequenz SEF95 korrekt?',
    options: [
      'Die Frequenz mit der höchsten Leistung im Spektrum.',
      'Die Frequenz, unterhalb der 95 % der Gesamtleistung liegen.',
      'Die Frequenz, die die Leistung in zwei gleiche Hälften teilt.',
      'Der Anteil der Leistung oberhalb von 25 Hz.',
      'Der Zeitanteil der Suppression in den letzten 60 Sekunden.',
    ],
    answer: 1,
    explanation: 'SEF95 ist die Frequenz, unterhalb der 95 % der Leistung liegen. Die Medianfrequenz teilt die Leistung zu je 50 %; der Gipfel des Spektrums ist die Peakfrequenz; der Suppressionsanteil ist die Burst-Suppression-Ratio.',
  },
  {
    id: 'mtf-propofol',
    type: 'mtf',
    stem: 'Zum EEG unter Propofol:',
    items: [
      {
        text: 'In chirurgischer Tiefe finden sich Slow-Delta-Wellen und ein kohärentes frontales Alpha um 10 Hz.',
        correct: true,
        explanation: 'Das ist die Leitsignatur der GABAergen Hypnose beim nicht betagten Erwachsenen.',
      },
      {
        text: 'Beim Bewusstseinsverlust wandert die Alpha-Leistung von frontal nach okzipital.',
        correct: false,
        explanation: 'Umgekehrt: Sie wandert von okzipital nach frontal (Anteriorisierung).',
      },
      {
        text: 'In niedriger Dosis kann die Beta-Aktivität zunehmen.',
        correct: true,
        explanation: 'Paradoxe Erregung: Der Beta-Gipfel wandert mit steigender Dosis in Richtung Alpha.',
      },
      {
        text: 'Mit weiterer Vertiefung nimmt das Alpha zu und das Slow-Delta ab.',
        correct: false,
        explanation: 'In tiefer Narkose schwächt sich das Alpha ab, Slow-Delta dominiert, danach folgt Burst Suppression.',
      },
      {
        text: 'Ein Einleitungsbolus kann bei älteren Menschen innerhalb von Sekunden Burst Suppression auslösen.',
        correct: true,
        explanation: 'Die Empfindlichkeit steigt mit dem Alter; die Schwelle zur Burst Suppression liegt niedriger.',
      },
    ],
  },
  {
    id: 'sba-sevo-theta',
    type: 'sba',
    stem: 'Welches Merkmal unterscheidet das EEG unter Sevofluran ab etwa 1 MAC von dem unter Propofol?',
    options: [
      'Fehlen jeglicher Alpha-Aktivität',
      'Zusätzliche kohärente Theta-Aktivität zwischen Delta- und Alpha-Band',
      'Ausgeprägte Gamma-Oszillationen um 30 Hz',
      'Spindeln von 9 bis 15 Hz in Salven',
      'Burst Suppression bereits bei 0,5 MAC',
    ],
    answer: 1,
    explanation: 'Die Ätheranästhetika erzeugen unterhalb von 1 MAC ein propofolähnliches Bild; ab etwa 1 MAC füllt Theta die Lücke zwischen Delta und Alpha. Gamma ist typisch für Ketamin, Spindeln für Dexmedetomidin.',
  },
  {
    id: 'mtf-ketamin-dex',
    type: 'mtf',
    stem: 'Zu Ketamin, Dexmedetomidin und Lachgas im EEG:',
    items: [
      {
        text: 'Ketamin erhöht die Beta-Gamma-Leistung und damit typischerweise prozessierte Indizes.',
        correct: true,
        explanation: 'Durch Enthemmung der Pyramidenzellen über die Blockade der NMDA-Rezeptoren hemmender Interneurone.',
      },
      {
        text: 'Unter Dexmedetomidin zeigen niedrige Indexwerte zuverlässig eine nicht erweckbare Bewusstlosigkeit an.',
        correct: false,
        explanation: 'Slow-Delta und Spindeln führen zu niedrigen Werten, die Sedierung bleibt aber durch Ansprache oder Berührung unterbrechbar.',
      },
      {
        text: 'Dexmedetomidin-Spindeln haben eine geringere Leistung als das Propofol-Alpha.',
        correct: true,
        explanation: 'Sie liegen im Bereich 9–15 Hz, sind intermittierend und deutlich schwächer.',
      },
      {
        text: 'Lachgas senkt die Beta-Gamma-Leistung.',
        correct: false,
        explanation: 'Lachgas erhöht Beta- und Gamma-Aktivität; nur beim Umstellen auf hochdosiertes Lachgas treten vorübergehend Slow-Delta-Wellen auf.',
      },
      {
        text: 'Opioide in hoher Dosis verlangsamen das EEG zu Delta-Aktivität ohne Alpha.',
        correct: true,
        explanation: 'In analgetischer Dosis ist der Effekt gering; ihre Bedeutung liegt in der Dämpfung der Arousal-Reaktion.',
      },
    ],
  },
  {
    id: 'sba-ketamin-bis',
    type: 'sba',
    stem: 'Unter Propofol-Remifentanil mit stabilem Slow-Delta-Muster wird Ketamin 0,5 mg/kg zugesetzt. Der BIS-Wert steigt von 45 auf 62, die Kreislaufparameter bleiben unverändert. Was ist die beste Erklärung?',
    options: [
      'Nachlassende Propofol-Wirkung mit drohender Wachheit',
      'Ketaminbedingte Beta-Gamma-Aktivität, die der Algorithmus als flachere Hypnose wertet',
      'Beginnende Burst Suppression',
      'Hypothermie',
      'Elektrodenablösung',
    ],
    answer: 1,
    explanation: 'Ketamin verschiebt Leistung in schnelle Frequenzen. Bleibt das Slow-Delta erhalten und fehlen Arousal-Zeichen, ist eine Steigerung der Propofol-Dosis nicht gerechtfertigt. Burst Suppression und Hypothermie würden den Index senken.',
  },
  {
    id: 'mtf-alter',
    type: 'mtf',
    stem: 'Zum Einfluss des Lebensalters auf das Narkose-EEG:',
    items: [
      {
        text: 'Die frontale Alpha-Leistung unter Propofol nimmt im höheren Lebensalter ab.',
        correct: true,
        explanation: 'Beim hochbetagten Menschen kann das Alpha kaum erkennbar sein.',
      },
      {
        text: 'Ein fehlendes Alpha beim 85-Jährigen beweist eine zu flache Narkose.',
        correct: false,
        explanation: 'Es ist häufig ein Altersbefund; die Titration richtet sich nach Slow-Delta und dem Ausbleiben von Burst Suppression.',
      },
      {
        text: 'Ein schwaches intraoperatives Alpha ist mit postoperativem Delir assoziiert.',
        correct: true,
        explanation: 'Es gilt als Marker einer vulnerablen thalamokortikalen Verschaltung, zusammen mit Gebrechlichkeit und kognitiver Einschränkung.',
      },
      {
        text: 'Bei Säuglingen unter vier Monaten ist unter Sevofluran ein kräftiges frontales Alpha typisch.',
        correct: false,
        explanation: 'In diesem Alter fehlt das kohärente Alpha; die Indizes sind für Säuglinge nicht validiert.',
      },
      {
        text: 'Die MAC volatiler Anästhetika sinkt um etwa 6 % je Lebensjahrzehnt.',
        correct: true,
        explanation: 'Der Bedarf an Anästhetika nimmt mit dem Alter ab, was das frühere Auftreten von Burst Suppression erklärt.',
      },
    ],
  },
  {
    id: 'mtf-indizes',
    type: 'mtf',
    stem: 'Zu prozessierten EEG-Indizes:',
    items: [
      {
        text: 'Der Zielbereich des BIS für eine Allgemeinanästhesie liegt bei 40 bis 60.',
        correct: true,
        explanation: 'Werte unter 40 entsprechen einer tiefen Hypnose, mit zunehmendem Suppressionsanteil.',
      },
      {
        text: 'Eine vollständige Muskelrelaxierung kann den BIS-Wert auch bei einer wachen Person senken.',
        correct: true,
        explanation: 'Der EMG-Anteil fällt weg, den der Algorithmus als Wachheit interpretiert.',
      },
      {
        text: 'Ein Index im Zielbereich schließt Bewegung auf Hautschnitt aus.',
        correct: false,
        explanation: 'Die Bewegungsantwort ist überwiegend spinal vermittelt; Indizes messen die Hypnose, nicht die Antinozizeption.',
      },
      {
        text: 'Die Differenz von Response Entropy und State Entropy spiegelt vor allem den EMG-Anteil.',
        correct: true,
        explanation: 'Response Entropy schließt Frequenzen bis 47 Hz ein; ein Auseinanderweichen unter Stimulation spricht für Arousal.',
      },
      {
        text: 'Indizes reagieren ohne Verzögerung auf Dosisänderungen.',
        correct: false,
        explanation: 'Durch Fensterung und Mittelung entsteht eine Anzeigeverzögerung von etwa 15 bis 30 Sekunden.',
      },
    ],
  },
  {
    id: 'sba-awareness-tiva',
    type: 'sba',
    stem: 'Bei welcher Konstellation ist ein prozessiertes EEG-Monitoring zur Vermeidung von Awareness am ehesten indiziert?',
    options: [
      'Sevofluran-Narkose mit endtidaler Konzentration von 1 MAC ohne Relaxierung',
      'Total intravenöse Anästhesie mit Muskelrelaxierung',
      'Spinalanästhesie ohne Sedierung',
      'Larynxmaskennarkose mit Spontanatmung unter Sevofluran',
      'Analgosedierung mit Remifentanil bei wacher Patientin',
    ],
    answer: 1,
    explanation: 'Bei TIVA fehlt die endtidale Konzentrationsmessung als Kontrolle, und die Relaxierung maskiert Bewegung als Wachheitszeichen. NAP5 fand eine Häufung von Awareness in dieser Konstellation.',
  },
  {
    id: 'mtf-burst',
    type: 'mtf',
    stem: 'Zur Burst Suppression:',
    items: [
      {
        text: 'Suppressionsphasen haben eine Amplitude unter etwa 5 bis 10 µV.',
        correct: true,
        explanation: 'Die Grenze liegt je nach Definition bei 5 oder 10 µV, typischerweise über mindestens 0,5 s.',
      },
      {
        text: 'Burst Suppression ist spezifisch für eine Anästhetikaüberdosierung.',
        correct: false,
        explanation: 'Sie tritt auch bei Hypothermie, Hypoxämie, Minderperfusion, Hypoglykämie und Hirnschädigung auf.',
      },
      {
        text: 'Unbeabsichtigte intraoperative Burst Suppression ist mit postoperativem Delir assoziiert.',
        correct: true,
        explanation: 'Die Assoziation ist gut belegt, der kausale Nutzen ihrer Vermeidung jedoch nicht (ENGAGES).',
      },
      {
        text: 'Bei Hirnprotektion mit Barbituraten senkt eine Dosissteigerung über die Burst Suppression hinaus den O₂-Verbrauch weiter deutlich.',
        correct: false,
        explanation: 'Mit Burst Suppression oder Nulllinie ist die maximale Senkung erreicht; zusätzliche Dosis verstärkt nur die Nebenwirkungen.',
      },
      {
        text: 'Die Burst-Suppression-Ratio gibt den Zeitanteil der Suppression an.',
        correct: true,
        explanation: 'Meist bezogen auf die letzten 60 Sekunden.',
      },
    ],
  },
  {
    id: 'sba-cdo2',
    type: 'sba',
    stem: 'Während der Entwöhnung von der Herz-Lungen-Maschine wechselt das frontale EEG ohne Dosisänderung abrupt von Slow-Delta mit Alpha in Burst Suppression. Der radial gemessene Mitteldruck beträgt 85 mmHg. Was ist der nächste sinnvolle Schritt?',
    options: [
      'Propofol-Zufuhr halbieren',
      'Zerebrales O₂-Angebot prüfen, insbesondere den zentralen Perfusionsdruck',
      'Ketamin zur Anhebung des Index geben',
      'Elektroden neu kleben und abwarten',
      'Hyperventilation zur Senkung des PaCO₂',
    ],
    answer: 1,
    explanation: 'Plötzliche Burst Suppression ohne Dosisänderung ist zuerst ein Hinweis auf Mangelversorgung. Nach Kreislaufentwöhnung kann der radiale Druck den aortalen deutlich überschätzen. Hypokapnie würde die Hirnperfusion zusätzlich senken.',
  },
  {
    id: 'sba-alpha-dropout',
    type: 'sba',
    stem: 'Unter stabiler Propofol-Narkose verschwindet beim Hautschnitt das frontale Alpha, die Beta-Leistung steigt, Herzfrequenz und Blutdruck nehmen leicht zu. Die Person ist relaxiert. Welche Maßnahme steht an erster Stelle?',
    options: [
      'Propofol-Bolus und Erhöhung der Laufrate',
      'Verstärkung der Antinozizeption, etwa durch einen Opioidbolus',
      'Gabe eines Betablockers',
      'Vertiefung der Relaxierung',
      'Keine Maßnahme, da der Index noch im Zielbereich liegt',
    ],
    answer: 1,
    explanation: 'Alpha-Dropout mit Beta-Zunahme unter Stimulation spricht für Arousal durch Nozizeption. Zuerst wird die Analgesie verstärkt; die Relaxierung verhindert nur die Bewegung, nicht das Arousal.',
  },
]

export default questions
