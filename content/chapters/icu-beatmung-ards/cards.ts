import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'typ-i-ii', front: 'Typ-I- gegen Typ-II-Versagen: Definition?', back: 'Typ I hypoxämisch: paO₂ unter 8 kPa (60 mmHg), paCO₂ normal/niedrig, A-a-Gradient ↑.\nTyp II hyperkapnisch: paCO₂ über 6,7 kPa (50 mmHg), pH unter 7,35; Atempumpe versagt.' },
  { id: 'bewegungsgleichung', front: 'Bewegungsgleichung des respiratorischen Systems?', back: 'Paw = V/C + R · Fluss + PEEP gesamt\nSpitzendruck − Plateau = Resistanceanteil\nPlateau − PEEP = VT/C = Driving Pressure' },
  { id: 'spitze-plateau', front: 'Spitzendruck steigt, Plateau gleich: Ursachen?', back: 'Resistanceproblem: Bronchospasmus, Sekret, Tubus abgeknickt oder zu dünn, höherer Inspirationsfluss.\nSteigen beide: Compliance ↓ (Pneumothorax, Hauptbronchus, Atelektase, Ödem, Abdomen).' },
  { id: 'pbw', front: 'Ideales Körpergewicht (ARDSNet)?', back: 'Männer: 50 + 0,91 · (Größe cm − 152,4)\nFrauen: 45,5 + 0,91 · (Größe cm − 152,4)\nBeispiel 180 cm Mann: 75 kg → 6 ml/kg = 450 ml' },
  { id: 'protektiv', front: 'Lungenprotektive Beatmung: Zielwerte?', back: 'VT 6 ml/kg ideales KG (4 bis 8)\nPlateau ≤ 30 cmH₂O\nDriving Pressure ≤ 15 cmH₂O\nSpO₂ 92 bis 96 Prozent, pH ≥ 7,20 bei permissiver Hyperkapnie' },
  { id: 'vili', front: 'Vier Mechanismen des beatmungsassoziierten Lungenschadens?', back: 'Volutrauma (Überdehnung)\nBarotrauma (hoher transpulmonaler Druck)\nAtelektrauma (zyklisches Öffnen/Schließen)\nBiotrauma (Mediatoren, systemische Entzündung)' },
  { id: 'ards-berlin', front: 'ARDS-Kriterien (Berlin) und Schweregrade?', back: 'Beginn ≤ 1 Woche, bilaterale Verschattungen, nicht allein kardial, PEEP ≥ 5.\nP/F: mild 201–300, moderat 101–200, schwer ≤ 100 mmHg.' },
  { id: 'ards-global', front: 'Was ergänzt die globale ARDS-Definition 2024?', back: 'SpO₂/FiO₂ ≤ 315 (bei SpO₂ ≤ 97 Prozent)\nnicht intubiert: HFNO ≥ 30 l/min oder NIV/CPAP ≥ 5\nLungensonographie als Bildgebung\nangepasste Variante für Regionen ohne Ressourcen' },
  { id: 'proseva', front: 'Bauchlage beim ARDS: Indikation und Dauer?', back: 'P/F unter 150 mmHg unter FiO₂ ≥ 0,6 und PEEP ≥ 5, früh (innerhalb von 36 h), mindestens 16 h täglich.\nPROSEVA: 28-Tage-Letalität 16 statt 33 Prozent.' },
  { id: 'ecmo-krit', front: 'vv-ECMO beim ARDS: Kriterien nach EOLIA?', back: 'P/F unter 50 mmHg über 3 h oder unter 80 mmHg über 6 h, oder pH unter 7,25 mit paCO₂ ≥ 60 mmHg über 6 h, trotz optimierter Beatmung.' },
  { id: 'autopeep', front: 'Intrinsischer PEEP: Erkennen und behandeln?', back: 'Flusskurve erreicht vor nächstem Atemzug nicht null; Messung in endexspiratorischer Pause.\nFrequenz ↓, VT ↓, Inspirationsfluss ↑ (Exspiration verlängern), Bronchodilatation; bei Kreislaufkollaps kurz diskonnektieren.' },
  { id: 'niv-ki', front: 'Absolute Kontraindikationen der NIV?', back: 'Atemstillstand, fehlende Schutzreflexe/Koma, Verlegung der oberen Atemwege, gastrointestinale Blutung oder Ileus.' },
  { id: 'sbt', front: 'Spontanatmungsversuch: Durchführung und Abbruchkriterien?', back: '30 bis 120 min, PS 5–8 cmH₂O mit PEEP 5 oder T-Stück.\nAbbruch: AF über 35, SpO₂ unter 90 Prozent, HF-Anstieg über 20 Prozent, Hypo-/Hypertonie, Agitation, Schwitzen, paradoxe Atmung.' },
  { id: 'rsbi', front: 'Rapid shallow breathing index?', back: 'Atemfrequenz / Tidalvolumen in Litern.\nÜber 105/min/l spricht gegen erfolgreiche Entwöhnung.' },
  { id: 'hfno-mechanismen', front: 'High-Flow-Sauerstoff: Wirkmechanismen?', back: 'Fluss bis 60 l/min über dem inspiratorischen Spitzenfluss → verlässliche FiO₂\nTotraumauswaschung im Nasen-Rachen-Raum\ngeringer PEEP (etwa 1 cmH₂O je 10 l/min, Mund zu)\nErwärmung und Anfeuchtung' },
  { id: 'ards-ohne-nutzen', front: 'ARDS: Maßnahmen ohne Überlebensvorteil oder mit Schaden?', back: 'Nur Oxygenierung ↑: inhalatives NO, Prostazyklin\nSchaden: Hochfrequenzoszillation (OSCILLATE), lange Rekrutierungsmanöver (ART)\nUneinheitlich: Relaxierung (ACURASYS gegen ROSE)' },
  { id: 'zeitkonstante', front: 'Zeitkonstante des respiratorischen Systems?', back: 'τ = R · C, normal etwa 0,5 s.\nNach 3 τ sind 95 Prozent ausgeatmet; kürzere Exspirationszeit → dynamische Überblähung.' },
  {
    id: 'asynchronie-formen',
    front: 'Vier Asynchronieformen und ihr Kurvenbild?',
    back: 'Flow-Hunger: eingedellte Druckrampe\nDoppeltriggerung: zwei Hübe ohne Exspiration dazwischen, Volumina addieren sich\nFrustrane Triggerung: Delle im Druck, Knick im Fluss, kein Hub\nAutotriggerung: Hub ohne Anstrengung',
  },
  {
    id: 'frustrane-triggerung',
    front: 'Frustrane Triggerung: Ursache und wirksame Maßnahme?',
    back: 'Ursache meist intrinsischer PEEP, den der Patient erst überwinden muss.\nWirksam: externen PEEP auf etwa 80 % des intrinsischen anheben, Exspiration verlängern, Obstruktion behandeln.\nNur den Trigger empfindlicher stellen erzeugt Autotriggerung.',
  },
]

export default cards
