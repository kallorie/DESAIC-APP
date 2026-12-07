import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'weitere-c1',
    front: 'Wo konvergiert der Brechreflex, und welche Rezeptoren trägt das Zentrum?',
    back: 'Brechzentrum in der Medulla oblongata.\nTrägt vor allem NK₁-, H₁- und muskarinische Rezeptoren.',
  },
  {
    id: 'weitere-c2',
    front: 'Was ist die Chemorezeptortriggerzone (CTZ) und warum ist ihre Lage besonders?',
    back: 'Area postrema am Boden des 4. Ventrikels, außerhalb der Blut-Hirn-Schranke.\nErkennt zirkulierende Emetika (Opioide, Zytostatika, Volatile).\nReich an 5-HT₃-, D₂- und NK₁-Rezeptoren.',
  },
  {
    id: 'weitere-c3',
    front: 'Welche Rezeptoren nutzen die einzelnen Brechreflex-Afferenzen?',
    back: 'Magen-Darm-Trakt (Vagus): 5-HT₃.\nVestibularapparat: H₁ und muskarinisch.\nCTZ: 5-HT₃, D₂, NK₁.\nBrechzentrum: NK₁, H₁, M.',
  },
  {
    id: 'weitere-c4',
    front: 'Warum kombiniert man Antiemetika mit unterschiedlichem Angriffspunkt?',
    back: 'Keine einzelne Bahn ist allein verantwortlich.\nVerschiedene Rezeptorklassen wirken additiv; die Verdopplung desselben Angriffspunkts bringt keinen Zusatznutzen.',
  },
  {
    id: 'weitere-c5',
    front: 'Welche vier Faktoren bilden den Apfel-Score?',
    back: 'Weibliches Geschlecht, Nichtraucherstatus, PONV- oder Reisekrankheitsanamnese, zu erwartende postoperative Opioide.\nAlle gleich gewichtet.',
  },
  {
    id: 'weitere-c6',
    front: 'Welches PONV-Risiko entspricht 0 bis 4 Apfel-Faktoren?',
    back: 'Etwa 10 %, 21 %, 39 %, 61 % und 79 %.\nDas Risiko steuert die Zahl der kombinierten Antiemetika.',
  },
  {
    id: 'weitere-c7',
    front: 'Wie sieht die risikoadaptierte PONV-Prophylaxe aus?',
    back: 'Niedrig (0–1): Basismaßnahmen, ggf. 1 Antiemetikum.\nMittel (2): 2 Wirkstoffe mit unterschiedlichem Angriffspunkt.\nHoch (3–4): ≥ 3 Wirkstoffe + TIVA, Opioidreduktion.',
  },
  {
    id: 'weitere-c8',
    front: '5-HT₃-Antagonisten (Ondansetron): Zeitpunkt und Nebenwirkung?',
    back: 'Gabe am Operationsende.\nGut verträglich; Vorsicht QT-Verlängerung, Kopfschmerz, Obstipation.',
  },
  {
    id: 'weitere-c9',
    front: 'Dexamethason zur PONV-Prophylaxe: Zeitpunkt und Besonderheit?',
    back: 'Einmalig, früh nach der Narkoseeinleitung (verzögerter Wirkeintritt, lange Wirkung).\nBlutzuckersteigernd; Mechanismus zentral, unvollständig verstanden.',
  },
  {
    id: 'weitere-c10',
    front: 'Welche Rezeptorklassen vertreten Droperidol, Metoclopramid, Aprepitant und Dimenhydrinat?',
    back: 'Droperidol, Metoclopramid: D₂-Antagonisten.\nAprepitant: NK₁-Antagonist (lang).\nDimenhydrinat: H₁-Antagonist.',
  },
  {
    id: 'weitere-c11',
    front: 'Was tun, wenn PONV trotz Prophylaxe auftritt?',
    back: 'Wirkstoff aus einer noch nicht genutzten Rezeptorklasse geben.\nEine Wiederholung desselben Prinzips hilft in der Regel nicht.',
  },
  {
    id: 'weitere-c12',
    front: 'Welche anästhesiologischen Maßnahmen senken das PONV-Risiko?',
    back: 'Total intravenöse Anästhesie (Propofol statt volatiler Anästhetika).\nReduktion von Opioiden durch multimodale Analgesie.',
  },
  {
    id: 'weitere-c13',
    front: 'Was ist das Mendelson-Syndrom?',
    back: 'Chemische Aspirationspneumonitis durch sauren Mageninhalt.\nRisiko steigt mit Volumen und Azidität des Mageninhalts.',
  },
  {
    id: 'weitere-c14',
    front: 'Wie wirken PPI und H₂-Antagonisten in der Aspirationsprophylaxe?',
    back: 'Hemmen die Säureproduktion → senken Azidität und Volumen.\nBenötigen Vorlaufzeit, wirken nicht auf bereits vorhandene Säure.',
  },
  {
    id: 'weitere-c15',
    front: 'Welche Rolle spielt Natriumcitrat, und warum nicht partikulär?',
    back: 'Nicht partikuläres Antazidum: neutralisiert vorhandene Säure sofort.\nGabe unmittelbar vor Einleitung.\nPartikuläre Antazida können selbst eine Pneumonitis auslösen.',
  },
  {
    id: 'weitere-c16',
    front: 'Welche Maßnahme bleibt die wichtigste gegen Aspiration?',
    back: 'Einhaltung der Nüchternheitsgrenzen.\nBei Risikopatienten Rapid Sequence Induction.\nMedikamente ergänzen, ersetzen sie aber nicht.',
  },
  {
    id: 'weitere-c17',
    front: 'Nenne die vier Grundsätze der Antibiotikaprophylaxe.',
    back: '1. Zeitpunkt (0–60 min vor Schnitt).\n2. Passende Substanz gegen erwartete Erreger.\n3. Nachdosierung bei langer Dauer / Blutverlust.\n4. Begrenzte Dauer (meist Einmalgabe).',
  },
  {
    id: 'weitere-c18',
    front: 'Wann wird das Prophylaxe-Antibiotikum gegeben?',
    back: '0–60 min vor Hautschnitt (ausreichender Gewebespiegel zum Schnitt).\nVancomycin und Fluorchinolone: bis 120 min wegen langsamer Infusion.',
  },
  {
    id: 'weitere-c19',
    front: 'Warum keine Prophylaxe über 24 h hinaus?',
    back: 'Kein Zusatznutzen für die Infektionsrate.\nFördert Resistenzen und Nebenwirkungen; meist genügt die Einmalgabe.',
  },
  {
    id: 'weitere-c20',
    front: 'Standard-Prophylaxe-Antibiotikum und seine Abdeckung?',
    back: 'Cefazolin (Cephalosporin 1. Generation).\nDeckt Staphylokokken und Streptokokken der Hautflora ab.',
  },
  {
    id: 'weitere-c21',
    front: 'Antibiotikawahl bei kolorektaler Chirurgie, Allergie und MRSA-Risiko?',
    back: 'Kolorektal: Cefazolin + Metronidazol (Anaerobier).\nPenicillin-/Cephalosporinallergie: Clindamycin oder Vancomycin.\nMRSA-Risiko: Vancomycin.',
  },
  {
    id: 'weitere-c22',
    front: 'Wann wird intraoperativ nachdosiert?',
    back: 'Nach etwa zwei Halbwertszeiten (Cefazolin ≈ alle 4 h).\nZusätzlich bei großem Blutverlust.\nVancomycin und Metronidazol: meist keine Nachdosierung nötig.',
  },
]

export default cards
