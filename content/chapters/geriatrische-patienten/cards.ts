import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'reserve', front: 'Kernproblem der Altersphysiologie?', back: 'Verlust an Organreserve: Ruhewerte lange normal, Anpassung an Belastung (Operation, Blutverlust, Narkose) vermindert.' },
  { id: 'herz-alter', front: 'Herz-Kreislauf im Alter: vier Veränderungen?', back: 'Steife Arterien (Nachlast ↑, systolische Hypertonie)\nDiastolische Funktionsstörung, Vorhofanteil an der Füllung bis 40 %\nβ-Antwort ↓, max. HF ≈ 220 − Alter\nBaroreflex träge, Sympathikotonus in Ruhe ↑' },
  { id: 'cc-frc', front: 'Closing Capacity > FRC: ab welchem Alter?', back: 'Im Liegen ab etwa 44 Jahren, im Sitzen ab etwa 65 Jahren.' },
  { id: 'pao2-alter', front: 'PaO₂ in Raumluft in Abhängigkeit vom Alter?', back: 'PaO₂ ≈ 109 − 0,43 · Alter (mmHg, nach Sorbini); mit 80 Jahren etwa 75 mmHg. PaCO₂ unverändert.' },
  { id: 'gfr-alter', front: 'GFR im Alter und Fallstrick?', back: 'Etwa −1 ml/min pro Jahr ab 40 Jahren. Kreatinin bleibt wegen geringerer Muskelmasse oft normal, eGFR verwenden.' },
  { id: 'mapleson', front: 'MAC und Alter: Faustregel und Formel?', back: '−6 % je Jahrzehnt nach 40 Jahren.\nMAC = MAC₄₀ · 10^(−0,00269 · (Alter − 40))\n80 Jahre: etwa 78 % von MAC₄₀ (Sevofluran ≈ 1,4 Vol.-%).' },
  { id: 'dosis-alter', front: 'Dosisanpassung im Alter: Propofol, Opioide, Remifentanil?', back: 'Propofol-Einleitung −30 bis −50 %, langsam titriert.\nFentanyl/Sufentanil etwa halbieren.\nRemifentanil Bolus und Rate etwa halbieren.' },
  { id: 'anschlag', front: 'Warum setzen Einleitungsmedikamente im Alter später ein?', back: 'Längere Kreislaufzeit bei vermindertem HZV, nicht geringere Empfindlichkeit. Nachdosieren führt zur Überdosierung.' },
  { id: 'frailty-def', front: 'Frailty: Definition und Bedeutung?', back: 'Verminderte physiologische Reserve über mehrere Organsysteme; stärkster Einzelprädiktor für postoperative Komplikationen, Letalität und Pflegebedürftigkeit.' },
  { id: 'fried', front: 'Fried-Kriterien des Frailty-Phänotyps?', back: 'Ungewollter Gewichtsverlust, Erschöpfung, Schwäche (Handkraft), langsame Ganggeschwindigkeit, geringe Aktivität.\nFrail ab 3 Kriterien, pre-frail bei 1–2.' },
  { id: 'cfs', front: 'Clinical Frailty Scale: Skala und Grenzwert?', back: 'Stufen 1 (sehr fit) bis 9 (terminal erkrankt). Gebrechlich ab Stufe 5. Bezug: Zustand etwa 2 Wochen vor dem akuten Ereignis.' },
  { id: 'hypotonie-alter', front: 'Blutdruckziele beim alten Patienten?', back: 'MAP ≥ 65 mmHg als Untergrenze, bei Risikopatienten nicht unter Ausgangswert −20 %. MAP < 55 mmHg auch kurz mit Nieren-, Myokard- und Hirnschaden assoziiert.' },
  { id: 'pnd', front: 'Perioperative neurokognitive Störungen: Einteilung nach Zeit?', back: 'Präoperativ bestehend\nPostoperatives Delir: bis 1 Woche bzw. Entlassung\nVerzögerte neurokognitive Erholung: bis 30 Tage\nPostoperative neurokognitive Störung: bis 12 Monate' },
  { id: 'delir-schwelle', front: 'Schwellenmodell des Delirs?', back: 'Prädisponierende Faktoren (Vulnerabilität) und auslösende Noxen wirken zusammen: Je vulnerabler, desto geringer die nötige Noxe.' },
  { id: 'delir-praevention', front: 'Delirprävention perioperativ: wichtigste Maßnahmen?', back: 'Screening vor und nach OP (4AT, CAM, Nu-DESC)\nkeine Benzodiazepine, keine zentral anticholinergen Substanzen\nEEG-gesteuerte Narkose, Burst Suppression vermeiden\nAnalgesie, Hilfsmittel, Schlaf, frühe Mobilisation, Angehörige' },
  { id: 'hypoaktiv', front: 'Welche Delirform ist häufiger und gefährlicher?', back: 'Das hypoaktive Delir: häufiger, oft als Müdigkeit verkannt, schlechtere Prognose.' },
  { id: 'anticholinerg', front: 'Zentral anticholinerg wirkende Substanzen in der Anästhesie?', back: 'Atropin, Scopolamin, Promethazin, Dimenhydrinat, trizyklische Antidepressiva, Blasenspasmolytika.\nAlternative: Glycopyrronium (quartär, nicht ZNS-gängig).' },
  { id: 'priscus', front: 'Was ist die PRISCUS-2.0-Liste?', back: 'Deutsche Liste potenziell inadäquater Medikation für ältere Menschen mit Alternativen (Pendant: Beers-Kriterien).' },
  { id: 'huefte', front: 'Proximale Femurfraktur: zwei Kernpunkte der Versorgung?', back: 'Operation innerhalb von 24 h nach Aufnahme.\nFrühe Regionalanalgesie (Fascia-iliaca- oder Femoralisblock) bereits in der Notaufnahme.' },
  { id: 'fascia-iliaca', front: 'Fascia-iliaca-Kompartmentblock: erreichte Nerven?', back: 'N. femoralis und N. cutaneus femoris lateralis zuverlässig, N. obturatorius inkonstant. Großes Volumen (30–40 ml) unter die Fascia iliaca.' },
  {
    id: 'ger-demenz-haeufigkeit',
    front: 'Wie häufig ist Demenz beim chirurgischen Patienten?',
    back: 'Etwa jeder zehnte über 65 Jahre, jeder dritte über 85 Jahre; ein erheblicher Teil ist nicht diagnostiziert.\nDemenz ist der stärkste Risikofaktor für ein postoperatives Delir und verschlechtert dessen Prognose.',
  },
  {
    id: 'ger-vier-teilfaehigkeiten',
    front: 'Die vier Teilfähigkeiten der Einwilligungsfähigkeit?',
    back: 'Verstehen · Verarbeiten · Bewerten · Äußern.\nGeprüft wird entscheidungsbezogen: für diese Entscheidung zu diesem Zeitpunkt.\nEine Demenzdiagnose, hohes Alter oder eine Betreuung heben sie nicht auf.',
  },
  {
    id: 'ger-vertreter',
    front: 'Wer entscheidet, wenn die Einwilligungsfähigkeit fehlt?',
    back: 'Bevollmächtigter, Betreuer oder seit 2023 für sechs Monate der Ehegatte (Notvertretungsrecht).\nMaßstab ist der erklärte oder mutmaßliche Wille des Patienten.\nAngehörige ohne Vollmacht berichten über diesen Willen, sie entscheiden nicht.',
  },
  {
    id: 'ger-mini-cog',
    front: 'Wozu dient der Mini-Cog vor der Operation?',
    back: 'Drei Merkwörter plus Uhrentest, etwa drei Minuten.\nLiefert den kognitiven Ausgangsbefund, ohne den sich ein postoperatives Delir nicht sicher erkennen lässt.\nErgänzt durch die Fremdanamnese zu Kochen, Medikamenten und Finanzen.',
  },
  {
    id: 'ger-demenz-narkose',
    front: 'Narkoseführung bei Demenz?',
    back: 'Bezugspersonen lange dabei, Brille und Hörgerät bis in den Einleitungsraum.\nKeine Benzodiazepinprämedikation, Dosis titrieren, EEG-Monitoring, Regionalverfahren zum Opioidsparen.\nFrüh zurück in die gewohnte Umgebung.',
  },
  {
    id: 'ger-cholinesterasehemmer',
    front: 'Cholinesterasehemmer perioperativ?',
    back: 'Donepezil, Rivastigmin, Galantamin werden fortgeführt.\nSuccinylcholin wirkt länger (Hemmung der Plasmacholinesterase), nichtdepolarisierende Relaxanzien schwächer.\nBeherrschbar mit quantitativer Relaxometrie.',
  },
  {
    id: 'ger-schmerz-demenz',
    front: 'Schmerzerfassung bei Demenz?',
    back: 'Der Schmerz ist unverändert, wird aber oft nicht in Worten geäußert.\nFremdbeurteilung über Atmung, Lautäußerungen, Gesichtsausdruck, Körpersprache und Trostbedürftigkeit.\nUnerkannter Schmerz ist eine häufige Ursache vermeintlicher Agitation – und wird dann fälschlich sediert.',
  },
  {
    id: 'ger-sarkopenie-definition',
    front: 'Sarkopenie nach EWGSOP2?',
    back: 'Beginnt mit der Kraft: Handkraft unter 27 kg (Männer) bzw. 16 kg (Frauen), bestätigt durch verminderte Muskelmasse.\nSchwere Form ab Ganggeschwindigkeit unter 0,8 m/s.\nMuskelmasse nimmt etwa 1 % pro Jahr ab, die Kraft schneller.',
  },
  {
    id: 'ger-tug',
    front: 'Timed-up-and-go-Test?',
    back: 'Vom Stuhl aufstehen, drei Meter gehen, umdrehen, zurück, hinsetzen.\nÜber 12 s auffällig, über 20 s deutlich eingeschränkt.\nZusammen mit der Handkraft zwei Minuten Aufwand und aussagekräftiger als das kalendarische Alter.',
  },
  {
    id: 'ger-frids',
    front: 'Sturzbegünstigende Medikamente (FRIDs)?',
    back: 'Benzodiazepine und Z-Substanzen (Risiko zwei- bis dreifach) · Antipsychotika · Antidepressiva · Opioide · Antihypertensiva · Diuretika.\nJede perioperativ neu angesetzte Substanz dieser Gruppen braucht eine Begründung und ein Absetzdatum.',
  },
  {
    id: 'ger-sturz-station',
    front: 'Welche Sturzursachen kommen im Krankenhaus hinzu?',
    back: 'Fremde Umgebung, Infusionsständer und Katheter, nächtliche Toilettengänge, Delir, Nachwirkung der Anästhesie.\nBesonders: Quadrizepsschwäche nach Femoralis- oder Fascia-iliaca-Block – der Patient ist schmerzfrei, das Bein trägt nicht.',
  },
  {
    id: 'ger-praehabilitation',
    front: 'Die vier Bausteine der Prähabilitation?',
    back: 'Training (Ausdauer und Kraft, 2–3 Einheiten/Woche über 4–6 Wochen) · Ernährung (1,2–1,5 g Eiweiß/kg/Tag) · Anämiebehandlung (Eisen möglichst i. v.) · psychische und kognitive Vorbereitung.\nBelegt: bessere Lungenfunktion und Gehstrecke, etwa ein Tag kürzere Verweildauer. Nicht belegt: Letalität.',
  },
]

export default cards
