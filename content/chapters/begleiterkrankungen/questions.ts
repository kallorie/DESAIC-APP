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
]

export default questions
