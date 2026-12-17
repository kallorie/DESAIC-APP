import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'bg-hi',
    front: 'Herzinsuffizienz: perioperatives Vorgehen?',
    back: 'Elektiv erst nach Rekompensation; Betablocker weiter, ACE-Hemmer/ARNI am OP-Tag oft pausieren, SGLT2-Hemmer 3 Tage vorher; titrierte Einleitung.',
  },
  {
    id: 'bg-sglt2',
    front: 'Warum SGLT2-Hemmer pausieren?',
    back: 'Gefahr der euglykämischen Ketoazidose; etwa 3 Tage vorher absetzen.',
  },
  {
    id: 'bg-ph-def',
    front: 'Pulmonale Hypertonie: Definition?',
    back: 'mPAP über 20 mmHg in Ruhe.',
  },
  {
    id: 'bg-ph-trigger',
    front: 'Was steigert den PVR perioperativ?',
    back: 'Hypoxie, Hyperkapnie, Azidose, Schmerz, flache Narkose, Hypothermie, Überblähung, hoher PEEP.',
  },
  {
    id: 'bg-ph-ther',
    front: 'Pulmonale Hypertonie: Narkoseprinzipien?',
    back: 'Oxygenierung, Normokapnie, tiefe Analgesie, moderater PEEP, Systemdruck mit Noradrenalin/Vasopressin; iNO oder Prostazyklin; Dauertherapie fortführen.',
  },
  {
    id: 'bg-rv-spirale',
    front: 'Rechtsventrikuläre Spirale?',
    back: 'Nachlast steigt, RV dilatiert, Systemdruck fällt, RV-Koronarperfusion sinkt, Ischämie, weiterer Abfall.',
  },
  {
    id: 'bg-cied-anam',
    front: 'CIED: präoperative Fragen?',
    back: 'Gerätetyp, Indikation, Abhängigkeit, Batteriestatus, letzte Kontrolle, Magnetverhalten.',
  },
  {
    id: 'bg-magnet-sm',
    front: 'Magnet auf Schrittmacher?',
    back: 'Meist asynchrone Stimulation mit fester Frequenz (VOO/DOO).',
  },
  {
    id: 'bg-magnet-icd',
    front: 'Magnet auf ICD?',
    back: 'Unterdrückt Tachykardietherapie, ändert die Stimulation nicht; bei Abhängigkeit umprogrammieren.',
  },
  {
    id: 'bg-emi',
    front: 'Elektromagnetische Störung bei CIED: Folgen und Prävention?',
    back: 'SM-Inhibition, inadäquate ICD-Schocks; bipolar, kurze Impulse, Neutralelektrode so, dass der Strompfad nicht durchs Aggregat geht.',
  },
  {
    id: 'bg-copd',
    front: 'COPD: Narkoseführung?',
    back: 'Bronchodilatatoren weiter, Regionalverfahren, lange Exspiration, Ziel-paCO₂ = Ausgangswert.',
  },
  {
    id: 'bg-adip-atem',
    front: 'Adipositas: Atemweg und Beatmung?',
    back: 'FRC vermindert, rasche Entsättigung; Präoxygenierung halbsitzend mit CPAP, Rampenlagerung, PEEP, VT nach Idealgewicht.',
  },
  {
    id: 'bg-scalars',
    front: 'Gewichtsbezüge bei Adipositas?',
    back: 'Einleitungshypnotika und Opioide: LBW; Rocuronium: IBW; Succinylcholin, Sugammadex: TBW; Propofol-Erhaltung: TBW titriert.',
  },
  {
    id: 'bg-abw',
    front: 'Adjustiertes Körpergewicht?',
    back: 'IBW + 0,4 × (TBW − IBW).',
  },
  {
    id: 'bg-osa',
    front: 'Obstruktive Schlafapnoe perioperativ?',
    back: 'STOP-Bang-Screening, CPAP mitbringen, Opioide sparen, Regionalverfahren, Überwachung bei hohem Risiko.',
  },
  {
    id: 'bg-ohs',
    front: 'Adipositas-Hypoventilationssyndrom?',
    back: 'BMI über 30 mit Tageshyperkapnie ohne andere Ursache; oft pulmonale Hypertonie.',
  },
  {
    id: 'bg-ckd',
    front: 'Chronische Niereninsuffizienz: Probleme?',
    back: 'Hyperkaliämie, Azidose, Anämie, urämische Thrombozytopathie, Hypervolämie, Hypertonie.',
  },
  {
    id: 'bg-ckd-drugs',
    front: 'Anästhetika bei Niereninsuffizienz?',
    back: 'Günstig: Cisatracurium, Remifentanil, Fentanyl, Propofol. Meiden: Morphin, Pethidin, Gabapentinoide, NSAR.',
  },
  {
    id: 'bg-sux-ckd',
    front: 'Succinylcholin bei Niereninsuffizienz?',
    back: 'Kaliumanstieg etwa 0,5 mmol/l; nur bei normalem Kalium.',
  },
  {
    id: 'bg-zirrhose',
    front: 'Leberzirrhose: anästhesiologische Probleme?',
    back: 'Gerinnung neu austariert, Thrombopenie, Aszites, Hypoalbuminämie, hyperdynamer Kreislauf, Enzephalopathie, hepatorenales Syndrom.',
  },
  {
    id: 'bg-zirrhose-pk',
    front: 'Pharmakokinetik bei Zirrhose?',
    back: 'Mehr freier Anteil (Hypoalbuminämie), größeres Verteilungsvolumen, geringere Clearance; Benzodiazepine meiden.',
  },
  {
    id: 'bg-parkinson',
    front: 'Parkinson perioperativ?',
    back: 'L-Dopa ohne Pause (Sonde, Rotigotin); keine Dopaminantagonisten; Ondansetron oder Domperidon.',
  },
  {
    id: 'bg-epilepsie',
    front: 'Epilepsie perioperativ?',
    back: 'Antiepileptika weiter; Enzyminduktion beschleunigt Abbau von Relaxanzien und Opioiden.',
  },
  {
    id: 'bg-serotonin',
    front: 'Serotoninsyndrom: Auslöser in der Anästhesie?',
    back: 'Pethidin, Tramadol, hochdosiertes Fentanyl, Ondansetron, Methylenblau bei SSRI oder MAO-Hemmern.',
  },
  {
    id: 'bg-maoi',
    front: 'MAO-Hemmer: Interaktionen?',
    back: 'Kein Pethidin; indirekte Sympathomimetika (Ephedrin) können hypertensive Krisen auslösen; direkte Pressoren vorsichtig.',
  },
  {
    id: 'bg-lithium',
    front: 'Lithium perioperativ?',
    back: 'Geringe therapeutische Breite; Spiegel steigt bei Natriummangel, Diuretika, NSAR; verlängert Relaxanzienwirkung.',
  },
  {
    id: 'bg-alkohol',
    front: 'Chronischer Alkoholkonsum?',
    back: 'Mehrbedarf an Anästhetika, Organschäden, Entzugsdelir ab Tag 2–3; Thiamin und Entzugsprophylaxe.',
  },
  {
    id: 'bg-substitution',
    front: 'Opioidsubstitution perioperativ?',
    back: 'Methadon oder Buprenorphin als Basis weiter, zusätzlich multimodale Analgesie und Regionalverfahren.',
  },
  {
    id: 'bg-ra',
    front: 'Rheumatoide Arthritis: Atemweg?',
    back: 'Atlantoaxiale Instabilität, eingeschränkte Mundöffnung, Krikoarytänoidarthritis; Intubation mit minimaler HWS-Bewegung.',
  },
  {
    id: 'bg-sichelzelle',
    front: 'Sichelzellkrankheit perioperativ?',
    back: 'Hypoxie, Azidose, Hypothermie, Dehydratation, Stase vermeiden; Hb auf etwa 100 g/l transfundieren; akutes Thoraxsyndrom.',
  },
  {
    id: 'bg-porphyrie',
    front: 'Akute Porphyrie: Trigger und sichere Medikamente?',
    back: 'Trigger: Barbiturate, Etomidat, Enzyminduktoren, Fasten. Sicher: Propofol, Opioide, Relaxanzien, Lokalanästhetika. Therapie: Hämin, Glukose.',
  },
  {
    id: 'bg-t21',
    front: 'Trisomie 21: anästhesiologische Probleme?',
    back: 'Große Zunge, enge Atemwege, subglottische Stenose, AV-Septumdefekt, atlantoaxiale Instabilität, Bradykardie unter Sevofluran.',
  },
  {
    id: 'bg-anaemie-praeop',
    front: 'Präoperative Anämie: Grenzwerte und Vorgehen?',
    back: 'Hb < 13 g/dl (Männer), < 12 g/dl (Frauen).\n3–4 Wochen vorher abklären: Ferritin, Transferrinsättigung, B₁₂, Folsäure, Niere.\nEisenmangel: i.v. Eisen.',
  },
  {
    id: 'bg-anaemie-kompensation',
    front: 'Wie kompensiert der Körper eine chronische Anämie?',
    back: 'Höheres Herzzeitvolumen.\nRechtsverschiebung der O₂-Bindungskurve (2,3-BPG).\nHöhere O₂-Extraktion.',
  },
  {
    id: 'bg-polyzythaemie',
    front: 'Polycythaemia vera perioperativ?',
    back: 'Hohe Viskosität, Thrombosen, Infarkte.\nVor elektiven Eingriffen Aderlass auf Hkt < 45 %.\nHydratation, Thromboseprophylaxe.',
  },
  {
    id: 'bg-methb-klinik',
    front: 'Methämoglobinämie: Schwellen?',
    back: 'Normal ≤ 1 %.\nAb 15 %: Zyanose.\n30–40 %: Gewebehypoxie.\n> 70 %: meist letal.',
  },
  {
    id: 'bg-methb-diagnose',
    front: 'Methämoglobinämie: Messung?',
    back: 'Pulsoxymetrie bleibt um 85 %, paO₂ normal.\nDiagnose durch Kooxymetrie der Blutgasanalyse.',
  },
  {
    id: 'bg-methb-therapie',
    front: 'Methämoglobinämie: Therapie?',
    back: 'Auslöser absetzen, O₂.\nMethylenblau 1–2 mg/kg über 5 min bei Symptomen oder > 20–30 %.\nG6PD-Mangel: Ascorbinsäure, Austauschtransfusion.',
  },
  {
    id: 'bg-g6pd',
    front: 'G6PD-Mangel: Auslöser einer Hämolyse?',
    back: 'Infektion, Azidose, Favabohnen.\nPrimaquin, Dapson, Sulfonamide, Nitrofurantoin, Rasburicase, Prilocain, Methylenblau.',
  },
  {
    id: 'bg-tx-allgemein',
    front: 'Transplantierte Patienten: allgemeine Regeln?',
    back: 'Immunsuppression ohne Pause, Spiegel.\nAsepsis; Infektzeichen abgeschwächt.\nSteroid-Stressdosis; nephrotoxische Substanzen meiden.',
  },
  {
    id: 'bg-htx-physiologie',
    front: 'Physiologie des transplantierten Herzens?',
    back: 'Denerviert, Ruhefrequenz 90–100/min.\nHZV über Frank-Starling, Katecholamine erst nach Minuten.\nKeine Angina bei Ischämie.',
  },
  {
    id: 'bg-htx-medikamente',
    front: 'Herztransplantat: welche Medikamente wirken auf die Frequenz?',
    back: 'Unwirksam: Atropin, Glycopyrrolat, Neostigmin, Pancuronium.\nWirksam: Adrenalin, Isoprenalin, Orciprenalin, Dobutamin.',
  },
  {
    id: 'bg-ltx',
    front: 'Besonderheiten nach Lungentransplantation?',
    back: 'Kein Hustenreflex unter der Anastomose.\nGestörte Clearance, fehlende Lymphdrainage: Flüssigkeit restriktiv.\nTubus nicht über die Anastomose.',
  },
  {
    id: 'bg-child-pugh-letalitaet',
    front: 'Child-Pugh: Kriterien und Letalität abdomineller Eingriffe?',
    back: 'Bilirubin, Albumin, INR, Aszites, Enzephalopathie (je 1–3).\nA (5–6): ~10 %.\nB (7–9): ~30 %.\nC (10–15): 75–80 %.',
  },
  {
    id: 'bg-dialyse-timing',
    front: 'Dialysepatient: zeitliche Planung?',
    back: 'Eingriff etwa 24 h nach der letzten Dialyse.\nKalium < 5,5 mmol/l, Trockengewicht dokumentieren.\nShuntarm schonen.',
  },
  {
    id: 'bg-alkoholentzug',
    front: 'Alkoholentzug: Zeitverlauf und Therapie?',
    back: 'Entzug 6–24 h, Krampfanfälle 12–48 h, Delirium tremens 48–96 h.\nBenzodiazepine, Clonidin/Dexmedetomidin, Haloperidol.\nThiamin vor Glukose.',
  },
]

export default cards
