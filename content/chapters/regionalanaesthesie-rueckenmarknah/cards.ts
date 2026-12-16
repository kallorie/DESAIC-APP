import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'conus',
    front: 'Ende von Rückenmark und Duralsack beim Erwachsenen und Neugeborenen?',
    back: 'Rückenmark: Erwachsener L1/2 (3 % L2/3), Neugeborenes L3/4.\nDuralsack: Erwachsener S1–S2, Kind S3, Neugeborenes S4.\nSpinalanästhesie beim Erwachsenen nicht oberhalb L3, beim Kind nicht oberhalb L4.',
  },
  {
    id: 'schichten',
    front: 'Schichten bei medianem lumbalem Zugang?',
    back: 'Haut → Subkutis → Lig. supraspinale → Lig. interspinale → Lig. flavum → Periduralraum → Dura mater → Arachnoidea → Subarachnoidalraum.',
  },
  {
    id: 'landmarken',
    front: 'Dermatom-Landmarken für die Blockadehöhe?',
    back: 'Th4 Mamillen · Th6 Xiphoid · Th10 Nabel · L1 Leiste · S2–S5 perianal.\nSectio Th4, TUR-P/Hüfte Th10, Knie L1–Th12, Sattelblock S1.',
  },
  {
    id: 'differenzial',
    front: 'Differenzialblockade bei Spinal- und Epiduralanästhesie?',
    back: 'Spinal: Sympathikus 2–4 Segmente über sensibel, Motorik 1–4 Segmente darunter.\nEpidural: Sympathikus 0–1 Segment darüber, Motorik 3–6 Segmente darunter.\nSympathikolyse setzt zuerst ein und hält am längsten an.',
  },
  {
    id: 'hypotonie',
    front: 'Mechanismus und Therapie der Hypotonie unter Spinalanästhesie?',
    back: 'Venöses Pooling → Vorlast ↓ (wichtigster Mechanismus), SVR ↓ nur 15–18 %, bei hoher Blockade Bradykardie (Th1–Th4).\nTherapie: α-Agonist (Phenylephrin, Noradrenalin), Akrinor/Ephedrin, Co-Load, Beine hoch; Atropin bei Bradykardie, Adrenalin bei schwerer Bradykardie/Asystolie.',
  },
  {
    id: 'bradykardie-risiko',
    front: 'Risikofaktoren für Bradykardie unter Spinalanästhesie?',
    back: 'Ausgangsfrequenz unter 60/min, ASA I, Alter unter 50 Jahre, β-Blocker, PR-Verlängerung, sensible Höhe über Th6.',
  },
  {
    id: 'ausbreitung',
    front: 'Wichtigste Faktoren der Ausbreitung einer Spinalanästhesie?',
    back: 'Barizität · Lagerung in den ersten Minuten · Dosis (mg) · lumbales Liquorvolumen (↓ in Schwangerschaft, Adipositas → höhere Ausbreitung).\nGeringer Einfluss: Punktionshöhe, Injektionsgeschwindigkeit, Größe, Gewicht.',
  },
  {
    id: 'hyperbar',
    front: 'Wo sammelt sich hyperbares Lokalanästhetikum in Rückenlage, und warum?',
    back: 'Um Th5/6, dem tiefsten Punkt der Brustkyphose. Die Lendenlordose (höchster Punkt L3) wirkt als Wasserscheide.\nSitzend belassen → Sattelblock.',
  },
  {
    id: 'spinal-vs-epidural',
    front: 'Spinal- vs. Epiduralanästhesie: Was bestimmt die Ausbreitung?',
    back: 'Spinal: Dosis, Barizität, Lagerung.\nEpidural: Volumen (1–2 ml je Segment), Konzentration bestimmt die Dichte, Lagerung kaum.',
  },
  {
    id: 'testdosis',
    front: 'Testdosis bei Epiduralkatheter: Zusammensetzung und Interpretation?',
    back: 'z. B. 3 ml Lidocain 2 % mit Adrenalin 15 µg.\nIntrathekal: motorische Blockade in 3–5 min.\nIntravasal: HF-Anstieg über 10–20/min innerhalb 1 min (unzuverlässig unter β-Blocker, in Narkose, in der Wehe).',
  },
  {
    id: 'intrathekales-morphin',
    front: 'Intrathekales Morphin vs. Sufentanil?',
    back: 'Sufentanil/Fentanyl: lipophil, schneller Beginn, kurze Wirkung, segmental.\nMorphin: hydrophil, steigt im Liquor nach kranial, 12–24 h Analgesie, späte Atemdepression nach 6–12 h → Überwachung.',
  },
  {
    id: 'kontraindikationen',
    front: 'Absolute Kontraindikationen rückenmarknaher Verfahren?',
    back: 'Ablehnung · Infektion an der Punktionsstelle · manifeste Gerinnungsstörung bzw. Antikoagulation ohne Pause · unkorrigierte Hypovolämie/Schock · erhöhter intrakranieller Druck.',
  },
  {
    id: 'nmh-intervalle',
    front: 'Intervalle für Heparine vor und nach rückenmarknaher Punktion bzw. Katheterentfernung?',
    back: 'UFH prophylaktisch: 4 h davor, 1 h danach.\nNMH prophylaktisch: 12 h davor, 4 h danach.\nNMH therapeutisch: 24 h davor, 4 h danach.\n(normale Nierenfunktion)',
  },
  {
    id: 'doak-intervalle',
    front: 'Intervalle für DOAK und Thrombozytenhemmer vor rückenmarknaher Punktion?',
    back: 'Rivaroxaban/Apixaban prophylaktisch 22–30 h, therapeutisch 2–3 Tage (ESAIC/ESRA: 36 h bzw. 72 h), Dabigatran nierenabhängig länger.\nClopidogrel 5–7 Tage · Prasugrel 7 Tage · Ticagrelor 5 Tage · ASS allein: keine Pause.',
  },
  {
    id: 'pdph',
    front: 'Postpunktioneller Kopfschmerz: Kriterien, Risikofaktoren, Therapie?',
    back: 'Lageabhängig (schlechter innerhalb 15 min nach Aufrichten), Beginn bis 5 Tage nach Punktion; Nackensteife, Tinnitus, Photophobie, Doppelbilder (N. VI).\nRisiko: dicke, schneidende Kanüle, jung, weiblich, schwanger.\nTherapie: Analgetika, Flüssigkeit; Blutpatch 15–20 ml (initial über 90 % Erfolg).',
  },
  {
    id: 'haematom',
    front: 'Spinales epidurales Hämatom: Leitsymptom und Vorgehen?',
    back: 'Zunehmende motorische Schwäche (oft schmerzlos), Sensibilitäts- und Sphinkterstörung.\nInfusion stoppen → Neurostatus → keine rasche Besserung: sofort MRT → Dekompression möglichst innerhalb 8 h.',
  },
  {
    id: 'tns-cauda',
    front: 'TNS vs. Cauda-equina-Syndrom?',
    back: 'TNS: Rücken-/Gesäßschmerz ohne Defizit, Lidocain, Steinschnitt, Kniearthroskopie, selbstlimitierend in 1–4 Tagen, NSAR.\nCauda: Sphinkterstörung, Reithosenanästhesie, Paresen; Neurotoxizität hoher Konzentrationen, Pooling über Mikrokatheter.',
  },
  {
    id: 'abszess',
    front: 'Epiduraler Abszess: Risikofaktoren und Zeichen?',
    back: 'Lange Katheterliegedauer, Diabetes, Immunsuppression, mangelnde Asepsis; meist Staphylococcus aureus.\nRötung/Sekret an der Einstichstelle, Rückenschmerz, Fieber, Infektparameter; Defizite spät.\nMRT, Antibiose, ggf. Entlastung.',
  },
  { id: 'an-landmarken', front: 'Wirbelhöhen wichtiger Landmarken?', back: 'Krikoid C6, Vertebra prominens C7, Carina Th4/5, Skapulaspitze Th7, Tuffier-Linie L4/5\nKonus L1/2 (Neugeborene L3), Duralsack S2' },
]

export default cards
