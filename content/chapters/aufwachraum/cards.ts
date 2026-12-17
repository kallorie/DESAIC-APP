import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'personal',
    front: 'Personal und Ausstattung im Aufwachraum?',
    back: 'Etwa 1 Pflegekraft je 3 Patienten (je 2 bei Intensivpflichtigen).\nAnästhesie jederzeit erreichbar.\nJe Platz etwa 12 m², O₂, Absaugung, Monitoring, Notfallwagen.',
  },
  {
    id: 'monitoring',
    front: 'Basismonitoring im Aufwachraum?',
    back: 'Kontinuierlich SpO₂ und EKG, NIBP (anfangs alle 5 min, dann alle 15 min), Temperatur.\nDazu Atemfrequenz, Bewusstsein, Schmerz, Übelkeit, Drainagen, Urin.',
  },
  {
    id: 'uebergabe',
    front: 'Inhalte der Übergabe an den Aufwachraum?',
    back: 'Vorerkrankungen, Allergien, Kommunikationsbarrieren; Verfahren und Verlauf; Medikamente, Bilanz; erwartete Probleme; Anordnungen zu Analgesie, Antiemese, Infusion.',
  },
  {
    id: 'haeufigkeit',
    front: 'Häufigste Komplikationen im Aufwachraum?',
    back: 'Etwa 24 % brauchen eine Intervention.\n1. PONV\n2. Respiratorische Störungen (etwa 7 %)\n3. Kardiovaskuläre Störungen (etwa 6 %)',
  },
  {
    id: 'obstruktion',
    front: 'Ursachen der Atemwegsobstruktion im Aufwachraum?',
    back: 'Zurücksinken der Zunge (Restsedierung, Restrelaxierung, OSA), Laryngospasmus, Glottisödem, Blut, Sekret, Halshämatom, vergessene Tamponade.',
  },
  {
    id: 'hypoxaemie',
    front: 'Häufigste Ursache der postoperativen Hypoxämie?',
    back: 'Intrapulmonaler Shunt durch Abnahme der FRC unter die Verschlusskapazität mit Atelektasen; am stärksten nach Oberbauch- und Thoraxeingriffen.',
  },
  {
    id: 'o2',
    front: 'FiO₂ über Nasensonde und Maske?',
    back: 'Nasensonde: etwa 20 % + 4 % je l/min, bis etwa 6 l/min (rund 44 %).\nEinfache Maske: ab 5 l/min, bis etwa 60 % bei 10 l/min.',
  },
  {
    id: 'rest-klinik',
    front: 'Restrelaxierung oder Opioidüberhang?',
    back: 'Restrelaxierung: schnelle, flache Atmung, Unruhe, unkoordinierte Bewegungen.\nOpioid: langsame, tiefe Atmung, Somnolenz, Miosis.',
  },
  {
    id: 'tof',
    front: 'Wann wird eine Restblockade antagonisiert?',
    back: 'Bei TOF-Ratio unter 0,9 (quantitative Relaxometrie). Klinische Tests sind spezifisch, aber wenig sensitiv.',
  },
  {
    id: 'neostigmin',
    front: 'Dosierung der Cholinesterasehemmer?',
    back: 'Neostigmin 0,04 mg/kg, max. 5 mg, Wirkung nach 2–5 min.\nPyridostigmin 0,05 mg/kg, max. 20 mg, Wirkung nach 5–10 min.\nMit Atropin oder Glycopyrronium.',
  },
  {
    id: 'neostigmin-ki',
    front: 'Kontraindikationen für Neostigmin?',
    back: 'Absolut: Muskeldystrophie, Glaukom, Organophosphatvergiftung, akutes SHT.\nRelativ: Bradykardie, obstruktive Atemwegserkrankung.',
  },
  {
    id: 'nach-antag',
    front: 'Überwachung nach Antagonisierung?',
    back: 'Relaxans: mindestens 60 min.\nNaloxon: bis die Opioidwirkung sicher abgeklungen ist (Remorphinisierung).\nPhysostigmin: mindestens 2 h.',
  },
  {
    id: 'naloxon',
    front: 'Naloxon im Aufwachraum?',
    back: 'Verdünnt, in Schritten von etwa 40–80 µg titrieren. Wirkdauer etwa 30–45 min → Remorphinisierung möglich.\nHohe Dosis: Schmerz, Hypertension, Lungenödem, Ischämie, Entzug.',
  },
  {
    id: 'verzoegert',
    front: 'Ursachen des verzögerten Erwachens?',
    back: 'Anästhetika-, Opioid-, Benzodiazepin- oder Relaxansüberhang; Hypothermie unter 33 °C; Hypoglykämie, Elektrolytstörung; Hyperkapnie; ZAS; Schlaganfall.',
  },
  {
    id: 'hypotension',
    front: 'Hypotension im Aufwachraum: Ursachen?',
    back: 'Am häufigsten Hypovolämie (Blutung, Drainagen, Wiedererwärmung).\nPumpversagen, Obstruktion (Pneu, Tamponade), Vasodilatation (Blockade, Sepsis, Anaphylaxie).\nTherapiebedürftig: über 20 % unter Ausgangswert.',
  },
  {
    id: 'hypertension',
    front: 'Hypertension im Aufwachraum?',
    back: 'Ursachen: Schmerz, volle Blase, Hypothermie, Hypoxie, Hyperkapnie, pausierte Medikation.\nSymptomatisch: Urapidil 10 mg, Esmolol 0,5 mg/kg, Metoprolol 5–10 mg, Clonidin 75–150 µg. Nifedipin obsolet.',
  },
  {
    id: 'apfel',
    front: 'Apfel-Score?',
    back: 'Weiblich, Nichtraucher, PONV oder Reisekrankheit, postoperative Opioide.\n0–4 Faktoren: etwa 10, 21, 39, 61, 79 %.',
  },
  {
    id: 'koivuranta',
    front: 'Koivuranta-Score?',
    back: 'Weiblich, Nichtraucher, PONV früher, Reisekrankheit, OP-Dauer über 60 min.\n0–5 Faktoren: etwa 18, 20, 40, 55, 75, 90 %.',
  },
  {
    id: 'ponv-reduktion',
    front: 'Reduktion des PONV-Basisrisikos?',
    back: 'TIVA mit Propofol, kein Lachgas, Opioide sparen (multimodal, regional), ausreichende Hydratation, keine hohen Neostigmindosen.',
  },
  {
    id: 'ponv-prophylaxe',
    front: 'PONV-Prophylaxe: Dosierung und Zeitpunkt?',
    back: 'Dexamethason 4–8 mg nach Einleitung.\nOndansetron 4 mg oder Granisetron 1 mg am OP-Ende.\nDroperidol 0,625–1,25 mg.\nDimenhydrinat 62 mg. Kombination verschiedener Klassen.',
  },
  {
    id: 'ponv-therapie',
    front: 'PONV-Therapie?',
    back: 'Ursachen ausschließen (Hypotension, Hypoxie, Schmerz). Substanz einer anderen Klasse als die Prophylaxe; ohne Prophylaxe 5-HT₃-Antagonist.',
  },
  {
    id: 'zas',
    front: 'Zentrales anticholinerges Syndrom: Diagnose?',
    back: 'Mindestens 1 zentrales (Agitation oder Somnolenz, Desorientierung, Halluzination) und 2 periphere Zeichen (Mydriasis, Tachykardie, trockene rote Haut, Hyperthermie, Harnverhalt).',
  },
  {
    id: 'physostigmin',
    front: 'Physostigmin beim ZAS?',
    back: '0,04 mg/kg langsam i.v. (Erwachsene etwa 1–2 mg). Wirkdauer 20–25 min, danach mindestens 2 h Überwachung. NW: Bradykardie, Bronchospasmus, Krampf.',
  },
  {
    id: 'shivering',
    front: 'Shivering: Therapie?',
    back: 'Wärme und Sauerstoff.\nPethidin 0,35–0,7 mg/kg (meist 25 mg), Clonidin 75 µg, Physostigmin 0,01–0,02 mg/kg; auch Ketamin, Magnesium.',
  },
  {
    id: 'harnverhalt',
    front: 'Harnverhalt postoperativ?',
    back: 'Risiko: Spinal/PDA, große Infusionsmengen, Unterleibs- und Leisteneingriffe, ältere Männer.\nSonographie unterscheidet von Anurie; Einmalkatheter.',
  },
  {
    id: 'aldrete',
    front: 'Aldrete-Score?',
    back: 'Aktivität, Atmung, Kreislauf, Bewusstsein, SpO₂ je 0–2.\nVerlegung ab 9 von 10.\nErweitert mit Schmerz und Übelkeit: ab 12 von 14, keine Kategorie 0.',
  },
  {
    id: 'bromage',
    front: 'Bromage-Score und Verlegung?',
    back: '0: frei; I: Knie und Fuß beweglich; II: nur Fuß; III: komplette Blockade.\nVerlegung nach RA bei rückläufiger Blockade unter Bromage II.',
  },
  {
    id: 'padss',
    front: 'Ambulante Entlassung?',
    back: 'PADSS (Vitalzeichen, Gehfähigkeit, Übelkeit, Schmerz, Blutung) mindestens 9 von 10.\nBegleitperson über Nacht, schriftliche Regeln, 24-h-Ansprechpartner, 24 h kein Autofahren.',
  },
  {
    id: 'visite',
    front: 'Postanästhesiologische Visite?',
    back: 'Nach 24–48 h. Erfasst Spätkomplikationen (Halsschmerz, Zahnschaden, PDPH, Nervenschaden, Awareness), Qualität und Zufriedenheit.',
  },
  {
    id: 'awr-titration',
    front: 'Wie wird im Aufwachraum mit Opioiden titriert?',
    back: 'Kleine i.v. Boli: Piritramid 2–3 mg, Morphin 1–2 mg, Fentanyl 0,025–0,05 mg.\nNach jedem Bolus das Wirkmaximum abwarten, dann Schmerz, Atemfrequenz und Sedierung dokumentieren.',
  },
  {
    id: 'awr-wirkmaximum',
    front: 'Zeit bis zum Wirkmaximum im Aufwachraum?',
    back: 'Fentanyl wenige Minuten, Piritramid etwa 15 min, Morphin etwa 20 min.\nFrüher nachinjiziert addieren sich die Spitzen.',
  },
  {
    id: 'awr-nichtopioide',
    front: 'Stellenwert der Nichtopioide im Aufwachraum?',
    back: 'Metamizol 1 g, Paracetamol 1 g oder ein NSAR nach festem Schema, nicht bei Bedarf.\nSparen etwa ein Drittel des Opioidbedarfs.',
  },
  {
    id: 'awr-refraktaer',
    front: 'Schmerz spricht auf übliche Opioiddosen nicht an – woran denken?',
    back: 'Volle Blase, Fehllagerung, zu enger Verband, Ischämie, Kompartmentsyndrom, chirurgische Komplikation.\nAußerdem Opioidgewöhnung, Hyperalgesie nach Remifentanil, Angst.',
  },
  {
    id: 'awr-kompartment',
    front: 'Zeichen des Kompartmentsyndroms im Aufwachraum?',
    back: 'Unverhältnismäßig starker Schmerz, Zunahme bei passiver Dehnung.\nEine durchgehende Blockade verschleiert das Leitsymptom.',
  },
  {
    id: 'awr-rebound',
    front: 'Rebound-Schmerz nach Blockade?',
    back: 'Schlagartiger, heftiger Schmerz beim Abklingen, besonders nach Schulter- und Fußeingriffen.\nVorbeugen: Nichtopioid früh beginnen, orales Opioid vor dem erwarteten Abklingen ansetzen.',
  },
  {
    id: 'awr-ra-ueberwachung',
    front: 'Rückenmarknahe Blockade im Aufwachraum: Warnzeichen?',
    back: 'Blockade geht nicht zurück oder steigt erneut auf → spinales raumforderndes Geschehen, sofortige Bildgebung.\nMotorische Erholung mit dem Bromage-Score dokumentieren.',
  },
  {
    id: 'awr-tof-grenze',
    front: 'Grenze der neuromuskulären Erholung?',
    back: 'Vier-Fach-Quotient 0,9.\nDarunter Schluckakt und Atemwegsschutz gestört, auch wenn Kopfheben gelingt.',
  },
  {
    id: 'awr-neostigmin',
    front: 'Neostigmin: Prinzip, Dosis, Grenzen?',
    back: 'Hemmt die Acetylcholinesterase, braucht freie Rezeptoren, Wirkobergrenze.\n0,04 mg/kg ab zählbarer vierter Reizantwort, immer mit Atropin oder Glycopyrronium.',
  },
  {
    id: 'awr-sugammadex-dosis',
    front: 'Sugammadex-Dosierung nach Blockadetiefe?',
    back: '2 mg/kg bei zählbaren Reizantworten, 4 mg/kg bei posttetanischer Zählung, 16 mg/kg direkt nach der Einleitungsdosis.\nUnwirksam gegen Succinylcholin und Benzylisochinoline.',
  },
  {
    id: 'awr-remuskularisierung',
    front: 'Erneute Relaxierung nach Sugammadex?',
    back: 'Für etwa 24 h deutlich höhere Rocuroniumdosen nötig oder Wechsel auf ein Benzylisochinolin.\nHormonelle Kontrazeptiva gelten für sieben Tage als unterbrochen.',
  },
  {
    id: 'awr-apfel-absolut',
    front: 'Warum wird die PONV-Prophylaxe nach Risiko gestaffelt?',
    back: 'Jede Substanz senkt das Risiko relativ um etwa 25 %; der absolute Nutzen hängt vom Ausgangsrisiko ab.\nBei 10 % drei von hundert, bei 80 % zwanzig von hundert verhinderte Episoden.',
  },
  {
    id: 'awr-ponv-therapie',
    front: 'Therapie bei PONV trotz Prophylaxe?',
    back: 'Substanz aus einer anderen Klasse; eine Wiederholung innerhalb von sechs Stunden ist wirkungslos.\nZuerst Hypotonie, Hypoxie, Schmerz und Magendehnung ausschließen.',
  },
  {
    id: 'awr-shivering-mechanismus',
    front: 'Mechanismus des Shivering?',
    back: 'Narkose senkt die Zitterschwelle auf etwa 34,5 °C; beim Erwachen kehrt sie schlagartig zurück.\nDer Körper registriert ein großes Defizit und reagiert mit maximaler Wärmeproduktion.',
  },
  {
    id: 'awr-shivering-folgen',
    front: 'Folgen und Therapie des Shivering?',
    back: 'Sauerstoffverbrauch zwei- bis dreifach, Anstieg von HZV, intraokulärem und intrakraniellem Druck, Wundschmerz.\nKonvektive Wärme plus Clonidin 0,15 mg, Pethidin 12,5–25 mg oder Physostigmin.',
  },
  {
    id: 'awr-kind-atemweg',
    front: 'Atemwegsrisiken beim Kind im Aufwachraum?',
    back: 'Laryngospasmus, Sekret, Blut, Atelektasen.\nErhöht nach Atemwegsinfekt, bei Frühgeborenen, bei Schlafapnoe und nach Adenotonsillektomie; dort Seitenlage und auf häufiges Schlucken achten.',
  },
  {
    id: 'awr-paed',
    front: 'PAED-Skala?',
    back: 'Blickkontakt, zielgerichtetes Handeln, Wahrnehmung der Umgebung, Unruhe, Untröstbarkeit.\nAb 10 von 20 Punkten ist ein Emergence Delirium wahrscheinlich.',
  },
  {
    id: 'awr-delir-vs-schmerz',
    front: 'Delir oder Schmerz beim Kind unterscheiden?',
    back: 'Delir: kein Blickkontakt, nimmt Bezugsperson nicht wahr, untröstbar.\nSchmerz: gezielte Abwehr, Schonhaltung, tröstbar, spricht auf Analgetika an.\nIm Zweifel zuerst analgesieren.',
  },
  {
    id: 'awr-fruehgeborene',
    front: 'Überwachung ehemaliger Frühgeborener?',
    back: 'Bis etwa 60 Wochen postkonzeptionell mindestens zwölf Stunden Pulsoxymetrie wegen Apnoerisiko.\nKeine ambulante Operation.',
  },
]

export default cards
