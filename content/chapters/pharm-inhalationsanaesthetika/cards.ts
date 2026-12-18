import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'dampfdruck',
    front: 'Dampfdruck und Sättigungskonzentration: Definition und Abhängigkeiten?',
    back: 'Dampfdruck = Druck im Gleichgewicht zwischen flüssiger und gasförmiger Phase, **nur** temperaturabhängig.\nSättigungskonzentration = Dampfdruck / Umgebungsdruck.\nFolge: je Substanz ein eigener, kalibrierter Verdampfer.',
  },
  {
    id: 'dampfdruecke',
    front: 'Siedepunkt und Dampfdruck (20 °C) von Sevofluran, Isofluran, Desfluran?',
    back: 'Sevofluran 58,5 °C · 21,3 kPa\nIsofluran 48,5 °C · 31,9 kPa\nDesfluran 22,8 °C · 88,5 kPa → beheizter Verdampfer (ca. 39 °C, 2 bar)',
  },
  {
    id: 'lachgasflasche',
    front: 'Wie wird der Füllstand einer Lachgasflasche bestimmt?',
    back: 'Nur durch Wiegen. Solange flüssiges N₂O vorhanden ist, bleibt der Druck konstant (etwa 50 bar).\n1 kg flüssiges Lachgas ergibt etwa 500 l Gas.',
  },
  {
    id: 'blut-gas',
    front: 'Blut-Gas-Verteilungskoeffizienten der Inhalationsanästhetika?',
    back: 'Xenon 0,14 · Desfluran 0,42 · Lachgas 0,47 · Sevofluran 0,69 · Isofluran 1,4 · Halothan 2,3\nJe niedriger, desto schneller An- und Abflutung.',
  },
  {
    id: 'oel-gas',
    front: 'Öl-Gas-Verteilungskoeffizient: Bedeutung und Werte?',
    back: 'Maß der Lipophilie, korreliert umgekehrt mit der MAC (Meyer-Overton-Regel): Produkt MAC · λ(Öl/Gas) ≈ konstant.\nHalothan 224 · Isofluran 91 · Sevofluran 47 · Desfluran 19 · Xenon 1,9 · Lachgas 1,4',
  },
  {
    id: 'fafi-formel',
    front: 'Plateau der ersten Anflutungsphase: Formel?',
    back: 'FA/FI ≈ V̇A / (V̇A + λ · Q̇)\nHyperventilation hebt es, hohes Herzzeitvolumen senkt es — jeweils umso stärker, je größer λ ist.',
  },
  {
    id: 'gaskaskade',
    front: 'Gaskaskade der Inhalationsanästhetika?',
    back: 'p(Verdampfer) > p(inspiratorisch) > p(alveolär) > p(arteriell) > p(ZNS)\nIm Gleichgewicht sind alveolärer und zerebraler Partialdruck gleich: endtidale Messung als Maß der Narkosetiefe.',
  },
  {
    id: 'konzentrationseffekt',
    front: 'Konzentrationseffekt und Zweitgaseffekt: Unterschied?',
    back: 'Konzentrationseffekt: Die eigene hohe inspiratorische Konzentration beschleunigt den eigenen alveolären Anstieg (Volumenverlust plus Nachstrom) — relevant bei Lachgas.\nZweitgaseffekt: Dieselbe Mechanik beschleunigt das **beigemischte** volatile Anästhetikum.',
  },
  {
    id: 'anflutung-faktoren',
    front: 'Was beschleunigt, was verzögert die Anflutung?',
    back: 'Schneller: niedriges λ, hohe inspiratorische Konzentration, Hyperventilation, kleine FRC, niedriges HZV, hoher Frischgasfluss.\nLangsamer: hohes λ, hohes HZV, Rechts-links-Shunt, niedriger Frischgasfluss mit Rückatmung.',
  },
  {
    id: 'kompartimente',
    front: 'Kompartimente: Anteil am HZV, Masse, Aufsättigungszeit?',
    back: 'Gefäßreiche Organe 75 % HZV / 10 % Masse → Minuten\nMuskel und Haut 18 % / 50 % → bis 4 h\nFett 5 % / 20 % → Stunden bis Tage\nGefäßarm 2 % / 20 % → kaum Aufnahme',
  },
  {
    id: 'n2o-hohlraeume',
    front: 'Lachgas in gasgefüllten Räumen: Mechanismus und Kontraindikationen?',
    back: 'λ(Blut/Gas) N₂O 0,47 gegen N₂ 0,015 → Lachgas strömt etwa 34-mal schneller hinein als Stickstoff heraus.\nDehnbar: Volumenanstieg (Ileus, Cuff, Pneumothorax). Starr: Druckanstieg (Mittelohr, Pneumenzephalus, intraokulares Gas).\nBei Luftembolie sofort abstellen.',
  },
  {
    id: 'diffusionshypoxie',
    front: 'Diffusionshypoxie: Ursache und Konsequenz?',
    back: 'Nach Abstellen hoher Lachgaskonzentrationen strömen große Gasmengen in die Alveolen und verdünnen den Sauerstoff.\nKonsequenz: hohe inspiratorische O₂-Konzentration für etwa 5 bis 10 min; zugleich ist die hypoxische Atemantwort noch gedämpft.',
  },
  {
    id: 'mac-definition',
    front: 'MAC50: Definition und Aussage?',
    back: 'Alveoläre Konzentration, bei der 50 % der Patienten auf eine Hautinzision keine Abwehrbewegung zeigen.\nHoher MAC-Wert = geringe Potenz. Bezugsgröße für äquipotente Vergleiche, kein Zielwert.',
  },
  {
    id: 'mac-werte',
    front: 'MAC50-Werte in 100 % Sauerstoff?',
    back: 'Halothan 0,8 · Isofluran 1,2 · Sevofluran 2,0 · Desfluran 6,0 Vol.-%\nXenon 71 · Lachgas 115 Vol.-%\nMit 60–70 % N₂O jeweils etwa halbiert (Sevofluran 0,7 · Desfluran 2,8 · Isofluran 0,5).',
  },
  {
    id: 'mac-abgeleitet',
    front: 'MAC-awake, MAC95, MAC-EI, MAC-BAR: Verhältnis zur MAC50?',
    back: 'MAC-awake etwa 0,3–0,5 × MAC50 (Augen öffnen auf Ansprache)\nMAC95 etwa 1,3 ×\nMAC-EI etwa 1,5 × (Intubation ohne Abwehr)\nMAC-BAR etwa 1,5–1,6 × (Blockade der adrenergen Antwort)',
  },
  {
    id: 'mac-einfluss',
    front: 'MAC: senkende, steigernde und wirkungslose Faktoren?',
    back: 'Senkend: Alter (≈ 6 % je Dekade), Schwangerschaft, Hypothermie, Hypotension, schwere Hypoxie, Anämie, Hyponatriämie, Opioide, Sedativa, α₂-Agonisten.\nSteigernd: Säuglingsalter, chronischer Alkoholabusus, Fieber, Hypernatriämie.\nOhne Einfluss: Narkosedauer, Geschlecht, Größe, Gewicht.',
  },
  {
    id: 'mac-alter-formel',
    front: 'Altersformel der MAC (Mapleson)?',
    back: 'MAC(Alter) = MAC₄₀ · 10^(−0,00269 · (Alter − 40))\nEntspricht etwa 6 % Abfall je Lebensdekade; gilt für alle volatilen Anästhetika.',
  },
  {
    id: 'wirkmechanismus',
    front: 'Molekulare Wirkmechanismen der Inhalationsanästhetika?',
    back: 'Volatile: Potenzierung inhibitorischer Kanäle (GABA_A, Glycin), verminderte Glutamatfreisetzung, Hemmung nikotinerger Kanäle, verminderte zerebrale ACh-Freisetzung.\nLachgas und Xenon: vor allem NMDA-Rezeptorantagonismus.\nMeyer-Overton-Regel heute als untergeordnet bewertet.',
  },
  {
    id: 'zns-wirkung',
    front: 'Wirkung auf Hirnstoffwechsel, Durchblutung und ICP?',
    back: 'O₂-Verbrauch sinkt dosisabhängig bis zum isoelektrischen EEG, Hirndurchblutung und Blutvolumen steigen ab etwa 1 MAC: Entkopplung.\nVasodilatation: Halothan > Isofluran ≈ Desfluran > Sevofluran. CO₂-Reaktivität erhalten.\nBei Hirndruck: nicht über 1 MAC, Lachgas meiden.',
  },
  {
    id: 'eeg-stufen',
    front: 'EEG unter steigender volatiler Dosis?',
    back: 'Bis 0,4 MAC: Amplitude und Frequenz steigen.\n0,4–1 MAC: frontale Verlagerung, Bewusstlosigkeit.\nAb 1 MAC: Frequenzen fallen, δ-Wellen, dann Burst-Suppression.\n1,5–2 MAC: isoelektrisch.',
  },
  {
    id: 'kreislauf-mechanismen',
    front: 'Blutdruckabfall: Mechanismus je Substanz?',
    back: 'Halothan: vorwiegend negativ inotrop (Calciumeinstrom, sarkoplasmatisches Retikulum), Baroreflex stark gedämpft.\nIsofluran, Desfluran, Sevofluran: vorwiegend Vasodilatation, Schlagvolumen besser erhalten.\nDesfluran bei schneller Steigerung: sympathoadrenerge Reaktion.',
  },
  {
    id: 'atmung',
    front: 'Respiratorische Wirkungen der volatilen Anästhetika?',
    back: 'Atemzugvolumen ↓, Atemfrequenz ↑, Totraumanteil ↑ → alveoläre Hypoventilation mit Hyperkapnie.\nCO₂- und hypoxischer Atemantrieb gedämpft, letzterer über Stunden.\nBronchodilatation; HPV abgeschwächt, bis 1 MAC ohne Relevanz.\nAtemwegsreizung: Desfluran, Isofluran, Enfluran.',
  },
  {
    id: 'metabolisierung',
    front: 'Metabolisierungsraten der Inhalationsanästhetika?',
    back: 'Halothan 20–45 % · Sevofluran 3–5 % · Isofluran < 1 % · Desfluran < 0,1 % · Lachgas 0,004 % · Xenon 0 %',
  },
  {
    id: 'halothanhepatitis',
    front: 'Halothanhepatitis: Mechanismus, Inzidenz, Risikofaktoren?',
    back: 'Trifluoressigsäure acetyliert Hepatozytenproteine → als Antigen erkannt → antikörpervermittelte Zerstörung.\nInzidenz etwa 1:35 000, Fieber, starker Transaminasenanstieg, schwerer Ikterus.\nRisiko: wiederholte Exposition, Adipositas, weibliches Geschlecht, mittleres Alter.',
  },
  {
    id: 'atemkalk',
    front: 'Abbauprodukte im Atemkalk: welche Substanz, welche Bedingung?',
    back: 'Sevofluran → Compound A: niedriger Frischgasfluss, hohe Konzentration, trockener und heißer Absorber; im Tierversuch nephrotoxisch.\nCHF₂-Gruppe (Desfluran > Isofluran > Enfluran) → Kohlenmonoxid, nur bei **ausgetrocknetem** Kalk.\nHalothan → BCDFE.',
  },
  {
    id: 'co-warnzeichen',
    front: 'Warnzeichen für einen ausgetrockneten Atemkalk?',
    back: 'Träger Anstieg der endtidalen Narkosegaskonzentration bei unveränderter Einstellung, starke Erwärmung und Verfärbung des Absorbers.\nCO-Hb wird von der Pulsoxymetrie als oxygeniertes Hämoglobin gelesen: Sättigung falsch hoch, Diagnose per CO-Oxymetrie.',
  },
  {
    id: 'fluorid',
    front: 'Fluorid und Nephrotoxizität: warum ist die 50-µmol/l-Schwelle nicht übertragbar?',
    back: 'Die Schwelle stammt von Methoxyfluran: höhere Metabolisierung, langsamere Elimination und erhebliche **intrarenale** Defluorierung mit hohen Konzentrationen im Tubulus.\nSevofluran erreicht Spitzen von 20–30 µmol/l ohne belegte Funktionsstörung.',
  },
  {
    id: 'mh-trigger',
    front: 'Trigger der malignen Hyperthermie unter den Inhalationsanästhetika?',
    back: 'Alle halogenierten Inhalationsanästhetika, zusammen mit Succinylcholin.\nLachgas gilt als sicher, Xenon löste im Tiermodell keine MH aus.\nTriggerfrei: Gerät spülen bzw. Aktivkohlefilter, Verdampfer entfernen, intravenöses Verfahren.',
  },
  {
    id: 'n2o-b12',
    front: 'Lachgas und Vitamin B₁₂: Mechanismus und gefährdete Patienten?',
    back: 'Irreversible Oxidation des Kobaltatoms → Hemmung der Methioninsynthase → Störung von Folsäurestoffwechsel und DNA-Synthese.\nFolgen: megaloblastäre Knochenmarkveränderungen, degenerative Rückenmarkschäden.\nRisiko: Gastrektomie, Ileumresektion, chronischer Alkoholkonsum, streng vegetarische Ernährung.',
  },
  {
    id: 'praekonditionierung',
    front: 'Anästhetikainduzierte Präkonditionierung?',
    back: 'Volatile Anästhetika erhöhen die Ischämietoleranz von Myokard und Gehirn (G-Proteine, Proteinkinase C, Radikale, NO, mitochondriale K(ATP)-Kanäle).\nFrühes Fenster etwa 30 min, zweites Fenster bis Tage.\nAbgeschwächt durch Hyperglykämie, Diabetes, Sulfonylharnstoffe. Lachgas: kein Effekt.',
  },
  {
    id: 'einleitung-sevo',
    front: 'Warum eignet sich Sevofluran zur inhalativen Einleitung, Desfluran nicht?',
    back: 'Sevofluran: milder Geruch, keine Atemwegsreizung, λ 0,69 → Induktion in etwa 40 s bis 2 min.\nDesfluran: trotz λ 0,42 Atemanhalten, Husten, Hypersekretion, Laryngospasmus.\nBei Kleinkindern nach Sevofluran häufig Aufwachagitation.',
  },
  {
    id: 'umwelt',
    front: 'Treibhauspotenzial und Verbrauch: Richtwerte und Konsequenz?',
    back: 'GWP₁₀₀ (Richtwerte): Desfluran ≈ 2500 · Isofluran ≈ 500 · Lachgas ≈ 265 · Sevofluran ≈ 130.\nVerbrauch ∝ Frischgasfluss; 1 ml flüssiges Sevofluran ≈ 183 ml Dampf.\nKonsequenz: Niedrigflussnarkose, Verzicht auf Lachgas, Zurückhaltung bei Desfluran.',
  },
  { id: 'volatile-sectio', front: 'Volatile Anästhetika bei Sectio: welche Grenze und warum?', back: 'Vor der Entwicklung höchstens 0,5–0,75 MAC.\nDarüber dosisabhängige Uterusrelaxation mit mehr Blutverlust und schlechterer Oxytocinwirkung.\nLachgas relaxiert nicht und ergänzt.' },
  { id: 'mac-schwangerschaft', front: 'Wie verändert sich die MAC in der Schwangerschaft?', back: 'Sie sinkt um etwa 30 %.\nVermeintlich niedrige Konzentrationen wirken deshalb bereits ausreichend tief.' },
  { id: 'uterusrelaxation-nutzen', front: 'Wann ist die Uterusrelaxation durch Volatile erwünscht?', back: 'Plazentaretention und Uterusinversion.\nKurzzeitig hohe Konzentration, bis der Eingriff abgeschlossen ist.' },
  { id: 'sevo-vs-des-atemweg', front: 'Sevofluran oder Desfluran bei reagiblen Atemwegen?', back: 'Sevofluran: nicht reizend, bronchodilatatorisch, Mittel der Wahl zur Inhalationseinleitung.\nDesfluran: reizt besonders über 1 MAC und bei rascher Steigerung (Husten, Laryngospasmus, Widerstandsanstieg).' },
  { id: 'volatile-hirndruck', front: 'Welche Grenze gilt für Volatile bei erhöhtem Hirndruck?', back: 'Höchstens 1 MAC. Darüber überwiegt die Vasodilatation über die Kopplung an den gesunkenen Verbrauch, die Autoregulation wird aufgehoben.\nBei schlechter Compliance: TIVA.' },
  { id: 'mh-geraetevorbereitung', front: 'Gerätevorbereitung bei MH-Verdacht?', back: 'Vapor abnehmen, Schläuche und Atemkalk wechseln, nach Herstellerangabe spülen (moderne Geräte bis 90 min).\nAlternativ Aktivkohlefilter in beide Schenkel: unter 5 ppm in 2 min, Frischgasfluss über 10 l/min.' },
  { id: 'praekond-endstrecke', front: 'Endstrecke der anästhetischen Präkonditionierung?', back: 'Mitochondrialer ATP-abhängiger Kaliumkanal und Hemmung der Permeabilitätspore bei der Reperfusion.\nTrigger: Adenosin-A1- und δ-Opioidrezeptoren, geringe Mengen freier Radikale; Mediator: Proteinkinase C.' },
  { id: 'praekond-fenster', front: 'Die zwei Zeitfenster der Präkonditionierung?', back: 'Frühes Fenster: 1–2 Stunden nach dem Reiz.\nSpätes Fenster: ab 12–24 Stunden, Wirkung über 2–3 Tage, beruht auf Proteinneusynthese.' },
  { id: 'praekond-aufhebung', front: 'Was hebt die Präkonditionierung auf?', back: 'Sulfonylharnstoffe (blockieren den K-ATP-Kanal), Hyperglykämie, höheres Lebensalter; Propofol schwächt den Signalweg ab.' },
  { id: 'myriad-ericca', front: 'Was zeigten MYRIAD, ERICCA und RIPHeart?', back: 'MYRIAD: kein Unterschied in der Einjahresletalität zwischen volatiler Anästhesie und Propofol in der Herzchirurgie.\nERICCA und RIPHeart: kein Vorteil der ischämischen Fernpräkonditionierung, überwiegend unter Propofol anästhesiert.' },
  { id: 'lachgas-bilanz', front: 'Lachgas: Vorteile und Gegenargumente?', back: 'Für: rasche An- und Abflutung (λ 0,47), additive MAC-Wirkung, Analgesie über NMDA-Hemmung, keine Uterusrelaxation.\nGegen: Diffusion in luftgefüllte Räume, Vitamin-B12-Oxidation, PONV, Diffusionshypoxie, Klimawirkung über 100 Jahre.' },
]

export default cards
