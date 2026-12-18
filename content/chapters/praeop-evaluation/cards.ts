import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'asa',
    front: 'ASA-Klassen I–VI?',
    back: 'I gesund · II leichte Systemerkrankung ohne Einschränkung · III schwere Systemerkrankung mit Einschränkung · IV ständige Lebensbedrohung · V moribund · VI hirntot (Organspende).\nZusatz E = Notfall.',
  },
  {
    id: 'eingriffsrisiko',
    front: 'Eingriffsbezogenes Risiko: Klassen und Beispiele für „hoch“?',
    back: 'niedrig < 1 %, mittel 1–5 %, hoch > 5 % (30-Tage-Risiko für kardialen Tod, Infarkt, Schlaganfall).\nHoch: Aorta/große Gefäße, offene periphere Revaskularisation, Ösophagektomie, Pankreas, Leber, Pneumonektomie, Transplantation, Zystektomie.',
  },
  {
    id: 'rcri',
    front: 'Revised Cardiac Risk Index: Faktoren und Risiko?',
    back: 'Hochrisikoeingriff · KHK · Herzinsuffizienz · zerebrovaskuläre Erkrankung · insulinpflichtiger Diabetes · Kreatinin > 2 mg/dl.\nMACE: 0 Pkt. 0,4 % · 1 Pkt. 0,9 % · 2 Pkt. 6,6 % · ≥ 3 Pkt. 11 %.',
  },
  {
    id: 'active-cardiac',
    front: 'Akut symptomatische Herzerkrankungen (active cardiac conditions)?',
    back: 'Akutes Koronarsyndrom/instabile Angina · dekompensierte Herzinsuffizienz · relevante Arrhythmien (AV-Block II° Mobitz, III°, symptomatische Brady-/Tachyarrhythmie) · schwere Aortenstenose (Gradient > 40 mmHg, KÖF < 1 cm²) oder symptomatische Mitralvitien.\nNur Notfalleingriffe.',
  },
  {
    id: 'mets',
    front: 'Belastbarkeit: Schwelle und Erhebung?',
    back: '4 MET ≈ zwei Stockwerke Treppen ohne Pause (1 MET ≈ 3,5 ml O₂/kg/min).\nDGAI 2024: Frage nach zwei Etagen statt MET-Schätzung; strukturiert mit DASI.',
  },
  {
    id: 'biomarker',
    front: 'hs-Troponin und NT-proBNP: wann bestimmen?',
    back: 'Bei kardiovaskulären RF, Symptomen oder Erkrankung vor mittleren/großen Eingriffen: hs-Troponin prä- sowie 24 und 48 h postoperativ (sollte), NT-proBNP präoperativ (kann).\nNicht bei Niedrigrisikopatienten vor kleinen/mittleren Eingriffen.',
  },
  {
    id: 'ekg',
    front: 'Präoperatives 12-Kanal-EKG: Indikationen?',
    back: 'Soll: Symptome einer KHK, Rhythmusstörung, Vitium, Herzinsuffizienz, ICD.\nSollte: kardiovaskuläre RF vor mittleren/großen Eingriffen.\nNicht: kleine Eingriffe bei unauffälliger Anamnese (unabhängig vom Alter), asymptomatischer Schrittmacher mit Kontrollen.',
  },
  {
    id: 'ariscat',
    front: 'ARISCAT: Faktoren und Risikogruppen?',
    back: 'Alter · präoperative SpO₂ · Atemwegsinfekt im letzten Monat · Anämie (Hb ≤ 10) · Oberbauch/intrathorakal · OP-Dauer > 2 h · Notfall.\n< 26 Pkt. 1,6 % · 26–44 Pkt. 13,3 % · ≥ 45 Pkt. 42,1 % PPC.',
  },
  {
    id: 'stopbang',
    front: 'STOP-BANG: Fragen und Auswertung?',
    back: 'Snoring · Tired · Observed apnoea · Pressure · BMI > 35 · Age > 50 · Neck > 40 cm · Gender männlich.\n0–2 niedrig · 3–4 intermediär · 5–8 hoch.',
  },
  {
    id: 'labor',
    front: 'Präoperatives Labor: Grundsatz und Minimalstandard?',
    back: 'Kein Routinelabor. Bei Organerkrankung (Herz/Lunge, Leber, Niere, Blut): Hb, Na/K, Kreatinin; Leber zusätzlich ASAT, Bilirubin, aPTT, INR; Blut zusätzlich Leukozyten, Thrombozyten.\nHb bei > 10 % Transfusionsrisiko, Kreatinin vor Hochrisikoeingriffen.',
  },
  {
    id: 'ace-sglt2',
    front: 'ACE-Hemmer/ARB, SGLT-2-Hemmer, Metformin: präoperativ?',
    back: 'ACE-Hemmer/ARB (Hypertonie): OP-Morgen pausieren, bei Herzinsuffizienz fortführen.\nSGLT-2: 24–48 h (kleine), ≥ 72 h (mittlere/große Eingriffe), Cave euglykämische Ketoazidose.\nMetformin: bis Vorabend; 48 h Pause vor Eingriffen mit hohem Hypoxie-/Nieren-/Leberrisiko.',
  },
  {
    id: 'glp1',
    front: 'GLP-1-Rezeptoragonisten präoperativ?',
    back: 'Tägliche Gabe: am OP-Tag pausieren. Wöchentliche Gabe: letzte Dosis eine Woche vorher.\nOhne Pause oder mit GI-Symptomen: als nicht nüchtern betrachten (verzögerte Magenentleerung).',
  },
  {
    id: 'p2y12',
    front: 'Pausen der Thrombozytenaggregationshemmer vor Eingriffen mit hohem Blutungsrisiko?',
    back: 'ASS 7 d (sonst fortführen) · Ticagrelor 3–5 d · Clopidogrel 5 d · Prasugrel 7 d.\nElektive OP: 6 Monate nach elektiver PCI, 12 Monate nach ACS.',
  },
  {
    id: 'vka-bridging',
    front: 'Vitamin-K-Antagonisten und Bridging?',
    back: 'Pause Warfarin 3–5 d, Phenprocoumon 5–8 d, Ziel INR < 1,5.\nBridging nur bei hohem Thromboembolierisiko: mechanische Klappe, CHA₂DS₂-VASc > 6, Thromboembolie/Schlaganfall < 3 Monate, Thrombophilie.\nLetzte NMH-Gabe ≥ 12 h (therapeutisch 24 h) vorher.',
  },
  {
    id: 'doak',
    front: 'DOAK-Pause vor elektiven Eingriffen?',
    back: 'Niedriges Blutungsrisiko: 12–24 h nach letzter Dosis operieren.\nXa-Hemmer: mittel > 24 h, hoch > 48 h.\nDabigatran (renal): je nach GFR 24–48 h (mittel) bzw. 48–96 h (hoch); GFR < 30 nicht indiziert.\nKein Bridging.',
  },
  {
    id: 'nuechtern',
    front: 'Nüchternheitsgrenzen Erwachsene und Kinder?',
    back: 'Erwachsene: klar 2 h · Milch/leichte Mahlzeit 6 h · fettreich 8 h · Kaugummi/Rauchen kein Verschiebungsgrund.\nKinder (ESAIC 2022): klar 1 h · Muttermilch 3 h · Formula/Kuhmilch 4 h · feste Nahrung 6 h.',
  },
  {
    id: 'steroid',
    front: 'Perioperative Steroidsubstitution bei Dauertherapie?',
    back: 'Dauermedikation fortführen (auch am OP-Morgen).\nZusätzlich Hydrocortison: kleiner Eingriff 25 mg · mittlerer 100 mg/24 h · großer 100 mg (Tag 1), 50 mg (Tag 2), 25 mg (Tag 3).',
  },
  {
    id: 'aufklaerung',
    front: 'Aufklärung: zeitliche Wirksamkeit?',
    back: 'Keine Sperrfrist. Bis 6 Wochen wirksam (BGH 2014), ab 3 Monaten kritisch, ab 6 Monaten vollständig neue Aufklärung.\nNeue Befunde mit veränderter Risikoabwägung: immer neue Einwilligung.',
  },
  {
    id: 'schlaganfall',
    front: 'Elektive Operation nach Schlaganfall?',
    back: 'Abstand > 9 Monate (DGAI 2024). Autoregulation vor allem in den ersten 3 Monaten gestört.\nTIA/Schlaganfall < 6 Monate: neurologisches Konsil, Bildgebung, Gefäßdiagnostik.',
  },
  {
    id: 'nikotin-zeitachse',
    front: 'Nikotinkarenz: was passiert wann?',
    back: '12–24 h: CO und Nikotin eliminiert.\n1–2 Wochen: Sekretion und bronchiale Reagibilität vorübergehend erhöht.\n4 Wochen: Zilienfunktion und Wundheilung besser.\n8 Wochen: pulmonales Risiko nahe dem des Nichtrauchers.',
  },
  {
    id: 'nikotin-kurzfristig',
    front: 'Ist ein kurzfristiger Rauchstopp vor der Operation schädlich?',
    back: 'Nein. Metaanalysen haben das nicht bestätigt.\nEs gibt keinen Zeitpunkt, zu dem vom Rauchstopp abzuraten wäre; das Risiko für Wundheilungsstörungen fällt von Beginn an.',
  },
  {
    id: 'alkoholkarenz-nutzen',
    front: 'Welchen Nutzen bringt Alkoholkarenz vor großen Eingriffen?',
    back: 'Vier Wochen bessern Immunfunktion und Gerinnung nachweislich.\nRiskanter Konsum verdoppelt bis verdreifacht die Komplikationsrate (Immunsuppression, Gerinnungsstörung, kardiale Dysfunktion, Entzugsdelir).',
  },
  {
    id: 'mangelernaehrung-praeop',
    front: 'Mangelernährung präoperativ: Erkennung und Konsequenz?',
    back: 'Unbeabsichtigter Gewichtsverlust, niedriger BMI, verminderte Nahrungsaufnahme; strukturiert mit NRS 2002.\n7–14 Tage orale oder enterale Supplementierung vor großen abdominellen Eingriffen senken Wundinfektionen und Anastomoseninsuffizienzen.',
  },
  {
    id: 'vorlaufzeiten-praeop',
    front: 'Vorlaufzeiten der präoperativen Maßnahmen?',
    back: 'Anämieabklärung 4 Wochen (i.v. Eisen wirkt in 2–3 Wochen).\nNikotinkarenz 4–8 Wochen.\nAlkoholkarenz 4 Wochen.\nErnährungstherapie 7–14 Tage.\nTraining 2–4 Wochen.',
  },
  {
    id: 'blutdruck-grenze',
    front: 'Ab welchem Blutdruck wird ein elektiver Eingriff verschoben?',
    back: 'Unter 180 mmHg systolisch und 110 mmHg diastolisch nicht wegen der Hypertonie.\nDarüber individuell; entscheidend sind Endorganschäden, nicht der Einzelwert.\nEine am Vortag begonnene Therapie bringt keinen Nutzen.',
  },
  {
    id: 'hba1c-grenze',
    front: 'Welche Rolle spielt der HbA1c präoperativ?',
    back: 'Über 8,5–9 % spricht bei elektiven Eingriffen für eine Verschiebung zugunsten besserer Einstellung.\nAm OP-Tag zählt der aktuelle Wert: unter 4 mmol/l behandeln, über etwa 10 mmol/l korrigieren, Ketoazidose immer verschieben.',
  },
  {
    id: 'narkoseanamnese-fragen',
    front: 'Welche fünf Fragen gehören in die Anästhesieanamnese?',
    back: 'Schwierigkeiten bei Beatmung oder Intubation · ungewöhnlich langes Aufwachen · Wachheitserlebnisse · schweres Erbrechen · ungeklärtes Fieber oder dunkler Urin nach einer Operation.\nJede bejahte Frage führt zur Suche nach dem Protokoll.',
  },
  {
    id: 'familiaere-risiken',
    front: 'Welche familiären Narkoserisiken werden erfragt?',
    back: 'Maligne Hyperthermie (ungeklärte Zwischenfälle, Fieber).\nPseudocholinesterasemangel (verlängerte Wirkung von Succinylcholin oder Mivacurium).\nPorphyrie (Bauchschmerzattacken, Neuropathie, dunkler Urin).\nMuskelerkrankungen.',
  },
  {
    id: 'triggerfrei-vorgehen',
    front: 'Was heißt triggerfreie Narkose?',
    back: 'Keine volatilen Anästhetika, kein Succinylcholin.\nDantrolen vorbereitet, gespültes oder dafür vorgesehenes Narkosegerät.\nIn-vitro-Kontrakturtestung im Verlauf, sie hält den Eingriff nicht auf.',
  },
  {
    id: 'allergie-dreiteilung',
    front: 'Wie wird eine angegebene „Allergie“ eingeordnet?',
    back: 'Nebenwirkung (z. B. Übelkeit nach Opioid) · Unverträglichkeit · echte Allergie.\nNur die echte Soforttypreaktion (Urtikaria, Bronchospasmus, Kreislaufreaktion innerhalb von Minuten) ändert die Substanzwahl.',
  },
  {
    id: 'perioperative-ausloeser',
    front: 'Häufigste Auslöser perioperativer Anaphylaxie?',
    back: 'Muskelrelaxanzien, Latex, Chlorhexidin, Antibiotika.\nAbklärung: Tryptase sofort und nach 1–2 h, Ausgangswert nach Tagen, Hauttestung nach etwa 6 Wochen.',
  },
  {
    id: 'penicillinlabel-folgen',
    front: 'Warum ist ein unkritisches Penicillinlabel schädlich?',
    back: 'Es führt zu Reserveantibiotika mit schlechterer Wirksamkeit und mehr Nebenwirkungen, damit zu mehr Wundinfektionen.\nÜber 90 % dieser Patienten vertragen Betalaktame nach Abklärung.',
  },
  {
    id: 'patient-ohne-vorgeschichte',
    front: 'Patient ohne jede Vorgeschichte und ohne Befunde: welche Diagnostik?',
    back: 'Keine Routinediagnostik, auch nicht vor größeren Eingriffen, wenn Anamnese und körperliche Untersuchung unauffällig sind.\nEine Untersuchung ohne Fragestellung erzeugt Zufallsbefunde, keine Sicherheit.',
  },
]

export default cards
