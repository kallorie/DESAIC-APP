import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'schock-def', front: 'Definition Schock?', back: 'Akutes Kreislaufversagen mit unzureichender O₂-Versorgung der Gewebe im Verhältnis zum Bedarf. Hypotonie häufig, aber nicht obligat.' },
  { id: 'schock-formen', front: 'Vier Schockformen nach Weil mit Beispielen?', back: 'Hypovolämisch: Blutung, Verbrennung\nKardiogen: Infarkt, Kardiomyopathie\nDistributiv: Sepsis, Anaphylaxie, neurogen\nObstruktiv: Lungenembolie, Tamponade, Spannungspneumothorax' },
  { id: 'schock-muster', front: 'Muster: hypovolämisch gegen distributiv?', back: 'Hypovolämisch: HZV ↓, SVR ↑, ZVD ↓, SvO₂ ↓\nDistributiv (nach Volumen): HZV ↑, SVR ↓, ZVD ↓/normal, SvO₂ normal/↑' },
  { id: 'perfusion', front: 'Klinische Zeichen der Minderperfusion?', back: 'Bewusstseinsstörung, marmorierte Haut, Rekapillarisierungszeit über 3 s, Urin unter 0,5 ml/kg/h, Laktat über 2 mmol/l.' },
  { id: 'do2', front: 'Sauerstoffangebot: Formel und Normwert?', back: 'DO₂ = HZV × CaO₂ (× 10)\netwa 1.000 ml/min, Index 500–600 ml/min/m²\nVO₂ etwa 250 ml/min, Extraktion 20–30 Prozent' },
  { id: 'do2krit', front: 'Kritisches Sauerstoffangebot?', back: 'Etwa 300 ml/min/m²; darunter wird VO₂ angebotsabhängig, anaerobe Glykolyse, Laktat steigt.' },
  { id: 'laktat-ohne-hypoxie', front: 'Laktaterhöhung ohne Gewebehypoxie: Ursachen?', back: 'Adrenalin (β₂), Leberinsuffizienz, Metformin, Thiaminmangel, Krampfanfall, Tumor, Propofolinfusionssyndrom, Linezolid.' },
  { id: 'scvo2-hoch', front: 'Hohe ScvO₂ bei hohem Laktat: Interpretation?', back: 'Gestörte O₂-Extraktion: Sepsis mit Mikrozirkulationsstörung, Shunts, mitochondriale Dysfunktion, Zyanidvergiftung.' },
  { id: 'pco2-gap', front: 'Venös-arterielle CO₂-Differenz?', back: 'Normal unter 6 mmHg. Höher → unzureichendes Herzzeitvolumen, auch bei normaler ScvO₂.' },
  { id: 'daempfung', front: 'Über- und Unterdämpfung der arteriellen Kurve?', back: 'Überdämpfung (Luft, Gerinnsel): systolisch ↓, diastolisch ↑, Kurve verrundet.\nUnterdämpfung: systolische Spitzen ↑.\nMAP bleibt am verlässlichsten.\nPrüfung: Fast-flush-Test.' },
  { id: 'tpth', front: 'Transpulmonale Thermodilution: Messgrößen?', back: 'HZV, GEDV (Vorlast), EVLW (normal unter 10 ml/kg), PVPI (Permeabilität), dazu SVV/PPV aus der Pulskontur.' },
  { id: 'ppv-grenzen', front: 'Pulsdruckvariation: Grenzwert und Voraussetzungen?', back: 'Über 12–13 Prozent volumenreagibel (Grauzone 9–13).\nKontrollierte Beatmung, VT ≥ 8 ml/kg, Sinusrhythmus, geschlossener Thorax, kein Rechtsherzversagen.' },
  { id: 'plr', front: 'Passives Beinanheben?', back: 'Autotransfusion von etwa 300 ml; HZV-Anstieg ≥ 10 Prozent innerhalb 1 min → volumenreagibel. Rhythmus- und atmungsunabhängig, HZV-Messung in Echtzeit nötig.' },
  { id: 'phasen', front: 'Vier Phasen der Flüssigkeitstherapie?', back: 'Rettung → Optimierung → Stabilisierung → Entwässerung (de-resuscitation).' },
  { id: 'noradrenalin', front: 'Noradrenalin: Rezeptoren und Indikation?', back: 'α₁ ≫ β₁; Vasopressor der ersten Wahl in fast allen Schockformen, 0,05–1 µg/kg/min.' },
  { id: 'vasopressin', front: 'Vasopressin im Schock?', back: 'V₁-Rezeptor, katecholaminunabhängig, wirkt auch in Azidose. Zweiter Vasopressor ab Noradrenalin etwa 0,25–0,5 µg/kg/min, 0,03 IE/min.' },
  { id: 'inodilatatoren', front: 'Milrinon gegen Levosimendan?', back: 'Milrinon: PDE-III-Hemmer, senkt PVR, renal eliminiert.\nLevosimendan: Ca-Sensitizer an Troponin C, K-ATP-Öffner, aktiver Metabolit, Wirkung über Tage.' },
  { id: 'map-ziel', front: 'MAP-Ziel im septischen Schock?', back: '65 mmHg; bei über 65-Jährigen 60–65 mmHg. Höhere Ziele nur bei chronischer Hypertonie zur Nierenprotektion erwägen (mehr Vorhofflimmern).' },
  { id: 'anaphylaxie', front: 'Perioperative Anaphylaxie: Therapie?', back: 'Auslöser stoppen, Adrenalin 50 µg i. v. titriert (0,5 mg i. m.), FiO₂ 1,0, Volumen 20 ml/kg.\nNachrangig: H₁/H₂-Blocker, Steroid. Tryptase nach 1 h und 24 h.' },
  { id: 'glucagon', front: 'Adrenalinrefraktäre Anaphylaxie unter β-Blockade?', back: 'Glucagon 1–5 mg i. v.: steigert cAMP über eigene Rezeptoren, β-unabhängig.' },
  { id: 'kardiogen-studien', front: 'Kardiogener Schock: Studienlage?', back: 'IABP-SHOCK II: IABP ohne Vorteil\nCULPRIT-SHOCK: nur Infarktgefäß\nECLS-SHOCK: VA-ECMO ohne Vorteil\nDanGer-Shock: Mikroaxialpumpe bei STEMI vorteilhaft, mehr Komplikationen' },
  {
    id: 'svo2-fick',
    front: 'Welche vier Größen bestimmen die venöse Sättigung?',
    back: 'SvO₂ ≈ SaO₂ − VO₂/(HZV · 1,34 · Hb · 10)\nHerzzeitvolumen, Hämoglobin, arterielle Sättigung, Sauerstoffverbrauch.\nJede Senkung der ersten drei und jede Steigerung der vierten senkt die SvO₂.',
  },
  {
    id: 'co2-gap',
    front: 'Venoarterielle CO₂-Differenz: Bedeutung und Schwelle?',
    back: 'ΔPCO₂ ≈ k · VCO₂/HZV, also umgekehrt proportional zum Fluss.\nÜber 6 mmHg (0,8 kPa): Hinweis auf zu niedriges Herzzeitvolumen.\nUnabhängig von der Verwertung, deshalb aussagekräftig auch bei hoher SvO₂.',
  },
]

export default cards
