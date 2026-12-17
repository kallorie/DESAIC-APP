import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'iasp',
    front: 'Definition von Schmerz nach IASP?',
    back: 'Unangenehmes Sinnes- und Gefühlserlebnis, verbunden mit tatsächlicher oder potenzieller Gewebeschädigung.\nKomponenten: sensorisch-diskriminativ, vegetativ, kognitiv, affektiv.',
  },
  {
    id: 'fasern',
    front: 'Aδ- und C-Fasern?',
    back: 'Aδ: dünn myelinisiert, schnell, gut lokalisierbar, stechend.\nC: marklos, langsam, dumpf, schlecht lokalisierbar.',
  },
  {
    id: 'periphere-sens',
    front: 'Periphere Sensibilisierung?',
    back: 'Mediatoren (Prostaglandine, Bradykinin, H⁺, Serotonin) senken die Nozizeptorschwelle, stumme Nozizeptoren werden aktiv → primäre Hyperalgesie.',
  },
  {
    id: 'zentrale-sens',
    front: 'Zentrale Sensibilisierung?',
    back: 'Anhaltender C-Faser-Einstrom, Glutamat, NMDA-Aktivierung (Wind-up) → sekundäre Hyperalgesie und Allodynie. Angriff: Ketamin, Opioide, LA.',
  },
  {
    id: 'folgen',
    front: 'Folgen unbehandelter Schmerzen?',
    back: 'Tachykardie, Hypertonie, Myokardischämie; Schonatmung, Atelektasen, Pneumonie; Ileus, Harnverhalt; Hyperkoagulabilität; Katabolie; Delir; Chronifizierung.',
  },
  {
    id: 'grenzen',
    front: 'Interventionsgrenzen der Schmerzmessung?',
    back: 'In Ruhe: NRS über 3.\nUnter Belastung: NRS über 5.\nKontrolle 30 min nach i.v., 60 min nach oral, mindestens alle 8 h.',
  },
  {
    id: 'fremd',
    front: 'Schmerzmessung ohne Selbstauskunft?',
    back: 'Fremdbeurteilung: KUSS (Kleinkinder), BESD (Demenz), Behavioral Pain Scale (Beatmete, mit RASS).',
  },
  {
    id: 'nsar',
    front: 'NSAR: Wirkung und Nebenwirkungen?',
    back: 'COX-1/2-Hemmung, analgetisch und antiphlogistisch.\nUlkus, Blutung, Nierenfunktionsstörung, Herzinsuffizienz, Bronchospasmus.\nIbuprofen max. 2400 mg/d, Diclofenac 150 mg/d.',
  },
  {
    id: 'coxibe',
    front: 'Coxibe?',
    back: 'Selektive COX-2-Hemmer: weniger GI-Schäden, keine Thrombozytenhemmung.\nThrombotisches Risiko → nicht bei KHK, zerebrovaskulärer Erkrankung, Herzinsuffizienz.\nParecoxib 40 mg i.v., max. 80 mg/d.',
  },
  {
    id: 'metamizol',
    front: 'Metamizol?',
    back: 'Stark analgetisch, antipyretisch, spasmolytisch.\nRisiken: Agranulozytose (selten), Hypotonie bei rascher i.v.-Gabe.\nKontraindiziert bei G6PD-Mangel.',
  },
  {
    id: 'paracetamol',
    front: 'Paracetamol?',
    back: 'Antipyretisch, schwächer analgetisch, spart etwa 30 % Opioid.\nLebertoxisch über NAPQI bei Glutathionmangel (Alkohol, Unterernährung).\nAntidot Acetylcystein.',
  },
  {
    id: 'ass-ibu',
    front: 'Interaktion Ibuprofen und ASS?',
    back: 'Ibuprofen vor ASS besetzt die COX-1 reversibel und verhindert die irreversible Thrombozytenhemmung durch niedrig dosiertes ASS.',
  },
  {
    id: 'who-umgekehrt',
    front: 'Umgekehrtes WHO-Stufenschema?',
    back: 'Starke postoperative Schmerzen: Beginn mit hochpotentem Opioid plus Nichtopioid, dann schrittweise Abbau über niedrigpotentes Opioid zu Nichtopioid allein.',
  },
  {
    id: 'meac',
    front: 'Was ist die MEAC?',
    back: 'Minimale effektive analgetische Konzentration: Schwelle, ab der ein Opioid analgesiert. Intraindividuell stabil, interindividuell sehr variabel → Titration.',
  },
  {
    id: 'ceiling',
    front: 'Niedrig- vs. hochpotente Opioide?',
    back: 'Niedrigpotent (Tramadol, Tilidin): Ceiling-Dosis.\nHochpotent (Piritramid, Morphin, Hydromorphon, Oxycodon): keine Ceiling-Dosis.',
  },
  {
    id: 'tramadol',
    front: 'Tramadol und CYP2D6?',
    back: 'Analgesie über aktiven Metaboliten.\nPoor metabolizer (etwa 10 %): kaum Wirkung.\nUltrarapid (etwa 5 %): starke Nebenwirkungen, kurze Wirkung.',
  },
  {
    id: 'pcia',
    front: 'PCIA-Einstellung Piritramid?',
    back: 'Initialdosis 3–7,5 mg, Bolus 1–3 mg, Sperrintervall 10–15 min, 4-h-Maximum 30 mg. Keine Basalrate bei opioidnaiven Patienten.',
  },
  {
    id: 'pcia-sicherheit',
    front: 'Warum ist die PCIA sicher?',
    back: 'Regelkreis: Nur der wache Patient mit Schmerz fordert an. Gefährdet durch Basalrate, Bedienung durch Dritte, Fehlprogrammierung.',
  },
  {
    id: 'atemdepression',
    front: 'Frühzeichen der opioidbedingten Atemdepression?',
    back: 'Zunehmende Sedierung vor Abfall der Atemfrequenz. Pulsoxymetrie unter O₂ erkennt Hypoventilation spät.',
  },
  {
    id: 'multimodal',
    front: 'Multimodale Analgesie?',
    back: 'Kombination verschiedener Wirkmechanismen und Verfahren (Nichtopioide, Regionalverfahren, Ko-Analgetika, Opioide nur für Durchbruchschmerz) → bessere Analgesie, weniger Opioidnebenwirkungen.',
  },
  {
    id: 'ketamin',
    front: 'Ketamin in der Akutschmerztherapie?',
    back: 'NMDA-Antagonist gegen zentrale Sensibilisierung; senkt Opioidbedarf, besonders bei Opioidgewöhnung. Nebenwirkungen: Albträume, Halluzinationen, Dissoziation.',
  },
  {
    id: 'aps',
    front: 'Aufgaben des Akutschmerzdienstes?',
    back: 'Betreuung von PCIA und Kathetern, tägliche Visite, Standards, Schulung der Pflege, 24-h-Erreichbarkeit. Etwa 20–30 % der Patienten brauchen spezielle Verfahren.',
  },
  {
    id: 'opioidgewoehnt',
    front: 'Grundregeln bei opioidgewöhnten Patienten?',
    back: 'Dauermedikation weiter (Entzugsprophylaxe), Operationsschmerz zusätzlich behandeln, Regionalverfahren, Ketamin, PCIA mit Basalrate = gewohnter Bedarf, Bolus etwa 50 % der Stundendosis. Keine Agonisten-Antagonisten.',
  },
  {
    id: 'entzug',
    front: 'Zeichen des Opioidentzugs?',
    back: 'Tachykardie, Blutdruckschwankung, Tachypnoe, Mydriasis, Schwitzen, Muskelzittern, Unruhe, krampfartige Schmerzen.',
  },
  {
    id: 'oih',
    front: 'Opioidinduzierte Hyperalgesie gegen akute Toleranz abgrenzen?',
    back: 'Toleranz: mehr Opioid bessert den Schmerz.\nHyperalgesie: mehr Opioid verschlechtert ihn, Schmerz breitet sich über das OP-Gebiet hinaus aus.\nTherapie: Nichtopioide, Ketamin, Regionalverfahren.',
  },
  {
    id: 'cpsp-haeufigkeit',
    front: 'Häufigkeit chronischer postoperativer Schmerzen nach Eingriff?',
    back: 'Amputation 30–60 %, Thorakotomie 30–50 %, Mastektomie 20–30 %, Leistenhernie 10–20 %, Sectio und Cholezystektomie unter 10 %.',
  },
  {
    id: 'kuss-besd',
    front: 'KUSS und BESD?',
    back: 'KUSS: Kinder bis 4 J., 5 Merkmale à 0–2 Punkte, ab 4/10 behandeln.\nBESD (PAINAD): Demenz, 5 Merkmale à 0–2 Punkte, ab 2/10 wahrscheinlich Schmerz.',
  },
  {
    id: 'bps',
    front: 'Behavioral Pain Scale?',
    back: 'Beatmete Intensivpatienten: Gesichtsausdruck, obere Extremität, Adaptation an das Beatmungsgerät, je 1–4 Punkte.\nSumme 3–12, über 5 behandlungsbedürftig.',
  },
  {
    id: 'paracetamol-tox',
    front: 'Toxische Paracetamoldosis und Verlauf?',
    back: 'Über 150 mg/kg Einzeldosis beim Erwachsenen, niedriger bei Mangelernährung und Alkohol.\n0–24 h Übelkeit, 24–72 h Transaminasenanstieg, 72–96 h Ikterus, Enzephalopathie, Gerinnungsstörung.',
  },
  {
    id: 'acc-fenster',
    front: 'Acetylcystein bei Paracetamolintoxikation?',
    back: 'Ersetzt Glutathion, innerhalb von 8–10 h nahezu vollständig wirksam.\nSpäter noch nützlich, im Zweifel beginnen. Indikation nach Rumack-Matthew-Nomogramm.',
  },
  {
    id: 'triple-whammy',
    front: 'Triple-Whammy-Konstellation?',
    back: 'NSAR + ACE-Hemmer oder Sartan + Diuretikum.\nVas afferens kann nicht dilatieren, Vas efferens nicht konstringieren, Volumen fehlt → akutes Nierenversagen.',
  },
  {
    id: 'nsar-vorbehalte',
    front: 'Vorbehalte gegen NSAR postoperativ?',
    back: 'Knochenheilung (tierexperimentell, beim Menschen kurzfristig nicht belegt), Anastomoseninsuffizienz nach kolorektalen Eingriffen (uneinheitlich), Nierenversagen bei Hypovolämie (bedeutsam).',
  },
  {
    id: 'aequianalgesie',
    front: 'Äquianalgetische Dosen zu 30 mg Morphin oral?',
    back: 'Morphin 10 mg i.v., Piritramid 15 mg i.v., Hydromorphon 4–6 mg oral, Oxycodon 15–20 mg oral, Tramadol 300 mg oral, Fentanyl etwa 12 µg/h transdermal.',
  },
  {
    id: 'rotation-regel',
    front: 'Regel bei Opioidrotation?',
    back: 'Errechnete Dosis um 25–50 % reduzieren, weil die Toleranz unvollständig gekreuzt ist, dann nach Wirkung titrieren.\nMethadon folgt keiner linearen Umrechnung.',
  },
  {
    id: 'ketamin-dosis-akut',
    front: 'Subanästhetische Ketamindosis perioperativ?',
    back: 'Bolus 0,15–0,5 mg/kg, intraoperativ 0,1–0,2 mg/kg/h, postoperativ 0,05–0,12 mg/kg/h.\nS-Ketamin etwa doppelt so potent, halbe Dosis.',
  },
  {
    id: 'lidocain-iv-dosis',
    front: 'Lidocain intravenös zur Analgesie?',
    back: 'Bolus 1–1,5 mg/kg, dann 1,5–2 mg/kg/h nach Idealgewicht.\nNicht gleichzeitig mit einem Regionalverfahren, nicht bei Leber- oder Herzinsuffizienz und Reizleitungsstörung.',
  },
  {
    id: 'pda-volumen',
    front: 'Was bestimmt Ausbreitung und Tiefe der Periduralanalgesie?',
    back: 'Ausbreitung: Volumen, etwa 1,3 ml je Segment.\nTiefe: Konzentration. Analgesie mit Ropivacain 0,2 % oder Bupivacain 0,125 % plus Sufentanil 0,5–1 µg/ml.',
  },
  {
    id: 'pda-opioide',
    front: 'Lipophile gegen hydrophile Opioide peridural?',
    back: 'Sufentanil, Fentanyl: rasch, segmental begrenzt, teils systemisch resorbiert.\nMorphin: lang, nicht an die Punktionshöhe gebunden, verzögerte Atemdepression nach 6–12 h.',
  },
  {
    id: 'pda-warnzeichen',
    front: 'Warnzeichen einer Raumforderung unter Periduralkatheter?',
    back: 'Neue oder zunehmende Beinschwäche, neuer radikulärer Rückenschmerz, Blasenentleerungsstörung.\nInfusion stoppen, keine Rückbildung in 2 h → MRT und Neurochirurgie.',
  },
  {
    id: 'paed-nichtopioid',
    front: 'Nichtopioide im Kindesalter nach Gewicht?',
    back: 'Paracetamol 15 mg/kg alle 6 h, Ibuprofen 10 mg/kg alle 8 h, Metamizol 15 mg/kg alle 6 h.\nIbuprofen und Metamizol ab 3 Monaten.',
  },
  {
    id: 'paed-opioid',
    front: 'Opioide im Kindesalter?',
    back: 'Piritramid und Morphin je 0,05 mg/kg i.v., titriert.\nUnter 3 Monaten halbe Dosis und kontinuierliche Atemüberwachung. PCIA ab Schulalter.',
  },
  {
    id: 'codein-kind',
    front: 'Warum kein Codein bei Kindern?',
    back: 'Prodrug, CYP2D6-abhängige Umwandlung zu Morphin.\n1–3 % ultraschnelle Metabolisierer: Atemdepression. Todesfälle nach Adenotonsillektomie. Unter 12 Jahren nicht zugelassen.',
  },
  {
    id: 'kaudal-volumen',
    front: 'Kaudalanästhesie: Volumen und Ausbreitung?',
    back: '0,5 ml/kg sakral, 1,0 ml/kg untere thorakale, 1,25 ml/kg mittlere thorakale Segmente.\nVerdünntes Lokalanästhetikum über den Hiatus sacralis.',
  },
  {
    id: 'ambulant-schmerz',
    front: 'Schmerztherapie nach ambulanten Eingriffen?',
    back: 'Nichtopioide nach festem Zeitplan, erste Dosis intraoperativ, möglichst Wundinfiltration oder Einzelblockade.\nOpioide nur abgezählt für wenige Tage, keine Retardpräparate, erreichbare Telefonnummer.',
  },
]

export default cards
