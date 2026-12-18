import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'normwerte-bga',
    front: 'Normwerte der arteriellen Blutgasanalyse?',
    back: 'pH 7,35–7,45\nPaCO₂ 4,7–6,0 kPa (35–45 mmHg)\nPaO₂ 10,6–13,3 kPa (80–100 mmHg)\nHCO₃⁻ 22–26 mmol/l\nBE −2 bis +2 mmol/l\nLaktat unter 2 mmol/l',
  },
  {
    id: 'henderson',
    front: 'Henderson-Hasselbalch-Gleichung?',
    back: 'pH = 6,1 + log(HCO₃⁻ / (0,225 · PaCO₂ in kPa))\nIn mmHg lautet der Faktor 0,03.\nEntscheidend ist das Verhältnis HCO₃⁻ zu CO₂, beim Gesunden 20 zu 1.',
  },
  {
    id: 'puffer-anteile',
    front: 'Puffersysteme des Blutes und ihr Anteil?',
    back: 'Bikarbonat 53 % · Hämoglobin 35 % · Plasmaproteine 7 % · Phosphat 5 %\nBikarbonat ist trotz pK′ 6,1 führend, weil es ein offenes System ist: CO₂ über die Lunge, HCO₃⁻ über die Niere.',
  },
  {
    id: 'base-excess',
    front: 'Was beschreibt die Basenabweichung?',
    back: 'Die Säure- oder Basenmenge, die ein Liter Blut braucht, um bei PaCO₂ 5,3 kPa und 37 °C den pH 7,4 zu erreichen.\nSie ist der vom CO₂ bereinigte Blick auf die metabolische Komponente, normal −2 bis +2 mmol/l.\nDer Standard-BE rechnet auf Hb 5 g/dl um.',
  },
  {
    id: 'saeurelast',
    front: 'Tägliche Säurelast und ihre Entsorgung?',
    back: '15 000 mmol CO₂ als flüchtige Säure über die Lunge.\n50–100 mmol nichtflüchtige Säuren über die Niere (Schwefel- und Phosphorsäure aus dem Eiweißstoffwechsel).',
  },
  {
    id: 'renale-regulation',
    front: 'Die drei renalen Leistungen im Säure-Basen-Haushalt?',
    back: '1. Rückresorption des filtrierten Bikarbonats, 85–90 % proximal über den Na⁺/H⁺-Austauscher.\n2. Titrierbare Säure: H⁺-ATPase der α-Schaltzellen, gepuffert an Phosphat, etwa ein Drittel.\n3. Ammoniumausscheidung aus Glutamin, bei chronischer Azidose steigerungsfähig, dann zwei Drittel.',
  },
  {
    id: 'unterscheidung',
    front: 'Wie unterscheidet man respiratorisch von metabolisch?',
    back: 'pH und PaCO₂ in dieselbe Richtung → metabolisch (CO₂ kompensiert nur).\npH und PaCO₂ gegenläufig → respiratorisch (CO₂ ist die Ursache).',
  },
  {
    id: 'kompensationsregeln',
    front: 'Die vier Kompensationsregeln?',
    back: 'Metabolische Azidose: PaCO₂ [mmHg] = 1,5 · HCO₃⁻ + 8 ± 2 (Winter)\nMetabolische Alkalose: PaCO₂ = 0,7 · HCO₃⁻ + 20 ± 5\nRespiratorische Azidose: HCO₃⁻ +1 akut, +4 chronisch je 10 mmHg\nRespiratorische Alkalose: HCO₃⁻ −2 akut, −5 chronisch je 10 mmHg',
  },
  {
    id: 'azidose-vergroessert',
    front: 'Metabolische Azidose mit vergrößerter Anionenlücke: Ursachen?',
    back: 'Laktat (Schock, Sepsis, Metformin)\nKetone (Diabetes, Hunger, Alkohol)\nUrämie\nIntoxikationen: Methanol, Ethylenglykol, Salicylat',
  },
  {
    id: 'azidose-normal',
    front: 'Metabolische Azidose mit normaler Anionenlücke: Ursachen?',
    back: 'Bikarbonatverlust über den Darm: Diarrhö, Ileostoma, Pankreas- oder Gallenfistel\nRenal tubuläre Azidose\nAcetazolamid\nGroße Mengen NaCl 0,9 %',
  },
  {
    id: 'alkalose-ursachen',
    front: 'Metabolische Alkalose: Ursachen?',
    back: 'Erbrechen und Magensonde (Chlorid- und Protonenverlust)\nSchleifendiuretika und Thiazide\nHypokaliämie\nHyperaldosteronismus\nCitrat bei Massivtransfusion oder Citratantikoagulation',
  },
  {
    id: 'anionenluecke-formel',
    front: 'Anionenlücke: Formel, Normwert, Albuminkorrektur?',
    back: 'AL = Na⁺ − (Cl⁻ + HCO₃⁻), normal 8–16 mmol/l.\nSie bildet die nicht gemessenen Anionen ab, vor allem Albumin.\nKorrektur: +2,5 mmol/l je 10 g/l Albumin unter 40 g/l.',
  },
  {
    id: 'delta-ratio',
    front: 'Delta-Ratio: Formel und Deutung?',
    back: '(AL − 12) / (24 − HCO₃⁻)\nunter 0,4: hyperchlorämische Azidose\n0,4–0,8: gemischt\n1–2: reine Additionsazidose\nüber 2: zusätzlich metabolische Alkalose oder chronische Hyperkapnie',
  },
  {
    id: 'osmolale-luecke',
    front: 'Wann hilft die osmolale Lücke?',
    back: 'Bei vergrößerter Anionenlücke ohne Laktat und ohne Ketone.\nÜber 10 mosmol/kg: Methanol, Ethylenglykol, Ethanol, Mannitol.\nMethanol und Ethylenglykol vergrößern beide Lücken; Therapie: Fomepizol oder Ethanol, dazu Hämodialyse.',
  },
  {
    id: 'stewart-groessen',
    front: 'Die drei unabhängigen Größen nach Stewart?',
    back: '1. Starke Ionendifferenz (SID): (Na⁺ + K⁺ + Ca²⁺ + Mg²⁺) − (Cl⁻ + Laktat), normal 38–42 mmol/l\n2. Schwache Säuren (Atot): Albumin und Phosphat\n3. PaCO₂\npH und Bikarbonat sind abhängige Größen.',
  },
  {
    id: 'sid-infusionen',
    front: 'Starke Ionendifferenz gängiger Infusionslösungen?',
    back: 'NaCl 0,9 %: SID 0 → azidotisch bei großen Mengen\nBalancierte Vollelektrolytlösung: nach Metabolisierung von Acetat/Malat etwa 24–30 → plasmanah\nPlasma: 38–42 mmol/l',
  },
  {
    id: 'hypalbuminaemie',
    front: 'Wie wirkt eine Hypalbuminämie auf den Säure-Basen-Status?',
    back: 'Albumin ist eine schwache Säure; ihr Fehlen wirkt alkalotisch.\nSie verkleinert zugleich die Anionenlücke und maskiert so eine Additionsazidose.\nDeshalb immer albuminkorrigiert rechnen.',
  },
  {
    id: 'strong-ion-gap',
    front: 'Lücke der starken Ionen (strong ion gap)?',
    back: 'Differenz zwischen scheinbarer SID (aus Elektrolyten) und effektiver SID (aus HCO₃⁻ und schwachen Säuren).\nNormal unter 2 mmol/l.\nGrößer: unbekannte starke Anionen, etwa Ketone, Salicylat, Sepsisanionen.',
  },
  {
    id: 'bga-schritte',
    front: 'Blutgasanalyse: die sechs Befundungsschritte?',
    back: '1. Oxygenierung und Horovitz-Index\n2. pH: Azidose oder Alkalose\n3. respiratorisch oder metabolisch\n4. Kompensation erwartungsgemäß\n5. Anionenlücke, albuminkorrigiert, Delta-Ratio\n6. Abgleich mit Klinik, Laktat, Elektrolyten, Beatmung',
  },
  {
    id: 'bikarbonat-indikation',
    front: 'Wann ist Natriumbikarbonat indiziert?',
    back: 'pH unter 7,1 mit eingeschränkter Katecholaminwirkung\nHyperkaliämie mit metabolischer Azidose\nIntoxikation mit trizyklischen Antidepressiva\nSalicylatvergiftung (Alkalisierung des Urins)\nDosis: 0,3 · kg · negativer BE, davon die Hälfte geben.',
  },
  {
    id: 'bikarbonat-nachteile',
    front: 'Nachteile der Bikarbonatgabe?',
    back: 'Natrium- und Osmolastbelastung\nParadoxe intrazelluläre Azidose durch entstehendes CO₂ bei unzureichender Ventilation\nLinksverschiebung der O₂-Bindungskurve\nAbfall des ionisierten Calciums',
  },
  {
    id: 'venoese-bga',
    front: 'Was sagt eine venöse Blutgasanalyse aus?',
    back: 'pH etwa 0,03–0,05 niedriger, HCO₃⁻ 1–2 mmol/l höher, PCO₂ 0,5–1 kPa höher als arteriell.\nZur Einordnung metabolischer Störungen ausreichend.\nKeine Aussage zur Oxygenierung; im Schock weichen auch die übrigen Werte stärker ab.',
  },
  {
    id: 'copd-beatmung',
    front: 'Warum nicht auf Normokapnie beatmen bei chronischer Hyperkapnie?',
    back: 'Die Niere hat das Bikarbonat über Tage angehoben.\nRasche Normoventilation lässt eine ausgeprägte metabolische Alkalose zurück: Linksverschiebung der O₂-Bindungskurve, Hypokaliämie, Krampfneigung.\nZiel ist der gewohnte PaCO₂ des Patienten.',
  },
  {
    id: 'acetazolamid',
    front: 'Wirkung und Nebenwirkung von Acetazolamid im Säure-Basen-Haushalt?',
    back: 'Hemmt die Kohlensäureanhydrase, verhindert die proximale Bikarbonatrückresorption.\nFolge: hyperchlorämische metabolische Azidose mit alkalischem Urin.\nEinsatz bei metabolischer Alkalose des Beatmeten; typische Nebenwirkung ist die Hypokaliämie.',
  },
  {
    id: 'etco2-paco2',
    front: 'Was bedeutet eine wachsende Differenz zwischen PaCO₂ und etCO₂?',
    back: 'Zunahme der Totraumventilation.\nUrsachen: Lungenembolie, Hypovolämie, Abfall des Herzzeitvolumens, hoher PEEP.\nDie Kapnografie ist damit auch ein Kreislaufmonitor.',
  },
  {
    id: 'schwangerschaft-bga',
    front: 'Blutgase in der Schwangerschaft?',
    back: 'Kompensierte respiratorische Alkalose: PaCO₂ etwa 4,1 kPa (30 mmHg), HCO₃⁻ 18–22 mmol/l, pH 7,42–7,44.\nFolge: verminderte Pufferreserve, raschere Azidose bei Apnoe.',
  },
  {
    id: 'laktat-protonen',
    front: 'Woher stammen die Protonen bei der Laktatazidose?',
    back: 'Aus der ATP-Hydrolyse: ATP + H₂O → ADP + Pᵢ + H⁺.\nDer Schritt Pyruvat → Laktat verbraucht ein H⁺.\nLaktat ist ein starkes Anion (pK′ 3,9) und senkt die SID.\nHyperlaktatämie und Azidose sind zwei Befunde, nicht einer.',
  },
  {
    id: 'laktat-umsatz',
    front: 'Laktatumsatz und Clearance?',
    back: 'Produktion etwa 20 mmol/kg/Tag, rund 1300 mmol beim Erwachsenen.\nAbbau: Leber 60 % (Cori-Zyklus), Niere 30 %, Herz- und Skelettmuskel als Substrat.\nHalbwertszeit 20–60 min.\nVerlaufsmaß: Abfall um 10–20 % in 2 h.',
  },
  {
    id: 'laktat-typen',
    front: 'Einteilung der Laktatazidose nach Cohen und Woods?',
    back: 'Typ A: Minderperfusion (Schock, Ischämie, schwere Anämie, CO).\nTyp B1: Krankheiten (Sepsis, Malignom, Thiaminmangel, Leber-/Nierenversagen).\nTyp B2: Medikamente (Adrenalin, Salbutamol, Metformin, Propofol, Cyanid).\nTyp B3: angeborene Stoffwechseldefekte.',
  },
  {
    id: 'urin-anionenluecke',
    front: 'Urin-Anionenlücke bei normaler Anionenlücke im Serum?',
    back: 'UAL = (Na⁺ + K⁺) − Cl⁻ im Urin, Ersatzmaß für Ammonium.\nNegativ: erhaltene renale Säureausscheidung, Ursache intestinal (Diarrhö, Stoma).\nPositiv: distale renal tubuläre Azidose.\nAlternative: osmolale Lücke im Urin, NH₄⁺ ≈ Lücke/2; über 80 normal, unter 40 gestört.',
  },
  {
    id: 'boston-kopenhagen',
    front: 'Boston gegen Kopenhagen?',
    back: 'Boston (Schwartz, Relman): empirische Formeln mit aktuellem Bikarbonat, z. B. Winter.\nKopenhagen (Siggaard-Andersen): Standard-Basenüberschuss, erwarteter PaCO₂ = 40 + SBE (mmHg).\nNicht mischen: der SBE ist schon auf 40 mmHg bezogen.',
  },
  {
    id: 'alpha-stat',
    front: 'Alpha-stat gegen pH-stat?',
    back: 'Gerät misst immer bei 37 °C. Je °C Abkühlung: pH + 0,015, PaCO₂ − 4 %, PaO₂ − 7 %.\nAlpha-stat: Zielwerte im Gerätewert (pH 7,40, PaCO₂ 5,3 kPa); konstanter Protonierungsgrad des Imidazols; Standard in der Erwachsenen-Herzchirurgie.\npH-stat: pH 7,40 beim Patienten, verlangt CO₂-Zufuhr, erhöht die Hirndurchblutung.',
  },
  { id: 'alkalose-zwei-faktoren', front: 'Warum besteht eine metabolische Alkalose fort?', back: 'Erzeugung und Unterhaltung sind zweierlei. Die gesunde Niere scheidet überschüssiges Bikarbonat aus.\nUnterhaltend wirken: Volumenmangel, Chloridmangel, Kaliummangel, Mineralokortikoidüberschuss.' },
  { id: 'urinchlorid-einteilung', front: 'Wie teilt das Urinchlorid die metabolische Alkalose ein?', back: 'Unter 20 mmol/l: chloridsensibel (Erbrechen, Magensonde, Diuretika, posthyperkapnisch) → NaCl und Kalium.\nÜber 20 mmol/l: chloridresistent (Hyperaldosteronismus, Hypokaliämie, Zitrat) → Ursache behandeln.' },
  { id: 'urinchlorid-statt-natrium', front: 'Warum Urinchlorid und nicht Urinnatrium?', back: 'Bei Erbrechen wird Bikarbonat zusammen mit Natrium ausgeschieden; das Urinnatrium ist dann trotz Volumenmangel hoch.\nDas Chlorid bleibt niedrig und zeigt den Mangel zuverlässig. Unter laufenden Diuretika nicht verwertbar.' },
  { id: 'alkalose-kompensation', front: 'Respiratorische Kompensation der metabolischen Alkalose?', back: 'PaCO₂ steigt um etwa 0,09 kPa je mmol/l Bikarbonat über 24 mmol/l.\nObergrenze etwa 7,5 kPa, weil die Hypoxie die Hypoventilation bremst.' },
  { id: 'alkalose-therapie', front: 'Therapie der chloridsensiblen Alkalose beim Beatmeten?', back: 'Natriumchlorid 0,9 % (SID null) und Kaliumausgleich, Schleifendiuretika reduzieren.\nReicht das nicht: Acetazolamid 250–500 mg, Wirkung nach Stunden, 1–2 Tage anhaltend.\nSalzsäure zentral nur in Extremfällen.' },
  { id: 'posthyperkapnisch', front: 'Posthyperkapnische Alkalose: Entstehung und Vorbeugung?', back: 'Bei rascher Normalisierung des PaCO₂ bleibt das über Tage angehobene Bikarbonat bestehen.\nFolgen: Linksverschiebung, Hypokaliämie, niedriges ionisiertes Kalzium, Rhythmusstörungen, Krampfanfälle.\nVorbeugung: auf den gewohnten PaCO₂ beatmen; die Niere braucht 1–3 Tage.' },
  { id: 'zitrat-leber', front: 'Zitrat: Alkalose oder Azidose?', back: 'Erhaltene Leberfunktion: Zitrat wird zu Bikarbonat → Alkalose.\nLeberversagen: Zitratakkumulation → Azidose, Hypokalzämie, Verhältnis Gesamt- zu ionisiertem Kalzium über 2,5.' },
  { id: 'alkalose-schaden', front: 'Warum ist eine Alkalose nicht harmlos?', back: 'Linksverschiebung der O₂-Bindungskurve, zerebrale Vasokonstriktion, Hypokaliämie (0,4 mmol/l je 0,1 pH), niedriges ionisiertes Kalzium, gesenkte Krampfschwelle.\nAm Respirator: verlängerte Beatmung durch verminderten Atemantrieb.' },
]

export default cards
