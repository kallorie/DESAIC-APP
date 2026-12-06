import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-schockformen',
    type: 'mtf',
    stem: 'Zu den hämodynamischen Mustern der Schockformen:',
    items: [
      { text: 'Im hypovolämischen Schock ist der systemische Gefäßwiderstand erhöht.', correct: true, explanation: 'Kompensatorische Vasokonstriktion über Barorezeptoren, Angiotensin II und Vasopressin.' },
      { text: 'Im septischen Schock nach Volumengabe ist das Herzzeitvolumen typischerweise erniedrigt.', correct: false, explanation: 'Nach Volumengabe meist hyperdynam mit hohem HZV und niedrigem SVR; eine septische Kardiomyopathie kann das Bild verändern.' },
      { text: 'Bei der Lungenembolie ist der ZVD erhöht und die linksventrikuläre Füllung erniedrigt.', correct: true, explanation: 'Obstruktion vor dem linken Herzen: rechts gestaut, links leer.' },
      { text: 'Der neurogene Schock geht typischerweise mit Tachykardie einher.', correct: false, explanation: 'Bei Läsion oberhalb Th4 fehlen die kardialen Sympathikusfasern: Hypotonie mit Bradykardie.' },
      { text: 'Im kardiogenen Schock ist die SvO₂ erniedrigt.', correct: true, explanation: 'Niedriges Angebot bei unverändertem Verbrauch erhöht die Extraktion.' },
    ],
  },
  {
    id: 'mtf-laktat',
    type: 'mtf',
    stem: 'Zu Laktat und venöser Sättigung:',
    items: [
      { text: 'Adrenalin kann das Laktat ohne Gewebehypoxie erhöhen.', correct: true, explanation: 'β₂-vermittelte Steigerung der aeroben Glykolyse in der Skelettmuskulatur.' },
      { text: 'Eine ScvO₂ von 85 Prozent schließt eine Gewebehypoxie aus.', correct: false, explanation: 'Hohe Werte finden sich bei gestörter Extraktion, etwa in der Sepsis.' },
      { text: 'Ein Laktat über 2 mmol/l ist Teil der Definition des septischen Schocks.', correct: true, explanation: 'Zusammen mit Vasopressorbedarf für MAP ≥ 65 mmHg trotz Volumen.' },
      { text: 'Die venös-arterielle CO₂-Differenz steigt bei niedrigem Herzzeitvolumen.', correct: true, explanation: 'Langsamer Fluss nimmt je Volumen mehr CO₂ auf; über 6 mmHg spricht für unzureichenden Fluss.' },
      { text: 'Laktat wird überwiegend über die Niere eliminiert.', correct: false, explanation: 'Etwa 60 Prozent über die Leber, ein kleinerer Teil über Niere und Herz.' },
    ],
  },
  {
    id: 'mtf-ppv',
    type: 'mtf',
    stem: 'Die Pulsdruckvariation ist zur Vorhersage der Volumenreagibilität nicht verwertbar bei:',
    items: [
      { text: 'Vorhofflimmern', correct: true, explanation: 'Die Schlag-zu-Schlag-Variation entsteht durch die Arrhythmie, nicht durch die Beatmung.' },
      { text: 'Spontanatmung unter Druckunterstützung', correct: true, explanation: 'Unregelmäßige intrathorakale Druckschwankungen.' },
      { text: 'Tidalvolumen 6 ml/kg', correct: true, explanation: 'Zu geringe Vorlastschwankung; falsch negative Ergebnisse.' },
      { text: 'Volumenkontrollierter Beatmung mit 8 ml/kg und Sinusrhythmus', correct: false, explanation: 'Das sind die Validierungsbedingungen.' },
      { text: 'Offenem Thorax', correct: true, explanation: 'Die Druckübertragung auf das Herz fehlt.' },
    ],
  },
  {
    id: 'mtf-vasopressoren',
    type: 'mtf',
    stem: 'Zu Vasopressoren und Inotropika:',
    items: [
      { text: 'Noradrenalin ist im septischen Schock der Vasopressor der ersten Wahl.', correct: true, explanation: 'Weniger Arrhythmien als Dopamin, gut steuerbar.' },
      { text: 'Vasopressin wirkt über α₁-Rezeptoren.', correct: false, explanation: 'Über V₁-Rezeptoren, unabhängig von Katecholaminrezeptoren und auch in Azidose wirksam.' },
      { text: 'Milrinon kumuliert bei Niereninsuffizienz.', correct: true, explanation: 'Überwiegend renale Elimination.' },
      { text: 'Levosimendan wirkt über eine Calcium-Sensibilisierung des Troponin C.', correct: true, explanation: 'Zusätzlich Öffnung ATP-abhängiger Kaliumkanäle mit Vasodilatation.' },
      { text: 'Ein MAP-Ziel von 80 bis 85 mmHg senkt im septischen Schock die Letalität.', correct: false, explanation: 'SEPSISPAM: keine Senkung, mehr Vorhofflimmern; nur bei chronischer Hypertonie weniger Nierenersatz.' },
    ],
  },
  {
    id: 'mtf-monitoring',
    type: 'mtf',
    stem: 'Zum invasiven hämodynamischen Monitoring:',
    items: [
      { text: 'Eine Überdämpfung der arteriellen Kurve senkt den gemessenen systolischen Druck.', correct: true, explanation: 'Und hebt den diastolischen; der Mitteldruck bleibt annähernd korrekt.' },
      { text: 'Das extravasale Lungenwasser wird mit der transpulmonalen Thermodilution bestimmt.', correct: true, explanation: 'Normal unter 10 ml/kg; über 15 ml/kg spricht für ein relevantes Lungenödem.' },
      { text: 'Der Pulmonalarterienkatheter senkt bei Intensivpatienten die Letalität.', correct: false, explanation: 'Kein Überlebensvorteil in randomisierten Studien; Einsatz gezielt.' },
      { text: 'Ein ZVD von 4 mmHg beweist Volumenreagibilität.', correct: false, explanation: 'Statische Füllungsdrücke sagen die Reagibilität nicht voraus.' },
      { text: 'Der renale Perfusionsdruck ergibt sich näherungsweise aus MAP minus ZVD.', correct: true, explanation: 'Ein hoher ZVD verschlechtert die Nierenperfusion durch venöse Stauung.' },
    ],
  },
  {
    id: 'sba-anaphylaxie',
    type: 'sba',
    stem: 'Wenige Minuten nach Gabe von Rocuronium fällt der Blutdruck auf 55/30 mmHg, es entwickeln sich ein Erythem und ein Bronchospasmus. Erste medikamentöse Maßnahme?',
    options: ['Clemastin 2 mg i. v.', 'Prednisolon 250 mg i. v.', 'Adrenalin 50 µg i. v., titriert', 'Sugammadex 16 mg/kg', 'Noradrenalin 0,1 µg/kg/min'],
    answer: 2,
    explanation: 'Grad-III-Anaphylaxie: Adrenalin antagonisiert Vasodilatation, Kapillarleck und Bronchospasmus zugleich. Antihistaminika und Steroide sind nachrangig, Sugammadex beeinflusst die laufende Reaktion nicht verlässlich, Noradrenalin ist nicht erste Wahl.',
  },
  {
    id: 'sba-kardiogen',
    type: 'sba',
    stem: 'Welche Aussage zum infarktbedingten kardiogenen Schock ist am besten belegt?',
    options: [
      'Die intraaortale Ballonpumpe senkt die 30-Tage-Letalität.',
      'Bei Mehrgefäßerkrankung sollten alle Stenosen sofort behandelt werden.',
      'Dopamin ist dem Noradrenalin vorzuziehen.',
      'Zunächst wird nur das Infarktgefäß revaskularisiert.',
      'Die VA-ECMO senkt routinemäßig eingesetzt die Letalität.',
    ],
    answer: 3,
    explanation: 'CULPRIT-SHOCK: Revaskularisation nur des Infarktgefäßes senkte Tod oder Nierenersatz. IABP-SHOCK II und ECLS-SHOCK zeigten keinen Vorteil, Dopamin war in SOAP II im kardiogenen Schock nachteilig.',
  },
  {
    id: 'sba-pbr',
    type: 'sba',
    stem: 'Ein spontan atmender Patient mit Vorhofflimmern ist hypoton. Welcher Test sagt die Volumenreagibilität am zuverlässigsten voraus?',
    options: ['Zentraler Venendruck', 'Pulsdruckvariation', 'Passives Beinanheben mit Messung des Herzzeitvolumens', 'Wedge-Druck', 'Durchmesser der V. cava inferior bei Spontanatmung'],
    answer: 2,
    explanation: 'Das passive Beinanheben ist unabhängig von Rhythmus und Atmung verwertbar, sofern das Herzzeitvolumen in Echtzeit gemessen wird. PPV ist bei Arrhythmie und Spontanatmung ungültig, ZVD und PAOP sagen die Reagibilität nicht voraus, die V. cava bei Spontanatmung ist unzuverlässig.',
  },
  {
    id: 'mtf-perfusionsmarker',
    type: 'mtf',
    stem: 'Zu venöser Sättigung und venoarterieller CO₂-Differenz:',
    items: [
      {
        text: 'Eine Anämie senkt die gemischtvenöse Sättigung auch bei normalem Herzzeitvolumen.',
        correct: true,
        explanation: 'Aus dem Fick-Prinzip folgt, dass der extrahierte Anteil bei kleinerem Hämoglobin größer sein muss, um denselben Verbrauch zu decken.',
      },
      {
        text: 'Eine normale venöse Sättigung schließt eine Gewebehypoxie aus.',
        correct: false,
        explanation: 'Bei Sepsis und bei Zyanidintoxikation ist die Verwertung gestört; die Sättigung bleibt hoch, während das Laktat steigt.',
      },
      {
        text: 'Die venoarterielle CO₂-Differenz verhält sich umgekehrt proportional zum Herzzeitvolumen.',
        correct: true,
        explanation: 'Das Fick-Prinzip gilt auch für CO₂, und der Gehalt hängt im klinischen Bereich annähernd linear vom Partialdruck ab.',
      },
      {
        text: 'Eine CO₂-Differenz über 6 mmHg bei normaler venöser Sättigung spricht für ein ausreichendes Herzzeitvolumen.',
        correct: false,
        explanation: 'Umgekehrt: Die Differenz misst den Abtransport und ist unabhängig von der Verwertung. Ein Wert über 6 mmHg spricht für ein zu niedriges Herzzeitvolumen.',
      },
      {
        text: 'Die zentralvenöse Sättigung liegt im Schock meist über der gemischtvenösen.',
        correct: true,
        explanation: 'Dem zentralvenösen Blut fehlt das stark desaturierte Blut aus dem Sinus coronarius; der Unterschied kann 8 bis 10 Prozentpunkte betragen.',
      },
    ],
  },
  {
    id: 'sba-hohe-svo2-laktat',
    type: 'sba',
    stem: 'Ein Patient mit septischem Schock hat eine ScvO₂ von 82 Prozent und ein Laktat von 5 mmol/l. Was erklärt diese Kombination am ehesten?',
    options: [
      'Ein zu niedriges Herzzeitvolumen',
      'Eine gestörte Sauerstoffverwertung bei erhaltenem Angebot',
      'Eine schwere Anämie',
      'Eine Hypoxämie',
    ],
    answer: 1,
    explanation:
      'Bei Sepsis sind Mikrozirkulation und mitochondriale Verwertung gestört: Der Sauerstoff erreicht das Gewebe, wird aber nicht genutzt, und die venöse Sättigung steigt. Ein niedriges Herzzeitvolumen, eine Anämie und eine Hypoxämie würden die Sättigung senken, nicht anheben.',
  },
]

export default questions
