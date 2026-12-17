import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'gerinnung-c1',
    front: 'Welche drei Ebenen greifen Gerinnungshemmer an?',
    back: 'Plasmatische Gerinnung → Antikoagulanzien.\nZelluläre Hämostase (Thrombozyten) → Thrombozytenhemmer.\nFibrinolyse → Fibrinolytika (aktivierend) bzw. Antifibrinolytika (hemmend).',
  },
  {
    id: 'gerinnung-c2',
    front: 'Indirekte vs. direkte Antikoagulanzien?',
    back: 'Indirekt: brauchen Antithrombin als Kofaktor (Heparine, Fondaparinux).\nDirekt: binden unmittelbar den Zielfaktor (Dabigatran → IIa; Rivaroxaban/Apixaban/Edoxaban → Xa).',
  },
  {
    id: 'gerinnung-c3',
    front: 'Wie wirkt Heparin molekular?',
    back: 'Bindet an Antithrombin und beschleunigt dessen Hemmung von IIa und Xa um ein Vielfaches.\nHeparin selbst ist nicht direkt gerinnungshemmend.',
  },
  {
    id: 'gerinnung-c4',
    front: 'Warum hemmt UFH IIa und Xa gleich, NMH vorwiegend Xa?',
    back: 'IIa-Hemmung braucht einen Ternärkomplex (Heparin umschließt Antithrombin + Thrombin).\nNur lange UFH-Ketten können das; kurze NMH-/Fondaparinux-Ketten erreichen nur Xa.',
  },
  {
    id: 'gerinnung-c5',
    front: 'UFH: Monitoring, Elimination, Antagonist?',
    back: 'Monitoring über aPTT (oder Anti-Xa).\nKaum renal abhängig → bei Niereninsuffizienz und HLM geeignet.\nProtamin hebt vollständig auf.',
  },
  {
    id: 'gerinnung-c6',
    front: 'NMH: Monitoring, Elimination, Antagonist?',
    back: 'Meist kein Monitoring; Anti-Xa bei Niereninsuffizienz und Schwangerschaft.\nRenal eliminiert → Kumulation bei Niereninsuffizienz.\nProtamin wirkt nur partiell (~60 % Anti-Xa).',
  },
  {
    id: 'gerinnung-c7',
    front: 'Was ist die HIT Typ II?',
    back: 'Immunvermittelte Reaktion gegen Heparin-PF4-Komplex, 5–10 Tage nach Beginn.\nParadoxe Thrombosen trotz Thrombozytopenie.\nUnter UFH häufiger als NMH → sofortiger Wechsel auf Argatroban/Danaparoid.',
  },
  {
    id: 'gerinnung-c8',
    front: 'Fondaparinux: Ziel und Besonderheit?',
    back: 'Synthetisches Pentasaccharid, hemmt antithrombinvermittelt nur Faktor Xa.\nRenal eliminiert, kein spezifisches Antidot.',
  },
  {
    id: 'gerinnung-c9',
    front: 'DOAK: Zielfaktoren der einzelnen Wirkstoffe?',
    back: 'Dabigatran → Thrombin (IIa).\nRivaroxaban, Apixaban, Edoxaban → Faktor Xa („-xabane").',
  },
  {
    id: 'gerinnung-c10',
    front: 'DOAK und Nierenfunktion?',
    back: 'Renaler Eliminationsanteil: Dabigatran ~80 % (höchste Kumulation), Apixaban ~27 % (niedrigste).\nBestimmt die präoperativen Karenzzeiten.',
  },
  {
    id: 'gerinnung-c11',
    front: 'Antidote der DOAK?',
    back: 'Dabigatran → Idarucizumab (spezifischer Antikörper, sofort).\nXa-Hemmer → Andexanet alfa (Xa-Lockvogel) oder ersatzweise PPSB.',
  },
  {
    id: 'gerinnung-c12',
    front: 'Wirkmechanismus der Vitamin-K-Antagonisten?',
    back: 'Hemmen VKORC1 → kein reduziertes Vitamin K für die γ-Carboxylierung.\nFaktoren II, VII, IX, X und Protein C/S werden funktionsunfähig gebildet.',
  },
  {
    id: 'gerinnung-c13',
    front: 'Warum wirken VKA verzögert?',
    back: 'Vorhandene Faktoren müssen erst nach ihrer Halbwertszeit abgebaut werden.\nFaktor VII (t½ 6 h) fällt zuerst → früher INR-Anstieg.\nFaktor II (t½ 60 h) bestimmt die antithrombotische Wirkung → erst nach Tagen.',
  },
  {
    id: 'gerinnung-c14',
    front: 'Warum Bridging zu Beginn einer VKA-Therapie?',
    back: 'Protein C (t½ ~8 h) fällt früh ab → transiente Hyperkoagulabilität.\nDer INR zeigt den Schutz früher an, als er besteht.\nÜberlappende Heparingabe, bis Faktor II gesunken und INR im Ziel.',
  },
  {
    id: 'gerinnung-c15',
    front: 'Was misst der INR, und welcher Faktor dominiert?',
    back: 'Standardisierte Prothrombinzeit (extrinsisches System).\nFrüh dominiert Faktor VII; deshalb steigt der INR rasch an.',
  },
  {
    id: 'gerinnung-c16',
    front: 'Wie wirkt Acetylsalicylsäure als Thrombozytenhemmer?',
    back: 'Irreversible Hemmung der COX-1 → keine Thromboxan-A₂-Bildung.\nWirkung hält über die Thrombozytenlebensdauer (7–10 Tage), da der kernlose Thrombozyt kein neues Enzym bildet.',
  },
  {
    id: 'gerinnung-c17',
    front: 'P2Y₁₂-Hemmer: Reversibilität und Erholung?',
    back: 'Clopidogrel, Prasugrel: Prodrugs, irreversibel (5–10 Tage).\nTicagrelor: direkt, reversibel, kürzere Erholung (3–5 Tage).',
  },
  {
    id: 'gerinnung-c18',
    front: 'Was hemmen GP-IIb/IIIa-Antagonisten?',
    back: 'Die finale Fibrinogen-vermittelte Quervernetzung der Thrombozyten.\nBeispiel Tirofiban, i.v., kurze Wirkdauer (4–8 h).',
  },
  {
    id: 'gerinnung-c19',
    front: 'Fibrinolytika: Mechanismus und Einsatz?',
    back: 'Aktivieren Plasminogen → Plasmin → Fibrinabbau (D-Dimere).\nAlteplase (rt-PA), Tenecteplase bei Lungenembolie, Myokardinfarkt, ischämischem Schlaganfall.\nHauptgefahr: Blutung (v. a. intrakraniell).',
  },
  {
    id: 'gerinnung-c20',
    front: 'Wie wirkt Tranexamsäure?',
    back: 'Antifibrinolytisch: blockiert die Lysin-Bindungsstelle des Plasminogens.\nVerhindert die Anlagerung an Fibrin → senkt Blutverlust und Transfusionsbedarf.',
  },
  {
    id: 'gerinnung-c21',
    front: 'Protamin: Wirkstoff, Dosis, Grenzen?',
    back: 'Antagonist von UFH: ~1 mg je 100 IE wirksamen Heparins, vollständig.\nNMH nur partiell, Fondaparinux gar nicht.\nIm Überschuss selbst gerinnungshemmend; rasche Gabe → Hypotonie, anaphylaktoide Reaktion.',
  },
  {
    id: 'gerinnung-c22',
    front: 'Warum zählt beim Protamin das „wirksame" Heparin?',
    back: 'Heparin hat t½ ~60–90 min; die wirksame Menge sinkt mit dem Abstand zur letzten Gabe.\nDie Protamindosis richtet sich nach dem noch wirksamen, nicht dem insgesamt gegebenen Heparin.',
  },
  {
    id: 'gerinnung-c23',
    front: 'Aufhebung eines VKA im Blutungsnotfall?',
    back: 'PPSB (Prothrombinkomplexkonzentrat) ersetzt die Faktoren sofort.\nVitamin K stellt die Synthese wieder her, wirkt aber erst nach Stunden.',
  },
  {
    id: 'gerinnung-c24',
    front: 'Benötigen DOAK ein perioperatives Bridging?',
    back: 'In der Regel nein: rascher Wirkeintritt.\nStattdessen rechtzeitig nach Halbwertszeit und Nierenfunktion pausieren, postoperativ wieder ansetzen.',
  },
  {
    id: 'gerinnung-c25',
    front: 'ASS und rückenmarknahe Anästhesie?',
    back: 'ASS in Monotherapie ist keine Kontraindikation.\nKombinationen und P2Y₁₂-Hemmer hingegen schon.',
  },
  {
    id: 'gerinnung-c26',
    front: 'Welches Risiko macht die Karenzzeiten vor Neuraxialanästhesie nötig?',
    back: 'Spinales/epidurales Hämatom → mögliche bleibende Querschnittlähmung.\nKarenz vor Punktion UND vor Katheterentfernung einhalten.',
  },
  {
    id: 'gerinnung-c27',
    front: 'Karenzzeit für prophylaktisches NMH vor Neuraxialpunktion?',
    back: 'Etwa 12 h vorher, bei therapeutischer Dosis 24 h.\nNach Punktion/Katheter: etwa 4 h bis zur nächsten Gabe.',
  },
  {
    id: 'gerinnung-c28',
    front: 'Was passiert bei HIT II mit dem Heparin?',
    back: 'Sofortiges Absetzen aller Heparine (auch NMH und Spülungen).\nUmstellung auf heparinfreies Antikoagulans (Argatroban, Danaparoid).',
  },
  {
    id: 'gerinnung-c29',
    front: 'Welche Faktoren sind Vitamin-K-abhängig?',
    back: 'Gerinnungsfaktoren II, VII, IX, X.\nAntikoagulatorische Proteine C und S.',
  },
  {
    id: 'gerinnung-c30',
    front: 'Warum eignet sich UFH für die Herz-Lungen-Maschine und Niereninsuffizienz?',
    back: 'Kurze Halbwertszeit, Steuerbarkeit über aPTT/ACT, kaum renal abhängig und vollständig durch Protamin antagonisierbar.',
  },
  {
    id: 'gerinnung-c31',
    front: 'HIT: Pathomechanismus und Leitbefund?',
    back: 'IgG gegen PF4/Heparin-Komplex aktiviert Thrombozyten (Fcγ).\nThrombozytenabfall > 50 %, Nadir meist > 20/nl, Tag 5–10.\nGefahr: Thrombosen, nicht Blutung.',
  },
  {
    id: 'gerinnung-c32',
    front: '4T-Score: Kriterien und Auswertung?',
    back: 'Thrombozytopenie, Timing, Thrombose, andere Ursachen (je 0–2).\n0–3 niedrig, 4–5 mittel, 6–8 hoch.',
  },
  {
    id: 'gerinnung-c33',
    front: 'HIT-Verdacht mit mittlerem oder hohem 4T-Score: Vorgehen?',
    back: 'Jedes Heparin stoppen (auch Spülungen).\nHeparinfrei therapeutisch: Argatroban, Bivalirudin, Danaparoid, Fondaparinux.\nAntikörper- und Funktionstest; keine Thrombozyten außer bei Blutung.',
  },
  {
    id: 'gerinnung-c34',
    front: 'Warum kein Vitamin-K-Antagonist in der HIT-Akutphase?',
    back: 'Früher Protein-C-Abfall: venöse Gliedmaßengangrän.\nErst ab Thrombozyten > 150/nl, überlappend.',
  },
  {
    id: 'gerinnung-c35',
    front: 'DOAK-Pause nach EHRA 2021 (normale Niere)?',
    back: 'Xa-Hemmer: 24 h (niedriges), 48 h (hohes Blutungsrisiko).\nDabigatran CrCl ≥ 80: 24/48 h; 50–79: 36/72 h; 30–49: 48/96 h.\nKein Bridging.',
  },
  {
    id: 'gerinnung-c36',
    front: 'DOAK vor rückenmarknaher Punktion (therapeutische Dosis)?',
    back: 'Xa-Hemmer: 72 h.\nDabigatran: 72 h (CrCl ≥ 80), 96 h (50–79), 120 h (30–49).\nAlternativ Spiegel < 30 ng/ml.',
  },
  {
    id: 'gerinnung-c37',
    front: 'Labor bei DOAK?',
    back: 'Dabigatran: verdünnte Thrombinzeit, Ecarin-Zeit; normale TZ schließt Wirkung aus.\nXa-Hemmer: kalibrierte Anti-Xa-Aktivität.\n< 30 ng/ml: unbedenklich, > 50 ng/ml bei Blutung behandeln.',
  },
  {
    id: 'gerinnung-c38',
    front: 'Elektive Eingriffe nach Koronarstent (ESC 2022)?',
    back: 'Elektiver Stent: frühestens nach 6 Monaten.\nNach ACS: nach 12 Monaten.\nZeitkritisch: frühestens nach 1 Monat DAPT.\nASS fortführen.',
  },
  {
    id: 'gerinnung-c39',
    front: 'Pause der P2Y₁₂-Hemmer vor Eingriffen mit hohem Blutungsrisiko?',
    back: 'Ticagrelor 3–5 Tage.\nClopidogrel 5 Tage.\nPrasugrel 7 Tage.\nWiederbeginn möglichst innerhalb von 48 h.',
  },
  {
    id: 'gerinnung-c40',
    front: 'Wer braucht Bridging unter Vitamin-K-Antagonisten?',
    back: 'Hohes Thromboserisiko: mechanische Mitralklappe, Schlaganfall oder VTE < 3 Monate, schwere Thrombophilie.\nSonst kein Bridging (BRIDGE-Studie).',
  },
  {
    id: 'gerinnung-c41',
    front: 'Rasche Aufhebung eines Vitamin-K-Antagonisten?',
    back: 'PPSB 25–50 IE/kg nach INR.\nPlus Vitamin K 5–10 mg langsam i.v.\nFFP nur zweite Wahl.',
  },
  {
    id: 'gerinnung-c42',
    front: 'Dosierung der DOAK-Antidote?',
    back: 'Idarucizumab 5 g i.v. (2 × 2,5 g).\nAndexanet alfa: Bolus + 2-h-Infusion, niedrige oder hohe Dosis.\nAlternativ PPSB 25–50 IE/kg.',
  },
  {
    id: 'gerinnung-c43',
    front: 'Tranexamsäure beim Trauma?',
    back: 'Innerhalb von 3 h: 1 g über 10 min, dann 1 g über 8 h (CRASH-2).\nSpätere Gabe erhöht die Blutungsletalität.\nHohe Dosen: Krampfanfälle.',
  },
  {
    id: 'gerinnung-c44',
    front: 'Alteplase: Dosierungen?',
    back: 'Lungenembolie: 100 mg über 2 h.\nReanimation bei Lungenembolie: 50 mg Bolus.\nIschämischer Schlaganfall: 0,9 mg/kg (max. 90 mg), 10 % Bolus, < 4,5 h.',
  },
]

export default cards
