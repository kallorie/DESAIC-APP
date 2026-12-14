import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'uo-co2',
    front: 'Warum CO₂ für das Pneumoperitoneum?',
    back: 'Nicht brennbar, gut löslich, Embolie erst bei größeren Mengen; muss abgeatmet werden.',
  },
  {
    id: 'uo-iap',
    front: 'Intraabdomineller Druck bei Laparoskopie?',
    back: 'So niedrig wie möglich, meist 12–15 mmHg, nicht über 15–16 mmHg.',
  },
  {
    id: 'uo-lap-lunge',
    front: 'Kapnoperitoneum: Wirkung auf die Atmung?',
    back: 'Zwerchfell nach kranial, Compliance und FRC sinken, Atemwegsdruck steigt, Atelektasen; AMV erhöhen.',
  },
  {
    id: 'uo-lap-kreislauf',
    front: 'Kapnoperitoneum: Wirkung auf den Kreislauf?',
    back: 'SVR und MAP steigen, venöser Rückstrom sinkt bei hohem Druck, vagale Bradykardie möglich.',
  },
  {
    id: 'uo-lap-niere',
    front: 'Kapnoperitoneum und Niere?',
    back: 'Nierenperfusion, GFR und Urinausscheidung sinken.',
  },
  {
    id: 'uo-emphysem',
    front: 'CO₂-Emphysem: Zeichen?',
    back: 'Knistern, später Anstieg des petCO₂; meist Rückbildung nach Ende der Insufflation.',
  },
  {
    id: 'uo-kapnothorax',
    front: 'Kapnothorax: Zeichen und Therapie?',
    back: 'Atemwegsdruck steigt, SpO₂ fällt; PEEP, Druck senken; Spannungspneumothorax drainieren.',
  },
  {
    id: 'uo-gasembolie',
    front: 'CO₂-Gasembolie: Zeichen?',
    back: 'Plötzlicher petCO₂-Abfall, Hypotension, Rhythmusstörungen, Mühlradgeräusch.',
  },
  {
    id: 'uo-gasembolie-ther',
    front: 'CO₂-Gasembolie: Therapie?',
    back: 'Insufflation stoppen, Gas ablassen, FiO₂ 1,0, Linksseitenlage mit Kopftieflage, Aspiration über ZVK, Reanimation.',
  },
  {
    id: 'uo-trendelenburg',
    front: 'Steile Kopftieflage: Folgen?',
    back: 'Höhere Atemwegsdrücke, ICP und Augeninnendruck steigen, Gesichts- und Larynxödem.',
  },
  {
    id: 'uo-tur-loesung',
    front: 'Spüllösungen bei TUR?',
    back: 'Monopolar: elektrolytfrei, hypoosmolar (Glycin, Sorbit-Mannit). Bipolar und Laser: NaCl 0,9 %.',
  },
  {
    id: 'uo-tur-syndrom',
    front: 'TUR-Syndrom: Verlauf?',
    back: 'Hypervolämie, Hypertonie, Bradykardie; dann Hyponatriämie, Hypoosmolarität, Hirnödem, Krämpfe; Hypotonie bei Umverteilung.',
  },
  {
    id: 'uo-glycin',
    front: 'Glycin: spezifische Toxizität?',
    back: 'Vorübergehende Sehstörungen bis Blindheit, Hyperammonämie mit Enzephalopathie.',
  },
  {
    id: 'uo-tur-ther',
    front: 'TUR-Syndrom: Therapie?',
    back: 'Resektion beenden, Natrium messen, Furosemid bei Hypervolämie, hypertones NaCl bei schweren Symptomen, langsam korrigieren.',
  },
  {
    id: 'uo-tur-spinal',
    front: 'Warum Spinalanästhesie bei TUR?',
    back: 'Wacher Patient zeigt frühe Zeichen (Gähnen, Unruhe) und Perforationsschmerz; Th10 genügt.',
  },
  {
    id: 'uo-tur-ethanol',
    front: 'Überwachung der Einschwemmung?',
    back: 'Ethanolzusatz zur Spüllösung, Messung in der Ausatemluft; Natriumkontrollen.',
  },
  {
    id: 'uo-obturator',
    front: 'Obturatorreflex?',
    back: 'Reizung des N. obturatorius bei Resektion an der Blasenseitenwand; Adduktion, Perforationsgefahr; Relaxierung oder Obturatoriusblock.',
  },
  {
    id: 'uo-steinschnitt',
    front: 'Steinschnittlage: Risiken?',
    back: 'Peroneusschaden, Kompartmentsyndrom, Blutdruckabfall beim Absenken der Beine.',
  },
  {
    id: 'uo-bauchlage-auge',
    front: 'Bauchlage: Risiko für das Auge?',
    back: 'Ischämische Optikusneuropathie bei langer Dauer, Blutverlust, Hypotonie; Augen druckfrei.',
  },
  {
    id: 'uo-beach',
    front: 'Beach-Chair: Blutdruck am Gehirn?',
    back: 'Arm-MAP minus 0,74 mmHg pro cm Höhendifferenz; Bezug auf den äußeren Gehörgang.',
  },
  {
    id: 'uo-blutsperre-druck',
    front: 'Blutsperre: Manschettendruck?',
    back: 'Arm etwa 200 mmHg, Bein etwa 300 mmHg oder 100–200 mmHg über systolisch.',
  },
  {
    id: 'uo-blutsperre-zeit',
    front: 'Blutsperre: Zeitgrenzen?',
    back: 'Schmerz nach etwa 60 min, Neuropraxie nach mehr als 120 min; nach 90–120 min für 5–15 min öffnen.',
  },
  {
    id: 'uo-blutsperre-auf',
    front: 'Öffnen der Blutsperre: Effekte?',
    back: 'MAP und ZVD fallen, petCO₂, Kalium und Laktat steigen, Mikroembolien, Temperaturabfall.',
  },
  {
    id: 'uo-bcis',
    front: 'Knochenzementreaktion: Mechanismen?',
    back: 'Embolisation von Fett, Mark, Luft; Mediatorfreisetzung; Vasodilatation; Myokarddepression.',
  },
  {
    id: 'uo-bcis-grad',
    front: 'Knochenzementreaktion: Grade?',
    back: '1: SpO₂ < 94 % oder SBP −20 %; 2: SpO₂ < 88 %, SBP −40 % oder Bewusstseinsverlust; 3: Reanimation.',
  },
  {
    id: 'uo-bcis-prev',
    front: 'Knochenzementreaktion: Prophylaxe?',
    back: 'FiO₂ erhöhen, Normovolämie, Blutdruck halten, Markraum spülen und entlüften, ggf. zementfrei.',
  },
  {
    id: 'uo-fes',
    front: 'Fettemboliesyndrom: Trias?',
    back: 'Respiratorische Insuffizienz, neurologische Störungen, Petechien; 24–72 h nach Fraktur.',
  },
  {
    id: 'uo-fes-ther',
    front: 'Fettemboliesyndrom: Therapie?',
    back: 'Supportiv: O₂, PEEP, lungenprotektive Beatmung, Kreislauf; frühe Frakturversorgung als Prävention.',
  },
  {
    id: 'uo-txa',
    front: 'Tranexamsäure in der Orthopädie?',
    back: 'Vor dem Schnitt; senkt Blutverlust und Transfusionen ohne erkennbaren Anstieg von Thrombosen.',
  },
  {
    id: 'uo-ssep-mep',
    front: 'SSEP und MEP: was wird geprüft?',
    back: 'SSEP: Hinterstränge (A. spinalis posterior). MEP: Pyramidenbahn (A. spinalis anterior).',
  },
  {
    id: 'uo-mep-narkose',
    front: 'Narkose für MEP?',
    back: 'TIVA mit Propofol und Remifentanil, keine Nachrelaxierung, konstante Tiefe, Beißblock.',
  },
  {
    id: 'uo-signalverlust',
    front: 'Signalverlust im Neuromonitoring: Vorgehen?',
    back: 'Technik, Narkosetiefe, MAP, Temperatur, Hb, Lagerung prüfen; MAP anheben; Manöver zurücknehmen; ggf. Aufwachtest.',
  },
]

export default cards
