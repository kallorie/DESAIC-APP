import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'leber-c1', front: 'Anteile der Leberdurchblutung', back: 'Etwa 25 % des Herzzeitvolumens, rund 1250 ml/min.\\nPfortader etwa 70 % des Flusses, Leberarterie etwa 30 %.\\nAm Sauerstoff tragen beide je rund die Hälfte bei.' },
  { id: 'leber-c3', front: 'Hepatische arterielle Pufferantwort', back: 'Fällt der Pfortaderfluss, reichert sich Adenosin periportal an und weitet die Leberarterie. Puffert etwa die Hälfte des Verlustes, wirkt nur einseitig.' },
  { id: 'leber-c5', front: 'Welche Faktoren senken die Leberdurchblutung perioperativ?', back: 'Volatile Anästhetika, Hypotension, niedriges Herzzeitvolumen, hoher PEEP und zentralvenöser Druck, Hyperkapnie, chirurgische Oberbauchmanipulation.' },
  { id: 'leber-c6', front: 'Aufbau und Zonen des Leberläppchens', back: 'Sechseckig um die Zentralvene, an den Ecken die Portalfelder; Fluss von außen nach innen.\\nZone 1 periportal, O₂-reich: Glukoneogenese, β-Oxidation, Harnstoffsynthese.\\nZone 3 perizentral, O₂-arm: Glykolyse und Biotransformation über CYP.' },
  { id: 'leber-c8', front: 'Schockleber: Warum Zone 3, und wie sieht das Labor aus?', back: 'Zone 3 ist perizentral am sauerstoffärmsten: zentrolobuläre Nekrose bei Hypoperfusion.\\nDieselbe Zone trifft die Paracetamoltoxizität über NAPQI aus CYP.\\nTransaminasen steigen nach 1–2 Tagen 20- bis 50-fach.\\nBei stabilem Kreislauf rascher Abfall, Synthese meist erhalten.' },
  { id: 'leber-c10', front: 'Glykogenreserve und Cori-Zyklus', back: 'Die Glykogenreserve reicht etwa einen Tag, danach trägt die Glukoneogenese.\\nCori-Zyklus: Die Leber bildet aus Laktat von Muskel und Erythrozyten wieder Glukose.\\nDeshalb ist eine Leberinsuffizienz eine Ursache der Laktatazidose.' },
  { id: 'leber-c12', front: 'Gerinnungsfaktoren aus der Leber und die INR', back: 'Die Leber bildet alle Faktoren außer dem von-Willebrand-Faktor.\\nII, VII, IX und X sind Vitamin-K-abhängig.\\nFaktor VII hat mit etwa 5 h die kürzeste Halbwertszeit: Die INR fällt zuerst.\\nAlbumin mit etwa 20 Tagen zeigt erst eine chronische Störung.' },
  { id: 'leber-c16', front: 'Phase I und Phase II der Biotransformation', back: 'Phase I: Oxidation über Cytochrom P450, Reduktion, Hydrolyse; führt eine reaktive Gruppe ein, oft aktiver Metabolit.\\nPhase II: Konjugation, meist Glucuronidierung, auch Sulfatierung, Acetylierung, Glutathionkopplung.\\nErgebnis: wasserlöslich und inaktiv.' },
  { id: 'leber-c18', front: 'Enzymhemmung und Enzyminduktion: Zeit und Beispiele', back: 'Hemmung innerhalb von Stunden, der Spiegel steigt rasch.\\nInduktion über Tage durch Neusynthese, ebenso verzögert reversibel.\\nInduktoren: Rifampicin, Phenytoin, Carbamazepin, Johanniskraut, chronischer Alkohol.\\nHemmer: Erythromycin, Ciprofloxacin, Fluconazol, Grapefruitsaft, akuter Alkohol.' },
  { id: 'leber-c20', front: 'Erstdurchgangseffekt (First-Pass)', back: 'Oral zugeführte Stoffe passieren über die Pfortader zuerst die Leber. Hoher First-Pass senkt die Bioverfügbarkeit (Propranolol, Lidocain, Morphin). Bei Shunts steigt die Bioverfügbarkeit.' },
  { id: 'leber-c21', front: 'Formel der hepatischen Clearance', back: 'CL_H = Q × E mit E = (fu · CLint) / (Q + fu · CLint). Q Leberblutfluss, CLint Enzymkapazität, fu freier Anteil.' },
  { id: 'leber-c22', front: 'Fluss- oder kapazitätslimitierte Clearance?', back: 'E über 0,7: flusslimitiert, CL folgt dem Leberblutfluss; Propofol, Lidocain, Morphin.\\nE unter 0,3: kapazitätslimitiert, CL ≈ fu · CLint, kaum flussabhängig.\\nKapazitätslimitiert empfindlich für Induktion, Hemmung und Proteinbindung.\\nBeispiele dafür: Diazepam, Phenytoin, Warfarin.' },
  { id: 'leber-c24', front: 'Hypoalbuminämie bei niedrig extrahiertem, stark gebundenem Stoff', back: 'Der freie Anteil und damit die Clearance steigen, der freie Spiegel bleibt etwa konstant. Der Gesamtspiegel kann irreführend normal wirken; es zählt der freie Spiegel.' },
  { id: 'leber-c25', front: 'Bilirubin: Herkunft, Formen, Schwellen', back: 'Etwa 250–300 mg/Tag, überwiegend aus dem Häm abgebauter Erythrozyten.\\nIndirekt (unkonjugiert): lipophil, albumingebunden, nicht im Urin.\\nDirekt (konjugiert): wasserlöslich, biliär ausgeschieden, im Urin nachweisbar.\\nSichtbar an den Skleren ab etwa 2 mg/dl, an der Haut ab etwa 3 mg/dl.' },
  { id: 'leber-c28', front: 'Muster des posthepatischen Verschlussikterus', back: 'Direktes Bilirubin erhöht, Bilirubin im Urin positiv, Urobilinogen fehlt, Stuhl acholisch (entfärbt). Vitamin-K-Mangel durch Fettmalabsorption, parenteral behebbar.' },
  { id: 'leber-c29', front: 'Gilbert-Syndrom', back: 'Milde Konjugationsstörung (verminderte UDP-Glucuronyltransferase). Indirektes Bilirubin steigt unter Fasten oder Stress, ohne Krankheitswert.' },
  { id: 'leber-c30', front: 'Enterohepatischer Kreislauf und seine Unterbrechung', back: 'Etwa 95 % Rückresorption im terminalen Ileum, Rückführung über die Pfortader.\\nPool rund 3 g, mehrere Kreisläufe je Mahlzeit, 5 % fäkaler Verlust durch Neusynthese ersetzt.\\nIleumresektion oder Colestyramin unterbrechen ihn.\\nFolge: Fettmalabsorption und Mangel an den Vitaminen A, D, E und K.' },
  { id: 'leber-c32', front: 'Splanchnikuskreislauf: Anteile und Verhalten im Schock', back: 'Etwa 25 % des Herzzeitvolumens, 20 % des Sauerstoffverbrauchs, 20 % des Blutvolumens als Reservoir.\\nIm Schock drosselt der Sympathikus dieses Gebiet zuerst: Zentralisierung.\\nDas mobilisiert Volumen, gefährdet aber die Darmbarriere.\\nFolge: Translokation von Bakterien und Endotoxin.' },
  { id: 'leber-c34', front: 'Welche Laborwerte messen die Leberfunktion?', back: 'Albumin, INR und Bilirubin. Transaminasen zeigen eine Zellschädigung, AP und Gamma-GT eine Cholestase, nicht die Funktion.' },
  { id: 'leber-c35', front: 'Parameter des Child-Pugh-Scores', back: 'Bilirubin, Albumin, INR, Aszites, Enzephalopathie. Je 1 bis 3 Punkte, Summe 5 bis 15. Klasse A 5–6, B 7–9, C 10–15.' },
  { id: 'leber-c36', front: 'Parameter des MELD-Scores', back: 'Bilirubin, INR, Kreatinin, logarithmisch gewichtet. Nur objektive Laborwerte. Das Kreatinin bildet die prognostisch wichtige Nierenfunktion ab.' },
  { id: 'leber-c37', front: 'Günstige Anästhetika bei Leberinsuffizienz', back: 'Cisatracurium (Hofmann-Elimination) und Remifentanil (unspezifische Plasmaesterasen): organunabhängige Elimination, vorhersehbare Wirkdauer.' },
  { id: 'leber-c38', front: 'Anästhesiologisches Hauptziel bei Leberinsuffizienz', back: 'Erhalt der Leberdurchblutung: Hypotension, tiefe Narkose mit niedrigem HZV und hohen Beatmungsdruck vermeiden. Zusätzlich Gerinnung und hepatorenales Syndrom beachten.' },
  {
    id: 'portal-mechanismus',
    front: 'Wie entsteht der Pfortaderhochdruck?',
    back: 'Widerstand: Fibrose, Knoten, kontrahierte Sternzellen, NO-Mangel in der Leber.\nZufluss: zu viel NO im Splanchnikusgebiet, Gefäße weit, Zufluss hoch.\nHVPG: bis 5 mmHg normal, ab 10 klinisch bedeutsam, ab 12 Blutungsschwelle.\nNichtselektive Betablocker senken HZV und verengen das Splanchnikusgebiet.',
  },
  {
    id: 'varizenblutung',
    front: 'Vorgehen bei akuter Varizenblutung?',
    back: 'Zurückhaltend transfundieren, Ziel Hb 7–8 g/dl.\nTerlipressin oder Somatostatin.\nAntibiotikaprophylaxe mit Ceftriaxon: senkt die Sterblichkeit.\nLigatur binnen 12 h; bei Versagen Tamponade oder Stent, dann früher TIPS.',
  },
  {
    id: 'aszites-saag',
    front: 'Wie ordnet man einen Aszites ein?',
    back: 'SAAG = Albumin im Serum minus Albumin im Aszites.\nAb 1,1 g/dl portal: Zirrhose, Rechtsherzinsuffizienz, Budd-Chiari.\nDarunter: Karzinose, Tuberkulose, Pankreatitis, nephrotisches Syndrom.\nNeutrophile über 250/µl: spontan bakterielle Peritonitis, Cefotaxim und Albumin.',
  },
  {
    id: 'parazentese-albumin',
    front: 'Albumin nach Parazentese?',
    back: 'Ab mehr als fünf Litern 8 g Albumin je entnommenem Liter.\nSonst Kreislaufstörung nach Parazentese mit Hyponatriämie und Nierenversagen.\nDauertherapie des Aszites: Natriumrestriktion, Spironolacton und Furosemid 100:40.\nRefraktär: wiederholte Parazentese mit Albumin oder TIPS.',
  },
  {
    id: 'alf-definition',
    front: 'Akutes Leberversagen: Definition und Ursachen?',
    back: 'Ikterus, INR über 1,5 und Enzephalopathie bei vorher gesunder Leber, binnen 26 Wochen.\nHyperakut unter 7 Tagen, akut 1–4 Wochen, subakut darüber.\nIn Europa vor allem Paracetamol und andere Medikamente.\nDazu Virushepatitiden, Autoimmunhepatitis, Budd-Chiari, Morbus Wilson.',
  },
  {
    id: 'alf-hirnoedem',
    front: 'Warum entsteht beim ALF ein Hirnödem?',
    back: 'Ammoniak wird in Astrozyten zu Glutamin, das osmotisch Wasser bindet.\nAb etwa 150–200 µmol/l Ammoniak steigt das Risiko.\nAm häufigsten beim hyperakuten Verlauf, weil die Gegenregulation fehlt.\nTherapie: Oberkörper 30°, Normokapnie, Na 145–150, Fieber meiden, Mannit oder NaCl 3 %.',
  },
  {
    id: 'he-grade',
    front: 'West-Haven-Grade der Enzephalopathie?',
    back: 'I: Schlafumkehr, Konzentrationsstörung, Reizbarkeit.\nII: Lethargie, Desorientiertheit zur Zeit, Asterixis.\nIII: Somnolenz bis Stupor, grobe Desorientiertheit – ab hier Atemweg sichern.\nIV: Koma, beim ALF mit Hirnödem.',
  },
  {
    id: 'he-chronisch',
    front: 'Chronische Enzephalopathie: Auslöser und Therapie?',
    back: 'Auslöser: Infektion, GI-Blutung, Elektrolyte, Obstipation, Diuretika, Sedativa.\nLaktulose säuert den Darm an und bindet Ammonium.\nRifaximin vermindert die ammoniakbildende Flora.\nKeine Eiweißrestriktion: Die Muskulatur baut Ammoniak ab.',
  },
  {
    id: 'leber-gerinnung',
    front: 'Wie liest man die Gerinnung beim Leberversagen?',
    back: 'INR ist Prognosemarker, nicht Blutungsmaß.\nPro- und antikoagulatorische Faktoren fallen gemeinsam: rebalancierte Hämostase.\nPlasma nur bei Blutung, sonst Fibrinogen nach Viskoelastometrie.\nThromboserisiko besteht trotzdem: Prophylaxe nicht allein wegen der INR weglassen.',
  },
]

export default cards
