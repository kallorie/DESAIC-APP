import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'ga-komponenten', front: 'Komponenten der Allgemeinanästhesie?', back: 'Hypnose, Analgesie, Immobilität, vegetative Abschirmung.' },
  { id: 'ga-who', front: 'Drei Zeitpunkte der WHO-Checkliste?', back: 'Sign-in vor Einleitung, Team-Time-out vor Schnitt, Sign-out vor Verlassen des Saals.' },
  { id: 'ga-basismonitoring', front: 'Basismonitoring der Allgemeinanästhesie?', back: 'EKG, NIBP (mind. alle 5 min), SpO₂, Kapnographie, Gasmonitoring, Beatmungsdrücke und -volumina, Temperatur bei längeren Eingriffen, quantitative Relaxometrie bei Relaxierung.' },
  { id: 'ga-praeox', front: 'Ziel und Erfolgskontrolle der Präoxygenierung?', back: 'Stickstoff der FRC durch O₂ ersetzen; FeO₂ ≥ 0,9. Verbesserung durch Oberkörperhochlage, CPAP, apnoische Oxygenierung.' },
  { id: 'ga-opioid-timing', front: 'Wann wird das Opioid vor der Intubation gegeben?', back: 'Fentanyl 3–5 min, Sufentanil etwa 5 min, Remifentanil 1–2 min vor der Laryngoskopie.' },
  { id: 'ga-hypotonie', front: 'Risikofaktoren der Postinduktionshypotonie?', back: 'Alter, ASA III–IV, Hypovolämie, hohe Propofoldosis, ACE-Hemmer und Sartane, niedriger Ausgangsdruck.' },
  { id: 'ga-tiva-pro', front: 'Vorteile der TIVA?', back: 'Weniger PONV, keine MH-Triggerung, keine Treibhausgase, geeignet bei Neuromonitoring und Atemwegschirurgie.' },
  { id: 'ga-tiva-contra', front: 'Hauptrisiko der TIVA?', back: 'Unbemerkte Unterdosierung durch Zufuhrfehler, da keine endtidale Messung; Gegenmaßnahmen: sichtbarer Zugang, Rückschlagventil, EEG-Monitoring.' },
  { id: 'ga-tci-modelle', front: 'Propofol-Modelle für TCI?', back: 'Marsh: gewichtsbasiert, großes V1\nSchnider: Alter, Größe, Gewicht, Geschlecht; festes kleines V1\nEleveld: alle Altersgruppen und Adipositas' },
  { id: 'ga-tci-modi', front: 'Plasma- gegen Effektmodus?', back: 'Plasma: Plasmakonzentration = Ziel, Gehirn folgt verzögert\nEffekt: Plasma überschießt, schnellerer Wirkungseintritt, mehr Hypotonie' },
  { id: 'ga-roberts', front: 'Manuelles Propofol-Schema nach Roberts?', back: '1 mg/kg Bolus, dann 10 mg/kg/h für 10 min, 8 mg/kg/h für 10 min, danach 6 mg/kg/h; Plasmakonzentration um 3 µg/ml.' },
  { id: 'ga-extubation', front: 'Kriterien zur Extubation?', back: 'TOF-Quotient ≥ 0,9, wach mit Schutzreflexen oder sicher tief, regelmäßige Spontanatmung, stabile Hämodynamik, Normothermie, Reintubationsplan.' },
  { id: 'ga-neostigmin', front: 'Grenzen von Neostigmin?', back: 'Wirkt nur bei beginnender Spontanerholung (TOF-Zählung 4), Deckeneffekt, muskarinerge Nebenwirkungen.' },
  { id: 'ga-hagen', front: 'Flussrate eines Zugangs?', back: 'Hagen-Poiseuille: Q ∝ r⁴ · Δp / (η · l). 14 G ≈ 300 ml/min, 18 G ≈ 100 ml/min; ZVK-Schenkel langsamer.' },
  { id: 'ga-zvk-indikation', front: 'Indikationen für einen ZVK?', back: 'Katecholamine, venenreizende Lösungen, parenterale Ernährung, ScvO₂/ZVD, fehlender peripherer Zugang.' },
  { id: 'ga-zvk-lage', front: 'Lage der ZVK-Spitze?', back: 'Übergang V. cava superior zum rechten Vorhof; rechts jugulär etwa 13–15 cm, links 16–18 cm.' },
  { id: 'ga-crbsi', front: 'Bündel gegen Katheterinfektionen?', back: 'Händedesinfektion, maximale Barriere, Chlorhexidin-Alkohol, möglichst nicht femoral, tägliche Indikationsprüfung.' },
  { id: 'ga-lagerung-nerven', front: 'Gefährdete Nerven bei der Lagerung?', back: 'N. ulnaris (Ellbogen), Plexus brachialis (Abduktion über 90°), N. radialis (Oberarm), N. fibularis communis (Fibulaköpfchen).' },
  { id: 'ga-povl', front: 'Häufigste Ursache des postoperativen Visusverlusts nach Bauchlage?', back: 'Ischämische Optikusneuropathie; Risikofaktoren: Dauer, Blutverlust, Anämie, Hypotension, viel Kristalloid, Adipositas.' },
  { id: 'ga-beach', front: 'Blutdruck in Beach-Chair-Position?', back: 'Auf Höhe des äußeren Gehörgangs beziehen; 0,75 mmHg weniger pro cm über dem Messort.' },
  { id: 'ga-padss', front: 'PADSS-Kriterien?', back: 'Vitalparameter, Gehfähigkeit, Übelkeit/Erbrechen, Schmerz, Wundblutung; je 0–2 Punkte, Entlassung ab 9 ohne ein Kriterium mit 0.' },
  { id: 'ga-sedierung', front: 'Stufen der Sedierung?', back: 'Minimal (Anxiolyse), moderat (Reaktion auf Ansprache), tief (Reaktion auf Schmerz, Atmung evtl. unzureichend), Allgemeinanästhesie.' },
  { id: 'an-ijv', front: 'Lage der V. jugularis interna im Ultraschall?', back: 'Lateral und oberflächlich der A. carotis communis, unter dem M. sternocleidomastoideus; komprimierbar, atemvariabel.' },
  { id: 'an-femoral', front: 'Femoralisdreieck von lateral nach medial?', back: 'Nerv, Arterie, Vene (NAV), dann Lymphknoten; Punktion unterhalb des Leistenbands.' },
]

export default cards
