import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'monitoring-mtf-1',
    type: 'mtf',
    stem: 'Zur invasiven Druckmessung:',
    items: [
      {
        text: 'Der Druckwandler setzt die Dehnung von Dehnungsmessstreifen in eine Widerstandsänderung um.',
        correct: true,
        explanation: 'Die Membran dehnt die Streifen, deren Widerstand sich ändert; eine Wheatstone-Brücke wandelt dies in eine Spannung.',
      },
      {
        text: 'Ein 10 cm über der Herzhöhe angebrachter Wandler zeigt einen um etwa 7 mmHg zu niedrigen Druck an.',
        correct: true,
        explanation: 'Der Fehler beträgt etwa 0,74 mmHg je cm; über dem Referenzpunkt wird zu niedrig gemessen.',
      },
      {
        text: 'Beim Nullabgleich wird der Wandler zur Atmosphäre geöffnet.',
        correct: true,
        explanation: 'Gemessen wird relativ zum Atmosphärendruck, der beim Nullabgleich als Null gesetzt wird.',
      },
      {
        text: 'Der hydrostatische Fehler wirkt sich auf den ZVD relativ geringer aus als auf den arteriellen Druck.',
        correct: false,
        explanation: 'Der absolute Fehler ist gleich; relativ zum kleinen ZVD-Wert ist er deutlich größer.',
      },
      {
        text: 'Nullabgleich und Höhenausrichtung bezeichnen denselben Vorgang.',
        correct: false,
        explanation: 'Der Nullabgleich bezieht sich auf den Atmosphärendruck, die Höhenausrichtung auf den Referenzpunkt am Patienten.',
      },
    ],
  },
  {
    id: 'monitoring-mtf-2',
    type: 'mtf',
    stem: 'Zu Resonanz und Dämpfung des arteriellen Messsystems:',
    items: [
      {
        text: 'Ein unterdämpftes System überschätzt den systolischen Druck.',
        correct: true,
        explanation: 'Oberschwingungen nahe der Eigenfrequenz werden verstärkt; die Systole wird überhöht.',
      },
      {
        text: 'Der arterielle Mitteldruck wird durch Dämpfungsfehler am wenigsten verfälscht.',
        correct: true,
        explanation: 'Die Verzerrung betrifft vor allem die Amplitude der Oberschwingungen, kaum den Mittelwert.',
      },
      {
        text: 'Luftblasen im System senken die Eigenfrequenz und erhöhen die Dämpfung.',
        correct: true,
        explanation: 'Luft ist kompressibel und wirkt als weiche Feder mit Dämpfung.',
      },
      {
        text: 'Ein Dämpfungskoeffizient von 1 gilt als optimal.',
        correct: false,
        explanation: 'Optimal ist etwa 0,64; bei kritischer Dämpfung (ζ = 1) reagiert das System zu träge.',
      },
      {
        text: 'Lange, weiche Druckschläuche erhöhen die Eigenfrequenz.',
        correct: false,
        explanation: 'Länge und Compliance senken die Eigenfrequenz; kurze, steife Schläuche erhöhen sie.',
      },
    ],
  },
  {
    id: 'monitoring-mtf-3',
    type: 'mtf',
    stem: 'Zur oszillometrischen Blutdruckmessung:',
    items: [
      {
        text: 'Das Maximum der Oszillationen entspricht dem arteriellen Mitteldruck.',
        correct: true,
        explanation: 'Der Mitteldruck ist der direkt gemessene Wert.',
      },
      {
        text: 'Systolischer und diastolischer Druck werden algorithmisch abgeleitet.',
        correct: true,
        explanation: 'Sie werden aus festen Anteilen der Hüllkurve geschätzt.',
      },
      {
        text: 'Eine zu schmale Manschette führt zu falsch hohen Werten.',
        correct: true,
        explanation: 'Der Manschettendruck wird schlecht auf die Arterie übertragen; es ist mehr Druck zum Verschluss nötig.',
      },
      {
        text: 'Die ideale Manschettenbreite beträgt etwa 80 % des Oberarmumfangs.',
        correct: false,
        explanation: 'Empfohlen sind etwa 40 % des Armumfangs.',
      },
      {
        text: 'Bei Vorhofflimmern ist die oszillometrische Messung besonders genau.',
        correct: false,
        explanation: 'Wechselnde Schlagvolumina stören die Hüllkurve; die Messung wird unzuverlässig.',
      },
    ],
  },
  {
    id: 'monitoring-mtf-4',
    type: 'mtf',
    stem: 'Zur Pulsoxymetrie:',
    items: [
      {
        text: 'Bei 660 nm absorbiert Desoxyhämoglobin stärker als Oxyhämoglobin.',
        correct: true,
        explanation: 'Im roten Bereich ist die Absorption des Desoxy-Hb deutlich höher.',
      },
      {
        text: 'Ein Verhältnis R = 1 entspricht einer angezeigten Sättigung von etwa 85 %.',
        correct: true,
        explanation: 'Darauf beruht die Tendenz zu 85 % bei hohem Methämoglobin.',
      },
      {
        text: 'Bei Kohlenmonoxidvergiftung zeigt das Pulsoxymeter eine falsch normale Sättigung.',
        correct: true,
        explanation: 'COHb absorbiert bei 660 nm ähnlich wie Oxy-Hb und wird als oxygeniert gezählt.',
      },
      {
        text: 'Die Kalibrierkurve beruht auf Messungen bis zu einer Sättigung von etwa 30 %.',
        correct: false,
        explanation: 'Sie stammt von Probanden bis etwa 70 bis 80 %; darunter ist sie extrapoliert.',
      },
      {
        text: 'Am isosbestischen Punkt absorbiert Oxyhämoglobin doppelt so stark wie Desoxyhämoglobin.',
        correct: false,
        explanation: 'Am isosbestischen Punkt (≈ 805 nm) ist die Absorption beider gleich.',
      },
    ],
  },
  {
    id: 'monitoring-mtf-5',
    type: 'mtf',
    stem: 'Zur Kapnographie und Gasanalyse:',
    items: [
      {
        text: 'CO₂ wird über seine Infrarotabsorption bei etwa 4,3 µm gemessen.',
        correct: true,
        explanation: 'Die Absorption ist dem Partialdruck proportional.',
      },
      {
        text: 'Eine erhöhte inspiratorische Basislinie spricht für Rückatmung.',
        correct: true,
        explanation: 'Ursachen sind erschöpfter Atemkalk oder ein defektes Inspirationsventil.',
      },
      {
        text: 'Sauerstoff kann paramagnetisch gemessen werden.',
        correct: true,
        explanation: 'Sauerstoff wird wegen ungepaarter Elektronen in ein Magnetfeld gezogen.',
      },
      {
        text: 'Sauerstoff wird routinemäßig über Infrarotabsorption gemessen.',
        correct: false,
        explanation: 'Als zweiatomiges Molekül aus gleichen Atomen absorbiert Sauerstoff kein Infrarot.',
      },
      {
        text: 'Ein kontinuierlich ansteigendes Plateau (Haifischflosse) ist typisch für Rückatmung.',
        correct: false,
        explanation: 'Die Haifischflosse ist typisch für Obstruktion mit ungleichmäßiger Entleerung.',
      },
    ],
  },
  {
    id: 'monitoring-mtf-6',
    type: 'mtf',
    stem: 'Zur Temperatur- und Flussmessung:',
    items: [
      {
        text: 'Der Widerstand eines NTC-Thermistors fällt mit steigender Temperatur.',
        correct: true,
        explanation: 'NTC bedeutet negativer Temperaturkoeffizient.',
      },
      {
        text: 'Das Thermoelement beruht auf dem Seebeck-Effekt.',
        correct: true,
        explanation: 'Zwei Metalle erzeugen bei einer Temperaturdifferenz der Verbindungsstellen eine Spannung.',
      },
      {
        text: 'Der Pneumotachograph setzt laminare Strömung im Messelement voraus.',
        correct: true,
        explanation: 'Nur dann ist der Druckabfall nach Hagen-Poiseuille dem Fluss proportional.',
      },
      {
        text: 'Die Kennlinie des NTC-Thermistors ist streng linear.',
        correct: false,
        explanation: 'Sie ist exponentiell und damit nichtlinear, aber im klinischen Bereich sehr steil.',
      },
      {
        text: 'Das Wright-Respirometer misst bei niedrigen Flüssen zu hohe Volumina.',
        correct: false,
        explanation: 'Wegen der Trägheit des Flügelrads unterschätzt es bei niedrigen und überschätzt bei hohen Flüssen.',
      },
    ],
  },
  {
    id: 'monitoring-sba-1',
    type: 'sba',
    stem: 'Die arterielle Kurve zeigt nach dem Schnellspültest mehrere langsam abklingende Nachschwinger; der Monitor zeigt 168/52 mmHg bei einem Mitteldruck von 85 mmHg. Welche Interpretation trifft am besten zu?',
    options: [
      'Überdämpftes System; der wahre systolische Druck ist höher',
      'Unterdämpftes System; der wahre systolische Druck ist niedriger',
      'Hydrostatischer Fehler durch zu tief hängenden Wandler',
      'Fehlender Nullabgleich',
      'Optimal gedämpftes System; die Werte sind korrekt',
    ],
    answer: 1,
    explanation:
      'Mehrere langsam abklingende Nachschwinger kennzeichnen ein unterdämpftes System. Oberschwingungen der Druckkurve werden verstärkt: Der systolische Druck wird überschätzt, der diastolische unterschätzt, die Amplitude wirkt übertrieben. Der Mitteldruck ist am wenigsten verfälscht und sollte für Therapieentscheidungen herangezogen werden. Ein hydrostatischer Fehler oder ein fehlender Nullabgleich verschieben die gesamte Kurve und verändern nicht die Form.',
  },
  {
    id: 'monitoring-sba-2',
    type: 'sba',
    stem: 'Ein Patient nach Rauchgasinhalation zeigt eine SpO₂ von 99 % unter Raumluft, ist aber verwirrt und tachykard. Welche Messung klärt die Situation am ehesten?',
    options: [
      'Wiederholung der Pulsoxymetrie an einem anderen Finger',
      'Kapnographie',
      'CO-Oxymetrie aus einer Blutgasprobe',
      'Messung der Körperkerntemperatur',
      'Nichtinvasive Blutdruckmessung',
    ],
    answer: 2,
    explanation:
      'Kohlenmonoxid-Hämoglobin absorbiert bei 660 nm ähnlich wie Oxyhämoglobin und wird vom Zwei-Wellenlängen-Pulsoxymeter als oxygeniert gezählt; die angezeigte Sättigung ist falsch normal. Nur die CO-Oxymetrie misst mit mehreren Wellenlängen die einzelnen Hämoglobinfraktionen und weist COHb nach. Ein Messortwechsel ändert am Prinzip nichts.',
  },
  {
    id: 'monitoring-sba-3',
    type: 'sba',
    stem: 'Welches Messprinzip eignet sich für die schnelle Atemzug-für-Atemzug-Messung der in- und exspiratorischen Sauerstoffkonzentration?',
    options: ['Infrarotabsorption', 'Galvanische Brennstoffzelle', 'Paramagnetische Messung', 'Thermoelement', 'Pneumotachograph'],
    answer: 2,
    explanation:
      'Sauerstoff ist paramagnetisch und wird in ein Magnetfeld gezogen. Moderne paramagnetische Analysatoren reagieren so schnell, dass in- und exspiratorische Werte Atemzug für Atemzug gemessen werden. Die Brennstoffzelle ist zu träge, und Sauerstoff absorbiert kein Infrarot.',
  },
  {
    id: 'monitoring-mtf-7',
    type: 'mtf',
    stem: 'Zur Physik des Ultraschalls:',
    items: [
      {
        text: 'Eine höhere Sendefrequenz verbessert die axiale Auflösung und vermindert die Eindringtiefe.',
        correct: true,
        explanation: 'Die kürzere Wellenlänge trennt benachbarte Reflektoren besser, zugleich steigt die Dämpfung im Gewebe mit der Frequenz, sodass der Schall weniger weit reicht.',
      },
      {
        text: 'Die Dopplerverschiebung ist bei senkrechter Beschallung des Gefäßes maximal.',
        correct: false,
        explanation: 'Sie folgt dem Kosinus des Winkels und wird bei 90 Grad null; maximal ist sie bei paralleler Beschallung.',
      },
      {
        text: 'Die Geräte rechnen mit einer festen Schallgeschwindigkeit von etwa 1.540 m/s.',
        correct: true,
        explanation: 'Aus Laufzeit und angenommener Geschwindigkeit wird die Tiefe berechnet; Gewebe mit abweichender Geschwindigkeit, etwa Fett, erzeugt deshalb geringe Verzerrungen.',
      },
      {
        text: 'Der kontinuierliche Doppler misst ortsaufgelöst und unterliegt dem Aliasing.',
        correct: false,
        explanation: 'Er sendet und empfängt gleichzeitig, misst beliebig hohe Geschwindigkeiten ohne Aliasing, kann sie aber keiner Tiefe zuordnen; ortsaufgelöst und aliasinganfällig ist der gepulste Doppler.',
      },
      {
        text: 'Hinter flüssigkeitsgefüllten Strukturen entsteht eine dorsale Schallverstärkung.',
        correct: true,
        explanation: 'Flüssigkeit dämpft kaum, die automatische Tiefenverstärkung des Geräts überkorrigiert deshalb und stellt das dahinterliegende Gewebe heller dar.',
      },
    ],
  },
  {
    id: 'monitoring-mtf-8',
    type: 'mtf',
    stem: 'Zur Thermodilution über den Pulmonaliskatheter:',
    items: [
      {
        text: 'Das Herzzeitvolumen ist der Fläche unter der Temperaturkurve umgekehrt proportional.',
        correct: true,
        explanation: 'Das ist der Kern der Gleichung von Stewart und Hamilton: Ein hoher Fluss spült den Indikator rasch vorbei, die Kurve wird schmal und flach.',
      },
      {
        text: 'Ein zu warmes Injektat täuscht ein zu niedriges Herzzeitvolumen vor.',
        correct: false,
        explanation: 'Der Temperaturunterschied und damit die Kurvenfläche fallen kleiner aus, sodass das Herzzeitvolumen zu hoch berechnet wird.',
      },
      {
        text: 'Eine Trikuspidalinsuffizienz verbreitert die Kurve.',
        correct: true,
        explanation: 'Ein Teil des Indikators pendelt in den Vorhof zurück; die Fläche wird größer und das Herzzeitvolumen zu niedrig geschätzt.',
      },
      {
        text: 'Der Messwert ist über den Atemzyklus konstant.',
        correct: false,
        explanation: 'Der intrathorakale Druck moduliert den rechtsventrikulären Auswurf, sodass die Werte um bis zu zehn Prozent schwanken; üblich sind drei über den Zyklus verteilte Messungen.',
      },
      {
        text: 'Der Thermistor sitzt an der Katheterspitze in der Pulmonalarterie.',
        correct: true,
        explanation: 'Injiziert wird über das proximale Lumen im rechten Vorhof, gemessen stromabwärts hinter dem rechten Ventrikel.',
      },
    ],
  },
  {
    id: 'monitoring-mtf-9',
    type: 'mtf',
    stem: 'Zu Verfahren der Herzzeitvolumenmessung:',
    items: [
      {
        text: 'Nach dem Fick-Prinzip ergibt sich das Herzzeitvolumen aus Sauerstoffaufnahme geteilt durch arteriovenöse Sauerstoffdifferenz.',
        correct: true,
        explanation: 'Bei 250 ml/min Aufnahme und 5 ml Sauerstoff je 100 ml Differenz ergeben sich 5 l/min; das Verfahren gilt als Referenz.',
      },
      {
        text: 'Unkalibrierte Pulskonturverfahren sind bei Vorhofflimmern besonders zuverlässig.',
        correct: false,
        explanation: 'Sie setzen einen regelmäßigen Rhythmus und eine artefaktfreie Druckkurve voraus; bei Arrhythmie und Aortenklappeninsuffizienz sind sie unbrauchbar.',
      },
      {
        text: 'Die gemischtvenöse Sättigung liegt normalerweise bei 70 bis 75 Prozent.',
        correct: true,
        explanation: 'Sie beschreibt das Verhältnis von Angebot und Verbrauch; ein normaler Wert schließt bei gestörter Utilisation, etwa in der Sepsis, eine Gewebehypoxie nicht aus.',
      },
      {
        text: 'Beim Echo geht der Durchmesser des Ausflusstrakts linear in das Schlagvolumen ein.',
        correct: false,
        explanation: 'Er geht über die Kreisfläche quadratisch ein, sodass ein Messfehler von zehn Prozent im Durchmesser etwa zwanzig Prozent im Schlagvolumen ausmacht.',
      },
      {
        text: 'Der Ösophagusdoppler misst die Flussgeschwindigkeit in der Aorta descendens.',
        correct: true,
        explanation: 'Über einen geschätzten oder nomogrammbasierten Querschnitt wird daraus der Fluss berechnet; der absolute Wert ist deshalb weniger verlässlich als der Trend.',
      },
    ],
  },
  {
    id: 'monitoring-sba-4',
    type: 'sba',
    stem: 'Der Fluss in einem Gefäß wird mit einem Winkel von 60 Grad zur Gefäßachse beschallt, ohne dass eine Winkelkorrektur erfolgt. Wie verhält sich der angezeigte Wert zur wahren Geschwindigkeit?',
    options: [
      'Er stimmt überein',
      'Er beträgt etwa die Hälfte der wahren Geschwindigkeit',
      'Er ist etwa doppelt so hoch',
      'Er ist um etwa ein Zehntel zu niedrig',
    ],
    answer: 1,
    explanation: 'Die Verschiebung folgt dem Kosinus des Winkels, und cos 60° beträgt 0,5; ohne Korrektur wird also nur die Hälfte angezeigt. Bis etwa 20 Grad bleibt der Fehler unter zehn Prozent, bei 90 Grad verschwindet das Signal ganz.',
  },
  {
    id: 'monitoring-sba-5',
    type: 'sba',
    stem: 'Die Sauerstoffaufnahme beträgt 240 ml/min, der arterielle Sauerstoffgehalt 20 ml/dl und der gemischtvenöse 14 ml/dl. Wie hoch ist das Herzzeitvolumen nach dem Fick-Prinzip?',
    options: ['2 l/min', '4 l/min', '6 l/min', '12 l/min'],
    answer: 1,
    explanation: 'Die arteriovenöse Differenz beträgt 6 ml/dl, also 60 ml je Liter Blut; 240 geteilt durch 60 ergibt 4 l/min. Die häufigste Fehlerquelle ist die Verwechslung der Einheiten je Deziliter und je Liter.',
  },
  {
    id: 'monitoring-sba-6',
    type: 'sba',
    stem: 'Bei einer Thermodilutionsmessung wird versehentlich nur die halbe Injektatmenge gegeben. Wie verändert sich der angezeigte Wert?',
    options: [
      'Er bleibt unverändert, da die Kurve normiert wird',
      'Das Herzzeitvolumen wird zu hoch angezeigt',
      'Das Herzzeitvolumen wird zu niedrig angezeigt',
      'Die Messung bricht mit einer Fehlermeldung ab',
    ],
    answer: 1,
    explanation: 'Weniger Kälte erzeugt eine kleinere Kurvenfläche, und da das Herzzeitvolumen der Fläche umgekehrt proportional ist, wird es zu hoch berechnet. Dasselbe gilt für zu warmes Injektat; zu viel oder zu kaltes Injektat führt umgekehrt zu einem zu niedrigen Wert.',
  },
]

export default questions
