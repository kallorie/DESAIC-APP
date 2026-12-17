import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'airway-haeufigkeit',
    front: 'Wie häufig sind schwierige Maskenbeatmung, schwierige Laryngoskopie und CICO?',
    back: 'Schwierige Maskenbeatmung etwa 6 %.\nSchwierige Laryngoskopie (Grad III/IV) 1 bis 2 %.\nUnmögliche Maskenbeatmung 0,04 bis 0,15 %.\nCannot intubate, cannot oxygenate etwa 1 : 13 000 bis 1 : 25 000.',
  },
  {
    id: 'airway-nap4',
    front: 'Was sind die Kernzahlen und Kernbotschaften von NAP4?',
    back: 'Schwere Atemwegskomplikation etwa 46 je Million Narkosen (1 : 22 000), Tod 5,6 je Million.\nWiederkehrende Ursachen: fehlende Einschätzung, kein Rückfallplan, zu viele Versuche am selben Gerät, fehlende Kapnografie.\nAdipositas verdoppelt bis vervierfacht das Risiko.',
  },
  {
    id: 'airway-tests',
    front: 'Wie gut sagen die Bedside-Tests den schwierigen Atemweg vorher?',
    back: 'Mallampati III/IV: Sensitivität 0,51, Spezifität 0,87.\nUpper-Lip-Bite-Test: 0,67 und 0,92.\nThyromentaler Abstand: 0,24.\nMundöffnung: 0,22.\nKein Test taugt als Sieb; die Kombination mit der Anamnese entscheidet.',
  },
  {
    id: 'airway-ppv',
    front: 'Warum ist ein positiver Mallampati-Befund meist ein Fehlalarm?',
    back: 'Bei 6 % Prävalenz und Spezifität 0,87 entstehen aus den 940 unauffälligen Atemwegen etwa 122 Fehlalarme.\nDem stehen nur rund 31 erkannte Fälle gegenüber.\nPositiver Vorhersagewert daher nur etwa 20 %.',
  },
  {
    id: 'airway-praeox-ziel',
    front: 'Wie wird korrekt präoxygeniert und woran erkennt man das Ende?',
    back: '100 % Sauerstoff über dichte Maske, mindestens 10 l/min.\nDrei bis vier Minuten Ruheatmung oder acht tiefe Atemzüge in einer Minute, geriatrisch eher fünf Minuten.\nZiel ist ein endexspiratorischer Sauerstoff von mindestens 0,9, nicht eine Uhrzeit.\nOberkörper mindestens 30° hoch.',
  },
  {
    id: 'airway-speicher',
    front: 'Wie groß ist der Sauerstoffspeicher der Lunge und wie lange hält er?',
    back: 'FRC 2,4 l: unter Raumluft etwa 500 ml, nach Denitrogenierung etwa 2200 ml Sauerstoff.\nVerbrauch etwa 250 ml/min.\nGesunder Erwachsener: mehrere Minuten bis zum Abfall unter 90 %.\nAdipositas, Schwangerschaft, kritische Krankheit: unter drei Minuten.',
  },
  {
    id: 'airway-apnoeisch',
    front: 'Was leistet die apnoeische Oxygenierung?',
    back: 'Aufnahme von etwa 250 ml/min Sauerstoff gegen nur 20 ml/min abgegebenes Kohlendioxid saugt Gas nach.\nNasenbrille mit 10 bis 15 l/min genügt, High-Flow verlängert stärker.\nTHRIVE: mediane Apnoe 14 min ohne Abfall unter 90 %.\nKohlendioxid steigt weiter, etwa 0,15 statt 0,4 kPa/min.',
  },
  {
    id: 'airway-maske',
    front: 'Wie wird eine schwierige Maskenbeatmung optimiert?',
    back: 'Zwei-Hände-Technik mit Esmarch-Handgriff, zweiter Helfer am Beutel.\nGuedel- oder Wendl-Tubus einlegen.\nNarkose vertiefen und vollständig relaxieren.\nKopf und Kiefer neu lagern, Absaugung bereit.',
  },
  {
    id: 'airway-sga-generation',
    front: 'Worin unterscheiden sich supraglottische Atemwege der zweiten von der ersten Generation?',
    back: 'Drainagekanal zur Speiseröhre und Platz für eine Magensonde.\nDichtungsdruck etwa 30 statt 20 cmH₂O.\nGerät für Plan B; erweiterte Indikationen möglich.\nKein sicherer Aspirationsschutz.',
  },
  {
    id: 'airway-cuffdruck',
    front: 'Welcher Cuffdruck gilt für supraglottische Atemwege?',
    back: 'Messen, nicht schätzen.\nHöchstens 60 cmH₂O.\nDarüber Halsschmerzen, Heiserkeit und Nervenschäden ohne Gewinn an Dichtigkeit.\nLachgas erhöht den Druck im Verlauf.',
  },
  {
    id: 'airway-cormack',
    front: 'Wie lautet die Einteilung nach Cormack und Lehane?',
    back: 'I: Stimmritze vollständig sichtbar.\nIIa: hintere Anteile der Stimmritze.\nIIb: nur Aryknorpel.\nIII: nur Epiglottis.\nIV: weder Epiglottis noch Stimmritze.',
  },
  {
    id: 'airway-vl-evidenz',
    front: 'Was zeigt die Cochrane-Übersicht 2022 zur Videolaryngoskopie?',
    back: '222 Studien, 26 149 Patienten.\nMisslungene Intubation: Risikoverhältnis 0,41 (Macintosh-Form), 0,51 (stark gekrümmt), 0,43 (Führungskanal).\nWeniger Hypoxämien und weniger ösophageale Fehlintubationen.\nZur Intubationsdauer keine Aussage möglich.',
  },
  {
    id: 'airway-lagekontrolle',
    front: 'Wie wird die Tubuslage bestätigt?',
    back: 'Doppelt: anhaltendes Kapnogramm über mehrere Atemzüge und Sicht des Tubus zwischen den Stimmlippen.\nKapnografie ist der empfindlichste und spezifischste Hinweis auf eine ösophageale Fehllage.\nThoraxexkursion, Beschlag und Auskultation allein genügen nicht.',
  },
  {
    id: 'airway-rsi-ablauf',
    front: 'Wie läuft eine Rapid Sequence Induction nach heutigen Leitlinien ab?',
    back: 'Oberkörper mindestens 30° hoch, Absaugung eingeschaltet in Reichweite.\nPräoxygenierung bis ETO₂ 0,9, apnoeische Oxygenierung belassen.\nHypnotikum und Relaxans unmittelbar hintereinander, ohne Wartezeit.\nZwischenbeatmung mit niedrigem Druck erlaubt.\nVideolaryngoskop als erstes Gerät.',
  },
  {
    id: 'airway-relaxans',
    front: 'Succinylcholin oder Rocuronium zur Blitzeinleitung?',
    back: 'Succinylcholin 1,5 mg/kg: Anschlag etwa 50 s, Erholung nach etwa 9 min, aber Hyperkaliämie, Myalgie, maligne Hyperthermie.\nRocuronium 1,2 mg/kg: Anschlag etwa 60 s, Wirkdauer rund eine Stunde, mit Sugammadex 16 mg/kg aufhebbar.\nIntubationsbedingungen vergleichbar.',
  },
  {
    id: 'airway-krikoid',
    front: 'Wie wird der Krikoiddruck heute bewertet?',
    back: 'Evidenz zu Nutzen und Sicherheit schwach.\nDAS 2025: pragmatische Option bei besonders hohem Aspirationsrisiko.\nDGAI 2023: keine Rolle mehr, stattdessen 30 ml Natriumcitrat 0,3 % zehn Minuten vorher.\nLösen bei schlechter Sicht, schwieriger Intubation, Platzierung einer Larynxmaske oder Erbrechen.',
  },
  {
    id: 'airway-plaene',
    front: 'Wie lautet der Algorithmus Plan A bis D mit seinen Obergrenzen?',
    back: 'Plan A Intubation: 3 Versuche plus 1 der erfahreneren Person.\nPlan B supraglottischer Atemweg: höchstens 3 Versuche.\nPlan C ein optimierter Versuch der Maskenbeatmung.\nPlan D Notfallzugang am Hals, ohne weiteren Aufschub.',
  },
  {
    id: 'airway-efona',
    front: 'Wie wird der Notfallzugang am Hals durchgeführt?',
    back: 'Relaxans voll nachgeben, Hals überstrecken, Sauerstoff am oberen Atemweg belassen.\nSkalpell Nr. 10, Bougie, geblockter Tubus 6,0 mm.\nSenkrechter Hautschnitt in der Mittellinie, quer durch das Ligamentum cricothyroideum.\nBougie 10 bis 15 cm vorschieben, Tubus darüber, Kapnografie.',
  },
  {
    id: 'airway-faktoren',
    front: 'Welche menschlichen Faktoren nennt DAS 2025 ausdrücklich?',
    back: 'Hilfe rufen sobald Schwierigkeit auftritt, nicht nach Dienstalter; die rufende Person ist nicht die Atemwegsassistenz.\nUhr ab Relaxierung mitlaufen lassen.\nJeden Planwechsel laut aussprechen.\nNotfallset parallel zu Plan A bis C öffnen.\nTraining ist die schwächste Sicherheitsmaßnahme.',
  },
  {
    id: 'airway-physiologisch',
    front: 'Was bedeutet „physiologisch schwieriger Atemweg“?',
    back: 'Anatomisch unauffälliger Atemweg bei einem Patienten, der die Einleitung kreislaufseitig kaum verträgt: Schock, Hypoxämie, Azidose, Rechtsherzversagen.\nKreislauf vorher stabilisieren, Propofol zurückhaltend, Ketamin, Etomidat oder Remimazolam erwägen.\nEigene Person für den Kreislauf einteilen.\nErster Versuch muss gelingen.',
  },
  {
    id: 'airway-ati-stop',
    front: 'Aus welchen Bestandteilen besteht die Wachintubation?',
    back: 'Sauerstoff durchgehend, bevorzugt High-Flow nasal.\nTopikalisierung bis höchstens 9 mg/kg Lidocain auf Magermasse-Gewicht, geprüft vor dem Instrumentieren.\nSedierung optional, Remifentanil oder Dexmedetomidin, nicht Propofol allein.\nGeplante Durchführung, 3 + 1 Versuche, doppelte Lagekontrolle vor der Einleitung.',
  },
  {
    id: 'airway-ati-zahlen',
    front: 'Welche Erfolgs- und Komplikationsraten hat die Wachintubation?',
    back: 'Erfolg etwa 98 % für flexibles Bronchoskop und Videolaryngoskop.\nFehlschlag 1 bis 2 %.\nEntsättigung unter 90 % in 12 bis 16 % mit herkömmlicher Sauerstoffgabe, unter 2 % mit High-Flow.\nEinzige absolute Gegenanzeige: Ablehnung durch den Patienten.',
  },
  {
    id: 'airway-extubation-risiko',
    front: 'Wann gilt eine Extubation als gefährdet („at risk“)?',
    back: 'Vorbestehend schwieriger Atemweg.\nVerschlechterung im Verlauf: Ödem, Hämatom, Blutung.\nEingeschränkter Zugang zum Atemweg.\nGrenzwertiger Gasaustausch, Restblockade, erhöhtes Aspirationsrisiko.\nEin einziger Punkt genügt.',
  },
  {
    id: 'airway-extubation-massnahmen',
    front: 'Welche Maßnahmen gehören zur gefährdeten Extubation?',
    back: 'Verschieben, bis die Bedingungen stimmen.\nLeckagetest: Leck über etwa 110 ml spricht gegen Stridor, fehlendes Leck schließt Erfolg nicht aus.\nExtubation über einen Umintubationskatheter.\nRemifentanil-Technik oder Wechsel auf die Larynxmaske.\nOrt und Team bewusst wählen.',
  },
  {
    id: 'airway-tof',
    front: 'Welche neuromuskuläre Bedingung muss vor der Extubation erfüllt sein?',
    back: 'Quotient der Vierfachreizung über 0,9, quantitativ gemessen.\nEine Restblockade schwächt Schluckakt und Atemwegsschutz, bevor sie klinisch auffällt.\nSchätzung am Händedruck genügt nicht.',
  },
  {
    id: 'airway-dokumentation',
    front: 'Was gehört nach einem schwierigen Atemweg dokumentiert?',
    back: 'Verlauf, verwendete Geräte, Grund des Scheiterns, was funktioniert hat.\nPlan für Extubation und für die nächste Narkose.\nAnästhesieausweis für den Patienten, Aufklärung über den Befund.',
  },
  { id: 'an-larynx-nerven', front: 'Sensible Innervation von Zungengrund bis Trachea?', back: 'N. glossopharyngeus: hinteres Zungendrittel, Vallecula, Epiglottis-Vorderseite\nR. internus N. laryngeus superior: bis zu den Stimmlippen\nN. laryngeus recurrens: unterhalb der Stimmlippen' },
  { id: 'an-larynx-motorik', front: 'Motorik des Larynx?', back: 'R. externus N. laryngeus superior: M. cricothyroideus (Spanner)\nN. laryngeus recurrens: alle übrigen inneren Muskeln, einziger Öffner M. cricoarytaenoideus posterior' },
  { id: 'an-recurrens-verlauf', front: 'Verlauf des N. laryngeus recurrens?', back: 'Links um den Aortenbogen, rechts um die A. subclavia, dann in der Rinne zwischen Trachea und Ösophagus aufwärts.' },
  { id: 'an-recurrens-parese', front: 'Folgen einer Recurrensparese?', back: 'Einseitig: Heiserkeit.\nBeidseitig: Paramedianstellung, inspiratorischer Stridor, mögliche Verlegung.' },
  { id: 'an-krikoid', front: 'Besonderheit des Ringknorpels?', back: 'Einziger geschlossener Knorpelring der Atemwege, Höhe C6; Angriffspunkt des Krikoiddrucks.' },
  { id: 'an-konio', front: 'Wo liegt der Zugang zur Notfallkoniotomie?', back: 'Lig. cricothyroideum zwischen Schild- und Ringknorpel, etwa 1 cm hoch und 2–3 cm breit.' },
  { id: 'aw-tubus-widerstand', front: 'Wovon hängt der Widerstand des Tubus ab?', back: 'Hagen-Poiseuille: Radius in vierter Potenz (laminar), fünfter (turbulent).\n6,0 mm gegenüber 8,0 mm etwa dreifacher Widerstand.\nRelevant bei Spontanatmung und Bronchoskopie.' },
  { id: 'aw-tubusgroesse', front: 'Übliche Tubusgrößen?', back: 'Erwachsene: Frauen 7,0–7,5 mm, Männer 7,5–8,0 mm.\nKind geblockt: Alter/4 + 3,5 mm.\nEinführtiefe etwa dreifacher Innendurchmesser, Erwachsene 21 cm (Frau) und 23 cm (Mann).' },
  { id: 'aw-cuffdruck-ziel', front: 'Zielbereich des Cuffdrucks und Begründung?', back: '20–30 cmH₂O.\nDarüber Schleimhautischämie (Kapillardruck etwa 30 cmH₂O), darunter Sekretaspiration.\nMessung mit Manometer, nicht durch Tasten.' },
  { id: 'aw-cuff-lachgas', front: 'Cuffdruck unter Lachgas?', back: 'Lachgas diffundiert in den Cuff; nach einer Stunde das Zwei- bis Dreifache.\nRegelmäßig messen und korrigieren.' },
  { id: 'aw-cuff-folgen', front: 'Folgen eines zu hohen Cuffdrucks?', back: 'Halsschmerzen, Heiserkeit, Ulzerationen, Knorpelschaden, auf Dauer Trachealstenose.' },
  { id: 'aw-lagekontrolle', front: 'Sichere Lagekontrolle des Tubus?', back: 'Anhaltende Kapnographie über mehrere Atemzüge.\nAuskultation und Thoraxexkursion schließen eine ösophageale Lage nicht aus.' },
  { id: 'aw-einseitig', front: 'Einseitige Intubation: Seite und Zeichen?', back: 'Fast immer rechts (flacherer Abgang).\nSteigender Spitzendruck, einseitiges Atemgeräusch; Differenzialdiagnosen: Pneumothorax, Sekret, Bronchospasmus, Cuffhernie.' },
  { id: 'aw-lageverschiebung', front: 'Was verschiebt die Tubuslage?', back: 'Kopfbeugung schiebt bis 2 cm tiefer, Streckung zieht heraus.\nAuch Bauchlage, Trendelenburg und Pneumoperitoneum; nach Umlagerung neu prüfen.' },
  { id: 'aw-cuffhernie', front: 'Cuffhernie?', back: 'Überblähter Cuff fällt über die Tubusspitze und verlegt das Lumen.\nHoher Druck, schlechte Beatmbarkeit, Besserung nach Entblocken.' },
  { id: 'aw-wechselkatheter', front: 'Tubuswechsel bei schwierigem Atemweg?', back: 'Wechselkatheter durch den alten Tubus als Führung.\nEinführtiefe markieren; Sauerstoffinsufflation nur mit niedrigem Fluss wegen Barotrauma.' },
  { id: 'aw-kind-anatomie', front: 'Anatomie des kindlichen Atemwegs?', back: 'Kehlkopf höher (C3–C4) und weiter vorn, Epiglottis lang, schmal, steif, Zunge groß, Hinterkopf vorstehend.\nSchulterrolle statt Kopfkissen, gerader Spatel.' },
  { id: 'aw-kind-apnoe', front: 'Apnoetoleranz beim Säugling?', back: 'Unter 60 s trotz Präoxygenierung; Verbrauch 6–8 ml/kg/min, kleine FRC.\nNasale Sauerstoffinsufflation während der Laryngoskopie verlängert die Zeit.' },
  { id: 'aw-kind-cuff', front: 'Geblockte Tuben beim Kind?', back: 'Heute Standard mit dünnem Niederdruck-Cuff und Druckmessung.\nWeniger Tubuswechsel, zuverlässige Beatmung, geringere Umgebungsbelastung.' },
  { id: 'aw-hws', front: 'Intubation bei immobilisierter Halswirbelsäule?', back: 'Vorderschale öffnen, manuelle In-Line-Stabilisierung durch eine zweite Person, Videolaryngoskop bevorzugt.' },
  { id: 'aw-inhalationstrauma', front: 'Inhalationstrauma: Vorgehen?', back: 'Ruß, Heiserkeit, Stridor, Gesichtsverbrennung → früh intubieren, da die Schwellung über Stunden zunimmt.\nGroßlumiger Tubus für die Bronchoskopie.' },
  { id: 'aw-blutender-atemweg', front: 'Blutender Atemweg?', back: 'Optiken versagen bei Blut: direkte Laryngoskopie mit Absaugen unter Sicht.\nZwei großlumige Sauger, Seiten- oder Kopftieflage erwägen, früh an den Zugang von außen denken.' },
  { id: 'aw-koniotomie-technik', front: 'Skalpell-Bougie-Technik?', back: 'Membran tasten, Querstich, Skalpell um 90° drehen, Bougie nach kaudal, Tubus 6,0 mm darüber.\nMembran nicht tastbar: 8 cm vertikaler Hautschnitt, stumpf präparieren.' },
  { id: 'aw-koniotomie-danach', front: 'Nach erfolgreicher Koniotomie?', back: 'Lage mit Kapnographie bestätigen, Cuff blocken.\nÜberbrückungsverfahren: binnen Stunden definitive Versorgung planen.' },
]

export default cards
