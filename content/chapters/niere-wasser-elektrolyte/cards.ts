import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'fluessigkeitsraeume',
    front: 'Körperflüssigkeitsräume: Anteile und Volumina bei 70 kg?',
    back: 'Gesamtkörperwasser 60 % = 42 l (Frau 50 %)\nIntrazellulär 40 % = 28 l, Leitelektrolyt K⁺ 140 mmol/l\nExtrazellulär 20 % = 14 l, Leitelektrolyt Na⁺ 142 mmol/l\ndavon Interstitium 15 % = 10,5 l, Plasma 5 % = 3,5 l',
  },
  {
    id: 'osmolalitaet',
    front: 'Osmolalität: Berechnung, Normwert und osmolale Lücke?',
    back: 'Osmolalität ≈ 2 · Na⁺ + Glukose + Harnstoff (alle in mmol/l)\nNormal 285 bis 295 mosmol/kg\nOsmolale Lücke = gemessen − berechnet, normal unter 10 mosmol/kg\nGrößere Lücke: Ethanol, Methanol, Ethylenglykol, Mannitol',
  },
  {
    id: 'tonizitaet',
    front: 'Unterschied zwischen Osmolalität und Tonizität?',
    back: 'Osmolalität: alle osmotisch wirksamen Teilchen.\nTonizität: nur die, die die Membran nicht frei passieren und deshalb Wasser verschieben.\nHarnstoff erhöht die Osmolalität, nicht die Tonizität.\nGlukose wird bei Insulinmangel tonisch wirksam.',
  },
  {
    id: 'korrigiertes-natrium',
    front: 'Korrigiertes Natrium bei Hyperglykämie?',
    back: 'Je 5,6 mmol/l (100 mg/dl) Glukose über der Norm steigt das Natrium rechnerisch um 1,6 bis 2,4 mmol/l.\nBehandelt wird die Hyperglykämie, nicht das Natrium.\nUnter Insulin steigt das Natrium und mildert den Osmolalitätsabfall.',
  },
  {
    id: 'infusionsverteilung',
    front: 'Wie verteilen sich 1000 ml Glukose 5 %, Vollelektrolytlösung und Kolloid?',
    back: 'Glukose 5 %: gesamtes Körperwasser, intravasal bleiben etwa 80 ml.\nVollelektrolytlösung: Extrazellulärraum, intravasal etwa 250 ml.\nKolloid: zunächst vollständig intravasal.\nDaher 500 ml intravasales Defizit ≈ 2000 ml Kristalloid.',
  },
  {
    id: 'nierendurchblutung',
    front: 'Nierendurchblutung: Menge, Verteilung und Sauerstoffsituation?',
    back: '1000 bis 1200 ml/min, 20 bis 25 % des HZV, bei 0,4 % des Körpergewichts.\nRinde 90 %, äußeres Mark 9 %, Papille unter 1 %.\nGewebe-PO₂ im Mark nur 10 bis 20 mmHg → dicker aufsteigender Schenkel ischämieempfindlich.',
  },
  {
    id: 'natriumresorption',
    front: 'Natriumrückresorption je Tubulusabschnitt und die Diuretika?',
    back: 'Proximaler Tubulus 65 % (Acetazolamid, Mannitol)\nDicker aufsteigender Schenkel 25 %, Na⁺-K⁺-2Cl⁻ (Furosemid)\nDistaler Tubulus 5 %, Na⁺-Cl⁻ (Thiazide)\nSammelrohr 3 %, ENaC, aldosteronabhängig (Spironolacton, Amilorid)',
  },
  {
    id: 'filtrationsdruck',
    front: 'Effektiver Filtrationsdruck am Glomerulus?',
    back: 'Kapillardruck 48 mmHg − onkotischer Druck 25 mmHg − Druck in der Bowman-Kapsel 10 mmHg ≈ 13 mmHg.\nGFR etwa 120 ml/min = 180 l am Tag, davon 99 % rückresorbiert.\nFiltrationsfraktion etwa 20 %.',
  },
  {
    id: 'autoregulation',
    front: 'Autoregulation der Nierendurchblutung: Bereich und Mechanismen?',
    back: 'Konstant zwischen 80 und 180 mmHg Mitteldruck.\nMyogener Bayliss-Effekt am Vas afferens.\nTubuloglomeruläres Feedback: Macula densa misst Chlorid, setzt Adenosin (Vasokonstriktion) oder Renin frei.\nAngiotensin II verengt das Vas efferens und hält den Filtrationsdruck.',
  },
  {
    id: 'clearance',
    front: 'Clearance: Formel und das Verhalten der Markersubstanzen?',
    back: 'C = (U · V̇) / P\nInulin = GFR (Goldstandard)\nKreatinin überschätzt die GFR um 10 bis 20 % (zusätzliche Sekretion)\nHarnstoff unterschätzt sie (Rückresorption)\nPAH = renaler Plasmafluss',
  },
  {
    id: 'kreatinin-grenzen',
    front: 'Warum ist Kreatinin ein schlechter Frühmarker?',
    back: 'Kreatininblinder Bereich: Anstieg erst ab etwa 50 % GFR-Verlust.\nVerzögerung um 24 bis 48 Stunden nach akuter Schädigung.\nAbhängig von Muskelmasse, Alter, Ernährung.\nDeshalb zusätzlich Urinausscheidung in der KDIGO-Definition.',
  },
  {
    id: 'gegenstrom',
    front: 'Gegenstromprinzip: Aufbau des Markgradienten?',
    back: 'Aufsteigender Schenkel pumpt Salz ohne Wasser heraus → Tubulus hypoton (100), Interstitium hyperton.\nAbsteigender Schenkel verliert Wasser → wird hyperton.\nGegenläufige Strömung multipliziert den Schritt: 300 → 1200 mosmol/kg.\nHarnstoffrezirkulation trägt etwa die Hälfte bei.',
  },
  {
    id: 'adh',
    front: 'Vasopressin: Reize, Rezeptor, Wirkung?',
    back: 'Reize: Osmolalitätsanstieg um 1 bis 2 %, Volumenverlust über 8 bis 10 %, Schmerz, Angst, Übelkeit, Opioide, Operation.\nV₂-Rezeptor am Sammelrohr → cAMP → Aquaporin 2 → Wasserrückresorption.\nMit ADH 1200, ohne ADH 50 mosmol/kg Harnosmolalität.',
  },
  {
    id: 'hormone-niere',
    front: 'Die vier Hormone der Volumen- und Osmoregulation?',
    back: 'ADH: Wasser zurück (Sammelrohr, V₂, Aquaporin 2)\nAldosteron: Na⁺ zurück, K⁺ und H⁺ hinaus (ENaC)\nAngiotensin II: Vas efferens enger, proximale Na⁺-Resorption, Durst\nANP/BNP: Natriurese, hemmt Renin und Aldosteron',
  },
  {
    id: 'hyponatriaemie-diagnostik',
    front: 'Hyponatriämie: drei diagnostische Schritte?',
    back: '1. Osmolalität: nur unter 275 mosmol/kg echte hypotone Form.\n2. Volumenstatus: hypovolämisch, euvolämisch (SIADH), hypervolämisch.\n3. Urin: Osmolalität unter 100 = Wasserintoxikation, darüber ADH-Wirkung; Urin-Na unter 30 = Volumenmangel, über 40 = SIADH oder Diuretika.',
  },
  {
    id: 'hyponatriaemie-therapie',
    front: 'Hyponatriämie: Therapie nach Symptomatik?',
    back: 'Akut symptomatisch: 100 bis 150 ml NaCl 3 % über 10 bis 20 min, bis zu 2 Wiederholungen, Ziel +4 bis 6 mmol/l.\nChronisch: Ursache behandeln, Flüssigkeitsrestriktion beim SIADH.\nGrenze in beiden Fällen: 8 bis 10 mmol/l in 24 h.',
  },
  {
    id: 'adrogue-madias',
    front: 'Adrogué-Madias-Formel?',
    back: 'ΔNa je Liter = (Na_Infusion − Na_Serum) / (Gesamtkörperwasser + 1)\nNaCl 3 % = 513 mmol/l · NaCl 0,9 % = 154 · NaCl 0,45 % = 77 · Glukose 5 % = 0\nSchätzung ohne laufende Verluste; Kontrolle des Serumnatriums bleibt nötig.',
  },
  {
    id: 'ods',
    front: 'Osmotisches Demyelinisierungssyndrom: Auslöser, Klinik, Risikogruppen?',
    back: 'Auslöser: Korrektur einer chronischen Hyponatriämie um mehr als 8 bis 10 mmol/l in 24 h.\nLatenz 2 bis 6 Tage, dann Dysarthrie, Dysphagie, Para- bis Tetraparese, Locked-in.\nRisiko: Alkoholkrankheit, Mangelernährung, Leberkrankheit, Hypokaliämie.',
  },
  {
    id: 'hypernatriaemie',
    front: 'Hypernatriämie: Ursachen und Berechnung des Defizits?',
    back: 'Ursachen: ungenügende Zufuhr, Diabetes insipidus, osmotische Diurese, Mannitol.\nDefizit = Gesamtkörperwasser · (Na_ist/140 − 1)\nErsatz über 48 h, höchstens 8 bis 10 mmol/l Änderung am Tag, zuzüglich laufender Verluste.',
  },
  {
    id: 'kalium-verteilung',
    front: 'Kalium: Bestand und Faktoren der Verteilung?',
    back: 'Bestand 50 mmol/kg = 3500 mmol, davon 98 % intrazellulär (nur 70 mmol extrazellulär).\nIn die Zelle: Insulin, β₂-Mimetika, Alkalose, Aldosteron.\nAus der Zelle: Azidose, Succinylcholin, Zellzerfall, Hyperosmolalität, β-Blocker.',
  },
  {
    id: 'hyperkaliaemie-therapie',
    front: 'Hyperkaliämie: Therapie nach Wirkebene?',
    back: 'Membran: Calciumgluconat 10 %, 10 bis 30 ml, 1 bis 3 min, senkt Kalium nicht.\nVerschiebung: 10 IE Insulin in 50 ml Glukose 50 % (15 bis 30 min), Salbutamol 10 bis 20 mg inhalativ.\nElimination: Furosemid bei erhaltener Funktion, Dialyse.\nBikarbonat nur bei metabolischer Azidose.',
  },
  {
    id: 'succinylcholin-kalium',
    front: 'Succinylcholin und Kalium: Anstieg und Kontraindikationen?',
    back: 'Regelhaft +0,5 mmol/l.\nMehrfach erhöht bei Hochregulation extrajunktionaler Rezeptoren: Verbrennung ab 24 bis 48 h, Denervierung (Querschnitt, Schlaganfall, GBS), längere Immobilisation, Myopathie.\nDort kontraindiziert, Gefahr des Kreislaufstillstands.',
  },
  {
    id: 'kdigo',
    front: 'KDIGO-Stadien der akuten Nierenschädigung?',
    back: '1: Kreatinin 1,5- bis 1,9-fach oder +0,3 mg/dl; Urin unter 0,5 ml/kg/h über 6 bis 12 h\n2: 2,0- bis 2,9-fach; Urin unter 0,5 ml/kg/h über mehr als 12 h\n3: ab 3,0-fach, ab 4,0 mg/dl oder Nierenersatz; Urin unter 0,3 ml/kg/h über 24 h oder Anurie über 12 h',
  },
  {
    id: 'aki-differenzierung',
    front: 'Prärenal oder intrarenal: welche Befunde trennen sie?',
    back: 'Prärenal: Urinosmolalität über 500, Urin-Na unter 20 mmol/l, FENa unter 1 %, FEHarnstoff unter 35 %.\nIntrarenal: Urin isoton, Urin-Na über 40 mmol/l, FENa über 2 %, FEHarnstoff über 50 %.\nUnter Schleifendiuretika nur die FEHarnstoff verwerten.',
  },
  {
    id: 'nierenschutz',
    front: 'Perioperativer Nierenschutz: was wirkt, was nicht?',
    back: 'Wirksam: Perfusionsdruck nahe am Ausgangswert halten, Hypovolämie und Volumenüberladung vermeiden, nephrotoxische Medikamente pausieren, Obstruktion ausschließen, HES beim kritisch Kranken meiden.\nNicht wirksam: Dopamin in Nierendosis, Furosemid als Schutz, Mannitol, Routineprophylaxe vor Kontrastmittel über Hydrierung hinaus.',
  },
  {
    id: 'pharmaka-niereninsuffizienz',
    front: 'Anästhetika bei Niereninsuffizienz: was bevorzugen, was meiden?',
    back: 'Opioide: Sufentanil und Remifentanil unbedenklich; Morphin (M6G) und Pethidin (Norpethidin) kumulieren.\nRelaxanzien: Atracurium und Cisatracurium (Hofmann-Elimination) bevorzugen, Pancuronium und Rocuronium verlängert.\nSugammadex wirkt, wird aber renal verzögert eliminiert.',
  },
  {
    id: 'harnstoff-rezirkulation',
    front: 'Harnstoffrezirkulation und ihre Bedeutung?',
    back: 'Frei filtriert, proximal 40–50 % mit dem Wasser zurück.\nTerminales Sammelrohr unter ADH durchlässig → Harnstoff ins innere Mark.\nTrägt etwa die Hälfte der 1200 mosmol/kg an der Papillenspitze.\nEiweißarme Ernährung verschlechtert die Konzentrierungsfähigkeit.',
  },
  {
    id: 'harnstoff-kreatinin',
    front: 'Warum steigt Harnstoff bei Hypovolämie stärker als Kreatinin?',
    back: 'Harnstoff folgt dem rückresorbierten Wasser, Kreatinin nicht.\nHoher Quotient: Hypovolämie, gastrointestinale Blutung, Katabolismus, Steroide.\nProduktion etwa 420 mmol/Tag, Anstieg bei Anurie etwa 10 mmol/l je Tag.',
  },
  {
    id: 'glukose-schwelle',
    front: 'Nierenschwelle für Glukose?',
    back: 'Etwa 11 mmol/l, maximale Rückresorption etwa 2 mmol/min (375 mg/min).\nSGLT2 etwa 90 %, SGLT1 etwa 10 %, sekundär aktiv über den Na⁺-Gradienten.\nHohe GFR senkt die Schwelle (Schwangerschaft), niedrige hebt sie.\nÜbergang weich (Splay).',
  },
  {
    id: 'sglt2-perioperativ',
    front: 'SGLT2-Hemmer perioperativ?',
    back: 'Risiko: euglykäme Ketoazidose — Azidose mit vergrößerter Anionenlücke bei normalem Blutzucker.\nDiagnose über Ketonkörper, nicht über den Blutzucker.\nEmpfehlungen zum Pausieren uneinheitlich, meist 3 Tage (Ertugliflozin 4).\nVor Notfalleingriffen sofort absetzen.',
  },
  { id: 'kalzium-fraktionen', front: 'Kalzium im Serum: Verteilung der Fraktionen?', back: 'Etwa 50 % ionisiert (wirksam) · 40 % an Albumin gebunden · 10 % an Zitrat, Laktat, Bikarbonat komplexiert.\nGemessen wird das ionisierte Kalzium in der BGA.' },
  { id: 'kalzium-albumin-alkalose', front: 'Wie wirken Hypalbuminämie und Alkalose auf das Kalzium?', back: 'Hypalbuminämie: Gesamtkalzium niedrig, ionisiertes normal → korrigiertes Kalzium = Gesamt + 0,02 × (40 − Albumin in g/l).\nAlkalose: Gesamtkalzium normal, ionisiertes niedrig → Tetanie bei Hyperventilation.' },
  { id: 'kalzium-diuretika', front: 'Welche Diuretika steigern, welche senken die Kalziumausscheidung?', back: 'Schleifendiuretika steigern sie (Therapie der Hyperkalzämie), weil die parazelluläre Triebkraft im aufsteigenden Schenkel wegfällt.\nThiazide senken sie (Therapie der Hyperkalziurie).' },
  { id: 'hypokalzaemie-klinik', front: 'Hypokalzämie: Klinik, perioperative Ursachen, Therapie?', back: 'Periorale und digitale Parästhesien, Tetanie, QT-Verlängerung, Hypotonie.\nUrsachen: Massivtransfusion (Zitrat), Schilddrüsen- und Nebenschilddrüsenchirurgie, Pankreatitis.\n10–20 ml Kalziumglukonat 10 % langsam.' },
  { id: 'hyperkalzaemie-therapie', front: 'Hyperkalzämie: Klinik und Therapie?', back: 'Übelkeit, Obstipation, Polyurie mit Exsikkose, Verwirrtheit, verkürzte QT-Zeit.\nTherapie in dieser Reihenfolge: Volumen, dann Schleifendiuretikum, dann Bisphosphonat.' },
  { id: 'magnesium-wirkung', front: 'Magnesium: Wirkprofil in der Anästhesie?', back: 'Physiologischer Kalziumantagonist: hemmt präsynaptisch die Acetylcholinfreisetzung, senkt den Gefäßwiderstand, stabilisiert die Erregungsausbreitung.\nVerstärkt und verlängert nicht depolarisierende Relaxanzien → Dosis senken, Relaxometrie.' },
  { id: 'magnesium-indikationen', front: 'Etablierte Indikationen für Magnesium?', back: 'Eklampsie: 4–6 g über 20 min, dann 1–2 g/h.\nTorsade de pointes.\nSchwerer Asthmaanfall.' },
  { id: 'hypermagnesiaemie-stufen', front: 'Hypermagnesiämie: Reihenfolge der Symptome und Antidot?', back: 'Verlust der Muskeleigenreflexe ab etwa 4 mmol/l · Atemlähmung ab 6 mmol/l · darüber Herzstillstand.\nAntidot: Kalzium.' },
  { id: 'magnesium-refraktaer', front: 'Warum bleibt eine Hypokaliämie manchmal therapierefraktär?', back: 'Wegen einer unerkannten Hypomagnesiämie; sie unterhält auch die Hypokalzämie.\nMagnesium mitbestimmen und zuerst ausgleichen.' },
  { id: 'phosphat-tubulus', front: 'Wo und wie wird Phosphat zurückresorbiert?', back: 'Zu etwa 80 % im proximalen Tubulus über einen natriumgekoppelten Transporter.\nGehemmt durch Parathormon und FGF 23.' },
  { id: 'hypophosphataemie-ursachen', front: 'Hypophosphatämie: Ursachen und Folgen?', back: 'Refeeding, Alkoholentzug, Insulintherapie, respiratorische Alkalose, Nierenersatzverfahren.\nUnter 0,3 mmol/l: Zwerchfell- und Myokardschwäche, vermindertes 2,3-BPG → erschwerte O₂-Abgabe, verzögertes Weaning.' },
  { id: 'zitrat-massivtransfusion', front: 'Warum wird bei Massivtransfusion das ionisierte Kalzium überwacht?', back: 'Zitrat bindet ionisiertes Kalzium und Magnesium; bei Leberfunktionsstörung, Hypothermie und hoher Transfusionsgeschwindigkeit reicht der Zitratabbau nicht.\nZiel: ionisiertes Kalzium über 1,0 mmol/l.' },
  { id: 'niere-endokrin', front: 'Drei hormonelle Leistungen der Niere?', back: 'Renin aus dem juxtaglomerulären Apparat (Druck, NaCl an der Macula densa, Sympathikus).\nErythropoetin aus peritubulären Fibroblasten.\n1α-Hydroxylase des proximalen Tubulus → Calcitriol.' },
  { id: 'renale-osteopathie', front: 'Wie entsteht die renale Osteopathie, und was folgt daraus für die Anästhesie?', back: 'Calcitriolmangel → verminderte enterale Kalziumaufnahme → Hypokalzämie plus Hyperphosphatämie → sekundärer Hyperparathyreoidismus.\nFolge: erhöhtes Frakturrisiko bei der Lagerung, Gefäßverkalkung mit erschwerter Punktion.' },
  { id: 'ekg-kalium-kalzium', front: 'EKG: Kalium- gegen Kalziumstörung?', back: 'Hyperkaliämie: spitze T-Wellen → flache P-Welle → breiter QRS → Sinuswelle.\nHypokaliämie: flache T, ST-Senkung, U-Welle, Torsade-Neigung.\nKalzium wirkt auf die ST-Strecke: Hypokalzämie verlängert, Hyperkalzämie verkürzt die QT-Zeit.' },
]

export default cards
