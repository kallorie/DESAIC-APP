import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-ruhepotenzial',
    type: 'mtf',
    stem: 'Zum Ruhemembranpotenzial der Nervenzelle:',
    items: [
      {
        text: 'Es liegt nahe am Gleichgewichtspotenzial für Kalium.',
        correct: true,
        explanation: 'In Ruhe ist die Kaliumpermeabilität weit höher als die für Natrium, deshalb liegt das Potenzial bei −70 bis −80 mV.',
      },
      {
        text: 'Die Natrium-Kalium-ATPase transportiert drei Kalium nach innen und zwei Natrium nach außen.',
        correct: false,
        explanation: 'Umgekehrt: drei Natrium nach außen, zwei Kalium nach innen. Dadurch ist die Pumpe elektrogen.',
      },
      {
        text: 'Eine Hyperkaliämie hebt das Membranpotenzial an und nähert es der Schwelle.',
        correct: true,
        explanation: 'Das Kaliumgleichgewichtspotenzial steigt, die Zelle ist teildepolarisiert; anschließend nimmt die Erregbarkeit durch Inaktivierung der Natriumkanäle ab.',
      },
      {
        text: 'Das Gleichgewichtspotenzial für Natrium beträgt etwa −60 mV.',
        correct: false,
        explanation: 'Es liegt bei etwa +60 mV, weil Natrium außen deutlich höher konzentriert ist.',
      },
      {
        text: 'Nach der Nernst-Gleichung entspricht eine Verzehnfachung des Konzentrationsverhältnisses bei einwertigen Ionen etwa 61 mV.',
        correct: true,
        explanation: 'Bei 37 °C ergibt sich der Faktor 61 mV je Zehnerpotenz, geteilt durch die Ladungszahl.',
      },
    ],
  },
  {
    id: 'mtf-aktionspotenzial',
    type: 'mtf',
    stem: 'Zum Aktionspotenzial:',
    items: [
      {
        text: 'Die Amplitude nimmt mit der Reizstärke zu.',
        correct: false,
        explanation: 'Es gilt das Alles-oder-nichts-Gesetz; die Reizstärke wird über die Frequenz kodiert.',
      },
      {
        text: 'Die Repolarisation beruht auf der Inaktivierung der Natriumkanäle und dem verzögerten Kaliumausstrom.',
        correct: true,
        explanation: 'Beide Vorgänge laufen zeitversetzt ab und erklären auch die Nachhyperpolarisation.',
      },
      {
        text: 'Während der absoluten Refraktärzeit lässt sich mit ausreichend starkem Reiz eine Erregung auslösen.',
        correct: false,
        explanation: 'Die Natriumkanäle sind inaktiviert; erst nach Repolarisation sind sie wieder aktivierbar. Das gilt nur für die relative Refraktärzeit.',
      },
      {
        text: 'Lokalanästhetika binden bevorzugt am offenen und inaktivierten Natriumkanal von der Innenseite.',
        correct: true,
        explanation: 'Daraus folgt der gebrauchsabhängige Block: häufig erregte Fasern werden stärker blockiert.',
      },
      {
        text: 'Die Natrium-Kalium-ATPase muss nach jedem Aktionspotenzial die Ionenverteilung vollständig wiederherstellen.',
        correct: false,
        explanation: 'Pro Aktionspotenzial bewegt sich nur ein winziger Bruchteil der Ionen; die Faser leitet auch bei gehemmter Pumpe noch tausende Potenziale.',
      },
    ],
  },
  {
    id: 'mtf-endplatte',
    type: 'mtf',
    stem: 'Zur neuromuskulären Übertragung:',
    items: [
      {
        text: 'Der Calciumeinstrom in die Nervenendigung löst die Freisetzung der Vesikel aus.',
        correct: true,
        explanation: 'Spannungsabhängige Calciumkanäle vom P/Q-Typ; ihre Blockade erklärt das Lambert-Eaton-Syndrom.',
      },
      {
        text: 'Der nikotinerge Rezeptor öffnet bereits, wenn eine α-Untereinheit besetzt ist.',
        correct: false,
        explanation: 'Beide α-Untereinheiten müssen besetzt sein; deshalb genügt die Blockade einer Bindungsstelle zur Hemmung.',
      },
      {
        text: 'Die Sicherheitsreserve der Endplatte beträgt etwa 75 Prozent der Rezeptoren.',
        correct: true,
        explanation: 'Erst darüber hinaus fällt die Einzelzuckung ab; umgekehrt kann bei normaler Einzelzuckung noch eine erhebliche Blockade bestehen.',
      },
      {
        text: 'Acetylcholin wird im synaptischen Spalt von der Plasmacholinesterase gespalten.',
        correct: false,
        explanation: 'Im Spalt wirkt die Acetylcholinesterase; die Plasmacholinesterase spaltet Succinylcholin und Mivacurium im Plasma.',
      },
      {
        text: 'Extrajunktionale Rezeptoren tragen eine γ- statt einer ε-Untereinheit und werden nach Denervierung hochreguliert.',
        correct: true,
        explanation: 'Sie erklären die Hyperkaliämie nach Succinylcholin und die Resistenz gegen nichtdepolarisierende Relaxanzien.',
      },
    ],
  },
  {
    id: 'mtf-blockade',
    type: 'mtf',
    stem: 'Zur Unterscheidung depolarisierender und nichtdepolarisierender Blockade:',
    items: [
      {
        text: 'Ein Fade im Train-of-four spricht für eine nichtdepolarisierende Blockade.',
        correct: true,
        explanation: 'Der Fade entsteht durch Blockade präsynaptischer Rezeptoren und fehlt im Phase-I-Block.',
      },
      {
        text: 'Neostigmin vertieft einen Phase-I-Block.',
        correct: true,
        explanation: 'Mehr Acetylcholin verstärkt die Dauerdepolarisation; antagonisiert wird nur die nichtdepolarisierende Blockade.',
      },
      {
        text: 'Faszikulationen sind typisch für die nichtdepolarisierende Blockade.',
        correct: false,
        explanation: 'Sie entstehen durch die initiale Erregung aller Endplatten durch Succinylcholin.',
      },
      {
        text: 'Succinylcholin lässt das Serumkalium um etwa 0,5 mmol/l ansteigen.',
        correct: true,
        explanation: 'Bei hochregulierten extrajunktionalen Rezeptoren, etwa nach Verbrennung oder Denervierung, fällt der Anstieg weit höher aus.',
      },
      {
        text: 'Eine posttetanische Potenzierung findet sich beim Phase-I-Block.',
        correct: false,
        explanation: 'Sie ist Ausdruck einer präsynaptischen Komponente und tritt nur bei nichtdepolarisierender Blockade und beim Phase-II-Block auf.',
      },
    ],
  },
  {
    id: 'sba-tof',
    type: 'sba',
    stem: 'Am Ende einer Operation zeigt der quantitative Train-of-four vier Antworten und eine Ratio von 0,6. Der Patient öffnet die Augen und hebt den Kopf. Welches Vorgehen ist am ehesten richtig?',
    options: [
      'Extubation, da vier Antworten vorliegen und die klinischen Zeichen ausreichen',
      'Antagonisierung und Extubation erst bei einer gemessenen Ratio von mindestens 0,9',
      'Sofortige Gabe von Succinylcholin zur Prüfung der Erholung',
      'Abwarten ohne Monitoring, da die Erholung klinisch beurteilbar ist',
    ],
    answer: 1,
    explanation:
      'Eine Ratio unter 0,9 bedeutet eine Restblockade mit beeinträchtigten Schluckreflexen und abgeschwächter hypoxischer Atemantwort. Klinische Zeichen wie Kopfheben schließen sie nicht aus; entscheidend ist der gemessene Wert.',
  },
  {
    id: 'sba-fasertypen',
    type: 'sba',
    stem: 'Welche Fasern werden bei einer Spinalanästhesie am frühesten blockiert?',
    options: [
      'Aα-Fasern, da sie den größten Durchmesser haben',
      'Marklose C-Fasern, da sie den kleinsten Durchmesser haben',
      'Präganglionär sympathische B-Fasern, da sie dünn und nur schwach myelinisiert sind',
      'Aβ-Fasern, da sie die Berührungsempfindung vermitteln',
    ],
    answer: 2,
    explanation:
      'Entscheidend ist das Zusammenspiel aus Durchmesser und Myelinisierung. Dünne, schwach myelinisierte B-Fasern werden zuerst blockiert, weshalb die Sympathikolyse der sensiblen Blockade um zwei bis sechs Segmente vorausgeht. Die dickeren Aα-Fasern folgen zuletzt.',
  },
  {
    id: 'sba-succinylcholin',
    type: 'sba',
    stem: 'Bei welcher Konstellation ist Succinylcholin am ehesten kontraindiziert?',
    options: [
      'Nüchterner Patient mit erhöhtem Aspirationsrisiko',
      'Patient mit Querschnittlähmung seit drei Wochen',
      'Patient mit bekannter Myasthenia gravis',
      'Patient mit atypischer Plasmacholinesterase in der Familienanamnese',
    ],
    answer: 1,
    explanation:
      'Nach Denervierung werden ab etwa 24 bis 48 Stunden extrajunktionale Rezeptoren hochreguliert; Succinylcholin kann dann eine lebensbedrohliche Hyperkaliämie auslösen. Bei Myasthenie besteht eher eine relative Resistenz, bei atypischer Cholinesterase lediglich eine verlängerte Wirkung, und das Aspirationsrisiko ist gerade eine Indikation.',
  },
]

export default questions
