import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'reserve', front: 'Kernproblem der Altersphysiologie?', back: 'Verlust an Organreserve: Ruhewerte lange normal, Anpassung an Belastung (Operation, Blutverlust, Narkose) vermindert.' },
  { id: 'herz-alter', front: 'Herz-Kreislauf im Alter: vier Veränderungen?', back: 'Steife Arterien (Nachlast ↑, systolische Hypertonie)\nDiastolische Funktionsstörung, Vorhofanteil an der Füllung bis 40 %\nβ-Antwort ↓, max. HF ≈ 220 − Alter\nBaroreflex träge, Sympathikotonus in Ruhe ↑' },
  { id: 'cc-frc', front: 'Closing Capacity > FRC: ab welchem Alter?', back: 'Im Liegen ab etwa 44 Jahren, im Sitzen ab etwa 65 Jahren.' },
  { id: 'pao2-alter', front: 'PaO₂ in Raumluft in Abhängigkeit vom Alter?', back: 'PaO₂ ≈ 109 − 0,43 · Alter (mmHg, nach Sorbini); mit 80 Jahren etwa 75 mmHg. PaCO₂ unverändert.' },
  { id: 'gfr-alter', front: 'GFR im Alter und Fallstrick?', back: 'Etwa −1 ml/min pro Jahr ab 40 Jahren. Kreatinin bleibt wegen geringerer Muskelmasse oft normal, eGFR verwenden.' },
  { id: 'mapleson', front: 'MAC und Alter: Faustregel und Formel?', back: '−6 % je Jahrzehnt nach 40 Jahren.\nMAC = MAC₄₀ · 10^(−0,00269 · (Alter − 40))\n80 Jahre: etwa 78 % von MAC₄₀ (Sevofluran ≈ 1,4 Vol.-%).' },
  { id: 'dosis-alter', front: 'Dosisanpassung im Alter: Propofol, Opioide, Remifentanil?', back: 'Propofol-Einleitung −30 bis −50 %, langsam titriert.\nFentanyl/Sufentanil etwa halbieren.\nRemifentanil Bolus und Rate etwa halbieren.' },
  { id: 'anschlag', front: 'Warum setzen Einleitungsmedikamente im Alter später ein?', back: 'Längere Kreislaufzeit bei vermindertem HZV, nicht geringere Empfindlichkeit. Nachdosieren führt zur Überdosierung.' },
  { id: 'frailty-def', front: 'Frailty: Definition und Bedeutung?', back: 'Verminderte physiologische Reserve über mehrere Organsysteme; stärkster Einzelprädiktor für postoperative Komplikationen, Letalität und Pflegebedürftigkeit.' },
  { id: 'fried', front: 'Fried-Kriterien des Frailty-Phänotyps?', back: 'Ungewollter Gewichtsverlust, Erschöpfung, Schwäche (Handkraft), langsame Ganggeschwindigkeit, geringe Aktivität.\nFrail ab 3 Kriterien, pre-frail bei 1–2.' },
  { id: 'cfs', front: 'Clinical Frailty Scale: Skala und Grenzwert?', back: 'Stufen 1 (sehr fit) bis 9 (terminal erkrankt). Gebrechlich ab Stufe 5. Bezug: Zustand etwa 2 Wochen vor dem akuten Ereignis.' },
  { id: 'hypotonie-alter', front: 'Blutdruckziele beim alten Patienten?', back: 'MAP ≥ 65 mmHg als Untergrenze, bei Risikopatienten nicht unter Ausgangswert −20 %. MAP < 55 mmHg auch kurz mit Nieren-, Myokard- und Hirnschaden assoziiert.' },
  { id: 'pnd', front: 'Perioperative neurokognitive Störungen: Einteilung nach Zeit?', back: 'Präoperativ bestehend\nPostoperatives Delir: bis 1 Woche bzw. Entlassung\nVerzögerte neurokognitive Erholung: bis 30 Tage\nPostoperative neurokognitive Störung: bis 12 Monate' },
  { id: 'delir-schwelle', front: 'Schwellenmodell des Delirs?', back: 'Prädisponierende Faktoren (Vulnerabilität) und auslösende Noxen wirken zusammen: Je vulnerabler, desto geringer die nötige Noxe.' },
  { id: 'delir-praevention', front: 'Delirprävention perioperativ: wichtigste Maßnahmen?', back: 'Screening vor und nach OP (4AT, CAM, Nu-DESC)\nkeine Benzodiazepine, keine zentral anticholinergen Substanzen\nEEG-gesteuerte Narkose, Burst Suppression vermeiden\nAnalgesie, Hilfsmittel, Schlaf, frühe Mobilisation, Angehörige' },
  { id: 'hypoaktiv', front: 'Welche Delirform ist häufiger und gefährlicher?', back: 'Das hypoaktive Delir: häufiger, oft als Müdigkeit verkannt, schlechtere Prognose.' },
  { id: 'anticholinerg', front: 'Zentral anticholinerg wirkende Substanzen in der Anästhesie?', back: 'Atropin, Scopolamin, Promethazin, Dimenhydrinat, trizyklische Antidepressiva, Blasenspasmolytika.\nAlternative: Glycopyrronium (quartär, nicht ZNS-gängig).' },
  { id: 'priscus', front: 'Was ist die PRISCUS-2.0-Liste?', back: 'Deutsche Liste potenziell inadäquater Medikation für ältere Menschen mit Alternativen (Pendant: Beers-Kriterien).' },
  { id: 'huefte', front: 'Proximale Femurfraktur: zwei Kernpunkte der Versorgung?', back: 'Operation innerhalb von 24 h nach Aufnahme.\nFrühe Regionalanalgesie (Fascia-iliaca- oder Femoralisblock) bereits in der Notaufnahme.' },
  { id: 'fascia-iliaca', front: 'Fascia-iliaca-Kompartmentblock: erreichte Nerven?', back: 'N. femoralis und N. cutaneus femoris lateralis zuverlässig, N. obturatorius inkonstant. Großes Volumen (30–40 ml) unter die Fascia iliaca.' },
]

export default cards
