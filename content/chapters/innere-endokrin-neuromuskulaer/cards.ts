import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'ie-mg-relax', front: 'Myasthenie und Relaxanzien?', back: 'Nichtdepolarisierende: stark empfindlich (10–50 % der Dosis, TOF)\nSuccinylcholin: Resistenz, ED₉₅ ca. 2,5-fach\nSugammadex bevorzugt' },
  { id: 'ie-mg-leventhal', front: 'Leventhal-Score?', back: 'Dauer > 6 J. 12, COPD 10, Pyridostigmin > 750 mg/d 8, VK < 2,9 l 4; ab 34 Punkten Nachbeatmung wahrscheinlich.' },
  { id: 'ie-mg-medis', front: 'Medikamente, die eine Myasthenie verschlechtern?', back: 'Aminoglykoside, Fluorchinolone, Makrolide, Magnesium, Betablocker, Chinin, Lokalanästhetika in hoher Dosis.' },
  { id: 'ie-krisen', front: 'Myasthene gegen cholinerge Krise?', back: 'Myasthen: Unterdosierung, Infekt, Stress\nCholinerg: Überdosierung mit Bradykardie, Hypersalivation, Bronchorrhö, Miosis\nBeide: Ateminsuffizienz' },
  { id: 'ie-lems', front: 'Lambert-Eaton-Syndrom?', back: 'Antikörper gegen präsynaptische Ca-Kanäle, paraneoplastisch (SCLC), Kraft nimmt bei Wiederholung zu, autonome Symptome; empfindlich gegen alle Relaxanzien.' },
  { id: 'ie-sux-hyperk', front: 'Wann löst Succinylcholin eine Hyperkaliämie aus?', back: 'Hochregulation extrajunktionaler Rezeptoren: Verbrennung, Trauma, Querschnitt, Schlaganfall, Immobilisation, ICU-Schwäche, Muskeldystrophie; ab 24–72 h.' },
  { id: 'ie-duchenne', front: 'Duchenne und Anästhesie?', back: 'Kein Succinylcholin, Volatile meiden (Rhabdomyolyse, Hyperkaliämie), Kardiomyopathie, restriktive Ateminsuffizienz.' },
  { id: 'ie-myoton', front: 'Auslöser einer Myotonie?', back: 'Succinylcholin, Neostigmin, Kälte, Kältezittern, mechanische und elektrische Reize; Relaxanzien lösen sie nicht.' },
  { id: 'ie-mh-myopathie', front: 'Welche Myopathien haben ein echtes MH-Risiko?', back: 'RYR1/CACNA1S: Central Core, Multiminicore, King-Denborough-Syndrom.' },
  { id: 'ie-ms', front: 'Multiple Sklerose perioperativ?', back: 'Hyperthermie vermeiden, Steroidsubstitution, kein Succinylcholin bei Parese; Allgemein- und Epiduralanästhesie möglich.' },
  { id: 'ie-dysreflexie', front: 'Autonome Dysreflexie?', back: 'Querschnitt oberhalb Th6; Reize unterhalb der Läsion lösen massive Hypertonie mit Bradykardie aus; Vorbeugung durch ausreichende Anästhesie.' },
  { id: 'ie-autonom', front: 'Folgen der autonomen Neuropathie?', back: 'Hypotonie bei Einleitung und Lagewechsel, Gastroparese, stumme Ischämie, gestörte Thermoregulation, schwache Atropinwirkung.' },
  { id: 'ie-bz-ziel', front: 'Perioperativer Zielblutzucker?', back: 'Etwa 6–10 mmol/l (108–180 mg/dl); Hypoglykämie vermeiden.' },
  { id: 'ie-typ1', front: 'Typ-1-Diabetes nüchtern?', back: 'Basalinsulin nie ganz absetzen (75–80 % der Dosis); sonst Ketoazidose auch bei normalem Zucker.' },
  { id: 'ie-sglt2', front: 'SGLT2-Hemmer perioperativ?', back: '3 Tage vorher pausieren (Ertugliflozin 4); euglykäme Ketoazidose; Wiederbeginn erst bei normaler Ernährung.' },
  { id: 'ie-glp1', front: 'GLP-1-Rezeptoragonisten perioperativ?', back: 'Verzögerte Magenentleerung, Restinhalt trotz Nüchternheit; Optionen: Pause, 24 h klare Flüssigkeit, Magenultraschall, RSI.' },
  { id: 'ie-struma', front: 'Struma und Atemweg?', back: 'Bildgebung, Fluss-Volumen-Kurve; bei Kompression Spontanatmung erhalten oder Wachintubation; Kollaps unter Relaxierung möglich.' },
  { id: 'ie-thyreoidektomie', front: 'Komplikationen nach Thyreoidektomie?', back: 'Nachblutung mit Atemwegskompression, Recurrensparese (beidseits: Stridor), Hypokalzämie nach 24–72 h, thyreotoxische Krise.' },
  { id: 'ie-phaeo', front: 'Phäochromozytom-Vorbereitung?', back: 'α-Blockade 10–14 Tage (Phenoxybenzamin, Doxazosin), Volumen; Betablocker erst danach. Nach Tumorentfernung Hypotonie und Hypoglykämie.' },
  { id: 'ie-hydrocortison', front: 'Stressdosis Hydrocortison?', back: 'Klein: Dauerdosis ± 25–50 mg\nMittel: 50 mg, dann 25 mg alle 8 h\nGroß: 100 mg, dann 200 mg/24 h, Reduktion über 2–3 Tage' },
]

export default cards
