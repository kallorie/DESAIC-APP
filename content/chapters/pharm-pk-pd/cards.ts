import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'bioverfuegbarkeit',
    front: 'Bioverfügbarkeit: Definition und typische Werte?',
    back: 'Anteil der Dosis, der unverändert den systemischen Kreislauf erreicht.\ni.v. 1,0 · oral 0,2–0,9 (First-Pass) · rektal 0,3–0,7 · sublingual und nasal hoch · transdermal hoch, aber langsam.\nMorphin oral 20–40 %, Midazolam oral etwa 40 %.',
  },
  {
    id: 'first-pass',
    front: 'Wo findet der First-Pass-Effekt statt und wie umgeht man ihn?',
    back: 'In Darmwand (CYP3A4) und Leber vor Erreichen des großen Kreislaufs.\nUmgangen durch sublingual, bukkal, nasal, transdermal, intravenös und teilweise rektal.',
  },
  {
    id: 'bateman',
    front: 'Was bestimmt Gipfel und Fläche nach extravasaler Gabe?',
    back: 'Die Resorptionsgeschwindigkeit bestimmt Zeitpunkt und Höhe des Gipfels.\nDie Fläche hängt von Dosis, Bioverfügbarkeit und Clearance ab, nicht von der Geschwindigkeit.\nDer Gipfel liegt dort, wo Aufnahme- und Eliminationsrate gleich sind.',
  },
  {
    id: 'ionisation',
    front: 'Welche Form passiert Membranen, und was folgt daraus?',
    back: 'Nur die nichtionisierte, lipophile Form.\nBei pH = pKa liegen 50 % ionisiert vor.\nLokalanästhetika (Basen, pKa um 8) wirken im sauren entzündeten Gewebe schlechter.',
  },
  {
    id: 'ion-trapping',
    front: 'Ion trapping: Mechanismus und klinisches Beispiel?',
    back: 'Eine Base diffundiert nichtionisiert in ein saureres Kompartiment, wird dort protoniert und kann nicht zurück.\nBeispiel: Anreicherung von Lokalanästhetika und Opioiden im azidotischen Feten.',
  },
  {
    id: 'proteinbindung',
    front: 'Welche Substanzen binden woran?',
    back: 'Saure Substanzen an Albumin: Thiopental, Diazepam, Warfarin, NSAR.\nBasische an saures α₁-Glykoprotein: Lokalanästhetika, Opioide, Betablocker.\nNur der freie Anteil wirkt; bei Bindung über 90 % wirkt sich eine kleine Abnahme stark aus.',
  },
  {
    id: 'verteilungsvolumen',
    front: 'Verteilungsvolumen: Definition und Bedeutung?',
    back: 'Vd = Dosis / C₀, eine Rechengröße ohne anatomische Entsprechung.\nGroß bei lipophilen, gewebebindenden Substanzen; klein bei hydrophilen.\nEs bestimmt die Aufsättigungsdosis.',
  },
  {
    id: 'gewebegruppen',
    front: 'Gewebegruppen: Masse, Herzzeitvolumen, Rolle?',
    back: 'Gefäßreich 10 % Masse, 75 % HZV → Wirkbeginn\nMuskel 50 % Masse, 19 % HZV → Umverteilung, Wirkende eines Bolus\nFett 20 % Masse, 6 % HZV → Speicher bei langer Zufuhr\nGefäßarm 20 % Masse, unter 1 % HZV',
  },
  {
    id: 'umverteilung',
    front: 'Warum wacht der Patient nach einem Thiopentalbolus auf?',
    back: 'Durch Umverteilung aus dem Gehirn in Muskel und Fett, nicht durch Elimination.\nDie Substanz bleibt Stunden im Körper; nach wiederholter Gabe sind die Speicher gefüllt und die Wirkung hält an.',
  },
  {
    id: 'dreikompartiment',
    front: 'Drei-Kompartiment-Modell: Aufbau und Phasen?',
    back: 'V1 zentral (Blut, gefäßreiche Gewebe), V2 schnell (Muskel), V3 langsam (Fett); Elimination nur aus V1 (k10).\nα-Phase: Verteilung, unter 5 min\nβ-Phase: 20–60 min\nγ-Phase: terminale Elimination, Stunden',
  },
  {
    id: 'clearance-formel',
    front: 'Clearance: Definition und die beiden Dosisregeln?',
    back: 'Cl = Eliminationsrate / Plasmakonzentration.\nAufsättigungsdosis = Zielkonzentration · Verteilungsvolumen\nErhaltungsdosis = Zielkonzentration · Clearance',
  },
  {
    id: 'extraktionsrate',
    front: 'Hohe gegen niedrige hepatische Extraktionsrate?',
    back: 'Hoch (über 0,7): perfusionsabhängig; Propofol, Fentanyl, Lidocain, Morphin, Ketamin. HZV-Abfall senkt die Clearance.\nNiedrig (unter 0,3): enzym- und bindungsabhängig; Diazepam, Phenytoin, Thiopental. Enzyminduktion wirkt stark.',
  },
  {
    id: 'halbwertszeit',
    front: 'Wovon hängt die Halbwertszeit ab?',
    back: 't½ = 0,693 · Vd / Cl\nEine Verlängerung kann eine kleinere Clearance oder ein größeres Verteilungsvolumen bedeuten.\nNach 4 bis 5 Halbwertszeiten sind 94–97 % eliminiert; ebenso lange dauert das Fließgleichgewicht.',
  },
  {
    id: 'kinetik-ordnung',
    front: 'Kinetik erster und nullter Ordnung?',
    back: 'Erster Ordnung: konstanter Anteil je Zeit, Halbwertszeit sinnvoll; der Regelfall.\nNullter Ordnung: konstante Menge je Zeit bei gesättigten Enzymen; Ethanol, Phenytoin in höherer Dosis, Salicylat.',
  },
  {
    id: 'phase-i-ii',
    front: 'Phase I und Phase II der Biotransformation?',
    back: 'Phase I: Oxidation, Reduktion, Hydrolyse, meist Cytochrom P450 (CYP3A4, CYP2D6, CYP2E1).\nPhase II: Konjugation an Glucuronsäure, Sulfat, Glutathion, Acetat → wasserlöslich.\nBeim Neugeborenen ist die Glucuronidierung unreif.',
  },
  {
    id: 'extrahepatisch',
    front: 'Extrahepatische Abbauwege in der Anästhesie?',
    back: 'Unspezifische Plasmaesterasen: Remifentanil, Esmolol\nPseudocholinesterase: Succinylcholin, Mivacurium (atypische Variante!)\nHofmann-Elimination: Atracurium, Cisatracurium, organunabhängig bei 37 °C und physiologischem pH',
  },
  {
    id: 'cyp2d6',
    front: 'Warum ist der CYP2D6-Polymorphismus klinisch wichtig?',
    back: 'Codein und Tramadol sind Prodrugs, die über CYP2D6 zu Morphin bzw. O-Desmethyltramadol werden.\nLangsame Metabolisierer: keine Analgesie.\nUltraschnelle: Überdosierung mit Atemdepression, besonders bei Kindern und Stillenden.',
  },
  {
    id: 'aktive-metabolite',
    front: 'Welche aktiven Metabolite kumulieren bei Niereninsuffizienz?',
    back: 'Morphin-6-Glucuronid (stärker analgetisch und atemdepressiv als Morphin)\nNorpethidin (krampffördernd)\nDesmethyldiazepam\nSugammadex selbst wird renal eliminiert.',
  },
  {
    id: 'csht-definition',
    front: 'Kontextsensitive Halbwertszeit: Definition?',
    back: 'Zeit bis zum Abfall der Plasmakonzentration um 50 % nach Ende einer Infusion, die eine konstante Konzentration gehalten hat.\nDer Kontext ist die Infusionsdauer.\nSie beschreibt die klinische Erholung, nicht die terminale Halbwertszeit.',
  },
  {
    id: 'csht-werte',
    front: 'Kontextsensitive Halbwertszeiten nach 4 Stunden?',
    back: 'Remifentanil 3–4 min · Sufentanil 30 min · Propofol 25 min · Alfentanil 55 min · Fentanyl 70 min · Midazolam 60 min\nNach 8 h steigt Fentanyl auf etwa 180 min, Remifentanil bleibt bei 3–4 min.',
  },
  {
    id: 'effektkompartiment',
    front: 'Effektkompartiment und ke0?',
    back: 'Rechnerisches Kompartiment ohne eigenes Volumen, das die Verzögerung zwischen Plasmaspiegel und Wirkung abbildet.\nt½ke0 = ln2 / ke0.\nDer Wirkgipfel liegt dort, wo Plasma- und Effektkonzentration sich kreuzen.',
  },
  {
    id: 'ke0-werte',
    front: 'Zeit bis zum Wirkgipfel nach Bolus?',
    back: 'Remifentanil und Alfentanil 1,5 min · Propofol 2–3 min · Fentanyl 4–5 min · Sufentanil 5 min · Morphin 20–30 min\nRegel: warten, bevor nachgegeben wird.',
  },
  {
    id: 'hysterese',
    front: 'Was ist die Hystereseschleife?',
    back: 'Wirkung gegen Plasmakonzentration aufgetragen ergibt beim An- und Abfluten unterschiedliche Werte.\nSie verschwindet, wenn gegen die Effektkompartimentkonzentration aufgetragen wird.\nSo wird ke0 bestimmt: als Anpassungsparameter eines Modells, nicht als Messwert.',
  },
  {
    id: 'potenz-wirksamkeit',
    front: 'Potenz, Wirksamkeit, Affinität, intrinsische Aktivität?',
    back: 'Potenz: nötige Konzentration (EC50, ED50, MAC)\nWirksamkeit: erreichbare Maximalwirkung (Emax)\nAffinität: Festigkeit der Bindung (Kd)\nIntrinsische Aktivität: Aktivierungsgrad des besetzten Rezeptors, 0 bis 1',
  },
  {
    id: 'antagonisten',
    front: 'Kompetitiver gegen nichtkompetitiven Antagonismus?',
    back: 'Kompetitiv: Rechtsverschiebung der Kurve, Maximum unverändert, durch mehr Agonist überwindbar (Naloxon, nichtdepolarisierende Relaxanzien).\nNichtkompetitiv oder irreversibel: Maximum gesenkt, nicht überwindbar.',
  },
  {
    id: 'partieller-agonist',
    front: 'Partieller Agonist am Beispiel Buprenorphin?',
    back: 'Submaximale Wirkung auch in hoher Dosis (Ceiling für die Atemdepression).\nHohe Affinität: verdrängt volle Agonisten, kann Entzug auslösen und eine Morphintherapie unwirksam machen.\nAntagonisierung mit Naloxon nur in sehr hoher Dosis.',
  },
  {
    id: 'isobologramm',
    front: 'Was zeigt ein Isobologramm?',
    back: 'Alle Kombinationen zweier Substanzen mit demselben Effekt.\nGerade zwischen den EC50-Werten: Additivität\nKurve darunter: Synergie (Opioid plus Hypnotikum)\nKurve darüber: Antagonismus',
  },
  {
    id: 'hill',
    front: 'Hill-Gleichung und Bedeutung des Koeffizienten?',
    back: 'E = Emax · C^γ / (C^γ + EC50^γ)\nγ beschreibt die Steilheit; bei Anästhetika 1,5 bis 5.\nSteile Kurve heißt: kleiner Abstand zwischen keiner und voller Wirkung, also titrieren.',
  },
  {
    id: 'michaelis-menten',
    front: 'Was gilt bei sättigbarer Elimination oberhalb von km?',
    back: 'Rate ≈ vmax, also konstante Menge je Zeit (nullter Ordnung).\nScheinbare Clearance = vmax/(km + C), fällt mit steigender Konzentration.\nHalbwertszeit wächst mit dem Spiegel, ist keine Substanzeigenschaft mehr.\nC_ss = km · R/(vmax − R): bei R gleich vmax kein Fließgleichgewicht.',
  },
  {
    id: 'nullter-ordnung-substanzen',
    front: 'Welche Substanzen zeigen in klinischer Dosierung eine Kinetik nullter Ordnung?',
    back: 'Ethanol (etwa 0,1 bis 0,2 Promille je Stunde)\nPhenytoin (Sättigung mitten im therapeutischen Bereich)\nAcetylsalicylsäure in hoher Dosis\nThiopental nach längerer Zufuhr',
  },
  {
    id: 'gewichtsmasse',
    front: 'Die vier Gewichtsmaße für die Dosierung?',
    back: 'TBW: gemessenes Gewicht\nIBW (Devine): 50 bzw. 45,5 kg + 0,9 · (Höhe in cm − 152,4)\nLBW (Janmahasatian): Gewicht minus Fettmasse, über den BMI berechnet\nABW: Idealgewicht + 40 % des Übergewichts',
  },
  {
    id: 'dosierung-adipositas',
    front: 'Welches Gewicht für welche Substanz bei Adipositas?',
    back: 'Tatsächliches Gewicht: Succinylcholin, Propofol zur Erhaltung\nFettfreie Masse: Propofol zur Einleitung, Remifentanil, Fentanyl\nIdealgewicht: Rocuronium, Vecuronium, Paracetamol, Atemzugvolumen\nMerksatz: aufsättigen nach Verteilungsvolumen, erhalten nach Clearance.',
  },
  { id: 'codein-prodrug', front: 'Warum ist Codein ein Prodrug, und was folgt daraus?', back: 'Erst CYP2D6 bildet Morphin, etwa 10 % der Dosis.\nLangsame Metabolisierer (≈ 7 %): keine Analgesie.\nUltraschnelle (≈ 5 %): Atemdepression.\nDeshalb bei Kindern und Stillenden nicht zugelassen; dasselbe gilt für Tramadol.' },
  { id: 'opioide-ohne-aktivierung', front: 'Welche Opioide sind vom CYP2D6-Polymorphismus unabhängig?', back: 'Morphin, Hydromorphon und weitgehend Oxycodon, weil sie selbst wirksam sind.\nSie sind die Alternative, wenn Codein oder Tramadol nicht wirken.' },
  { id: 'bche-vorgehen', front: 'Verlängerte Blockade nach Succinylcholin: Vorgehen?', back: 'Narkose und Beatmung fortführen, Relaxometrie, keine Antagonisierung.\nDanach Aufklärung, Ausweis, Dibucainzahl, Familienuntersuchung.' },
  { id: 'dibucainzahl-werte', front: 'Was misst die Dibucainzahl, und welche Werte gelten?', back: 'Die Hemmbarkeit des Enzyms durch Dibucain, nicht seine Menge.\nNormal etwa 80 · heterozygot 50–60 · homozygot atypisch etwa 20.' },
  { id: 'mh-genetik', front: 'Genetik der malignen Hyperthermie?', back: 'Varianten von RYR1, seltener CACNA1S; autosomal dominant.\nFolge: triggerfreie Narkose und Beratung der Angehörigen.' },
  { id: 'induktion-hemmung', front: 'Enzyminduktion und Enzymhemmung: Zeitachse und Richtung?', back: 'Induktion (Rifampicin, Carbamazepin, Phenytoin, Johanniskraut): Tage bis Wochen, Wirkung sinkt, wirkt nach Absetzen nach.\nHemmung (Makrolide, Azole, Amiodaron, Grapefruitsaft): Stunden, Spiegel steigen.' },
  { id: 'proteinbindung-verdraengung', front: 'Warum ist die Verdrängung aus der Proteinbindung meist unbedeutend?', back: 'Mit dem freien Anteil steigt auch die Elimination, ein neues Gleichgewicht stellt sich rasch ein.\nRelevant nur bei hoher Bindung, kleinem Verteilungsvolumen und schmaler therapeutischer Breite.' },
  { id: 'additiv-ueberadditiv', front: 'Additiv oder überadditiv: zwei Beispiele?', back: 'Additiv: volatiles Anästhetikum und Lachgas, MAC-Anteile addieren sich.\nÜberadditiv: Propofol und Remifentanil; im Isobologramm unter der Verbindungsgeraden.\nFolge: beide Dosen senken.' },
  { id: 'serotonerge-interaktion', front: 'Welche Substanzen werden unter SSRI oder MAO-Hemmern gemieden?', back: 'Pethidin, Tramadol, Methylenblau.\nSerotoninsyndrom: Fieber, Agitation, Hyperreflexie, Klonus, Rigor; Verwechslung mit maligner Hyperthermie oder Entzug möglich.' },
  { id: 'mao-sympathomimetika', front: 'Welches Sympathomimetikum unter MAO-Hemmern?', back: 'Ein direktes, etwa Phenylephrin oder Noradrenalin, in reduzierter Dosis titriert.\nIndirekte wie Ephedrin setzen gespeichertes Noradrenalin frei: hypertensive Krise.' },
  { id: 'johanniskraut', front: 'Warum ist Johanniskraut perioperativ relevant?', back: 'Kräftiger Enzyminduktor: senkt die Wirkung von Ciclosporin, Antikoagulanzien, oralen Kontrazeptiva.\nZwei Wochen vor dem Eingriff absetzen.' },
]

export default cards
