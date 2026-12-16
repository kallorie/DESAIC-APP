import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'ppo',
    front: 'ppoFEV1: Berechnung?',
    back: 'Präoperativer Wert × (1 − entfernte / alle funktionellen Segmente). 19 Segmente: rechts 3 + 2 + 5, links 5 + 4. Vor Pneumonektomie Perfusionsszintigraphie.',
  },
  {
    id: 'ppo-grenzen',
    front: 'Risikoeinstufung vor Lungenresektion?',
    back: 'ppoFEV1 und ppoDLCO über 60 %: gering.\nEiner 30–60 %: Treppensteigen, Shuttle-Walk.\nEiner unter 30 %: Spiroergometrie.',
  },
  {
    id: 'vo2max',
    front: 'VO₂max vor Lungenresektion?',
    back: 'Über 20 ml/kg/min: geringes Risiko.\nUnter 10 ml/kg/min: hohes Risiko.',
  },
  {
    id: 'treppen',
    front: 'Treppensteigen als Test?',
    back: 'Wer 2–3 Stockwerke steigen kann, hat ein geringeres Risiko; weniger als 2 Stockwerke: erhöhtes Risiko.',
  },
  {
    id: 'rauchstopp',
    front: 'Rauchstopp vor Thoraxchirurgie?',
    back: '48 h: CO-Hb normal. 6–8 Wochen: Zilienfunktion und Schleimproduktion erholt.',
  },
  {
    id: 'paraneoplastisch',
    front: 'Paraneoplastische Syndrome beim Bronchialkarzinom?',
    back: 'Cushing, SIADH, Lambert-Eaton (empfindlich für nichtdepolarisierende Relaxanzien); meist kleinzellig.',
  },
  {
    id: 'rechtsherz',
    front: 'Warum ist die Rechtsherzfunktion wichtig?',
    back: 'Resektion verkleinert den Gefäßquerschnitt, Einlungenventilation erhöht den Widerstand → Rechtsherzversagen. Probeweise PA-Okklusion: Anstieg über 35–40 mmHg ungünstig.',
  },
  {
    id: 'seitenlage-wach',
    front: 'Seitenlage wach?',
    back: 'Untere Lunge: mehr Perfusion und mehr Ventilation (wirksameres Zwerchfell) → V/Q ausgeglichen.',
  },
  {
    id: 'seitenlage-narkose',
    front: 'Seitenlage in Narkose?',
    back: 'FRC ↓: obere Lunge auf günstigerem Teil der Compliancekurve → mehr Ventilation oben, Perfusion bleibt unten → Mismatch. Offener Thorax und Relaxierung verstärken.',
  },
  {
    id: 'mediastinalpendeln',
    front: 'Offener Thorax in Spontanatmung?',
    back: 'Mediastinalpendeln und Pendelluft (paradoxe Atmung) → Hypoxämie, Hyperkapnie. Überdruckbeatmung hebt beides auf.',
  },
  {
    id: 'separation-abs',
    front: 'Absolute Indikationen der Lungenseparation?',
    back: 'Schutz vor Eiter oder Blut, große bronchopleurale Fistel, Bronchusruptur, große Zysten und Bullae, einseitige Lavage, Thorakoskopie.',
  },
  {
    id: 'dlt-links',
    front: 'Warum linksläufiger Doppellumentubus?',
    back: 'Linker Oberlappen geht nach 5–5,5 cm ab, rechter nach 2–2,5 cm. Rechtsläufig nur bei Eingriffen am linken Hauptbronchus.',
  },
  {
    id: 'dlt-groesse',
    front: 'Größe des Doppellumentubus?',
    back: 'Bis 164 cm etwa 35–37 F, bis 179 cm 39 F, darüber 41 F; Fixierung etwa 27–31 cm an der Zahnreihe.',
  },
  {
    id: 'dlt-einlage',
    front: 'Einlage des Doppellumentubus?',
    back: 'Mandrin, Konkavität ventral durch die Glottis, Mandrin entfernen, 90° zur Zielseite drehen, bis zum federnden Widerstand vorschieben, Cuffs blocken (bronchial 2–3 ml), Abklemmtest, Bronchoskopie.',
  },
  {
    id: 'dlt-flach',
    front: 'Doppellumentubus zu flach?',
    back: 'Bronchialer Cuff auf der Carina: tracheales Lumen beatmet nicht, bronchiales Lumen beatmet beide Seiten. Vorschieben.',
  },
  {
    id: 'dlt-tief',
    front: 'Doppellumentubus zu tief?',
    back: 'Linker Oberlappen verlegt, einseitiges Atemgeräusch über das bronchiale Lumen. Zurückziehen.',
  },
  {
    id: 'blocker',
    front: 'Bronchusblocker: Vor- und Nachteile?',
    back: '+ schwieriger Atemweg, Kinder, keine Umintubation für Nachbeatmung, weniger Heiserkeit.\n− häufiger Fehllagen, langsamer Kollaps, kaum Absaugen, rechter Oberlappen oft nicht erfasst.',
  },
  {
    id: 'olv-shunt',
    front: 'Shunt unter Einlungenventilation?',
    back: '20–30 % Rechts-links-Shunt; HPV senkt die Durchblutung der nicht beatmeten Lunge um bis zu etwa 50 %. Rechte Lunge ausgeschaltet: stärkerer Abfall.',
  },
  {
    id: 'hpv-ab',
    front: 'Was schwächt die HPV?',
    back: 'Volatile Anästhetika in hoher Dosis, Vasodilatatoren, PDE-Hemmer, β₂-Mimetika, Ca-Antagonisten, Hypokapnie, Hypothermie, extremer PA-Druck, hoher PEEP der beatmeten Lunge.',
  },
  {
    id: 'olv-beatmung',
    front: 'Beatmung unter Einlungenventilation?',
    back: '4–6 ml/kg IBW, PEEP etwa 5 cmH₂O, Plateau unter 25–30 cmH₂O, Rekrutierung, niedrigste ausreichende FiO₂.',
  },
  {
    id: 'olv-hypox',
    front: 'Hypoxämie unter Einlungenventilation?',
    back: '1. FiO₂ 1,0\n2. Tubuslage bronchoskopisch\n3. HZV, Hb\n4. Rekrutierung, PEEP beatmete Lunge\n5. CPAP 2–5 cmH₂O operierte Lunge oder O₂-Insufflation\n6. Zweilungenbeatmung\n7. PA abklemmen',
  },
  {
    id: 'zvk-seite',
    front: 'ZVK in der Thoraxchirurgie: welche Seite?',
    back: 'Seite der Operation: Pneumothorax wird durch die Thorakotomie entlastet; Gegenseite (beatmet) schützen.',
  },
  {
    id: 'analgesie',
    front: 'Analgesie nach Thorakotomie?',
    back: 'Thorakale PDA (Th5–7) oder Paravertebralblockade; Paravertebral: weniger Hypotension, weniger Kontraindikationen. Multimodal ergänzen.',
  },
  {
    id: 'extubation',
    front: 'Extubation nach Lungenresektion?',
    back: 'Früh im Saal. Vorher absaugen, Lunge unter Sicht entfalten, Atelektasen, Pneumothorax und Relaxansüberhang ausschließen. Nachbeatmung: auf Einlumentubus wechseln.',
  },
  {
    id: 'pneumonektomie',
    front: 'Pneumonektomie: Besonderheiten?',
    back: 'Letalität etwa 5 % (Lobektomie etwa 1 %), rechts höher. Volumen zurückhaltend, keine Drainage oder ohne Sog, nicht auf die operierte Seite lagern.',
  },
  {
    id: 'pppe',
    front: 'Postpneumonektomie-Lungenödem?',
    back: 'Permeabilitätsödem der Restlunge nach 1–3 Tagen, Bild eines ARDS, sehr hohe Letalität. Prävention: restriktive Flüssigkeit, niedrige Tidalvolumina und Drücke.',
  },
  {
    id: 'herzherniation',
    front: 'Herzherniation?',
    back: 'Nach Pneumonektomie mit Perikarderöffnung: plötzlicher Schock, Einflussstauung. Sofortige Rethorakotomie. Nicht auf die operierte Seite lagern.',
  },
  {
    id: 'bpf',
    front: 'Bronchopleurale Fistel?',
    back: 'Großes Luftleck über die Drainage, Verlust des Atemzugvolumens. Lungenseparation, Spontanatmung erhalten oder niedrige Drücke.',
  },
  {
    id: 'mediastinum',
    front: 'Vorderer Mediastinaltumor: Einleitung?',
    back: 'Diagnose möglichst in Lokalanästhesie. Sonst Spontanatmung erhalten, Relaxans erst nach sicherer Beutelbeatmung, starres Bronchoskop, Lagewechsel, ggf. ECMO bereit, Zugänge an den Beinen bei V.-cava-superior-Syndrom.',
  },
  {
    id: 'mediastinoskopie',
    front: 'Mediastinoskopie: Risiken?',
    back: 'Kompression des Truncus brachiocephalicus (rechten Arm überwachen), Blutung, Bradykardie, Pneumothorax, Luftembolie, Rekurrensparese.',
  },
  {
    id: 'haemoptyse',
    front: 'Massive Hämoptyse?',
    back: 'Über 500–600 ml in 24 h, Tod meist durch Asphyxie. Blutende Seite nach unten, RSI, Doppellumentubus oder Blocker, notfalls Einlumentubus in den gesunden Hauptbronchus.',
  },
  { id: 'an-trachea-masse', front: 'Maße von Trachea und Hauptbronchien beim Erwachsenen?', back: 'Trachea 10–13 cm, Ø 15–20 mm, Carina Th4/5\nRechter Hauptbronchus etwa 2,5 cm, 20–25°\nLinker Hauptbronchus etwa 5 cm, 40–45°' },
  { id: 'an-rul', front: 'Abgang des rechten Oberlappenbronchus?', back: '1,5–2 cm nach der Carina, selten direkt aus der Trachea; Grund für linksseitige Doppellumentuben.' },
  { id: 'an-interkostal', front: 'Lage des interkostalen Gefäß-Nerven-Bündels?', back: 'Im Sulcus costae am Unterrand der Rippe, von kranial Vene, Arterie, Nerv; Punktion am Oberrand der unteren Rippe.' },
  { id: 'an-phrenicus', front: 'Ursprung des N. phrenicus?', back: 'C3–C5; verläuft auf dem M. scalenus anterior; beim Interskalenusblock fast immer mitbetroffen.' },
]

export default cards
