import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-gasgleichung',
    type: 'mtf',
    stem: 'Zur alveolären Gasgleichung und zum alveolären Sauerstoffpartialdruck (PAO₂):',
    items: [
      {
        text: 'Der Wasserdampfdruck in der angefeuchteten Inspirationsluft beträgt bei 37 °C etwa 6,3 kPa (47 mmHg).',
        correct: true,
        explanation:
          'Der Wasserdampfdruck hängt allein von der Temperatur ab, nicht vom Umgebungsdruck. Bei Körpertemperatur sind es 6,3 kPa.',
      },
      {
        text: 'Ein Anstieg des PaCO₂ senkt den PAO₂, wenn FiO₂ und Barometerdruck unverändert bleiben.',
        correct: true,
        explanation: 'Der Term PaCO₂/RQ wird abgezogen: Bei RQ 0,8 senkt jede Zunahme des PaCO₂ um 1 kPa den PAO₂ um etwa 1,25 kPa.',
      },
      {
        text: 'In großer Höhe sinkt der inspiratorische Sauerstoffanteil (FiO₂) unter 0,21.',
        correct: false,
        explanation:
          'Die Zusammensetzung der Luft bleibt gleich, die FiO₂ beträgt weiter 0,21. Es sinkt der Barometerdruck und damit der Partialdruck.',
      },
      {
        text: 'Ein respiratorischer Quotient von 1,0 ergibt bei gleichem PaCO₂ einen niedrigeren PAO₂ als ein RQ von 0,8.',
        correct: false,
        explanation: 'Je größer der RQ, desto kleiner der Quotient PaCO₂/RQ und desto höher der berechnete PAO₂.',
      },
      {
        text: 'Der endkapilläre pulmonale PO₂ entspricht beim Lungengesunden praktisch dem PAO₂.',
        correct: true,
        explanation:
          'Der Gradient zwischen Alveole und Lungenkapillarende ist minimal, weil das Gleichgewicht nach etwa einem Drittel der Kontaktzeit erreicht ist.',
      },
    ],
  },
  {
    id: 'mtf-bindungskurve',
    type: 'mtf',
    stem: 'Welche Veränderungen verschieben die Sauerstoffbindungskurve nach rechts?',
    items: [
      { text: 'Azidose', correct: true, explanation: 'Bohr-Effekt: H⁺ senkt die O₂-Affinität, der P50 steigt, Sauerstoff wird leichter abgegeben.' },
      { text: 'Hypothermie', correct: false, explanation: 'Kälte verschiebt die Kurve nach links und erschwert die O₂-Abgabe im Gewebe.' },
      {
        text: 'Anstieg von 2,3-Diphosphoglycerat',
        correct: true,
        explanation: '2,3-DPG bindet an desoxygeniertes HbA, stabilisiert die T-Form und senkt so die Affinität.',
      },
      {
        text: 'Fetales Hämoglobin',
        correct: false,
        explanation: 'HbF bindet 2,3-DPG schlechter und hat einen niedrigeren P50 von etwa 2,5 kPa (19 mmHg): Linksverschiebung.',
      },
      {
        text: 'Hyperkapnie',
        correct: true,
        explanation: 'CO₂ wirkt überwiegend indirekt über den Anstieg der H⁺-Konzentration, zusätzlich über Carbamino-Bildung.',
      },
    ],
  },
  {
    id: 'sba-shunt-o2',
    type: 'sba',
    stem: 'Eine Patientin ist nach Oberbaucheingriff hypoxäm. Unter Erhöhung der FiO₂ von 0,4 auf 1,0 steigt die SpO₂ nur von 88 auf 91 Prozent. Was erklärt dieses Verhalten am besten?',
    options: [
      'Hypoventilation durch Opioidüberhang',
      'Ausgedehnter Rechts-Links-Shunt durch Atelektasen',
      'Diffusionsstörung bei interstitiellem Ödem',
      'Niedriger inspiratorischer Sauerstoffpartialdruck',
      'Erhöhter anatomischer Totraum',
    ],
    answer: 1,
    explanation:
      'Nur beim echten Shunt bleibt die Hypoxämie weitgehend sauerstoffrefraktär, weil das Shuntblut keine ventilierte Alveole erreicht und das übrige Blut auf dem flachen Kurvenplateau kaum mehr Sauerstoff aufnehmen kann. Hypoventilation und Diffusionsstörungen sprechen gut auf Sauerstoff an, Totraumvergrößerung betrifft primär das CO₂.',
  },
  {
    id: 'sba-co-intox',
    type: 'sba',
    stem: 'Ein Patient wird nach Wohnungsbrand mit Kohlenmonoxidintoxikation aufgenommen. Welche Konstellation ist zu erwarten?',
    options: [
      'Erniedrigter PaO₂, erniedrigte SpO₂ im Pulsoxymeter',
      'Normaler PaO₂, falsch normale SpO₂, erniedrigter O₂-Gehalt',
      'Normaler PaO₂, erniedrigte SpO₂, normaler O₂-Gehalt',
      'Erhöhter PaO₂, erhöhter O₂-Gehalt',
      'Normaler PaO₂, erniedrigte fraktionelle Sättigung, Rechtsverschiebung der Bindungskurve',
    ],
    answer: 1,
    explanation:
      'Der PaO₂ misst nur gelösten Sauerstoff und bleibt normal. Die Zweiwellenlängen-Pulsoxymetrie kann COHb nicht von O₂Hb unterscheiden und zeigt eine falsch normale Sättigung. Der tatsächliche O₂-Gehalt ist deutlich reduziert, und die Kurve verschiebt sich nach links, nicht nach rechts.',
  },
  {
    id: 'mtf-frc',
    type: 'mtf',
    stem: 'Zu funktioneller Residualkapazität (FRC) und Closing Capacity (CC):',
    items: [
      { text: 'Die FRC nimmt beim Wechsel von sitzender in liegende Position ab.', correct: true, explanation: 'Das Zwerchfell wird durch die Abdominalorgane nach kranial verlagert, die FRC sinkt um etwa 0,5 bis 1 l.' },
      { text: 'Die Closing Capacity steigt mit dem Alter.', correct: true, explanation: 'Durch nachlassende elastische Retraktion verschließen sich kleine Atemwege bei höheren Volumina. Im Liegen erreicht die CC die FRC etwa ab dem 45. Lebensjahr.' },
      { text: 'Die Closing Capacity hängt von der Körperposition ab.', correct: false, explanation: 'Im Gegensatz zur FRC ist die CC lagerungsunabhängig. Genau deshalb kehrt sich das Verhältnis beider Größen im Liegen um.' },
      { text: 'Eine Allgemeinanästhesie mit Relaxierung senkt die FRC um etwa 15 bis 20 Prozent.', correct: true, explanation: 'Verlust des Zwerchfelltonus und veränderte Thoraxmechanik führen zu Atelektasen in abhängigen Partien.' },
      { text: 'Bei einer FRC von 3 l unter einer FiO₂ von 1,0 stehen in Apnoe etwa 450 ml Sauerstoff zur Verfügung.', correct: false, explanation: 'Rund 3000 ml. Etwa 450 ml entsprechen dem Speicher unter Raumluft, der Unterschied ist der Sinn der Präoxygenierung.' },
    ],
  },
  {
    id: 'sba-do2',
    type: 'sba',
    stem: 'Ein Patient hat Hb 15 g/dl, SaO₂ 98 Prozent und ein Herzzeitvolumen von 5 l/min. Welche Aussage zum Sauerstoffangebot trifft zu?',
    options: [
      'Das DO₂ liegt bei etwa 250 ml/min',
      'Das DO₂ liegt bei etwa 1000 ml/min, die normale Extraktionsrate beträgt etwa 25 Prozent',
      'Der gelöste Anteil trägt etwa 10 Prozent zum arteriellen O₂-Gehalt bei',
      'Eine Halbierung des Hb halbiert die arteriovenöse Sauerstoffdifferenz',
      'Das DO₂ ist unabhängig vom Hämoglobinwert, solange die SaO₂ über 95 Prozent liegt',
    ],
    answer: 1,
    explanation:
      'CaO₂ beträgt etwa 20 ml/dl, DO₂ also 5 · 20 · 10 = 1000 ml/min. Bei einem VO₂ von etwa 250 ml/min ergibt sich eine Extraktion von 25 Prozent. Der gelöste Anteil macht nur etwa 1,5 Prozent aus. Bei halbiertem Hb steigt die Extraktion, die avDO₂ bleibt zunächst erhalten.',
  },
  {
    id: 'mtf-west-zonen',
    type: 'mtf',
    stem: 'Zu den West-Zonen der Lunge:',
    items: [
      {
        text: 'In Zone 1 übersteigt der Alveolardruck den pulmonalarteriellen Druck.',
        correct: true,
        explanation: 'PA > Pa > Pv. Die Kapillare wird zusammengedrückt, die Alveole wird ventiliert, aber nicht perfundiert, und wirkt als alveolärer Totraum.',
      },
      {
        text: 'Beim stehenden Gesunden macht Zone 1 etwa ein Drittel der Lunge aus.',
        correct: false,
        explanation: 'Beim Gesunden gibt es keine Zone 1. Bei rund 20 cmH₂O systolischem Pulmonalarteriendruck in Herzhöhe und etwa 15 cm Abstand zur Spitze bleibt dort genug Druck, um die Kapillare offen zu halten.',
      },
      {
        text: 'Hoher PEEP und Hypovolämie können Zone-1-Verhältnisse erzeugen.',
        correct: true,
        explanation: 'Beides verschiebt das Verhältnis zugunsten des Alveolardrucks, von der einen oder der anderen Seite. Folge ist eine Zunahme des alveolären Totraums.',
      },
      {
        text: 'Das Ventilations-Perfusions-Verhältnis ist an der Lungenbasis höher als an der Spitze.',
        correct: false,
        explanation: 'Umgekehrt. Beide Größen nehmen zur Basis hin zu, die Perfusion aber stärker; das V̇/Q̇-Verhältnis fällt von etwa 3 apikal auf etwa 0,6 basal, im Mittel 0,8.',
      },
      {
        text: 'Die Zonen sind anatomisch fest abgegrenzt.',
        correct: false,
        explanation: 'Sie sind physiologisch klar unterschieden, anatomisch aber unscharf: Sie wandern mit jedem Herzschlag und mit jedem Atemzug, und auch in Zone 1 fließt messbar Blut.',
      },
    ],
  },
  {
    id: 'mtf-totraum',
    type: 'mtf',
    stem: 'Zum Totraum:',
    items: [
      {
        text: 'Der anatomische Totraum beträgt beim Erwachsenen etwa 2 ml je kg Idealgewicht.',
        correct: true,
        explanation: 'Rund 150 ml beim 70 kg schweren Erwachsenen. Beim Säugling liegt er bezogen auf das Gewicht höher, bei etwa 3 ml je kg.',
      },
      {
        text: 'Die Intubation vergrößert den anatomischen Totraum.',
        correct: false,
        explanation: 'Sie verkleinert ihn, weil der obere Atemweg umgangen wird, um bis zur Hälfte. Vergrößert wird der Gerätetotraum durch Masken, Filter und Verlängerungen distal des Y-Stücks.',
      },
      {
        text: 'Bei gleichem Atemminutenvolumen ventilieren kleine Atemzüge alveolär schlechter.',
        correct: true,
        explanation: 'Die alveoläre Ventilation ist f · (V_T − V_D). 600 ml bei 10/min ergeben 4,5 l/min, 300 ml bei 20/min nur 3,0 l/min — bei identischem Minutenvolumen von 6 l.',
      },
      {
        text: 'In die Enghoff-Modifikation der Bohr-Gleichung geht der endexspiratorische CO₂-Wert ein.',
        correct: false,
        explanation: 'Sie ersetzt den alveolären durch den arteriellen PaCO₂; der Vergleichswert ist der gemischt-exspiratorische, nicht der endexspiratorische Partialdruck. Beide unterscheiden sich erheblich.',
      },
      {
        text: 'Eine Lungenembolie vergrößert den alveolären Totraum.',
        correct: true,
        explanation: 'Verschlossene Gefäße machen aus perfundierten Einheiten Totraum. Klinisch zeigt sich das als plötzlich wachsende Differenz zwischen PaCO₂ und endexspiratorischem CO₂.',
      },
    ],
  },
  {
    id: 'mtf-co2-transport',
    type: 'mtf',
    stem: 'Zum Transport des Kohlendioxids im Blut:',
    items: [
      {
        text: 'Der größte Teil des CO₂ liegt im Blut als Bikarbonat vor.',
        correct: true,
        explanation: 'Rund 90 % des Gesamtgehalts, arteriell wie venös. Carbamat und physikalisch gelöstes CO₂ machen zusammen etwa ein Zehntel aus.',
      },
      {
        text: 'Die Kohlensäureanhydrase befindet sich überwiegend im Plasma.',
        correct: false,
        explanation: 'Sie sitzt im Erythrozyten; deshalb läuft die Hydratation des CO₂ praktisch nur dort ab. Sie beschleunigt die Reaktion etwa 25 000-fach.',
      },
      {
        text: 'Beim Hamburger-Effekt wandert Chlorid in den Erythrozyten, während Bikarbonat ihn verlässt.',
        correct: true,
        explanation: 'Die Chloridverschiebung erhält die Elektroneutralität. Venöses Plasma enthält deshalb etwas weniger Chlorid als arterielles.',
      },
      {
        text: 'CO₂ bindet an das Häm-Eisen des Hämoglobins.',
        correct: false,
        explanation: 'Es bindet als Carbamat an die endständigen Aminogruppen der Globinketten. Das Häm-Eisen ist dem Sauerstoff vorbehalten.',
      },
      {
        text: 'Die CO₂-Bindungskurve verläuft im physiologischen Bereich steiler und gerader als die O₂-Kurve.',
        correct: true,
        explanation: 'Deshalb lässt sich eine CO₂-Störung durch Mehrventilation gut ausgleichen, eine Oxygenierungsstörung dagegen nicht: Gut ventilierte Areale sind bereits gesättigt.',
      },
    ],
  },
  {
    id: 'sba-etco2-differenz',
    type: 'sba',
    stem: 'Bei einer laparoskopischen Operation steigt die Differenz zwischen PaCO₂ und endexspiratorischem CO₂ innerhalb weniger Minuten von 0,5 auf 2,0 kPa, bei unverändertem Beatmungsmuster. Was ist die wahrscheinlichste Ursache?',
    options: [
      'Zunahme des anatomischen Totraums durch den Tubus',
      'Zunahme des alveolären Totraums bei gestörter Lungenperfusion',
      'Resorption von CO₂ aus dem Pneumoperitoneum',
      'Verschlechterung der Diffusionskapazität',
    ],
    answer: 1,
    explanation:
      'Die Differenz zwischen arteriellem und endexspiratorischem CO₂ ist das Bettseitenmaß des alveolären Totraums. Eine rasche Zunahme spricht für eine gestörte Lungenperfusion: Gasembolie, Lungenembolie, Hypovolämie oder Abfall des Herzzeitvolumens. Eine CO₂-Resorption aus dem Pneumoperitoneum hebt beide Werte gleichsinnig an und vergrößert die Differenz nicht; der anatomische Totraum ändert sich intraoperativ nicht plötzlich.',
  },
  {
    id: 'sba-alveolaere-ventilation',
    type: 'sba',
    stem: 'Ein Patient von 70 kg wird mit 350 ml bei 16/min beatmet, der Totraum beträgt 150 ml. Die Beatmung wird auf 500 ml bei 11/min umgestellt, das Minutenvolumen bleibt damit nahezu gleich. Welche Folge ist zu erwarten?',
    options: [
      'Der PaCO₂ bleibt unverändert, weil das Minutenvolumen gleich bleibt',
      'Der PaCO₂ fällt, weil die alveoläre Ventilation steigt',
      'Der PaCO₂ steigt, weil die Atemfrequenz sinkt',
      'Der PaCO₂ fällt, weil der Totraum durch den größeren Hub kleiner wird',
    ],
    answer: 1,
    explanation:
      'Die alveoläre Ventilation steigt von 16 · 200 = 3200 ml/min auf 11 · 350 = 3850 ml/min, also um ein Fünftel, und der PaCO₂ ist ihr umgekehrt proportional. Das Minutenvolumen allein sagt nichts über den Gasaustausch, weil der Totraum je Atemzug anfällt und bei kleinen Hüben einen größeren Anteil ausmacht. Der Totraum selbst ändert sich dabei nicht wesentlich.',
  },
  {
    id: 'mtf-atemmechanik',
    type: 'mtf',
    stem: 'Compliance und Resistance:',
    items: [
      { text: 'Die Compliance des Gesamtsystems ist kleiner als die von Lunge und Thorax einzeln.', correct: true, explanation: 'Beide sind in Reihe geschaltet, die Kehrwerte addieren sich: aus 200 und 200 werden 100 ml/mbar.' },
      { text: 'Die statische Compliance wird am Spitzendruck gemessen.', correct: false, explanation: 'Sie wird am Plateaudruck nach inspiratorischer Pause gemessen; der Spitzendruck enthält den resistiven Anteil.' },
      { text: 'Der größte Anteil des Atemwegswiderstands liegt in den kleinen Bronchiolen.', correct: false, explanation: 'Wegen der enormen Summe paralleler Querschnitte liegt er in den mittelgroßen Bronchien.' },
      { text: 'Die Zeitkonstante ist das Produkt aus Resistance und Compliance.', correct: true, explanation: 'Nach einer Zeitkonstante sind 63 %, nach drei 95 %, nach vier 98 % des Volumenausgleichs erfolgt.' },
      { text: 'Beim Emphysem ist die Compliance vermindert.', correct: false, explanation: 'Sie ist erhöht, weil elastische Fasern verloren gehen; vermindert ist sie bei ARDS, Ödem und Fibrose.' },
    ],
  },
  {
    id: 'sba-surfactant',
    type: 'sba',
    stem: 'Warum entleeren sich kleine Alveolen nicht in große?',
    options: [
      'Surfactant wirkt flächenabhängig und senkt die Oberflächenspannung in der kleinen Alveole stärker.',
      'Der Druck ist nach Laplace in der großen Alveole höher.',
      'Die kleinen Alveolen sind durch Knorpelspangen stabilisiert.',
      'Surfactant erhöht die Oberflächenspannung gleichmäßig in allen Alveolen.',
      'Die Alveolen sind untereinander nicht verbunden.',
    ],
    answer: 0,
    explanation: 'Nach P = 2 γ / r erzeugt die kleine Alveole bei gleicher Oberflächenspannung den höheren Druck. Weil die Surfactantmoleküle in der zusammengedrückten Alveole dichter liegen, sinkt dort die Spannung stärker, und benachbarte Alveolen bleiben stabil.',
  },
  {
    id: 'mtf-atemregulation',
    type: 'mtf',
    stem: 'Atemregulation:',
    items: [
      { text: 'Die zentralen Chemorezeptoren messen den pH der Hirnflüssigkeit.', correct: true, explanation: 'CO₂ passiert die Blut-Hirn-Schranke frei, H⁺ und HCO₃⁻ kaum; sie tragen etwa 80 % der CO₂-Antwort.' },
      { text: 'Der hypoxische Antrieb setzt schon bei einem PaO₂ von 12 kPa ein.', correct: false, explanation: 'Deutlich erst unterhalb von etwa 8 kPa, dann aber steil.' },
      { text: 'Inhalationsanästhetika hemmen die peripheren Chemorezeptoren bereits bei 0,1 MAC.', correct: true, explanation: 'Ein wesentliches Argument für die Überwachung im Aufwachraum.' },
      { text: 'Opioide flachen die CO₂-Antwortkurve ab, ohne sie zu verschieben.', correct: false, explanation: 'Sie verschieben sie nach rechts; Inhalationsanästhetika und Propofol flachen sie ab.' },
      { text: 'Nach Hyperventilation unter Narkose entsteht eine Apnoe.', correct: true, explanation: 'Der PaCO₂ fällt unter die unter Narkose erhöhte Apnoeschwelle.' },
    ],
  },
  {
    id: 'sba-atemarbeit',
    type: 'sba',
    stem: 'Warum atmet der Patient mit Lungenfibrose schnell und flach, der mit COPD langsam und tief?',
    options: [
      'Beide minimieren die Atemarbeit: Bei niedriger Compliance überwiegt der elastische, bei hoher Resistance der resistive Anteil.',
      'Die Fibrose erhöht die Resistance, die COPD senkt sie.',
      'Das Atemmuster folgt der Sauerstoffsättigung, nicht der Mechanik.',
      'Beide Muster sind pathologisch und bringen keinen Vorteil.',
      'Die elastische Atemarbeit steigt mit der Atemfrequenz.',
    ],
    answer: 0,
    explanation: 'Bei konstanter alveolärer Ventilation fällt die elastische Arbeit mit steigender Frequenz, weil das Atemzugvolumen kleiner wird, und die resistive steigt. Eine steife Lunge verschiebt das Minimum zu höheren, eine Obstruktion zu niedrigeren Frequenzen.',
  },
]

export default questions
