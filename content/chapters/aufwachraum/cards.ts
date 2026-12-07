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
]

export default cards
