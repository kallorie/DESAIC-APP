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
    front: 'Belastungstests vor Lungenresektion?',
    back: 'VO₂max über 20 ml/kg/min: geringes Risiko, unter 10 ml/kg/min: hohes Risiko.\nTreppensteigen: 2–3 Stockwerke sprechen für ein geringeres, weniger als 2 für ein erhöhtes Risiko.',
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
    front: 'Seitenlage wach und in Narkose?',
    back: 'Wach: untere Lunge mehr Perfusion und mehr Ventilation (wirksameres Zwerchfell) → V/Q ausgeglichen.\nNarkose: FRC ↓, obere Lunge auf dem günstigeren Teil der Compliancekurve → mehr Ventilation oben, Perfusion bleibt unten → Mismatch; offener Thorax und Relaxierung verstärken ihn.',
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
    front: 'Doppellumentubus zu flach oder zu tief?',
    back: 'Zu flach: bronchialer Cuff auf der Carina, tracheales Lumen beatmet nicht, bronchiales Lumen beatmet beide Seiten → vorschieben.\nZu tief: linker Oberlappen verlegt, einseitiges Atemgeräusch über das bronchiale Lumen → zurückziehen.',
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
  { id: 'an-trachea-masse', front: 'Maße von Trachea und Hauptbronchien beim Erwachsenen?', back: 'Trachea 10–13 cm, Ø 15–20 mm, Carina Th4/5\nRechter Hauptbronchus etwa 2,5 cm, 20–25°, Oberlappenabgang 1,5–2 cm nach der Carina (Grund für linksseitige Doppellumentuben)\nLinker Hauptbronchus etwa 5 cm, 40–45°' },
  { id: 'an-interkostal', front: 'Interkostalbündel und N. phrenicus?', back: 'Bündel im Sulcus costae am Unterrand der Rippe, von kranial Vene, Arterie, Nerv; Punktion am Oberrand der unteren Rippe.\nN. phrenicus aus C3–C5, auf dem M. scalenus anterior; beim Interskalenusblock fast immer mitbetroffen.' },
  {
    id: 'th-starr-beatmung',
    front: 'Starre Bronchoskopie: Beatmungsformen?',
    back: 'Offenes System ohne verlässliche Kapnographie. Vier Formen: Apnoeoxygenierung, Jet-Ventilation, erhaltene Spontanatmung, kontrollierte Beatmung über das Instrument. Narkose als TIVA, weil volatile Anästhetika nicht dosiert und gemessen werden können.',
  },
  {
    id: 'th-jet',
    front: 'Jet-Ventilation: Hauptgefahr?',
    back: 'Barotrauma bis zum Spannungspneumothorax, wenn der Ausstrom durch Tumor, Sekret oder Blut behindert ist. Thorax beobachten, bei Druckanstieg pausieren; CO₂ nur über Blutgase beurteilbar.',
  },
  {
    id: 'th-stenose',
    front: 'Zentrale Atemwegsstenose: warum Spontanatmung?',
    back: 'Überdruck drückt die weiche Wand zusammen und verengt weiter; der negative Pleuradruck der Spontanatmung hält sie offen. Einleitung langsam, tief, ohne Relaxans, starres Bronchoskop bereit, nach Möglichkeit extrakorporale Option. Dieselbe Logik beim Fremdkörper.',
  },
  {
    id: 'th-brand',
    front: 'Atemwegsbrand: Vorbeugung und Vorgehen?',
    back: 'Vorbeugung: FiO₂ unter 0,3 mit etwa einer Minute Auswaschzeit, kein Lachgas, laserfester Tubus, Cuff mit gefärbter Kochsalzlösung.\nBrandfall: Gase trennen, Tubus heraus, Kochsalzlösung hinein, dann bronchoskopieren und reintubieren – erst danach wieder Sauerstoff.',
  },
  {
    id: 'th-hochzug',
    front: 'Magenhochzug: Kreislaufziel?',
    back: 'Die Spitze lebt nur noch von der rechten gastroepiploischen Arkade und dem submukösen Netz. MAP um 70 mmHg, aber niedrige Noradrenalindosis statt großzügiger Volumengabe; Bilanz unter etwa zwei bis drei Litern, weil Wandödem den Abfluss behindert. Thorakaler PDK Th6–Th8, Extubation im Saal; seine Hypotonie wird mit Noradrenalin, nicht mit Volumen beantwortet.',
  },
  {
    id: 'th-anastomose',
    front: 'Ösophagusresektion: Komplikationen?',
    back: 'Anastomoseninsuffizienz (Tag 3–7: neues Vorhofflimmern, steigende Entzündungswerte, Tachykardie, schlechtere Oxygenierung), Rekurrensparese beim zervikalen Zugang, Chylothorax, Vorhofflimmern. Magensonde nie blind vorschieben oder wechseln.',
  },
]

export default cards
