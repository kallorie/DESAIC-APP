import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-anatomie',
    type: 'mtf',
    stem: 'Zur Anatomie des Spinalkanals beim Erwachsenen:',
    items: [
      {
        text: 'Das Rückenmark endet meist in Höhe L1/2.',
        correct: true,
        explanation: 'In etwa 90 % der Fälle liegt der Conus medullaris bei L1 oder L2; bei etwa 3 % reicht er bis L2/3.',
      },
      {
        text: 'Der Duralsack endet in Höhe L5.',
        correct: false,
        explanation: 'Er reicht beim Erwachsenen bis S1–S2, beim Kind bis S3.',
      },
      {
        text: 'Das Lig. flavum begrenzt den Periduralraum nach dorsal.',
        correct: true,
        explanation: 'Ventral grenzt die Dura mater, dorsal das Lig. flavum, dessen Widerstand bei der Loss-of-Resistance-Technik genutzt wird.',
      },
      {
        text: 'Die Verbindungslinie der Beckenkämme schneidet die Wirbelsäule meist bei L4 oder L4/5.',
        correct: true,
        explanation: 'Die Tuffier-Linie ist die wichtigste Landmarke; die Palpation führt dennoch häufig zu einer höheren Punktion als beabsichtigt.',
      },
      {
        text: 'Der Periduralraum ist zervikal am weitesten.',
        correct: false,
        explanation: 'Er ist lumbal mit etwa 5 mm am weitesten, mittthorakal 2,5–3 mm und zervikal 1–1,5 mm.',
      },
    ],
  },
  {
    id: 'sba-hoehe-sectio',
    type: 'sba',
    stem: 'Welche obere sensible Blockadegrenze ist für eine Sectio caesarea in Spinalanästhesie erforderlich?',
    options: ['L1', 'Th10', 'Th8', 'Th4', 'C8'],
    answer: 3,
    explanation:
      'Die peritoneale und uterine Afferenz stammt aus höheren Segmenten als die Haut über dem Pfannenstielschnitt. Für eine schmerzfreie Sectio einschließlich Peritonealzug wird Th4 benötigt; Th10 reicht für TUR oder Hüfte, nicht für die Sectio.',
  },
  {
    id: 'mtf-physiologie',
    type: 'mtf',
    stem: 'Zur Physiologie der Spinalanästhesie:',
    items: [
      {
        text: 'Die Sympathikusblockade reicht etwa 2–4 Segmente über die sensible Grenze.',
        correct: true,
        explanation: 'Dünne präganglionäre B-Fasern werden von geringeren Konzentrationen blockiert als sensible Fasern.',
      },
      {
        text: 'Die Hypotonie beruht vor allem auf einem starken Abfall des arteriellen Widerstands.',
        correct: false,
        explanation: 'Im Vordergrund steht das venöse Pooling mit verminderter Vorlast; der systemische Widerstand fällt beim Gesunden nur um etwa 15–18 %.',
      },
      {
        text: 'Eine Blockade der Segmente Th1–Th4 kann eine Bradykardie verursachen.',
        correct: true,
        explanation: 'Dort verlaufen die kardioakzeleratorischen Fasern (Nn. accelerantes).',
      },
      {
        text: 'Bei einer Blockade bis Th6 ist die Spontanatmung typischerweise stark eingeschränkt.',
        correct: false,
        explanation: 'Das Zwerchfell (C3–C5) bleibt intakt; Atemzugvolumen und Frequenz sind kaum verändert, nur Husten und exspiratorische Reserve sind vermindert.',
      },
      {
        text: 'Die Sympathikolyse bildet sich als erste Blockadequalität zurück.',
        correct: false,
        explanation: 'Sie setzt zuerst ein und bildet sich zuletzt zurück; deshalb kann nach Rückkehr der Motorik noch eine orthostatische Hypotonie auftreten.',
      },
    ],
  },
  {
    id: 'sba-asystolie',
    type: 'sba',
    stem:
      'Ein 34-jähriger ASA-I-Patient mit einer Ausgangsfrequenz von 52/min erhält eine Spinalanästhesie bis Th6. Nach 15 min fällt die Herzfrequenz plötzlich auf 30/min, dann tritt eine Asystolie ein. Welche Maßnahme ist vorrangig?',
    options: [
      'Wiederholte Gabe von Atropin 0,5 mg im Abstand von 3–5 min',
      'Adrenalin i.v. und Beginn der Herzdruckmassage',
      'Kopftieflage und rascher Volumenbolus als alleinige Maßnahme',
      'Externe Schrittmacherstimulation vor jeder medikamentösen Therapie',
      'Gabe von Lipidemulsion 20 %',
    ],
    answer: 1,
    explanation:
      'Die vagal vermittelte Asystolie unter Spinalanästhesie (Bezold-Jarisch, verminderte Vorlast) wird wie ein Kreislaufstillstand behandelt: Herzdruckmassage und frühzeitig Adrenalin. Verzögerung durch wiederholtes Atropin ist ein bekannter Fehler; Lipid ist bei den kleinen spinalen Dosen nicht indiziert.',
  },
  {
    id: 'mtf-ausbreitung',
    type: 'mtf',
    stem: 'Zur Ausbreitung einer Spinalanästhesie:',
    items: [
      {
        text: 'Die Dosis in mg hat größeren Einfluss als Volumen oder Konzentration allein.',
        correct: true,
        explanation: 'Bei gleicher Dosis führen unterschiedliche Volumina zu ähnlicher Ausbreitung.',
      },
      {
        text: 'Hyperbares Bupivacain sammelt sich in Rückenlage bevorzugt um Th5/6.',
        correct: true,
        explanation: 'Dort liegt der tiefste Punkt der Brustkyphose; die Lendenlordose bei L3 ist der höchste Punkt.',
      },
      {
        text: 'In der Schwangerschaft breitet sich eine Spinalanästhesie bei gleicher Dosis eher tiefer aus.',
        correct: false,
        explanation: 'Das lumbale Liquorvolumen ist durch erweiterte Venenplexus vermindert; die Ausbreitung ist höher.',
      },
      {
        text: 'Bleibt der Patient nach Injektion einer hyperbaren Lösung sitzen, entsteht ein Sattelblock.',
        correct: true,
        explanation: 'Die Lösung sinkt in den sakralen Duralsack.',
      },
      {
        text: 'Die Lagerung beeinflusst isobare Lösungen ebenso stark wie hyperbare.',
        correct: false,
        explanation: 'Isobare Lösungen sind wenig lageabhängig, streuen aber stärker in der Ausbreitung.',
      },
    ],
  },
  {
    id: 'mtf-epidural',
    type: 'mtf',
    stem: 'Zur Epiduralanästhesie:',
    items: [
      {
        text: 'Die Ausbreitung hängt vor allem vom injizierten Volumen ab.',
        correct: true,
        explanation: 'Als Richtwert gelten 1–2 ml je zu blockierendem Segment; die Lagerung ist von untergeordneter Bedeutung.',
      },
      {
        text: 'Eine Testdosis mit Adrenalin erkennt eine intravasale Lage am Herzfrequenzanstieg.',
        correct: true,
        explanation: 'Ein Anstieg um mehr als 10–20/min innerhalb von etwa 1 min spricht für intravasale Lage; unter β-Blockade ist der Test unzuverlässig.',
      },
      {
        text: 'Für die Loss-of-Resistance-Technik ist Luft gegenüber Kochsalz zu bevorzugen.',
        correct: false,
        explanation: 'Luft kann zu fleckiger Blockade, Pneumozephalus und Kopfschmerzen führen; Kochsalz wird bevorzugt.',
      },
      {
        text: 'Der Wirkeintritt ist schneller als bei der Spinalanästhesie.',
        correct: false,
        explanation: 'Das Lokalanästhetikum muss durch die Duramanschetten der Wurzeln diffundieren; der volle Effekt tritt nach 15–20 min ein.',
      },
      {
        text: 'Für Eingriffe im Oberbauch wird der Katheter thorakal im Bereich der Inzision platziert.',
        correct: true,
        explanation: 'Typisch Th6–Th10; eine lumbale Lage würde Beine und Blase blockieren, ohne das Wundgebiet zu erreichen.',
      },
    ],
  },
  {
    id: 'sba-nmh',
    type: 'sba',
    stem:
      'Eine Patientin erhält Enoxaparin 40 mg s.c. einmal täglich zur Thromboseprophylaxe. Wann darf nach der letzten Gabe frühestens ein Periduralkatheter entfernt werden (normale Nierenfunktion)?',
    options: ['nach 2 h', 'nach 4 h', 'nach 12 h', 'nach 24 h', 'nach 36 h'],
    answer: 2,
    explanation:
      'Für NMH in prophylaktischer Dosis beträgt der Abstand 12 h, in therapeutischer Dosis 24 h. Die nächste Gabe folgt frühestens 4 h nach Entfernung.',
  },
  {
    id: 'mtf-antikoagulation',
    type: 'mtf',
    stem: 'Zu Antikoagulation und rückenmarknahen Verfahren:',
    items: [
      {
        text: 'ASS 100 mg in Monotherapie erfordert keine Pause vor einer Spinalanästhesie.',
        correct: true,
        explanation: 'Die Monotherapie gilt als unbedenklich; problematisch sind Kombinationen mit weiteren gerinnungshemmenden Substanzen.',
      },
      {
        text: 'Vor einer Punktion unter Clopidogrel ist eine Pause von etwa 5–7 Tagen nötig.',
        correct: true,
        explanation: 'Die irreversible Hemmung erfordert die Neubildung von Thrombozyten; die DGAI-Tabelle nennt 7–10 Tage, ESAIC/ESRA 5 Tage.',
      },
      {
        text: 'Die angegebenen Intervalle für Rivaroxaban gelten unabhängig von der Nierenfunktion.',
        correct: false,
        explanation: 'Alle Faktor-Xa-Hemmer und vor allem Dabigatran akkumulieren bei Niereninsuffizienz; die Intervalle verlängern sich.',
      },
      {
        text: 'Zwischen letzter Gabe und Katheterentfernung sollen mindestens zwei Halbwertszeiten liegen.',
        correct: true,
        explanation: 'Danach ist die Wirkung auf etwa ein Viertel abgefallen.',
      },
      {
        text: 'Nach einer blutigen Punktion kann die Thromboseprophylaxe ohne Zeitverzug begonnen werden.',
        correct: false,
        explanation: 'Nach traumatischer Punktion wird die Antikoagulation verschoben (Richtwert 24 h) und die Neurologie engmaschig kontrolliert.',
      },
    ],
  },
  {
    id: 'mtf-pdph',
    type: 'mtf',
    stem: 'Zum postpunktionellen Kopfschmerz:',
    items: [
      {
        text: 'Er verschlechtert sich typischerweise innerhalb von 15 min nach dem Aufrichten.',
        correct: true,
        explanation: 'Die Lageabhängigkeit ist das Leitsymptom; im Liegen bessert er sich.',
      },
      {
        text: 'Pencil-Point-Kanülen verursachen ihn seltener als schneidende Kanülen gleichen Durchmessers.',
        correct: true,
        explanation: 'Atraumatische Spitzen (Sprotte, Whitacre) sind günstiger, ebenso dünnere Kanülen.',
      },
      {
        text: '24 h Bettruhe nach Spinalanästhesie beugt ihm wirksam vor.',
        correct: false,
        explanation: 'Flachlagerung nach der Punktion verändert die Inzidenz nicht.',
      },
      {
        text: 'Doppelbilder beruhen meist auf einer Läsion des N. abducens.',
        correct: true,
        explanation: 'Der lange intrakranielle Verlauf macht ihn bei Absinken des Gehirns anfällig für Zug.',
      },
      {
        text: 'Ein prophylaktischer Blutpatch nach jeder akzidentellen Durapunktion wird empfohlen.',
        correct: false,
        explanation: 'Der Blutpatch ist Therapie bei schwerem oder anhaltendem Kopfschmerz, nicht Prophylaxe.',
      },
    ],
  },
  {
    id: 'sba-haematom',
    type: 'sba',
    stem:
      'Am zweiten Tag nach Knieendoprothese mit lumbalem Epiduralkatheter (Ropivacain 0,2 %) entwickelt eine 78-jährige Patientin mit Enoxaparin 40 mg/d und eingeschränkter Nierenfunktion eine zunehmende beidseitige Beinschwäche. Was ist der entscheidende nächste Schritt?',
    options: [
      'Reduktion der Laufrate und Kontrolle am nächsten Morgen',
      'Infusion stoppen, Neurostatus kurzfristig kontrollieren und bei fehlender Besserung sofort MRT',
      'Katheter sofort entfernen und Enoxaparin auf die doppelte Dosis erhöhen',
      'Gabe von Dexamethason und Beobachtung über 24 h',
      'Lumbalpunktion zur Liquordiagnostik',
    ],
    answer: 1,
    explanation:
      'Eine zunehmende Motorblockade unter niedrig konzentrierter Analgesie ist bis zum Beweis des Gegenteils ein Hämatom. Die Infusion wird gestoppt; bildet sich die Schwäche nicht rasch zurück, folgt sofort das MRT. Die neurologische Erholung hängt von einer Dekompression möglichst innerhalb von 8 h ab.',
  },
  {
    id: 'sba-tns',
    type: 'sba',
    stem:
      'Nach Kniearthroskopie in Spinalanästhesie mit Lidocain klagt ein Patient am Folgetag über symmetrische Schmerzen in Gesäß und Oberschenkeln ohne sensible oder motorische Ausfälle. Welche Diagnose ist am wahrscheinlichsten?',
    options: ['Spinales epidurales Hämatom', 'Cauda-equina-Syndrom', 'Transiente neurologische Symptome', 'Epiduraler Abszess', 'Postpunktioneller Kopfschmerz'],
    answer: 2,
    explanation:
      'Schmerzen ohne Defizit innerhalb von Stunden nach Rückbildung, nach Lidocain und Kniearthroskopie, entsprechen TNS. Sie klingen meist innerhalb von vier Tagen ab und werden mit NSAR behandelt. Neue Defizite würden eine Bildgebung erfordern.',
  },
  {
    id: 'mtf-kontraindikationen',
    type: 'mtf',
    stem: 'Als absolute Kontraindikation für eine Spinalanästhesie gelten:',
    items: [
      { text: 'Infektion an der Punktionsstelle', correct: true, explanation: 'Gefahr der Keimverschleppung in den Liquor.' },
      { text: 'Erhöhter intrakranieller Druck', correct: true, explanation: 'Der Liquorverlust kann eine Einklemmung auslösen.' },
      {
        text: 'Multiple Sklerose',
        correct: false,
        explanation: 'Eine Verschlechterung durch die Blockade ist nicht belegt; nach Aufklärung und Dokumentation ist das Verfahren möglich.',
      },
      {
        text: 'Ablehnung durch den Patienten',
        correct: true,
        explanation: 'Ohne Einwilligung ist jedes Verfahren unzulässig.',
      },
      {
        text: 'ASS-Monotherapie',
        correct: false,
        explanation: 'ASS allein ist keine Kontraindikation.',
      },
    ],
  },
  {
    id: 'an-mtf-landmarken',
    type: 'mtf',
    stem: 'Zur Oberflächenanatomie:',
    items: [
      { text: 'Der Ringknorpel liegt in Höhe C6.', correct: true, explanation: 'Ebenso das Tuberculum caroticum am Querfortsatz C6.' },
      { text: 'Der untere Skapulawinkel liegt in Höhe Th7.', correct: true, explanation: 'Orientierung für thorakale Epiduralkatheter.' },
      { text: 'Das Rückenmark endet beim Neugeborenen höher als beim Erwachsenen.', correct: false, explanation: 'Beim Neugeborenen tiefer, etwa L3; beim Erwachsenen L1/2.' },
      { text: 'Die Tuffier-Linie liegt meist in Höhe L4/5.', correct: true, explanation: 'Sie wird palpatorisch oft zu tief eingeschätzt; tatsächlich liegt die Punktion häufig ein Segment höher.' },
      { text: 'Der Duralsack endet beim Erwachsenen in Höhe L5.', correct: false, explanation: 'Er reicht bis S2.' },
    ],
  },
]

export default questions
