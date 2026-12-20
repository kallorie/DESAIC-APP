import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'il-asthma-kontrolle', front: 'Wann ist Asthma präoperativ kontrolliert?', back: 'Keine nächtlichen Symptome, kein erhöhter Bedarf an Bedarfsmedikation, bestmögliche Lungenfunktion, keine Exazerbation in den letzten Wochen.' },
  { id: 'il-asthma-guenstig', front: 'Günstige Substanzen bei Asthma?', back: 'Propofol, Ketamin, Sevofluran, Rocuronium, Cisatracurium, Fentanyl, Remifentanil; Larynxmaske; Lidocain.' },
  { id: 'il-asthma-ungunstig', front: 'Ungünstig bei Asthma?', back: 'Atracurium, Mivacurium, Morphin hoch dosiert, unselektive Betablocker, Desfluran hoch, NSAR bei AERD, Intubation in flacher Narkose.' },
  { id: 'il-bronchospasmus', front: 'Stufen der Therapie beim intraoperativen Bronchospasmus?', back: 'Ursache prüfen (Tubus, Anaphylaxie) → Narkose vertiefen, FiO₂ 1,0 → Salbutamol inhalativ → Adrenalin, Magnesium 2 g → Steroide.' },
  { id: 'il-haifisch', front: 'Kapnogramm bei Obstruktion?', back: 'Ansteigendes Plateau ohne klares Alveolarplateau (Haifischflosse).' },
  { id: 'il-copd-diagnose', front: 'COPD-Diagnose und GOLD-Grade?', back: 'FEV₁/FVC < 0,7 nach Bronchodilatation. GOLD 1 ≥ 80 %, 2 50–79 %, 3 30–49 %, 4 < 30 % des FEV₁-Solls.' },
  { id: 'il-copd-beatmung', front: 'Beatmung bei COPD?', back: 'VT 6–8 ml/kg IBW, AF 8–12/min, I:E 1:3–1:4, externer PEEP bis ca. 80 % des PEEPi, Pplat < 30 cmH₂O, pH > 7,20 akzeptieren.' },
  { id: 'il-o2-hyperkapnie', front: 'Warum steigt das CO₂ unter hoher FiO₂ bei COPD?', back: 'Aufhebung der hypoxischen Vasokonstriktion mit mehr Totraum, Haldane-Effekt, geringer Beitrag des Atemantriebs; Ziel SpO₂ 88–92 %.' },
  { id: 'il-autopeep', front: 'Hinweise auf intrinsischen PEEP?', back: 'Exspiratorischer Fluss erreicht nicht null, Blutdruckabfall nach Beatmungsbeginn, steigender Plateaudruck; Messung mit endexspiratorischem Halt.' },
  { id: 'il-bullae', front: 'Lachgas bei Bullae?', back: 'Kontraindiziert; diffundiert hinein und vergrößert sie bis zur Ruptur.' },
  { id: 'il-restriktion', front: 'Intrinsische und extrinsische Restriktion?', back: 'Intrinsisch: Fibrose, Sarkoidose, Medikamente; DLCO ↓\nExtrinsisch: Kyphoskoliose, Adipositas, Pleura, neuromuskulär; DLCO normal' },
  { id: 'il-ipf', front: 'Besonderheit der idiopathischen Lungenfibrose?', back: 'Risiko akuter Exazerbation nach Eingriffen mit hoher Letalität; FiO₂ niedrig, kleine Tidalvolumina.' },
  { id: 'il-vk', front: 'Kritische Vitalkapazität?', back: 'Unter ca. 15 ml/kg eingeschränkter Husten, unter ca. 10 ml/kg ventilatorisches Versagen.' },
  { id: 'il-cf', front: 'Mukoviszidose: anästhesiologische Kernpunkte?', back: 'Sekret mobilisieren, befeuchtete Gase, Absaugen, wenig Anticholinergika, Pneumothorax, Diabetes, Leber, Malnutrition, frühe Physiotherapie.' },
  { id: 'il-cohb', front: 'Kohlenmonoxid beim Raucher?', back: 'COHb 5–10 %, Linksverschiebung, Pulsoxymeter überschätzt SpO₂; HWZ unter Raumluft 4–6 h.' },
  { id: 'il-rauchstopp', front: 'Zeitverlauf der Rauchabstinenz?', back: '12–24 h: COHb und Nikotin normal\nWochen: Zilien und Sekret\n4 Wochen: Wundheilung\n8 Wochen: pulmonale Komplikationen' },
  { id: 'il-infekt', front: 'Infekt der oberen Atemwege vor Narkose?', back: 'Erhöhte Reagibilität für 2–6 Wochen; verschieben bei Fieber, eitrigem Sekret, unterer Atemwegsbeteiligung; bei Kindern höheres Risiko.' },
  { id: 'il-atelektase', front: 'Ursachen von Atelektasen in Narkose?', back: 'Kompression, Resorption bei hoher FiO₂, Verlust des Muskeltonus; Gegenmaßnahmen PEEP, Rekrutierung, niedrige FiO₂.' },
  { id: 'il-ppc-bundle', front: 'Bündel gegen pulmonale Komplikationen?', back: 'Rauchstopp, Optimierung, lungenprotektive Beatmung, Relaxierung messen und aufheben, Regionalanalgesie, Oberkörperhochlage, Mobilisation, Atemtherapie, CPAP.' },
  {
    id: 'il-ph-definition',
    front: 'Pulmonale Hypertonie: Definition und Gruppen?',
    back: 'Mittlerer Pulmonalisdruck über 20 mmHg und Widerstand über 2 Wood-Einheiten im Rechtsherzkatheter.\n1 pulmonalarteriell · 2 Linksherz · 3 Lunge und Hypoxie · 4 chronisch thromboembolisch · 5 unklar.\nVerschlussdruck über 15 mmHg: postkapillär, also linkes Herz.',
  },
  {
    id: 'il-ph-gruppe2',
    front: 'Warum keine gezielte Vasodilatation bei Gruppe 2?',
    back: 'Das linke Herz kann den vermehrten Rückfluss nicht aufnehmen: Der Verschlussdruck steigt weiter, es entsteht ein Lungenödem. Behandelt wird die Grunderkrankung.',
  },
  {
    id: 'il-ph-periop',
    front: 'Narkose bei pulmonaler Hypertonie?',
    back: 'Pulmonalen Widerstand senken, systemischen Druck halten: Normoxie, eher niedriges CO₂, keine Azidose, keine Hypothermie, maßvolle Beatmungsdrücke, Sinusrhythmus erhalten, früh Noradrenalin oder Vasopressin, Volumen sparen.\nGezielte Therapie nie pausieren; postoperativ überwachen.',
  },
  {
    id: 'il-light',
    front: 'Light-Kriterien?',
    back: 'Eiweißquotient Erguss/Serum über 0,5\nLDH-Quotient über 0,6\nLDH im Erguss über zwei Dritteln der oberen Serumnorm\nEin erfülltes Kriterium genügt für ein Exsudat. Unter Diuretika hilft die Albumindifferenz über 12 g/l für das Transsudat.',
  },
  {
    id: 'il-erguss-praktisch',
    front: 'Erguss: wann Drainage, wie viel ablassen?',
    back: 'pH unter 7,2, niedrige Glukose, Eiter oder Keimnachweis: Drainage und Antibiotika, Punktion genügt nicht.\nHöchstens etwa 1,5 l je Sitzung, sonst Reexpansionsödem; bei Husten oder Druckgefühl abbrechen.',
  },
  {
    id: 'il-drainage',
    front: 'Thoraxdrainage: Schwingen und Blubbern?',
    back: 'Schwingen: Drainage offen und mit dem Pleuraraum verbunden. Hört es auf: verstopft, abgeknickt oder Lunge liegt an.\nBlubbern: Luftfluss – nur beim Husten kleines Leck, dauernd anhaltendes Leck oder Undichtigkeit.\nBei Luftleck nie abklemmen (Spannungspneumothorax).',
  },
]

export default cards
