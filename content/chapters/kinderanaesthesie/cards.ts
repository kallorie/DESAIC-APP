import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'atemweg-unterschiede', front: 'Atemweg Säugling: fünf Unterschiede zum Erwachsenen?', back: 'Großes Hinterhaupt · große Zunge · Glottis C3–C4 statt C5–C6 · lange, Ω-förmige Epiglottis · Ringknorpel funktionell engste Stelle.\nDazu bevorzugte Nasenatmung bis 3–5 Monate und kurze Trachea (4–5 cm).' },
  { id: 'o2-verbrauch', front: 'O₂-Verbrauch und alveoläre Ventilation Neugeborenes vs. Erwachsener?', back: 'O₂-Verbrauch 6–8 vs. 3–4 ml/kg/min.\nAlveoläre Ventilation 100–150 vs. etwa 60 ml/kg/min.\nFRC pro kg ähnlich → kurze Apnoetoleranz.' },
  { id: 'hzv-frequenz', front: 'Warum ist die Bradykardie beim Säugling so bedrohlich?', back: 'Der steife Ventrikel kann das Schlagvolumen kaum steigern: HZV ≈ Herzfrequenz.\nHäufigste Ursache: Hypoxie → zuerst oxygenieren.' },
  { id: 'thermogenese', front: 'Zitterfreie Thermogenese: Ort, Mechanismus, Einfluss der Narkose?', back: 'Braunes Fett (interskapulär, mediastinal, perirenal).\nNoradrenalin → β₃-Rezeptor → Entkopplerprotein → Wärme statt ATP.\nDurch Anästhetika weitgehend gehemmt; erhöht O₂-Verbrauch.' },
  { id: 'nuechtern-kind', front: 'Nüchternzeiten Kinder (ESAIC 2022)?', back: 'Klare Flüssigkeit 1 h · Muttermilch 3 h · Formula/Kuhmilch 4 h · leichte Mahlzeit 6 h.' },
  { id: 'gewicht-apls', front: 'Gewichtsschätzung nach APLS?', back: 'Säugling: Monate/2 + 4 kg\n1–5 Jahre: 2 × Alter + 8 kg\n6–12 Jahre: 3 × Alter + 7 kg' },
  { id: 'tubus-formeln', front: 'Tubusgröße und orale Tiefe ab 2 Jahren?', back: 'Geblockt: Alter/4 + 3,5 mm ID\nUngeblockt: Alter/4 + 4 mm ID\nOrale Tiefe: Alter/2 + 12 cm\nCuffdruck ≤ 20 cmH₂O.' },
  { id: 'blutvolumen', front: 'Blutvolumen nach Alter?', back: 'Frühgeborene 95 · Neugeborene 85 · Säuglinge 80 · Kinder 75 · Erwachsene 70 ml/kg.' },
  { id: 'vier-zwei-eins', front: '4-2-1-Regel und intraoperative Basisinfusion?', back: '4 ml/kg/h für die ersten 10 kg, 2 ml/kg/h für die nächsten 10 kg, 1 ml/kg/h darüber.\nIntraoperativ: initial 10 ml/kg/h isotone, balancierte Lösung mit 1–2 % Glukose; keine hypotonen Lösungen.' },
  { id: 'mabl', front: 'Maximal tolerabler Blutverlust (Formel)?', back: 'MABL ≈ Blutvolumen × (Hkt Start − Hkt Ziel) / Hkt Start.\n10 ml/kg EK heben das Hb um etwa 2 g/dl.' },
  { id: 'notfalldosen-kind', front: 'Kindernotfall: Adrenalin, Atropin, Defibrillation, Volumenbolus?', back: 'Adrenalin 10 µg/kg · Atropin 20 µg/kg · Defibrillation 4 J/kg · Volumenbolus 10 ml/kg balancierte Lösung.' },
  { id: 'mac-alter', front: 'MAC Sevofluran in Abhängigkeit vom Alter?', back: 'Neugeborene etwa 3,3 %, 1–6 Monate 3,2 % (Maximum), ab 6 Monaten bis Schulalter etwa 2,5 %, Erwachsener (40 J) etwa 2,1 %.' },
  { id: 'succinylcholin-kind', front: 'Warum wird Succinylcholin bei Kindern gemieden, und wann bleibt es indiziert?', back: 'Gefahr: hyperkaliämischer Herzstillstand bei unerkannter Muskeldystrophie, Bradykardie bei Erstgabe.\nIndikation: therapierefraktärer Laryngospasmus, bestimmte Notfälle (2 mg/kg Säugling, i.m. 4 mg/kg).' },
  { id: 'laryngospasmus-stufen', front: 'Laryngospasmus: Stufentherapie?', back: '1. Reiz beenden, Hilfe, Esmarch, Larson-Griff\n2. CPAP mit 100 % O₂\n3. Propofol 1–2 mg/kg\n4. Succinylcholin\n5. Bradykardie: Atropin; Intubation, ggf. Reanimation\nDanach an Unterdrucklungenödem denken.' },
  { id: 'emergence-delir', front: 'Emergence Delirium: Definition, Risikogruppe, Prophylaxe?', back: 'Unruhe, fehlender Blickkontakt, Nichterkennen der Umgebung beim Erwachen.\nVorschulkinder nach Sevofluran/Desfluran.\nProphylaxe: Propofol-TIVA oder Propofol am Ende, Dexmedetomidin/Clonidin, gute Analgesie.\nDD: Schmerz!' },
  { id: 'pka-apnoe', front: 'Postoperative Apnoe ehemaliger Frühgeborener: Grenze und Maßnahmen?', back: 'Erhöhtes Risiko bis etwa 60 Wochen postkonzeptionell (Risiko < 1 % ab 54–56 Wochen).\nÜberwachung 12–24 h, keine ambulante OP, Coffein, Regionalanästhesie, Anämie korrigieren, langwirksame Opioide meiden.' },
  { id: 'rop', front: 'SpO₂-Ziel bei Frühgeborenen und Begründung?', back: 'Etwa 90–95 %.\nHyperoxie fördert die Frühgeborenenretinopathie (ROP).' },
  { id: 'kaudal-armitage', front: 'Kaudalblock nach Armitage (Ropivacain 0,2 %)?', back: '0,5 ml/kg sakral · 1,0 ml/kg lumbal · 1,25 ml/kg unterer Thorax.\nClonidin 1–2 µg/kg verlängert auf etwa das Doppelte.' },
  { id: 'conus-dura', front: 'Conus medullaris und Duralsack beim Neugeborenen?', back: 'Conus L3 (Erwachsener L1–L2), Duralsack S3–S4 (Erwachsener S1–S2).\nAufstieg im ersten Lebensjahr.' },
  { id: 'pylorus', front: 'Pylorusstenose: Labor und Vorgehen?', back: 'Hypochlorämische, hypokaliämische metabolische Alkalose mit paradoxer Azidurie.\nErst korrigieren (Cl⁻ > 100, HCO₃⁻ < 28 mmol/l), dann OP.\nMagen absaugen, Ileuseinleitung; postoperativ Apnoegefahr.' },
  { id: 'zwerchfellhernie', front: 'Kongenitale Zwerchfellhernie: Erstversorgung?', back: 'Keine Maskenbeatmung, sofort intubieren, Magensonde.\nSchonende Beatmung (PIP < 25 cmH₂O), permissive Hyperkapnie, präduktale SpO₂ ab etwa 80 %.\niNO/ECMO bei pulmonaler Hypertonie; OP nach Stabilisierung.' },
  { id: 'neurotox-studien', front: 'GAS, PANDA, MASK: Kernaussage?', back: 'Einmalige, kurze Narkose im Kleinkindesalter: kein messbarer IQ-Effekt.\nMASK: nach Mehrfachexposition geringe Verhaltensunterschiede.\nNotwendige OPs nicht verschieben; Normwerte einhalten (Safetots).' },
]

export default cards
