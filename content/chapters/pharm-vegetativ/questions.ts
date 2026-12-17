import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'vegetativ-mtf-1',
    type: 'mtf',
    stem: 'Zum Aufbau von Sympathikus und Parasympathikus:',
    items: [
      {
        text: 'Der Sympathikus entspringt den thorakolumbalen Segmenten T1 bis L2.',
        correct: true,
        explanation: 'Die präganglionären sympathischen Neurone liegen in den Seitenhörnern des thorakolumbalen Rückenmarks.',
      },
      {
        text: 'Alle präganglionären Fasern beider Systeme setzen Acetylcholin frei.',
        correct: true,
        explanation: 'Präganglionär ist die Übertragung einheitlich cholinerg an neuronalen nikotinischen Rezeptoren.',
      },
      {
        text: 'Die postganglionären parasympathischen Fasern übertragen adrenerg.',
        correct: false,
        explanation: 'Der Parasympathikus überträgt postganglionär mit Acetylcholin muskarinisch; adrenerg ist nur der Sympathikus.',
      },
      {
        text: 'Die Schweißdrüsen werden sympathisch, aber cholinerg innerviert.',
        correct: true,
        explanation: 'Sie sind die klassische Ausnahme vom adrenergen postganglionären Prinzip des Sympathikus.',
      },
      {
        text: 'Die sympathischen Ganglien liegen überwiegend organnah.',
        correct: false,
        explanation: 'Sympathische Ganglien liegen grenzstrangnah; organnah liegen die parasympathischen Ganglien.',
      },
    ],
  },
  {
    id: 'vegetativ-mtf-2',
    type: 'mtf',
    stem: 'Zu den Organwirkungen des vegetativen Nervensystems:',
    items: [
      {
        text: 'Die vagale Frequenzsenkung am Herzen wird über M₂-Rezeptoren vermittelt.',
        correct: true,
        explanation: 'M₂ am Sinus- und AV-Knoten koppelt an Gi und senkt Frequenz und Überleitung.',
      },
      {
        text: 'Die bronchiale Dilatation wird über β₂-Rezeptoren vermittelt.',
        correct: true,
        explanation: 'β₂-Stimulation erweitert die Bronchien; M₃-Aktivierung wirkt umgekehrt konstriktierend.',
      },
      {
        text: 'Die Gefäße tragen eine ausgeprägte parasympathische Innervation.',
        correct: false,
        explanation: 'Die Gefäße werden fast ausschließlich sympathisch innerviert; eine parasympathische Gefäßinnervation fehlt weitgehend.',
      },
      {
        text: 'Die Mydriasis wird sympathisch über α₁-Rezeptoren ausgelöst.',
        correct: true,
        explanation: 'α₁-Stimulation am M. dilatator pupillae erweitert die Pupille, M₃-Stimulation verengt sie.',
      },
      {
        text: 'Der Sympathikus steigert die gastrointestinale Motilität.',
        correct: false,
        explanation: 'Der Sympathikus hemmt die Motilität; der Parasympathikus steigert Motilität und Sekretion.',
      },
    ],
  },
  {
    id: 'vegetativ-mtf-3',
    type: 'mtf',
    stem: 'Zur cholinergen Übertragung und zu den cholinergen Rezeptoren:',
    items: [
      {
        text: 'Die Acetylcholinesterase spaltet Acetylcholin innerhalb von Millisekunden.',
        correct: true,
        explanation: 'Der extrem schnelle Abbau begrenzt das cholinerge Signal zeitlich präzise.',
      },
      {
        text: 'Nikotinische Rezeptoren sind ligandengesteuerte Ionenkanäle.',
        correct: true,
        explanation: 'Sie öffnen nach Transmitterbindung sofort und vermitteln eine schnelle Depolarisation.',
      },
      {
        text: 'Muskarinische Rezeptoren sind sämtlich an Gq gekoppelt.',
        correct: false,
        explanation: 'M₁, M₃ und M₅ koppeln an Gq, M₂ und M₄ dagegen an Gi.',
      },
      {
        text: 'Die Rückaufnahme von Cholin ist geschwindigkeitsbestimmend für die Neusynthese.',
        correct: true,
        explanation: 'Das präsynaptisch rückaufgenommene Cholin limitiert die Nachbildung von Acetylcholin.',
      },
      {
        text: 'Der neuronale nikotinische Rezeptor Nn sitzt an der motorischen Endplatte.',
        correct: false,
        explanation: 'An der Endplatte sitzt der muskuläre Nm; Nn findet sich in Ganglien und Nebennierenmark.',
      },
    ],
  },
  {
    id: 'vegetativ-mtf-4',
    type: 'mtf',
    stem: 'Zu den adrenergen Rezeptoren:',
    items: [
      {
        text: 'α₁-Rezeptoren koppeln an Gq und vermitteln Vasokonstriktion.',
        correct: true,
        explanation: 'Über Phospholipase C steigt das intrazelluläre Kalzium, die glatte Gefäßmuskulatur kontrahiert.',
      },
      {
        text: 'α₂-Rezeptoren hemmen präsynaptisch die Noradrenalinfreisetzung.',
        correct: true,
        explanation: 'Diese Autohemmung über Gi nutzt auch die zentrale Sympatholyse durch Clonidin und Dexmedetomidin.',
      },
      {
        text: 'β₁-Rezeptoren senken über Gi die Herzfrequenz.',
        correct: false,
        explanation: 'β₁ koppelt an Gs und steigert über cAMP Inotropie und Chronotropie.',
      },
      {
        text: 'β₂-Rezeptoren erweitern Bronchien und Skelettmuskelgefäße.',
        correct: true,
        explanation: 'β₂-Stimulation wirkt broncho- und vasodilatierend über Gs.',
      },
      {
        text: 'Die adrenerge Übertragung wird überwiegend enzymatisch durch die Acetylcholinesterase beendet.',
        correct: false,
        explanation: 'Sie endet vor allem durch präsynaptische Wiederaufnahme; MAO und COMT bauen langsamer ab. Die Acetylcholinesterase wirkt cholinerg.',
      },
    ],
  },
  {
    id: 'vegetativ-mtf-5',
    type: 'mtf',
    stem: 'Zu den Anticholinergika:',
    items: [
      {
        text: 'Glycopyrronium ist ein quartäres Ammonium und nicht ZNS-gängig.',
        correct: true,
        explanation: 'Die Ladung verhindert den Übertritt über die Blut-Hirn-Schranke; ein zentrales anticholinerges Syndrom tritt nicht auf.',
      },
      {
        text: 'Atropin ist das Mittel der Wahl bei bedrohlicher Bradykardie.',
        correct: true,
        explanation: 'Es wirkt am stärksten frequenzsteigernd durch Blockade der vagalen M₂-Rezeptoren.',
      },
      {
        text: 'Scopolamin wirkt nur schwach antisekretorisch.',
        correct: false,
        explanation: 'Scopolamin ist stark antisekretorisch und sedierend, erhöht aber das Delirrisiko.',
      },
      {
        text: 'Das zentrale anticholinerge Syndrom wird mit Physostigmin behandelt.',
        correct: true,
        explanation: 'Das tertiäre, ZNS-gängige Physostigmin hebt die zentrale Rezeptorblockade auf.',
      },
      {
        text: 'Anticholinergika lösen typischerweise eine Miosis aus.',
        correct: false,
        explanation: 'Die muskarinische Blockade führt zur Mydriasis; eine Miosis entsteht durch Cholinergika.',
      },
    ],
  },
  {
    id: 'vegetativ-mtf-6',
    type: 'mtf',
    stem: 'Zu Cholinesterasehemmern und autonomen Reflexen:',
    items: [
      {
        text: 'Neostigmin wird zur Antagonisierung nicht-depolarisierender Relaxanzien eingesetzt.',
        correct: true,
        explanation: 'Es erhöht die Acetylcholinkonzentration an der Endplatte und verdrängt das Relaxans kompetitiv.',
      },
      {
        text: 'Neostigmin wird mit einem Anticholinergikum kombiniert, um die Bradykardie abzufangen.',
        correct: true,
        explanation: 'Die muskarinergen Begleitwirkungen wie Bradykardie und Hypersalivation erfordern meist Glycopyrronium.',
      },
      {
        text: 'Die cholinerge Krise entsteht durch eine Unterdosierung von Cholinesterasehemmern.',
        correct: false,
        explanation: 'Die cholinerge Krise entsteht durch Überdosierung; die Unterdosierung führt zur myasthenischen Krise.',
      },
      {
        text: 'Der okulokardiale Reflex verläuft über einen trigeminalen afferenten und einen vagalen efferenten Schenkel.',
        correct: true,
        explanation: 'Zug an den Augenmuskeln löst über diese trigeminovagale Bahn eine Bradykardie aus.',
      },
      {
        text: 'Erste Maßnahme beim okulokardialen Reflex ist die sofortige Atropingabe.',
        correct: false,
        explanation: 'Zuerst wird der auslösende Reiz beendet; erst bei Persistenz folgt Atropin.',
      },
    ],
  },
  {
    id: 'vegetativ-sba-1',
    type: 'sba',
    stem: 'Welche Aussage zur postganglionären Übertragung trifft zu?',
    options: [
      'Der Sympathikus überträgt postganglionär ausnahmslos adrenerg.',
      'Der Parasympathikus überträgt postganglionär muskarinisch cholinerg.',
      'Beide Systeme übertragen postganglionär nikotinisch.',
      'Das Nebennierenmark besitzt ein eigenes postganglionäres Neuron.',
      'Die Schweißdrüsen werden postganglionär adrenerg innerviert.',
    ],
    answer: 1,
    explanation:
      'Der Parasympathikus überträgt postganglionär mit Acetylcholin an muskarinischen Rezeptoren. Der Sympathikus ist überwiegend, aber nicht ausnahmslos adrenerg: Die Schweißdrüsen sind cholinerg, und das Nebennierenmark schüttet ohne eigenes postganglionäres Neuron direkt Katecholamine aus.',
  },
  {
    id: 'vegetativ-sba-2',
    type: 'sba',
    stem: 'Ein Patient entwickelt nach der Antagonisierung eines Muskelrelaxans eine ausgeprägte Bradykardie und Hypersalivation. Welche Erklärung ist am wahrscheinlichsten?',
    options: [
      'α₂-vermittelte zentrale Sympatholyse durch das Relaxans',
      'Muskarinerge Wirkung des Neostigmins ohne ausreichenden anticholinergen Schutz',
      'β₁-Blockade durch das kombinierte Anticholinergikum',
      'Nikotinische Überstimulation der motorischen Endplatte',
      'Paradoxe zentrale Vaguswirkung einer niedrigen Atropindosis',
    ],
    answer: 1,
    explanation:
      'Neostigmin erhöht die Acetylcholinkonzentration an allen cholinergen Synapsen und löst muskarinisch Bradykardie, Hypersalivation und Bronchokonstriktion aus. Deshalb wird es mit einem Anticholinergikum, meist Glycopyrronium, kombiniert; ist dieses unzureichend dosiert, treten die muskarinergen Nebenwirkungen hervor.',
  },
  {
    id: 'vegetativ-sba-3',
    type: 'sba',
    stem: 'Welche Aussage zur dosisabhängigen Atropinwirkung auf die Herzfrequenz trifft zu?',
    options: [
      'Atropin steigert die Frequenz von jeder Dosis an streng linear.',
      'Sehr niedrige Dosen können paradox eine Bradykardie auslösen.',
      'Oberhalb 0,5 mg sinkt die Frequenz wieder auf den Ausgangswert.',
      'Atropin wirkt ausschließlich über β₁-Rezeptoren am Sinusknoten.',
      'Die Frequenzsteigerung beruht auf einer direkten Vagusstimulation.',
    ],
    answer: 1,
    explanation:
      'Die Atropinwirkung ist biphasisch: Dosen unter etwa 0,5 mg können über eine zentrale Wirkung paradox die Frequenz senken, höhere Dosen blockieren die muskarinergen M₂-Rezeptoren am Sinusknoten und heben die Frequenz bis zu einem Plateau. Daher wird Atropin bei bedrohlicher Bradykardie ausreichend hoch dosiert.',
  },
  {
    id: 'vegetativ-mtf-7',
    type: 'mtf',
    stem: 'Zu den α₂-Agonisten:',
    items: [
      { text: 'Die Sedierung wird überwiegend über α₂A-Rezeptoren im Locus caeruleus vermittelt.', correct: true, explanation: 'Dort entsteht auch die Sympathikolyse; im Rückenmark zusätzlich eine analgetische Wirkung.' },
      { text: 'Ein rascher Bolus kann vorübergehend den Blutdruck steigern.', correct: true, explanation: 'Über α₂B-Rezeptoren an der peripheren Gefäßmuskulatur; danach überwiegt die zentrale Sympathikolyse.' },
      { text: 'Dexmedetomidin ist weniger selektiv für α₂ als Clonidin.', correct: false, explanation: 'Dexmedetomidin ist mit 1620:1 deutlich selektiver als Clonidin mit etwa 220:1 und praktisch ohne α₁-Wirkung.' },
      { text: 'Clonidin kumuliert bei Niereninsuffizienz.', correct: true, explanation: 'Etwa die Hälfte wird unverändert renal ausgeschieden; die Halbwertszeit steigt von 9–20 h auf bis zu 40 h.' },
      { text: 'Unter α₂-Agonisten ist die Atemfrequenz typischerweise stark vermindert.', correct: false, explanation: 'Die Sedierung geht mit weitgehend erhaltener Spontanatmung und guter Erweckbarkeit einher.' },
    ],
  },
  {
    id: 'vegetativ-mtf-8',
    type: 'mtf',
    stem: 'Zur gestörten autonomen Regulation:',
    items: [
      { text: 'Der früheste Befund der diabetischen autonomen Neuropathie ist der Verlust der Herzfrequenzvariabilität.', correct: true, explanation: 'Später folgen Ruhetachykardie, Orthostase, Gastroparese und stumme Ischämie.' },
      { text: 'Die sympathische Blockade einer Spinalanästhesie reicht meist zwei bis sechs Segmente höher als die sensible.', correct: true, explanation: 'Deshalb kann der Kreislauf stärker betroffen sein, als die sensible Ausbreitung vermuten lässt.' },
      { text: 'Eine autonome Dysreflexie tritt typischerweise in den ersten Tagen nach einer Querschnittlähmung auf.', correct: false, explanation: 'In der Akutphase herrscht der spinale Schock; die Dysreflexie entwickelt sich erst nach etwa drei Wochen.' },
      { text: 'Bei autonomer Dysreflexie findet sich oberhalb der Läsion eine reflektorische Bradykardie.', correct: true, explanation: 'Der intakte Baroreflex antwortet auf die Blutdruckkrise, kann sie aber unterhalb der Läsion nicht unterbrechen.' },
      { text: 'Eine Allgemeinanästhesie ist bei Patienten mit kompletter Läsion entbehrlich, da sie keine Schmerzen empfinden.', correct: false, explanation: 'Gerade die ausreichend tiefe Anästhesie verhindert die afferenten Reize und damit die Dysreflexie.' },
    ],
  },
  {
    id: 'vegetativ-mtf-9',
    type: 'mtf',
    stem: 'Zur cholinergen Übertragung und ihrer Beeinflussung:',
    items: [
      { text: 'Schweißdrüsen werden sympathisch, aber cholinerg innerviert.', correct: true, explanation: 'Über muskarinische Rezeptoren; deshalb hemmen Anticholinergika das Schwitzen.' },
      { text: 'Das Nebennierenmark wird von präganglionären, cholinergen Fasern angesteuert.', correct: true, explanation: 'Es entspricht einem postganglionären Neuron ohne Axon und setzt etwa 80 % Adrenalin frei.' },
      { text: 'Neostigmin kann eine tiefe neuromuskuläre Blockade ohne Train-of-four-Antwort zuverlässig aufheben.', correct: false, explanation: 'Wegen des Ceiling-Effekts sind mindestens zwei bis drei Antworten nötig; sonst ist Sugammadex erforderlich.' },
      { text: 'Sugammadex hebt auch die Wirkung von Cisatracurium auf.', correct: false, explanation: 'Es wirkt nur auf Aminosteroide wie Rocuronium und Vecuronium.' },
      { text: 'Glycopyrronium löst kein zentrales anticholinerges Syndrom aus.', correct: true, explanation: 'Als quartäres Ammonium überwindet es die Blut-Hirn-Schranke nicht.' },
    ],
  },
  {
    id: 'vegetativ-sba-4',
    type: 'sba',
    stem: 'Warum wird Dexmedetomidin in der Regel ohne Ladedosis infundiert?',
    options: [
      'Weil sonst eine Atemdepression droht',
      'Weil ein rascher Bolus über α₂B-Rezeptoren der Gefäße zunächst eine Hypertonie und eine Bradykardie auslöst',
      'Weil die Substanz sonst kumuliert',
      'Weil die Wirkung erst nach Stunden einsetzt',
      'Weil die Leberclearance überschritten wird',
    ],
    answer: 1,
    explanation:
      'Ein schneller Bolus erreicht zuerst die peripheren α₂B-Rezeptoren mit Vasokonstriktion und reflektorischer Bradykardie, bevor die zentrale Sympathikolyse über α₂A einsetzt. Eine langsame Infusion vermeidet diese Phase.',
  },
  {
    id: 'vegetativ-sba-5',
    type: 'sba',
    stem: 'Bei einem Patienten mit Querschnittlähmung auf Höhe Th4 steigt während einer Zystoskopie in Sedierung der Blutdruck auf 220/120 mmHg, die Herzfrequenz fällt auf 48/min. Was ist die wichtigste Sofortmaßnahme?',
    options: [
      'Atropin 0,5 mg i.v.',
      'Den auslösenden Reiz beenden, Oberkörper hochlagern und die Anästhesie vertiefen',
      'Betablocker i.v.',
      'Volumengabe',
      'Trendelenburg-Lagerung',
    ],
    answer: 1,
    explanation:
      'Das Bild entspricht einer autonomen Dysreflexie. Entscheidend sind das Beenden des Reizes, die Hochlagerung des Oberkörpers und eine ausreichend tiefe Anästhesie; zusätzlich werden kurz wirksame Vasodilatatoren gegeben. Die Bradykardie ist reflektorisch und bedarf keiner eigenen Therapie.',
  },
  {
    id: 'vegetativ-sba-6',
    type: 'sba',
    stem: 'Welcher Befund spricht am ehesten für eine diabetische autonome Neuropathie?',
    options: [
      'Belastungsangina',
      'Fehlende Herzfrequenzvariabilität bei tiefer Atmung',
      'Verlängerte QT-Zeit',
      'Linksschenkelblock',
      'Erhöhtes NT-proBNP',
    ],
    answer: 1,
    explanation:
      'Der Verlust der respiratorischen Sinusarrhythmie ist der früheste und spezifischste Befund. Er sagt perioperative Hypotonien und kardiale Ereignisse voraus; Angina fehlt bei diesen Patienten oft gerade (stumme Ischämie).',
  },
]

export default questions
