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
]

export default cards
