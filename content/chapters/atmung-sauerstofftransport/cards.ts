import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'gasgleichung',
    front: 'Alveoläre Gasgleichung?',
    back: 'PAO₂ = FiO₂ · (PB − PH₂O) − PaCO₂ / RQ\n\nRaumluft, Meereshöhe: 0,21 · (101,3 − 6,3) − 5,3/0,8 ≈ 13,3 kPa (100 mmHg).\nPH₂O = 6,3 kPa bei 37 °C, RQ ≈ 0,8.',
  },
  {
    id: 'aa-gradient',
    front: 'Normaler A-a-Gradient und erwarteter PaO₂ nach Alter?',
    back: 'Jung, Raumluft: unter 2 kPa (15 mmHg), im Alter 3–4 kPa (20–30 mmHg).\nFaustregel PaO₂ in mmHg ≈ 102 − Alter/3.\nUrsache des Normalgradienten: anatomischer Shunt unter 5 % (Bronchial- und Thebesius-Venen) plus V/Q-Streuung.',
  },
  {
    id: 'hypoxaemie-mechanismen',
    front: 'Fünf Mechanismen der Hypoxämie, jeweils mit A-a-Gradient?',
    back: 'Normaler Gradient: niedriger inspiratorischer PO₂, Hypoventilation.\nErhöhter Gradient: Diffusionsstörung, V/Q-Missverhältnis, Rechts-Links-Shunt.\nNur der Shunt spricht kaum auf Sauerstoff an.',
  },
  {
    id: 'p50',
    front: 'P50 beim Erwachsenen und bei HbF?',
    back: 'HbA: etwa 3,5 kPa (26,6 mmHg).\nHbF: etwa 2,5 kPa (19 mmHg), weil HbF 2,3-DPG schlechter bindet (Linksverschiebung, erleichtert den O₂-Übertritt zum Fetus).',
  },
  {
    id: 'rechtsverschiebung',
    front: 'Was verschiebt die O₂-Bindungskurve nach rechts?',
    back: 'H⁺ (Azidose), CO₂, Temperatur und 2,3-DPG erhöht.\nMerksatz: Alles, was ein arbeitender Muskel produziert, verschafft ihm mehr Sauerstoff.\nFolge: P50 steigt, Affinität sinkt, O₂-Abgabe erleichtert.',
  },
  {
    id: 'bohr-haldane',
    front: 'Bohr-Effekt und Haldane-Effekt unterscheiden?',
    back: 'Bohr: CO₂ und H⁺ beeinflussen die O₂-Bindung (Abgabe im Gewebe erleichtert).\nHaldane: O₂ beeinflusst die CO₂-Bindung, desoxygeniertes Hb nimmt mehr CO₂ und H⁺ auf.',
  },
  {
    id: 'wertepaare',
    front: 'Wertepaare der Bindungskurve: 50, 75, 90, 98 Prozent Sättigung?',
    back: '50 % bei 3,5 kPa (27 mmHg) = P50\n75 % bei 5,3 kPa (40 mmHg) = gemischtvenös\n90 % bei 8 kPa (60 mmHg) = Knickpunkt\n97–98 % bei 13,3 kPa (100 mmHg) = arteriell',
  },
  {
    id: 'o2-gehalt',
    front: 'Formel für den arteriellen O₂-Gehalt und Normalwert?',
    back: 'CaO₂ = 1,34 · Hb · SaO₂ + 0,0225 · PaO₂ (kPa)\nMit mmHg lautet der Faktor 0,003.\nNormal bei Hb 15: arteriell etwa 20 ml/dl, gemischtvenös etwa 15 ml/dl, avDO₂ etwa 5 ml/dl.',
  },
  {
    id: 'do2-vo2',
    front: 'DO₂, VO₂ und Extraktionsrate in Ruhe?',
    back: 'DO₂ = HZV · CaO₂ · 10 ≈ 1000 ml/min\nVO₂ ≈ 250 ml/min, also etwa 3,5 ml/kg/min\nExtraktion etwa 25 %, passend zur SvO₂ von etwa 75 %.\nFick: VO₂ = HZV · (CaO₂ − CvO₂) · 10',
  },
  {
    id: 'frc-cc',
    front: 'FRC und Closing Capacity: was ändert sich wodurch?',
    back: 'FRC sinkt: Rückenlage, Narkose und Relaxierung (15–20 %), Adipositas, Schwangerschaft, Aszites, Laparoskopie. FRC steigt: aufrecht, PEEP, CPAP.\nCC steigt mit dem Alter und ist lagerungsunabhängig.\nCC = FRC im Liegen etwa ab 45, im Sitzen etwa ab 65 Jahren.',
  },
  {
    id: 'praeoxygenierung',
    front: 'Warum verlängert Präoxygenierung die Apnoetoleranz?',
    back: 'Die FRC ist der O₂-Speicher. Bei 3 l FRC enthält sie unter Raumluft etwa 450 ml, unter FiO₂ 1,0 etwa 3000 ml Sauerstoff.\nDeshalb sinkt die Toleranz bei allem, was die FRC senkt: Adipositas, Schwangerschaft, Rückenlage, Kinder (hoher VO₂ pro kg).',
  },
  {
    id: 'co-intox',
    front: 'CO-Intoxikation: Befunde und Halbwertszeiten?',
    back: 'Affinität 200–250-fach gegenüber O₂. PaO₂ normal, SpO₂ falsch normal (Zweiwellenlängen-Oxymetrie), O₂-Gehalt erniedrigt, Kurve linksverschoben. Nachweis per CO-Oxymetrie.\nHWZ: Raumluft 4–5 h, 100 % O₂ etwa 1 h, hyperbar 20–30 min.',
  },
  {
    id: 'methaemoglobin',
    front: 'Methämoglobinämie: Ursachen, SpO₂, Therapie?',
    back: 'Fe³⁺ bindet keinen Sauerstoff, Kurve linksverschoben. Auslöser: Prilocain (o-Toluidin), Benzocain, Nitrate, NO, Dapson.\nSpO₂ tendiert gegen etwa 85 %, unabhängig von der wahren Sättigung.\nTherapie Methylenblau; bei G6PD-Mangel kontraindiziert, dann Ascorbinsäure bzw. Austauschtransfusion.',
  },
  {
    id: 'huefner',
    front: 'Hüfner-Zahl?',
    back: 'Theoretisch bindet 1 g Hb 1,39 ml O₂; klinisch rechnet man mit 1,34 ml/g, weil ein Teil des Hb als COHb oder MetHb vorliegt.',
  },
  {
    id: 'diffusion',
    front: 'Warum ist die O₂-Aufnahme in Ruhe perfusions- und nicht diffusionslimitiert?',
    back: 'Transitzeit durch die Lungenkapillare etwa 0,75 s, Gleichgewicht schon nach etwa 0,25 s.\nKnapp wird es bei kurzer Transitzeit (Belastung, hohes HZV), kleinem Gradienten (Höhe) oder verdickter Membran.\nCO₂ diffundiert etwa 20-mal schneller als O₂.',
  },
  {
    id: 'hohe-svo2',
    front: 'Hohe SvO₂ trotz kranken Patienten: Ursachen?',
    back: 'Gestörte Sauerstoffverwertung im Gewebe (Sepsis, Zyanid), Links-Rechts-Shunt, Hypothermie, sehr hohes HZV.\nLaktat und klinischer Befund entscheiden, nicht die SvO₂ allein.',
  },
  {
    id: 'hypoxieformen',
    front: 'Vier Hypoxieformen?',
    back: 'Hypoxisch (PaO₂ niedrig), anämisch (Hb niedrig oder COHb, PaO₂ normal), zirkulatorisch (HZV niedrig oder regionale Ischämie), zytotoxisch (Verwertung gestört, etwa Zyanid).\nSvO₂ ist bei allen außer der zytotoxischen Form erniedrigt.',
  },
  {
    id: 'o2-copd',
    front: 'Warum kann hohe FiO₂ bei chronischer Hyperkapnie den PaCO₂ steigern?',
    back: 'Drei Gründe, in dieser Gewichtung: Aufhebung der hypoxischen pulmonalen Vasokonstriktion mit vermehrtem V/Q-Missverhältnis, Haldane-Effekt (oxygeniertes Hb gibt CO₂ und H⁺ ab) und, zu einem kleineren Teil, verminderter hypoxischer Atemantrieb.',
  },
]

export default cards
