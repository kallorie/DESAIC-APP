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
]

export default questions
