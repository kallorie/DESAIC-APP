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
]

export default cards
