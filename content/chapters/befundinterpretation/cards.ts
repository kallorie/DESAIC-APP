import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'bf-muster', front: 'Obstruktion, Restriktion, gemischt in der Lungenfunktion?', back: 'Obstruktiv: FEV₁/FVC ↓, TLC normal oder ↑\nRestriktiv: FEV₁/FVC normal oder ↑, TLC ↓\nGemischt: Quotient ↓ und TLC ↓' },
  { id: 'bf-reversibel', front: 'Kriterium der Reversibilität?', back: 'FEV₁-Anstieg um mindestens 12 % und 200 ml nach Bronchodilatator.' },
  { id: 'bf-lln', front: 'Warum LLN statt 0,7?', back: 'Der Quotient sinkt mit dem Alter; 0,7 überdiagnostiziert Ältere und unterdiagnostiziert Junge. LLN entspricht z-Score −1,645.' },
  { id: 'bf-stenose', front: 'Plateaus in der Fluss-Volumen-Kurve?', back: 'Inspiratorisch: variabel extrathorakal\nExspiratorisch: variabel intrathorakal\nBeide: fixiert' },
  { id: 'bf-dlco', front: 'DLCO vermindert, normal, erhöht?', back: 'Vermindert: Emphysem, Fibrose, Lungengefäßerkrankung, Anämie\nNormal: Asthma, extrathorakale Restriktion\nErhöht: alveoläre Blutung, Polyzythämie, Asthma' },
  { id: 'bf-kco', front: 'Wozu KCO?', back: 'DLCO pro Alveolarvolumen; niedrig bei Parenchymschaden, normal oder hoch bei kleiner, gesunder Lunge (Thoraxwand, Muskulatur, Resektion).' },
  { id: 'bf-ppo', front: 'ppoFEV₁ berechnen?', back: 'FEV₁ · (19 − resezierte Segmente) / 19; ebenso für DLCO. Beide über 60 %: geringes Risiko.' },
  { id: 'bf-vo2', front: 'VO₂peak vor Lungenresektion?', back: 'Unter 10 ml/kg/min hohes Risiko, über 20 ml/kg/min geringes Risiko. Treppe über 22 m entspricht über 20 ml/kg/min.' },
  { id: 'bf-roe-schema', front: 'Befundungsschema Thoraxröntgen?', back: 'Technik → Fremdmaterial → Atemwege und Mediastinum → Lungen und Pleura → Herz und Zwerchfell → Knochen und Weichteile.' },
  { id: 'bf-tubus-zvk', front: 'Lage von Tubus und ZVK im Röntgenbild?', back: 'Tubusspitze 3–5 cm über der Carina; ZVK-Spitze zwischen Carina und kavoatrialem Übergang.' },
  { id: 'bf-ptx-liegend', front: 'Pneumothorax im Liegen?', back: 'Deep-Sulcus-Zeichen, scharfe Herz- und Zwerchfellkontur, basal vermehrte Transparenz; Ultraschall sensitiver.' },
  { id: 'bf-oedem-ards', front: 'Kardiales Lungenödem gegen ARDS im Röntgenbild?', back: 'Ödem: Kranialisation, Kerley-B, perihilär, Ergüsse, Kardiomegalie\nARDS: peripher betont, Herz normal, selten Ergüsse' },
  { id: 'bf-ekg-schema', front: 'EKG-Leseschema?', back: 'Rhythmus, Frequenz, Lagetyp, Zeiten (PQ, QRS, QT), ST und T, Hypertrophiezeichen.' },
  { id: 'bf-ekg-zeiten', front: 'Grenzwerte PQ, QRS, QTc?', back: 'PQ 120–200 ms; QRS unter 100 ms, ab 120 ms Schenkelblock; QTc bis 450 ms (Männer) bzw. 460 ms (Frauen), über 500 ms hohes Risiko.' },
  { id: 'bf-bazett', front: 'Bazett und Fridericia?', back: 'Bazett: QT / √RR\nFridericia: QT / ∛RR\nBazett überkorrigiert bei Tachykardie.' },
  { id: 'bf-kalium-ekg', front: 'Kalium im EKG?', back: 'Hyper: spitze T, PQ lang, P flach, QRS breit, Sinuswelle\nHypo: ST-Senkung, T flach, U-Welle, QT(U) lang' },
  { id: 'bf-ef', front: 'Einteilung der LVEF?', back: 'Ab 50 % normal (HFpEF möglich), 41–49 % leicht reduziert, bis 40 % reduziert.' },
  { id: 'bf-echo-rechts', front: 'Rechtsherz im Echo?', back: 'TAPSE unter 17 mm eingeschränkt; PASP = 4 · v²(TR) + RAP; TR über 2,8 m/s spricht für pulmonale Hypertonie.' },
  { id: 'bf-ph', front: 'Hämodynamische Definition der pulmonalen Hypertonie?', back: 'mPAP über 20 mmHg. Präkapillär: PAWP bis 15 mmHg und PVR über 2 WE. Postkapillär: PAWP über 15 mmHg.' },
  { id: 'bf-gerinnung', front: 'Isoliert INR oder isoliert aPTT verlängert?', back: 'INR: Vitamin-K-Mangel, VKA, frühe Leberschädigung\naPTT: Heparin, Hämophilie, Lupusantikoagulans, Von-Willebrand' },
  { id: 'bf-anionenluecke', front: 'Anionenlücke?', back: 'Na⁺ − (Cl⁻ + HCO₃⁻), normal 8–16 mmol/l; plus 2,5 pro 10 g/l Albuminverminderung. Erhöht: Laktat, Ketone, Urämie, Toxine.' },
]

export default cards
