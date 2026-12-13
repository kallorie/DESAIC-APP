import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'fl-mtf-1',
    type: 'mtf',
    stem: 'Zu Flüssigkeitsräumen und Gefäßbarriere:',
    items: [
      {
        text: 'Etwa zwei Drittel des Körperwassers liegen intrazellulär.',
        correct: true,
        explanation: 'Ein Drittel extrazellulär, davon etwa ein Viertel Plasma.',
      },
      {
        text: 'Die endotheliale Glykokalyx bindet Plasmaproteine und ist Teil der onkotischen Barriere.',
        correct: true,
        explanation: 'Der wirksame onkotische Gradient besteht über der Glykokalyx.',
      },
      {
        text: 'Unter physiologischen Bedingungen wird filtrierte Flüssigkeit überwiegend im venösen Kapillarschenkel rückresorbiert.',
        correct: false,
        explanation: 'Nach heutigem Verständnis erfolgt der Rückfluss überwiegend über die Lymphe.',
      },
      {
        text: 'Iatrogene Hypervolämie kann die Glykokalyx schädigen.',
        correct: true,
        explanation: 'Unter anderem über natriuretische Peptide.',
      },
      {
        text: 'Ein nicht funktioneller dritter Raum außerhalb des Interstitiums ist sicher belegt.',
        correct: false,
        explanation: 'Er ließ sich nie zweifelsfrei nachweisen.',
      },
    ],
  },
  {
    id: 'fl-mtf-2',
    type: 'mtf',
    stem: 'Zu kristalloiden Lösungen:',
    items: [
      {
        text: 'Glukose 5 % ist zum Volumenersatz geeignet.',
        correct: false,
        explanation: 'Sie ist freies Wasser und verteilt sich auf das Gesamtkörperwasser.',
      },
      {
        text: 'Von einem isotonen Kristalloid bleibt etwa ein Fünftel intravasal.',
        correct: true,
        explanation: 'Der Rest verteilt sich ins Interstitium.',
      },
      {
        text: 'Große Mengen isotoner Kochsalzlösung verursachen eine hyperchlorämische Azidose.',
        correct: true,
        explanation: 'Durch Abnahme der Differenz der starken Ionen.',
      },
      {
        text: 'Balancierte Lösungen enthalten metabolisierbare Anionen wie Acetat oder Laktat.',
        correct: true,
        explanation: 'Sie werden zu Bikarbonat verstoffwechselt.',
      },
      {
        text: 'Ringer-Laktat ist beim Schädel-Hirn-Trauma die Lösung der Wahl.',
        correct: false,
        explanation: 'Es ist leicht hypoton und dort ungünstig.',
      },
    ],
  },
  {
    id: 'fl-mtf-3',
    type: 'mtf',
    stem: 'Zu kolloidalen Lösungen:',
    items: [
      {
        text: 'Isoonkotische Kolloide bleiben bei Hypovolämie weitgehend intravasal.',
        correct: true,
        explanation: 'Volumeneffekt etwa 1 : 1.',
      },
      {
        text: 'Beim normovolämen Patienten verlassen etwa 60 % eines Kolloidbolus das Gefäßsystem.',
        correct: true,
        explanation: 'Der Volumeneffekt ist kontextsensitiv.',
      },
      {
        text: 'HES ist bei Sepsis eine geeignete Volumentherapie.',
        correct: false,
        explanation: 'Bei Sepsis und kritisch Kranken ist HES kontraindiziert.',
      },
      {
        text: 'Gelatine hat die höchste Rate anaphylaktoider Reaktionen unter den künstlichen Kolloiden.',
        correct: true,
        explanation: 'Und eine kurze Wirkdauer.',
      },
      {
        text: 'HES kann die Fibrinogenfunktion beeinträchtigen.',
        correct: true,
        explanation: 'Und den Faktor VIII und von-Willebrand-Faktor senken.',
      },
    ],
  },
  {
    id: 'fl-mtf-4',
    type: 'mtf',
    stem: 'Zum perioperativen Flüssigkeitsbedarf:',
    items: [
      {
        text: 'Nach Nüchternheit nach aktuellen Empfehlungen besteht kein relevantes Volumendefizit.',
        correct: true,
        explanation: 'Eine routinemäßige Auffüllung ist nicht begründet.',
      },
      {
        text: 'Die Perspiratio insensibilis beträgt in Narkose etwa 0,5–1 ml/kg/h.',
        correct: true,
        explanation: 'Auch bei großer Wundfläche nicht mehr als etwa 1 ml/kg/h.',
      },
      {
        text: 'Ein Zuschlag von 8 ml/kg/h für den dritten Raum ist bei Laparotomie angemessen.',
        correct: false,
        explanation: 'Solche Formeln überschätzen den Bedarf um ein Vielfaches.',
      },
      {
        text: 'Eine intraoperative Oligurie beweist eine Hypovolämie.',
        correct: false,
        explanation: 'Sie ist häufig Teil der Stressreaktion.',
      },
      {
        text: 'Eine streng restriktive Therapie kann das Risiko einer akuten Nierenschädigung erhöhen.',
        correct: true,
        explanation: 'Daher wird eine ausgeglichene Bilanz angestrebt.',
      },
    ],
  },
  {
    id: 'fl-mtf-5',
    type: 'mtf',
    stem: 'Zur zielgerichteten Volumentherapie:',
    items: [
      {
        text: 'Der zentrale Venendruck sagt die Volumenreagibilität zuverlässig voraus.',
        correct: false,
        explanation: 'Statische Füllungsdrücke sind dafür ungeeignet.',
      },
      {
        text: 'Ein Bolus wird wiederholt, solange das Schlagvolumen um mehr als 10 % steigt.',
        correct: true,
        explanation: 'Typisch 200–250 ml.',
      },
      {
        text: 'Pulsdruckvariation ist unter Spontanatmung gut verwertbar.',
        correct: false,
        explanation: 'Sie setzt kontrollierte Beatmung mit ausreichendem Tidalvolumen und Sinusrhythmus voraus.',
      },
      {
        text: 'Fehlt der Anstieg des Schlagvolumens, wird die Hypotension mit Vasopressor oder Inotropikum behandelt.',
        correct: true,
        explanation: 'Weiteres Volumen schadet dann.',
      },
      {
        text: 'Das passive Beinheben kann als reversibler Volumentest dienen.',
        correct: true,
        explanation: 'Es mobilisiert etwa 300 ml Blut aus den Beinen.',
      },
    ],
  },
  {
    id: 'fl-mtf-6',
    type: 'mtf',
    stem: 'Zur Anämietoleranz:',
    items: [
      {
        text: 'Bei normovolämer Anämie steigt das Herzzeitvolumen.',
        correct: true,
        explanation: 'Über Schlagvolumen, später Herzfrequenz, bei sinkender Viskosität.',
      },
      {
        text: 'Das Herz ist das limitierende Organ, weil es bereits in Ruhe einen großen Teil des angebotenen Sauerstoffs extrahiert.',
        correct: true,
        explanation: 'In Ruhe werden etwa 70 % extrahiert.',
      },
      {
        text: 'Hypovolämie verbessert die Anämietoleranz.',
        correct: false,
        explanation: 'Normovolämie ist Voraussetzung der Kompensation.',
      },
      {
        text: 'Hyperoxie erhöht das Sauerstoffangebot bei ausgeprägter Anämie messbar.',
        correct: true,
        explanation: 'Der physikalisch gelöste Anteil gewinnt an Bedeutung.',
      },
      {
        text: 'Der tolerable Blutverlust ist bei präoperativer Anämie größer.',
        correct: false,
        explanation: 'Die Transfusionsschwelle wird früher erreicht.',
      },
    ],
  },
  {
    id: 'fl-mtf-7',
    type: 'mtf',
    stem: 'Zum Patient Blood Management:',
    items: [
      {
        text: 'Anämie ist bei Männern als Hb unter 13 g/dl definiert.',
        correct: true,
        explanation: 'Bei Frauen unter 12 g/dl (WHO).',
      },
      {
        text: 'Bei weniger als 6–8 Wochen bis zur Operation wird Eisen bevorzugt intravenös gegeben.',
        correct: true,
        explanation: 'Orale Gabe wirkt zu langsam.',
      },
      {
        text: 'Bei der Anämie der chronischen Erkrankung ist das Ferritin stets erniedrigt.',
        correct: false,
        explanation: 'Es ist als Akute-Phase-Protein oft normal oder erhöht.',
      },
      {
        text: 'Maschinelle Autotransfusion ersetzt auch Gerinnungsfaktoren.',
        correct: false,
        explanation: 'Das gewaschene Produkt enthält kaum Plasma und Thrombozyten.',
      },
      {
        text: 'Erythrozytenkonzentrate werden einzeln gegeben und danach neu bewertet.',
        correct: true,
        explanation: 'Die Gabe in Paaren ist nicht begründet.',
      },
    ],
  },
  {
    id: 'fl-mtf-8',
    type: 'mtf',
    stem: 'Zur Gerinnungstherapie bei Massivblutung:',
    items: [
      {
        text: 'Bei Verdünnung fällt zuerst das Fibrinogen kritisch ab.',
        correct: true,
        explanation: 'Danach Faktoren und zuletzt Thrombozyten.',
      },
      {
        text: 'Eine Kerntemperatur unter 35 °C beeinträchtigt die Gerinnung.',
        correct: true,
        explanation: 'Ebenso pH unter 7,2 und Hypokalzämie.',
      },
      {
        text: 'Tranexamsäure ist beim Trauma auch 8 h nach dem Unfall noch wirksam.',
        correct: false,
        explanation: 'Ein Nutzen ist nur bei Gabe innerhalb von 3 h belegt.',
      },
      {
        text: 'Plasma muss in einer Dosis von mindestens etwa 30 ml/kg gegeben werden, um wirksam zu sein.',
        correct: true,
        explanation: 'Kleinere Mengen heben die Faktoren kaum.',
      },
      {
        text: 'Rekombinanter Faktor VIIa ist bei Azidose und Hypothermie besonders wirksam.',
        correct: false,
        explanation: 'Er wirkt nur bei hergestellten Rahmenbedingungen.',
      },
    ],
  },
  {
    id: 'fl-mtf-9',
    type: 'mtf',
    stem: 'Zur Massivtransfusion:',
    items: [
      {
        text: 'Citrat aus Blutprodukten senkt das ionisierte Kalzium.',
        correct: true,
        explanation: 'Besonders bei Leberinsuffizienz und Hypothermie.',
      },
      {
        text: 'Gelagerte Erythrozytenkonzentrate können eine Hyperkaliämie verursachen.',
        correct: true,
        explanation: 'Kalium tritt während der Lagerung aus.',
      },
      {
        text: 'Nach Verstoffwechselung des Citrats entsteht eher eine Alkalose.',
        correct: true,
        explanation: 'Citrat wird zu Bikarbonat abgebaut.',
      },
      {
        text: 'Im Notfall ohne Blutgruppe wird Plasma der Gruppe 0 gegeben.',
        correct: false,
        explanation: 'Universalspender für Plasma ist AB.',
      },
      {
        text: 'Unter Narkose fehlen oft die typischen Frühzeichen einer hämolytischen Reaktion.',
        correct: true,
        explanation: 'Hinweise sind Hypotension, Hämoglobinurie, diffuse Blutung.',
      },
    ],
  },
  {
    id: 'fl-sba-1',
    type: 'sba',
    stem: 'Ein 75 kg schwerer Mann mit Ausgangs-Hb 14 g/dl soll bis zu einer Schwelle von 7 g/dl ohne Transfusion operiert werden, bei strikter Normovolämie. Welcher Blutverlust ist etwa tolerabel?',
    options: ['etwa 3,6 l', 'etwa 1,2 l', 'etwa 2,0 l', 'etwa 5,3 l', 'etwa 7,0 l'],
    answer: 0,
    explanation: 'Blutvolumen 75 × 70 = 5250 ml; 5250 × ln(14/7) = 5250 × 0,69 ≈ 3,6 l.',
  },
  {
    id: 'fl-sba-2',
    type: 'sba',
    stem: 'Bei einer Hemikolektomie wird ein normovolämer Patient hypoton, nachdem die Narkose vertieft wurde. Die Pulsdruckvariation beträgt 6 %, ein Volumenbolus hob das Schlagvolumen um 3 %. Was ist der nächste Schritt?',
    options: ['Vasopressor, z. B. Noradrenalin', 'weitere 1000 ml Kristalloid', '500 ml HES 6 %', 'Erythrozytenkonzentrat', 'Furosemid'],
    answer: 0,
    explanation: 'Der Patient ist nicht volumenreagibel; die Hypotension beruht auf Vasodilatation.',
  },
  {
    id: 'fl-sba-3',
    type: 'sba',
    stem: 'Eine Patientin soll in 3 Wochen eine Hüftendoprothese erhalten. Hb 10,8 g/dl, MCV 74 fl, Ferritin 12 ng/ml. Welche Maßnahme ist am sinnvollsten?',
    options: [
      'Intravenöse Eisengabe vor der Operation',
      'Präoperative Transfusion eines Erythrozytenkonzentrats',
      'Orale Eisentherapie und Verschiebung um 3 Monate ohne Kontrolle',
      'Erythropoetin allein',
      'Keine Maßnahme',
    ],
    answer: 0,
    explanation: 'Eisenmangelanämie mit kurzer Vorlaufzeit: Eisen i.v. hebt das Hb innerhalb weniger Wochen.',
  },
  {
    id: 'fl-sba-4',
    type: 'sba',
    stem: 'Während einer Leberresektion mit 4 l Blutverlust zeigt die Thrombelastometrie eine stark verminderte Gerinnselfestigkeit im Fibrinogen-Test bei normaler Gerinnungszeit. Kerntemperatur 36,1 °C, ionisiertes Kalzium 1,15 mmol/l. Welche Gabe ist am geeignetsten?',
    options: [
      'Fibrinogenkonzentrat',
      'Prothrombinkomplexkonzentrat',
      'Thrombozytenkonzentrat',
      'Rekombinanter Faktor VIIa',
      'Desmopressin',
    ],
    answer: 0,
    explanation:
      'Verminderte Gerinnselfestigkeit bei normaler Gerinnungszeit zeigt einen Fibrinogenmangel; die Rahmenbedingungen sind erfüllt.',
  },
  {
    id: 'fl-sba-5',
    type: 'sba',
    stem: 'Bei einer Massivtransfusion mit 12 Konzentraten in 90 min treten Hypotension und QT-Verlängerung auf. Was ist die wahrscheinlichste Ursache?',
    options: ['Hypokalzämie durch Citrat', 'Hyperkaliämie', 'TRALI', 'Hypomagnesiämie durch HES', 'Anaphylaxie'],
    answer: 0,
    explanation:
      'Citrat bindet ionisiertes Kalzium; Hypotension und QT-Verlängerung sind typisch. Ionisiertes Kalzium messen und ersetzen.',
  },
]

export default questions
