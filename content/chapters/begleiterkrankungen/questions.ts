import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'bg-mtf-1',
    type: 'mtf',
    stem: 'Zur Anästhesie bei Herzinsuffizienz:',
    items: [
      {
        text: 'Elektive Eingriffe werden bei dekompensierter Herzinsuffizienz verschoben.',
        correct: true,
        explanation: 'Erst nach Rekompensation.',
      },
      {
        text: 'Betablocker werden perioperativ abgesetzt.',
        correct: false,
        explanation: 'Sie werden weitergeführt.',
      },
      {
        text: 'SGLT2-Hemmer werden etwa 3 Tage vorher pausiert.',
        correct: true,
        explanation: 'Gefahr der euglykämischen Ketoazidose.',
      },
      {
        text: 'Die Narkoseeinleitung erfolgt langsam und titriert.',
        correct: true,
        explanation: 'Hypotonie vermeiden.',
      },
      {
        text: 'Eine Nachlaststeigerung ist erwünscht.',
        correct: false,
        explanation: 'Sie belastet den insuffizienten Ventrikel.',
      },
    ],
  },
  {
    id: 'bg-mtf-2',
    type: 'mtf',
    stem: 'Zur pulmonalen Hypertonie:',
    items: [
      {
        text: 'Sie ist durch einen mPAP über 20 mmHg definiert.',
        correct: true,
        explanation: 'Aktuelle Definition.',
      },
      {
        text: 'Hyperkapnie senkt den Lungengefäßwiderstand.',
        correct: false,
        explanation: 'Sie erhöht ihn.',
      },
      {
        text: 'Fällt der Systemdruck, sinkt die Koronarperfusion des rechten Ventrikels.',
        correct: true,
        explanation: 'Beginn der Spirale.',
      },
      {
        text: 'Noradrenalin eignet sich zum Erhalt des Systemdrucks.',
        correct: true,
        explanation: 'Geringer Effekt auf den PVR.',
      },
      {
        text: 'Inhalatives NO senkt selektiv den pulmonalen Widerstand.',
        correct: true,
        explanation: 'Wirkt nur in ventilierten Arealen.',
      },
    ],
  },
  {
    id: 'bg-mtf-3',
    type: 'mtf',
    stem: 'Zur Narkoseführung bei pulmonaler Hypertonie:',
    items: [
      {
        text: 'Flache Narkose und Schmerz können eine pulmonale Krise auslösen.',
        correct: true,
        explanation: 'Sympathische Stimulation.',
      },
      {
        text: 'Hoher PEEP mit Überblähung erhöht den PVR.',
        correct: true,
        explanation: 'Kompression der Alveolargefäße.',
      },
      {
        text: 'Eine bestehende Prostazyklintherapie wird präoperativ unterbrochen.',
        correct: false,
        explanation: 'Sie wird fortgeführt.',
      },
      {
        text: 'Hypothermie wird vermieden.',
        correct: true,
        explanation: 'Steigert den PVR.',
      },
      {
        text: 'Rechtsherzversagen ist eine häufige perioperative Todesursache.',
        correct: true,
        explanation: 'Hauptrisiko.',
      },
    ],
  },
  {
    id: 'bg-mtf-4',
    type: 'mtf',
    stem: 'Zu Herzschrittmachern und ICD:',
    items: [
      {
        text: 'Monopolare Elektrochirurgie kann einen Schrittmacher inhibieren.',
        correct: true,
        explanation: 'Fehlwahrnehmung als Eigenaktion.',
      },
      {
        text: 'Ein Magnet schaltet die meisten Schrittmacher auf asynchrone Stimulation.',
        correct: true,
        explanation: 'Herstellerabhängig.',
      },
      {
        text: 'Ein Magnet auf dem ICD schaltet auf asynchrone Stimulation.',
        correct: false,
        explanation: 'Er unterdrückt nur die Tachykardietherapie.',
      },
      {
        text: 'Bei schrittmacherabhängigen ICD-Trägern wird umprogrammiert.',
        correct: true,
        explanation: 'Asynchron plus Tachykardietherapie aus.',
      },
      {
        text: 'Externe Defibrillationselektroden werden bei deaktiviertem ICD vor Beginn aufgeklebt.',
        correct: true,
        explanation: 'Bereitschaft zur Defibrillation.',
      },
    ],
  },
  {
    id: 'bg-mtf-5',
    type: 'mtf',
    stem: 'Zur Anästhesie bei COPD:',
    items: [
      {
        text: 'Die inhalative Therapie wird bis zum Eingriff fortgeführt.',
        correct: true,
        explanation: 'Auch am OP-Tag.',
      },
      {
        text: 'Unter Beatmung wird eine lange Exspirationszeit gewählt.',
        correct: true,
        explanation: 'Gegen Air Trapping.',
      },
      {
        text: 'Bei chronischer Hyperkapnie wird ein paCO₂ von 35 mmHg angestrebt.',
        correct: false,
        explanation: 'Der Ausgangswert des Patienten.',
      },
      {
        text: 'Hohe neuroaxiale Blockaden können die Atemhilfsmuskulatur schwächen.',
        correct: true,
        explanation: 'Exspiration beeinträchtigt.',
      },
      {
        text: 'Eine akute Exazerbation wird vor elektiven Eingriffen ausgeschlossen.',
        correct: true,
        explanation: 'Sonst verschieben.',
      },
    ],
  },
  {
    id: 'bg-mtf-6',
    type: 'mtf',
    stem: 'Zur Adipositas:',
    items: [
      {
        text: 'Die FRC ist vermindert.',
        correct: true,
        explanation: 'Rasche Entsättigung.',
      },
      {
        text: 'Die Rampenlagerung verbessert die Intubationsbedingungen.',
        correct: true,
        explanation: 'Gehörgang auf Höhe des Sternums.',
      },
      {
        text: 'Das Tidalvolumen richtet sich nach dem Gesamtgewicht.',
        correct: false,
        explanation: 'Nach dem Idealgewicht.',
      },
      {
        text: 'PEEP wirkt Atelektasen entgegen.',
        correct: true,
        explanation: 'Ergänzt durch Rekrutierung.',
      },
      {
        text: 'Präoxygenierung in Oberkörperhochlagerung verlängert die Apnoetoleranz.',
        correct: true,
        explanation: 'Mit CPAP oder High-Flow noch besser.',
      },
    ],
  },
  {
    id: 'bg-mtf-7',
    type: 'mtf',
    stem: 'Zum Gewichtsbezug der Dosierung bei Adipositas:',
    items: [
      {
        text: 'Propofol zur Einleitung wird nach der fettfreien Masse dosiert.',
        correct: true,
        explanation: 'Zentrales Kompartiment.',
      },
      {
        text: 'Rocuronium wird nach dem Idealgewicht dosiert.',
        correct: true,
        explanation: 'Hydrophil, kaum Verteilung ins Fett.',
      },
      {
        text: 'Succinylcholin wird nach dem Gesamtgewicht dosiert.',
        correct: true,
        explanation: 'Mehr Pseudocholinesterase, größeres EZV.',
      },
      {
        text: 'Fentanyl wird nach dem Gesamtgewicht dosiert.',
        correct: false,
        explanation: 'Nach der fettfreien Masse, sonst Überdosierung.',
      },
      {
        text: 'Das adjustierte Gewicht liegt zwischen Ideal- und Gesamtgewicht.',
        correct: true,
        explanation: 'IBW + 0,4 × Übergewicht.',
      },
    ],
  },
  {
    id: 'bg-mtf-8',
    type: 'mtf',
    stem: 'Zur obstruktiven Schlafapnoe:',
    items: [
      {
        text: 'STOP-Bang dient dem Screening.',
        correct: true,
        explanation: 'Fragebogen.',
      },
      {
        text: 'Eigene CPAP-Geräte werden perioperativ genutzt.',
        correct: true,
        explanation: 'Patient bringt Gerät mit.',
      },
      {
        text: 'Opioide verstärken postoperative Apnoen.',
        correct: true,
        explanation: 'Besonders in den ersten Nächten.',
      },
      {
        text: 'Ein schwieriger Atemweg ist seltener.',
        correct: false,
        explanation: 'Er ist häufiger.',
      },
      {
        text: 'Das Adipositas-Hypoventilationssyndrom geht mit Tageshyperkapnie einher.',
        correct: true,
        explanation: 'Eingeschränkte Atemreserve.',
      },
    ],
  },
  {
    id: 'bg-mtf-9',
    type: 'mtf',
    stem: 'Zur chronischen Niereninsuffizienz:',
    items: [
      {
        text: 'Dialysepflichtige Patienten werden möglichst am Vortag dialysiert.',
        correct: true,
        explanation: 'Kalium und Volumen optimiert.',
      },
      {
        text: 'Succinylcholin ist bei normalem Kalium vertretbar.',
        correct: true,
        explanation: 'Anstieg um etwa 0,5 mmol/l.',
      },
      {
        text: 'Morphin ist das Opioid der Wahl.',
        correct: false,
        explanation: 'Aktive Metaboliten kumulieren.',
      },
      {
        text: 'Cisatracurium wird organunabhängig abgebaut.',
        correct: true,
        explanation: 'Hofmann-Elimination.',
      },
      {
        text: 'Am Shuntarm wird der Blutdruck gemessen.',
        correct: false,
        explanation: 'Der Shuntarm wird geschont.',
      },
    ],
  },
  {
    id: 'bg-mtf-10',
    type: 'mtf',
    stem: 'Zur Leberzirrhose:',
    items: [
      {
        text: 'Child-Pugh und MELD schätzen das Risiko ab.',
        correct: true,
        explanation: 'Prognostische Scores.',
      },
      {
        text: 'Hypoalbuminämie erhöht den freien Anteil stark proteingebundener Substanzen.',
        correct: true,
        explanation: 'Stärkere Wirkung.',
      },
      {
        text: 'Ein erhöhter INR bedeutet eine verlässliche Blutungsneigung.',
        correct: false,
        explanation: 'Neu austariertes Gleichgewicht.',
      },
      {
        text: 'Benzodiazepine können eine Enzephalopathie auslösen.',
        correct: true,
        explanation: 'Zurückhaltend einsetzen.',
      },
      {
        text: 'Der Kreislauf ist hyperdynam mit niedrigem Systemwiderstand.',
        correct: true,
        explanation: 'Vasodilatation.',
      },
    ],
  },
  {
    id: 'bg-mtf-11',
    type: 'mtf',
    stem: 'Zum Morbus Parkinson:',
    items: [
      {
        text: 'L-Dopa wird perioperativ ohne Pause weitergegeben.',
        correct: true,
        explanation: 'Kurze Halbwertszeit.',
      },
      {
        text: 'Metoclopramid ist das Antiemetikum der Wahl.',
        correct: false,
        explanation: 'Dopaminantagonist, verschlechtert die Symptome.',
      },
      {
        text: 'Haloperidol wird gemieden.',
        correct: true,
        explanation: 'Dopaminantagonist.',
      },
      {
        text: 'Rotigotin transdermal kann überbrücken.',
        correct: true,
        explanation: 'Wenn keine enterale Gabe möglich ist.',
      },
      {
        text: 'Eine ausgelassene Dosis kann Schluckstörungen auslösen.',
        correct: true,
        explanation: 'Aspirationsgefahr.',
      },
    ],
  },
  {
    id: 'bg-mtf-12',
    type: 'mtf',
    stem: 'Zu Psychopharmaka:',
    items: [
      {
        text: 'SSRI plus Tramadol kann ein Serotoninsyndrom auslösen.',
        correct: true,
        explanation: 'Serotonerge Wirkung von Tramadol.',
      },
      {
        text: 'Pethidin ist bei MAO-Hemmern kontraindiziert.',
        correct: true,
        explanation: 'Serotoninsyndrom.',
      },
      {
        text: 'MAO-Hemmer schwächen die Wirkung von Ephedrin ab.',
        correct: false,
        explanation: 'Sie verstärken sie bis zur Krise.',
      },
      {
        text: 'Lithium kann die Wirkung von Muskelrelaxanzien verlängern.',
        correct: true,
        explanation: 'Spiegel kontrollieren.',
      },
      {
        text: 'Methylenblau kann bei SSRI-Einnahme ein Serotoninsyndrom auslösen.',
        correct: true,
        explanation: 'MAO-hemmende Wirkung.',
      },
    ],
  },
  {
    id: 'bg-mtf-13',
    type: 'mtf',
    stem: 'Zum Substanzgebrauch:',
    items: [
      {
        text: 'Ein Alkoholentzugsdelir beginnt typischerweise am 2. bis 3. Tag.',
        correct: true,
        explanation: 'Prophylaxe planen.',
      },
      {
        text: 'Methadonsubstitution wird perioperativ beendet.',
        correct: false,
        explanation: 'Basisdosis weiterführen.',
      },
      {
        text: 'Akuter Kokainkonsum kann einen Koronarspasmus auslösen.',
        correct: true,
        explanation: 'Elektive Eingriffe verschieben.',
      },
      {
        text: 'Chronischer Alkoholkonsum erhöht den Anästhetikabedarf.',
        correct: true,
        explanation: 'Kreuztoleranz.',
      },
      {
        text: 'Thiamin gehört zur Vorbereitung bei Alkoholabusus.',
        correct: true,
        explanation: 'Wernicke-Prophylaxe.',
      },
    ],
  },
  {
    id: 'bg-mtf-14',
    type: 'mtf',
    stem: 'Zu rheumatoider Arthritis und Trisomie 21:',
    items: [
      {
        text: 'Bei rheumatoider Arthritis droht eine atlantoaxiale Instabilität.',
        correct: true,
        explanation: 'Rückenmarkkompression bei Reklination.',
      },
      {
        text: 'Heiserkeit kann auf eine Krikoarytänoidarthritis hinweisen.',
        correct: true,
        explanation: 'Erschwerte Intubation.',
      },
      {
        text: 'Bei Trisomie 21 sind Herzfehler selten.',
        correct: false,
        explanation: 'Häufig, vor allem AV-Septumdefekte.',
      },
      {
        text: 'Bei Sevofluraneinleitung treten bei Trisomie 21 gehäuft Bradykardien auf.',
        correct: true,
        explanation: 'Typischer Prüfungsbefund.',
      },
      {
        text: 'Eine Nebennierensuppression unter Steroiden wird geprüft.',
        correct: true,
        explanation: 'Stressdosis.',
      },
    ],
  },
  {
    id: 'bg-mtf-15',
    type: 'mtf',
    stem: 'Zu Sichelzellkrankheit und Porphyrie:',
    items: [
      {
        text: 'Hypoxie und Hypothermie lösen Sichelzellkrisen aus.',
        correct: true,
        explanation: 'Ebenso Azidose und Dehydratation.',
      },
      {
        text: 'Das akute Thoraxsyndrom ist eine typische postoperative Komplikation.',
        correct: true,
        explanation: 'Fieber, Thoraxschmerz, Infiltrate.',
      },
      {
        text: 'Thiopental ist bei akuter Porphyrie sicher.',
        correct: false,
        explanation: 'Barbiturate lösen Attacken aus.',
      },
      {
        text: 'Propofol gilt bei Porphyrie als sicher.',
        correct: true,
        explanation: 'Ebenso Opioide und Relaxanzien.',
      },
      {
        text: 'Eine Porphyrieattacke wird mit Hämin behandelt.',
        correct: true,
        explanation: 'Und Glukose.',
      },
    ],
  },
  {
    id: 'bg-sba-1',
    type: 'sba',
    stem: 'Ein Patient mit ICD und eigenem Rhythmus erhält eine Laparotomie mit monopolarer Koagulation. Welches Vorgehen ist richtig?',
    options: [
      'Kein Vorgehen nötig',
      'Tachykardietherapie deaktivieren und externe Elektroden aufkleben',
      'ICD dauerhaft explantieren',
      'Nur bipolare Koagulation am Aggregat',
    ],
    answer: 1,
    explanation: 'Magnet oder Umprogrammierung; Reaktivierung nach der OP.',
  },
  {
    id: 'bg-sba-2',
    type: 'sba',
    stem: 'Nach welchem Gewichtsbezug wird Rocuronium bei einem Patienten mit BMI 48 dosiert?',
    options: ['Gesamtgewicht', 'Idealgewicht', 'Doppeltes Idealgewicht', 'Körperoberfläche'],
    answer: 1,
    explanation: 'Hydrophiles Relaxans, Verteilung kaum ins Fett.',
  },
  {
    id: 'bg-sba-3',
    type: 'sba',
    stem: 'Welches Antiemetikum eignet sich bei einem Parkinson-Patienten?',
    options: ['Metoclopramid', 'Haloperidol', 'Ondansetron', 'Droperidol'],
    answer: 2,
    explanation: 'Dopaminantagonisten verschlechtern die Symptome.',
  },
  {
    id: 'bg-sba-4',
    type: 'sba',
    stem: 'Welches Einleitungsmedikament ist bei akuter intermittierender Porphyrie kontraindiziert?',
    options: ['Propofol', 'Ketamin', 'Thiopental', 'Remifentanil'],
    answer: 2,
    explanation: 'Barbiturate induzieren die ALA-Synthase.',
  },
  {
    id: 'bg-sba-5',
    type: 'sba',
    stem: 'Welche Maßnahme senkt selektiv den pulmonalen Gefäßwiderstand ohne systemische Hypotonie?',
    options: ['Natriumnitroprussid i.v.', 'Inhalatives Stickstoffmonoxid', 'Urapidil i.v.', 'Erhöhung des PEEP auf 15 cmH₂O'],
    answer: 1,
    explanation: 'Wirkt nur in ventilierten Lungenarealen und wird rasch inaktiviert.',
  },
  {
    id: 'bg-mtf-16',
    type: 'mtf',
    stem: 'Zur Methämoglobinämie:',
    items: [
      { text: 'Methämoglobin enthält dreiwertiges Eisen und bindet keinen Sauerstoff.', correct: true, explanation: 'Durch Oxidation zu Fe³⁺ fällt die Hämgruppe für den Sauerstofftransport aus; die übrigen binden fester.' },
      { text: 'Die Pulsoxymetrie zeigt bei hohen Methämoglobinanteilen Werte nahe 0 %.', correct: false, explanation: 'Die Anzeige bleibt bei etwa 85 % stehen; die tatsächliche Oxyhämoglobinfraktion misst nur die Kooxymetrie.' },
      { text: 'Prilocain und Benzocain sind typische anästhesiologische Auslöser.', correct: true, explanation: 'Ebenso Nitrate, Nitroprussid, NO, Dapson und Sulfonamide; Säuglinge sind besonders empfindlich.' },
      { text: 'Methylenblau ist beim G6PD-Mangel das Mittel der Wahl.', correct: false, explanation: 'Es braucht NADPH, das beim G6PD-Mangel fehlt, und löst dort eine Hämolyse aus; Alternativen sind Ascorbinsäure und Austauschtransfusion.' },
      { text: 'Eine Zyanose tritt ab etwa 15 % Methämoglobin auf.', correct: true, explanation: 'Ab 30–40 % folgen Zeichen der Gewebehypoxie, über 70 % ist der Zustand unbehandelt meist tödlich.' },
    ],
  },
  {
    id: 'bg-mtf-17',
    type: 'mtf',
    stem: 'Zu Anämie und Polyzythämie:',
    items: [
      { text: 'Nach WHO liegt bei Frauen ab einem Hämoglobin unter 12 g/dl eine Anämie vor.', correct: true, explanation: 'Bei Männern gilt ein Grenzwert von 13 g/dl.' },
      { text: 'Ein Eisenmangel vor elektiven Eingriffen wird bevorzugt intravenös ausgeglichen.', correct: true, explanation: 'Intravenöses Eisen wirkt schneller und zuverlässiger als orales; der Hämoglobinanstieg beginnt nach etwa einer Woche.' },
      { text: 'Hypothermie und Alkalose verbessern die Sauerstoffabgabe an das Gewebe.', correct: false, explanation: 'Beide verschieben die Bindungskurve nach links und erschweren die Abgabe.' },
      { text: 'Bei Polycythaemia vera wird der Hämatokrit vor elektiven Eingriffen unter 45 % gesenkt.', correct: true, explanation: 'Die erhöhte Viskosität steigert das Risiko für Thrombosen, Infarkte und Schlaganfälle.' },
      { text: 'Bei Kälteagglutininen ist eine kontrollierte Hypothermie zur Organprotektion sinnvoll.', correct: false, explanation: 'Abkühlung löst die Agglutination und Hämolyse aus; Infusionen und Patient werden konsequent gewärmt.' },
    ],
  },
  {
    id: 'bg-mtf-18',
    type: 'mtf',
    stem: 'Zu Patienten nach Organtransplantation:',
    items: [
      { text: 'Das transplantierte Herz hat eine Ruhefrequenz von etwa 90–100/min.', correct: true, explanation: 'Der Vagotonus fehlt; die Frequenz entspricht der Eigenfrequenz des Sinusknotens.' },
      { text: 'Atropin steigert beim herztransplantierten Patienten zuverlässig die Herzfrequenz.', correct: false, explanation: 'Atropin wirkt über den Vagus; bei Denervierung bleibt es ohne Frequenzwirkung. Direkt wirkende Substanzen wie Adrenalin oder Isoprenalin sind nötig.' },
      { text: 'Das Herzzeitvolumen des Transplantats ist stark von der Vorlast abhängig.', correct: true, explanation: 'Ohne sympathische Innervation steigt es zunächst nur über den Frank-Starling-Mechanismus.' },
      { text: 'Immunsuppressiva werden am Operationstag pausiert, um Wundheilungsstörungen zu vermeiden.', correct: false, explanation: 'Sie werden ohne Unterbrechung weitergegeben, notfalls intravenös und nach Spiegel.' },
      { text: 'Nach Lungentransplantation fehlt unterhalb der Anastomose der Hustenreflex.', correct: true, explanation: 'Dazu kommen eine gestörte mukoziliäre Clearance und eine unterbrochene Lymphdrainage.' },
    ],
  },
  {
    id: 'bg-sba-6',
    type: 'sba',
    stem: 'Nach einer axillären Plexusanästhesie mit 800 mg Prilocain ist eine Patientin zyanotisch, die SpO₂ liegt bei 86 %, der paO₂ bei 280 mmHg unter Sauerstoff. Was ist der nächste Schritt?',
    options: [
      'Intubation und Beatmung mit PEEP',
      'Kooxymetrie und bei Bestätigung Methylenblau 1–2 mg/kg i.v.',
      'Lipidemulsion 1,5 ml/kg',
      'Bronchodilatator inhalativ',
      'Erhöhung der FiO₂ und Abwarten',
    ],
    answer: 1,
    explanation:
      'Die Diskrepanz zwischen hohem paO₂ und einer Pulsoxymetrie um 85 % bei Prilocain in hoher Dosis spricht für eine Methämoglobinämie. Die Kooxymetrie sichert die Diagnose; bei Symptomen oder Werten über 20–30 % wird Methylenblau 1–2 mg/kg gegeben. Lipidemulsion behandelt die systemische Lokalanästhetikatoxizität, nicht die Methämoglobinämie.',
  },
  {
    id: 'bg-sba-7',
    type: 'sba',
    stem: 'Ein Patient drei Jahre nach Herztransplantation wird unter Spinalanästhesie bradykard und hypoton (45/min, 75/40 mmHg). Was ist am wirksamsten?',
    options: ['Atropin 0,5 mg', 'Glycopyrrolat 0,2 mg', 'Adrenalin titriert und Volumengabe', 'Neostigmin 0,5 mg', 'Karotissinusmassage'],
    answer: 2,
    explanation:
      'Das transplantierte Herz ist denerviert; Atropin und Glycopyrrolat wirken über den Vagus und steigern die Frequenz nicht zuverlässig. Direkt wirkende Katecholamine wie Adrenalin oder Isoprenalin sowie die Wiederherstellung der Vorlast sind wirksam. Eine Bradykardie im Verlauf kann Zeichen beginnender Reinnervation sein.',
  },
  {
    id: 'bg-sba-8',
    type: 'sba',
    stem: 'Eine Patientin mit Leberzirrhose (Bilirubin 3,5 mg/dl, Albumin 2,6 g/dl, INR 2,0, geringer Aszites, keine Enzephalopathie) soll elektiv cholezystektomiert werden. Welche Child-Pugh-Klasse liegt vor?',
    options: ['Klasse A, 6 Punkte', 'Klasse B, 8 Punkte', 'Klasse C, 11 Punkte', 'Klasse C, 13 Punkte', 'Klasse B, 9 Punkte'],
    answer: 2,
    explanation:
      'Bilirubin über 3 mg/dl 3 Punkte, Albumin unter 2,8 g/dl 3 Punkte, INR 1,7–2,3 2 Punkte, geringer Aszites 2 Punkte, keine Enzephalopathie 1 Punkt: 11 Punkte, Klasse C. Die perioperative Letalität abdomineller Eingriffe liegt hier um 75–80 %; elektive Eingriffe werden nicht durchgeführt.',
  },
]

export default questions
