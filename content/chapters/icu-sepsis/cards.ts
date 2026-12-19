import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'sepsis-c1',
    front: 'Sepsis nach Sepsis-3?',
    back: 'Lebensbedrohliche Organdysfunktion durch fehlregulierte Wirtsantwort auf Infektion.\nSOFA-Anstieg ≥ 2 Punkte.\nLetalität über 10 %.',
  },
  {
    id: 'sepsis-c2',
    front: 'Septischer Schock?',
    back: 'Trotz Volumen: Vasopressor für MAP ≥ 65 mmHg und Laktat über 2 mmol/l.\nLetalität über 40 %.',
  },
  {
    id: 'sepsis-c3',
    front: 'SOFA: Organsysteme?',
    back: 'Lunge (PaO₂/FiO₂), Gerinnung (Thrombozyten), Leber (Bilirubin), Kreislauf (MAP, Katecholamine), ZNS (GCS), Niere (Kreatinin, Urin).\nJe 0–4 Punkte, max. 24.',
  },
  {
    id: 'sepsis-c4',
    front: 'qSOFA?',
    back: 'Atemfrequenz ≥ 22/min, Bewusstseinsänderung, systolisch ≤ 100 mmHg.\n≥ 2: erhöhtes Sterberisiko.\nNicht als alleiniger Suchtest.',
  },
  {
    id: 'sepsis-c5',
    front: 'Screening im Krankenhaus nach SSC 2026?',
    back: 'NEWS/NEWS2, MEWS oder SIRS statt qSOFA allein.\nStandardisierte Abläufe, Code Sepsis.',
  },
  {
    id: 'sepsis-c6',
    front: 'SIRS-Kriterien?',
    back: 'Temperatur über 38 °C oder unter 36 °C.\nHF über 90/min.\nAF über 20/min oder PaCO₂ unter 32 mmHg.\nLeukozyten über 12 oder unter 4 /nl.',
  },
  {
    id: 'sepsis-c7',
    front: 'Antibiotika-Zeitfenster?',
    back: 'Schock, wahrscheinliche Sepsis: ≤ 1 h.\nMögliche Sepsis ohne Schock: ≤ 3 h nach Abklärung.\nUnwahrscheinlich: zurückstellen, beobachten.',
  },
  {
    id: 'sepsis-c8',
    front: 'Initiale Volumentherapie?',
    back: '≥ 30 ml/kg Kristalloid in 3 h bei Hypoperfusion/Schock.\nBalancierte Lösungen statt NaCl 0,9 %.\nDanach dynamische Parameter, Rekapillarisierungszeit.',
  },
  {
    id: 'sepsis-c9',
    front: 'Fokussanierung?',
    back: 'Möglichst innerhalb von 6 h, am wenigsten invasive wirksame Methode.',
  },
  {
    id: 'sepsis-c10',
    front: 'Ziel-MAP im septischen Schock?',
    back: '65 mmHg (± 5).\nAb 65 Jahren 60–65 mmHg.',
  },
  {
    id: 'sepsis-c11',
    front: 'Vasopressor-Eskalation?',
    back: 'Noradrenalin (peripher beginnen) → + Vasopressin bei steigendem Bedarf → + Adrenalin.\nHydrocortison i. v. (üblich 200 mg/d).',
  },
  {
    id: 'sepsis-c12',
    front: 'Septische Kardiomyopathie mit Minderperfusion?',
    back: 'Dobutamin zusätzlich zu Noradrenalin oder Adrenalin allein.\nKein Levosimendan.',
  },
  {
    id: 'sepsis-c13',
    front: 'Kolloide in der Sepsis?',
    back: 'Kristalloide erste Wahl.\nAlbumin bei großen Volumina oder Zirrhose möglich.\nHES kontraindiziert, Gelatine nicht empfohlen.',
  },
  {
    id: 'sepsis-c14',
    front: 'PAMPs und DAMPs?',
    back: 'PAMPs: Erregerbestandteile (z. B. LPS).\nDAMPs: Moleküle aus geschädigtem Gewebe.\nErkannt durch Toll-like-Rezeptoren.',
  },
  {
    id: 'sepsis-c15',
    front: 'Mechanismen der Vasoplegie?',
    back: 'NO aus induzierbarer NO-Synthase, relativer Vasopressinmangel, verminderte Rezeptorantwort.',
  },
  {
    id: 'sepsis-c16',
    front: 'Endothel in der Sepsis?',
    back: 'Glykokalyxabbau, Kapillarleck, Ödem, Gerinnungsaktivierung bis DIC.',
  },
  {
    id: 'sepsis-c17',
    front: 'β-Laktame: Dosierung?',
    back: 'Zeitabhängige Wirkung (fT über MHK).\nAufsättigung, dann verlängerte oder kontinuierliche Infusion.\nErste Dosis nie reduzieren.',
  },
  {
    id: 'sepsis-c18',
    front: 'Deeskalation?',
    back: 'Nach Erreger und Empfindlichkeit schmaleres Spektrum.\nKürzere Dauer bei saniertem Fokus; PCT zum Beenden.',
  },
  {
    id: 'sepsis-c19',
    front: 'Empirische Zusatzabdeckung?',
    back: 'MRE nur bei hohem Risiko.\nAnaerobier nur bei Risikofaktoren (Perforation, nekrotisierende Weichteilinfektion).\nAntimykotika nicht routinemäßig.',
  },
  {
    id: 'sepsis-c20',
    front: 'Beatmung in der Sepsis?',
    back: 'ARDS: 6 ml/kg IBW, Pplat ≤ 30 cmH₂O, höherer PEEP, Bauchlage über 12 h.\nOhne ARDS: 6–8 ml/kg IBW.\nHFNC vor NIV.',
  },
  {
    id: 'sepsis-c21',
    front: 'Blutzucker, Bicarbonat, Nierenersatz?',
    back: 'Insulin ab 180 mg/dl (10 mmol/l).\nBicarbonat nur bei pH ≤ 7,2 mit AKI.\nNierenersatz nur bei klarer Indikation.',
  },
  {
    id: 'sepsis-c22',
    front: 'Nicht empfohlene Zusatztherapien?',
    back: 'Vitamin C, Vitamin D, Immunglobuline, Blutreinigung, Polymyxin-B-Hämoperfusion, Levosimendan, Terlipressin, Fiebersenkung zur Prognoseverbesserung.',
  },
  {
    id: 'sepsis-c23',
    front: 'Narkoseeinleitung bei Sepsis?',
    back: 'Volumen optimieren, Noradrenalin bereit/laufend, Arterie vorher.\nHypnotikum reduziert und titriert.\nIleuseinleitung; Rocuronium bei Hyperkaliämie.',
  },
  {
    id: 'sepsis-c24',
    front: 'Post-Intensive-Care-Syndrom?',
    back: 'Körperliche, kognitive und psychische Folgen nach Intensivtherapie.\nNachsorge, Rehabilitation, psychische Unterstützung.',
  },
  {
    id: 'sepsis-fokus-haeufigkeit',
    front: 'Häufigkeit der Sepsisfoki?',
    back: 'Lunge etwa 40 % · Abdomen etwa 30 % · Harnwege etwa 10 % · Haut, Weichteile und Katheter der Rest.\nBei etwa einem Fünftel bleibt der Fokus unbekannt – prognostisch ungünstig.',
  },
  {
    id: 'sepsis-sanierung-zeit',
    front: 'Zeitfenster der Fokussanierung?',
    back: 'So früh wie möglich, spätestens 6 bis 12 Stunden nach der Diagnose.\nKein Aufschub: nekrotisierende Weichteilinfektion, mesenteriale Ischämie.\nAusnahme in die andere Richtung: infizierte Pankreasnekrose, bei der Abwarten die Demarkierung abwartet.',
  },
  {
    id: 'sepsis-sanierung-verfahren',
    front: 'Welches Sanierungsverfahren wird gewählt?',
    back: 'Das am wenigsten eingreifende mit gleicher Erfolgsaussicht: perkutane Drainage vor Laparotomie.\nBeim instabilen Patienten Damage Control – kurze erste Operation, geplante Revision.',
  },
  {
    id: 'sepsis-katheterinfekt',
    front: 'Wann ist der zentrale Venenkatheter der Fokus?',
    back: 'Rötung der Einstichstelle, Fieberschübe nach Konnektion, differential time to positivity über 2 Stunden (Katheterblutkultur früher positiv als die periphere).\nBei Staphylococcus aureus, Candida und Pseudomonas wird der Katheter immer entfernt.',
  },
  {
    id: 'sepsis-noso-orte',
    front: 'Die vier Orte nosokomialer Infektionen auf der Intensivstation?',
    back: 'Beatmungsassoziierte Pneumonie · katheterassoziierte Blutstrominfektion · katheterassoziierte Harnwegsinfektion · postoperative Wundinfektion.\nSie entstehen überwiegend endogen aus der eigenen, durch Antibiotika verschobenen Flora.',
  },
  {
    id: 'sepsis-mrsa',
    front: 'MRSA: Mechanismus und Therapie?',
    back: 'Verändertes Penicillin-bindendes Protein PBP2a: alle β-Laktame unwirksam, Cephalosporine eingeschlossen.\nVancomycin, Linezolid, Daptomycin – Daptomycin NICHT bei Pneumonie, da es durch Surfactant inaktiviert wird.\nSanierung von Nase und Haut möglich.',
  },
  {
    id: 'sepsis-mrgn',
    front: '3MRGN gegen 4MRGN?',
    back: 'Vier Leitgruppen: Acylureidopenicilline, Cephalosporine der 3./4. Gruppe, Carbapeneme, Fluorchinolone.\n3MRGN: resistent gegen drei – Carbapeneme bleiben wirksam (meist ESBL).\n4MRGN: resistent gegen alle vier, Carbapenemase (KPC, OXA-48, NDM, VIM) – Reserve: Ceftazidim-Avibactam, Meropenem-Vaborbactam, Cefiderocol.',
  },
  {
    id: 'sepsis-cdiff',
    front: 'Clostridioides difficile: Therapie und Hygiene?',
    back: 'Vancomycin oral oder Fidaxomicin; Metronidazol nur als Ausweichmittel.\nSporen sind alkoholfest: Hände mit Wasser und Seife waschen, Flächen sporozid desinfizieren.',
  },
  {
    id: 'sepsis-stewardship',
    front: 'Die fünf Hebel des Antibiotic Stewardship?',
    back: 'Indikation (Kolonisation ist keine Infektion) · Deeskalation nach 48–72 h · Dauer (meist 7 Tage bei saniertem Fokus) · therapeutisches Drug Monitoring · Procalcitonin zum Beenden, nicht zum Beginnen.',
  },
  {
    id: 'sepsis-candida-score',
    front: 'Candida-Score nach León?',
    back: 'Kolonisation an mehreren Orten (1) · Operation bei Aufnahme (1) · parenterale Ernährung (1) · schwere Sepsis oder Schock (2).\nAb 3 Punkten Antimykotikum erwägen; darunter etwa 2 %, darüber etwa 14 % invasive Infektion.',
  },
  {
    id: 'sepsis-candida-therapie',
    front: 'Therapie der invasiven Candidainfektion?',
    back: 'Instabiler Patient oder Azolvorbehandlung: Echinocandin (Caspofungin, Anidulafungin, Micafungin) – wirkt auch gegen C. glabrata und C. krusei.\nStabiler Patient ohne Vorbehandlung: Fluconazol; C. krusei ist primär resistent.\nEchinocandine erreichen Urin und Auge schlecht.',
  },
  {
    id: 'sepsis-candidaemie-pflicht',
    front: 'Was gehört zu jeder Candidämie?',
    back: 'Spiegelung des Augenhintergrunds (Endophthalmitis) · Entfernung oder Wechsel zentraler Katheter · tägliche Blutkulturen bis zur Negativierung.\nAb der ersten negativen Kultur zählen zwei Wochen Therapiedauer.',
  },
  {
    id: 'sepsis-aspergillose',
    front: 'Invasive Aspergillose beim Intensivpatienten?',
    back: 'Nicht nur bei Neutropenie: auch unter Steroidtherapie, bei fortgeschrittener COPD, nach Lebertransplantation sowie influenza- und COVID-19-assoziiert.\nDiagnostik: Galaktomannan aus der bronchoalveolären Lavage, Kultur, CT.\nTherapie: Voriconazol (mit Drug Monitoring) oder Isavuconazol.',
  },
  {
    id: 'sepsis-steroid-studien',
    front: 'Studienlage zu Kortikosteroiden im septischen Schock?',
    back: 'Hohe Dosis (30 mg/kg Methylprednisolon): kein Nutzen, mehr Sekundärinfektionen – verlassen.\nCORTICUS: ACTH-Test grenzt keine behandelbare Gruppe ab.\nADRENAL: schnellere Schockumkehr, keine Letalitätsdifferenz. APROCCHSS: Überlebensvorteil bei hohem Vasopressorbedarf.\nNebenwirkung: Hyperglykämie.',
  },
  {
    id: 'sepsis-immunparalyse-marker',
    front: 'Woran erkennt man die Immunparalyse?',
    back: 'Abfall der HLA-DR-Expression auf Monozyten · Lymphopenie durch Apoptose · Zunahme regulatorischer T-Zellen und von Interleukin-10.\nKlinisch: Sekundärinfektion mit Erregern geringer Virulenz, Reaktivierung von CMV und HSV, nicht heilende Wunden.',
  },
]

export default cards
