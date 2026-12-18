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
  {
    id: 'west-zonen',
    front: 'West-Zonen der Lunge?',
    back: 'Zone 1: PA > Pa > Pv — ventiliert, nicht perfundiert, alveolärer Totraum.\nZone 2: Pa > PA > Pv — Fluss folgt Pa − PA, oft nur systolisch.\nZone 3: Pa > Pv > PA — durchgehender Fluss.\nBeim Gesunden keine Zone 1; sie entsteht durch hohen PEEP oder Hypovolämie.',
  },
  {
    id: 'vq-gradient',
    front: 'V̇/Q̇ von Spitze zu Basis?',
    back: 'Apikal etwa 3, mittig 0,8, basal etwa 0,6; im Mittel 0,8.\nBeide nehmen zur Basis zu, die Perfusion stärker.\nHigh-V̇/Q̇ wirkt wie Totraum (CO₂), Low-V̇/Q̇ wie Shunt (O₂).',
  },
  {
    id: 'totraum-arten',
    front: 'Totraumarten und ihre Größe?',
    back: 'Anatomisch: leitende Atemwege, etwa 2 ml/kg Idealgewicht (~150 ml), Messung nach Fowler.\nAlveolär: ventiliert, nicht perfundiert; beim Gesunden sehr klein.\nPhysiologisch = anatomisch + alveolär, V_D/V_T 0,20–0,35.\nGerät: alles distal des Y-Stücks.',
  },
  {
    id: 'bohr-enghoff',
    front: 'Bohr- und Enghoff-Gleichung?',
    back: 'Bohr: V_D/V_T = (P_ACO₂ − P_ĒCO₂) / P_ACO₂.\nEnghoff setzt PaCO₂ statt P_ACO₂ ein, weil messbar — dadurch geht auch der Shunt ein.\nP_ĒCO₂ ist gemischt-exspiratorisch, nicht endexspiratorisch.\nAlveoläre Ventilation = f · (V_T − V_D).',
  },
  {
    id: 'paco2-etco2',
    front: 'Normale Differenz PaCO₂ zu etCO₂ und ihre Bedeutung?',
    back: '0,3–0,7 kPa (2–5 mmHg); Maß des alveolären Totraums.\nPlötzliche Zunahme: Lungenembolie, Gasembolie, Hypovolämie, Abfall des HZV.\nZunahme auch bei hohem PEEP und Emphysem.',
  },
  {
    id: 'co2-transportformen',
    front: 'Transportformen des CO₂ im Blut?',
    back: 'Bikarbonat etwa 90 % des Gesamtgehalts, Carbamat und gelöstes CO₂ je etwa 5 %.\nKohlensäureanhydrase im Erythrozyten, Beschleunigung etwa 25 000-fach.\nHamburger-Effekt: HCO₃⁻ hinaus, Cl⁻ herein.\nCarbamat bindet an Aminogruppen, nicht an das Häm-Eisen.',
  },
  {
    id: 'haldane-quantitativ',
    front: 'Haldane-Effekt, quantitativ?',
    back: 'Desoxygeniertes Hb bindet etwa 3,5-mal so viel CO₂ als Carbamat und puffert mehr H⁺.\nIm Gewebe erleichtert die O₂-Abgabe die CO₂-Aufnahme, in der Lunge umgekehrt.\nCO₂-Kurve im Arbeitsbereich annähernd gerade und steiler als die O₂-Kurve.',
  },
  { id: 'compliance-werte', front: 'Compliance von Lunge, Thorax und Gesamtsystem?', back: 'Lunge etwa 200, Thorax etwa 200, Gesamtsystem etwa 100 ml/mbar.\nReihenschaltung: 1/C(ges) = 1/C(Lunge) + 1/C(Thorax).' },
  { id: 'compliance-messung', front: 'Wie wird die Compliance korrekt gemessen?', back: 'Statisch am Plateaudruck nach inspiratorischer Pause (kein Fluss).\nDie dynamische Compliance aus dem Spitzendruck enthält den resistiven Anteil und ist immer kleiner.' },
  { id: 'compliance-veraenderung', front: 'Was senkt, was erhöht die Compliance?', back: 'Niedriger: ARDS, Lungenödem, Fibrose, Pneumothorax, Adipositas, Schwangerschaft, Bauchlage, erhöhter intraabdomineller Druck.\nHöher: Emphysem, höheres Lebensalter.' },
  { id: 'surfactant-laplace', front: 'Surfactant und das Gesetz von Laplace?', back: 'P = 2 γ / r: Die kleine Alveole hätte den höheren Druck und würde sich entleeren.\nSurfactant wirkt flächenabhängig: in der kleinen Alveole dicht gepackt, Spannung sinkt stark.\nBildung ab der 24.–28. SSW durch Typ-II-Pneumozyten.' },
  { id: 'resistance-ort', front: 'Wo liegt der größte Anteil des Atemwegswiderstands?', back: 'In den mittelgroßen Bronchien, nicht in den Bronchiolen: Deren enorme Summe paralleler Querschnitte senkt den Widerstand.\nKleine Atemwege werden erst bedeutsam, wenn viele gleichzeitig verengt sind.' },
  { id: 'zeitkonstante-werte', front: 'Zeitkonstante: Definition und Werte?', back: 'τ = R · C, beim Gesunden um 0,2 s.\n1 τ: 63 % · 3 τ: 95 % · 4 τ: 98 % des Volumenausgleichs.\nLange τ bei Obstruktion: zu kurze Exspiration erzeugt intrinsischen PEEP.' },
  { id: 'atemarbeit-anteile', front: 'Die zwei Anteile der Atemarbeit?', back: 'Elastisch: steigt mit dem Atemzugvolumen, fällt also mit der Frequenz.\nResistiv: steigt mit der Frequenz.\nDas Minimum der Summe bestimmt die gewählte Frequenz, beim Gesunden 10–12/min.' },
  { id: 'atemmuster-mechanik', front: 'Warum atmet der Fibrosekranke schnell und flach?', back: 'Niedrige Compliance → hohe elastische Arbeit → Minimum bei höherer Frequenz.\nUmgekehrt bei Obstruktion: hohe Resistance → Minimum bei niedriger Frequenz, langsam und tief.' },
  { id: 'hysterese-peep', front: 'Was bedeutet die Hysterese der Druck-Volumen-Kurve?', back: 'Füllung und Entleerung verlaufen verschieden, überwiegend durch die Oberflächenspannung.\nÖffnen kostet mehr Druck als Offenhalten → Rekrutierungsmanöver nur mit anschließendem PEEP sinnvoll.' },
  { id: 'chemorezeptoren-vergleich', front: 'Zentrale und periphere Chemorezeptoren im Vergleich?', back: 'Zentral: Medulla oblongata, pH der Hirnflüssigkeit, etwa 80 % der CO₂-Antwort, adaptiert über Tage.\nPeripher: Glomus caroticum, einziger O₂-Sensor (unter 8 kPa), Sekunden, schon bei 0,1 MAC gehemmt.' },
  { id: 'co2-antwort-veraenderung', front: 'Wie verändern Opioide und Hypnotika die CO₂-Antwortkurve?', back: 'Opioide: Rechtsverschiebung – höherer PaCO₂ für dieselbe Ventilation, Reaktion erhalten.\nInhalationsanästhetika und Propofol: Abflachung – auf Hyperkapnie folgt kaum noch Ventilation.\nSteigung normal 10–15 l/min je kPa.' },
  { id: 'apnoeschwelle-def', front: 'Was ist die Apnoeschwelle?', back: 'Der PaCO₂, unter dem keine Spontanatmung mehr stattfindet.\nWach wenige Zehntel kPa unter dem Ruhewert, unter Narkose deutlich höher.\nDeshalb Apnoe nach Hyperventilation; vor Spontanatmung CO₂ ansteigen lassen.' },
  { id: 'co2-retainer-o2', front: 'Warum schadet unkontrollierter Sauerstoff beim CO₂-Retainer?', back: 'Wegfall des hypoxischen Antriebs, Aufhebung der hypoxischen pulmonalen Vasokonstriktion mit mehr Totraum, Haldane-Effekt.\nZiel-SpO₂ 88–92 %.' },
  { id: 'hering-breuer', front: 'Hering-Breuer-Reflex?', back: 'Langsam adaptierende Dehnungsrezeptoren beenden die Inspiration.\nBeim Erwachsenen erst über etwa 1 l Atemzugvolumen, beim Neugeborenen schon im Ruheatemzug.' },
]

export default cards
