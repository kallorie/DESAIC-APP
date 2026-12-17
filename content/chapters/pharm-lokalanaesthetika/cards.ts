import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'la-wirkprinzip',
    front: 'Wie wirken Lokalanästhetika am Natriumkanal?',
    back: 'Blockade des spannungsabhängigen Natriumkanals von der Zellinnenseite; der Aufstrich des Aktionspotenzials bleibt aus.\nDas Ruhemembranpotenzial bleibt unverändert.\nGebunden wird bevorzugt am offenen und inaktivierten Kanal.',
  },
  {
    id: 'la-base-kation',
    front: 'Welche Form durchdringt die Membran, welche blockiert?',
    back: 'Die ungeladene Base durchdringt die Membran.\nIm Zytoplasma wird sie protoniert; das Kation bindet im Kanalinneren.\nDeshalb muss das Molekül zugleich fett- und wasserlöslich sein.',
  },
  {
    id: 'la-use-dependent',
    front: 'Was bedeutet frequenzabhängige Blockade?',
    back: 'Je häufiger der Kanal öffnet, desto mehr Moleküle binden.\nIn der Pause löst sich die Bindung: Lidocain in etwa 0,16 s, Bupivacain erst nach etwa 1,6 s.\nDaraus folgt „fast in, slow out“ und die Kardiotoxizität des Bupivacains.',
  },
  {
    id: 'la-drei-eigenschaften',
    front: 'Welche drei Eigenschaften bestimmen Anschlag, Stärke und Dauer?',
    back: 'pKa bestimmt den Anschlag über den Anteil der ungeladenen Base.\nLipophilie bestimmt die Wirkstärke.\nProteinbindung bestimmt die Wirkdauer.',
  },
  {
    id: 'la-pka-werte',
    front: 'Welche pKa-Werte haben die wichtigsten Substanzen?',
    back: 'Mepivacain 7,6, Lidocain und Prilocain 7,9, Bupivacain und Ropivacain 8,1.\nEster höher: Chloroprocain 8,7, Procain 8,9.\nBei pH 7,4 liegt Lidocain zu 24 %, Bupivacain zu 17 % als Base vor.',
  },
  {
    id: 'la-entzuendung',
    front: 'Warum wirkt eine Infiltration im entzündeten Gewebe nicht?',
    back: 'Der pH fällt auf etwa 6,5; der Anteil der Base sinkt bei Lidocain von 24 % auf 3,8 %.\nFast alles liegt als Kation vor und durchdringt die Membran nicht.\nLösung: Leitungsanästhesie proximal des entzündeten Bezirks.',
  },
  {
    id: 'la-amid-ester',
    front: 'Wie unterscheiden sich Amide und Ester?',
    back: 'Amide: zwei „i“ im Namen, hepatischer Abbau über Cytochrom P450, bei Leber- und Herzinsuffizienz verlängert.\nEster: Spaltung durch die Plasmacholinesterase, verlängert bei Enzymmangel.\nAllergien fast nur bei Estern, Ursache ist para-Aminobenzoesäure.',
  },
  {
    id: 'la-differenzialblock',
    front: 'In welcher Reihenfolge werden die Fasern blockiert?',
    back: '1. B: präganglionär sympathisch, Wärmegefühl und Blutdruckabfall.\n2. C und Aδ: Schmerz und Temperatur.\n3. Aγ: Muskeltonus. 4. Aβ: Berührung und Druck. 5. Aα: Motorik und Lagesinn.\nDie Erholung läuft in umgekehrter Richtung.',
  },
  {
    id: 'la-segmente',
    front: 'Wie weit reichen die Blockadeebenen bei der Spinalanästhesie auseinander?',
    back: 'Sympathisch zwei bis vier Segmente höher als sensibel.\nSensibel zwei Segmente höher als motorisch.\nDeshalb Blutdruckabfall trotz scheinbar begrenzter Ausbreitung.',
  },
  {
    id: 'la-hoechstdosen',
    front: 'Welche Höchstdosen gelten ohne Adrenalinzusatz?',
    back: 'Lidocain 4,5 mg/kg, mit Adrenalin 7.\nPrilocain 6, mit Adrenalin 8.\nRopivacain 3, Bupivacain und Levobupivacain 2.\nChloroprocain 11, mit Adrenalin 14.',
  },
  {
    id: 'la-prozent',
    front: 'Wie rechnet man Prozent in Milligramm um?',
    back: '1 % entspricht 1 g pro 100 ml, also 10 mg/ml.\n70 kg und 4,5 mg/kg Lidocain: 315 mg, das sind 31,5 ml einer einprozentigen Lösung.\nBupivacain 0,5 % für 70 kg: 140 mg, also 28 ml.',
  },
  {
    id: 'la-resorption',
    front: 'In welcher Reihenfolge wird nach Injektionsort resorbiert?',
    back: 'Interkostal, kaudal, epidural, Plexus brachialis, Ischiadikus und Femoralis, subkutan.\nDieselbe Milligrammzahl erzeugt interkostal einen etwa vierfach höheren Spiegel als subkutan.\nDie Höchstdosis ist also eine Zahl plus ein Ort.',
  },
  {
    id: 'la-adrenalin',
    front: 'Was bewirkt ein Adrenalinzusatz von 1:200 000?',
    back: 'Senkt den Spitzenspiegel um etwa ein Drittel und erlaubt eine höhere Dosis.\nVerlängert die Wirkdauer.\nZeigt bei intravasaler Lage einen Frequenzanstieg an.\nKlassische Vorsicht bei Endarterien.',
  },
  {
    id: 'la-toxizitaet-reihenfolge',
    front: 'In welcher Reihenfolge treten die Zeichen der systemischen Toxizität auf?',
    back: 'Periorale Taubheit und metallischer Geschmack, dann Tinnitus und Schwindel.\nMuskelzuckungen, Krampfanfall, Koma und Atemstillstand.\nZuletzt Blockbilder, Bradykardie und ventrikuläre Arrhythmien.',
  },
  {
    id: 'la-cc-cns',
    front: 'Was besagt das Verhältnis von kardialer zu zerebraler Toxizität?',
    back: 'Es gibt an, wie viel mehr Dosis zum Herzstillstand als zum Krampfanfall nötig ist.\nLidocain etwa 7, Ropivacain 5, Levobupivacain 4, Bupivacain 3,7.\nJe kleiner, desto kürzer die Vorwarnzeit.',
  },
  {
    id: 'la-last-behandlung',
    front: 'Wie wird eine systemische Toxizität behandelt?',
    back: '1. Zufuhr stoppen, Hilfe rufen. 2. Beatmung mit 100 % Sauerstoff.\n3. Krampfanfall mit Benzodiazepin. 4. Lipidemulsion 20 %.\n5. Adrenalin in kleinen Dosen unter 1 µg/kg.\n6. Danach mindestens vier bis sechs Stunden überwachen.',
  },
  {
    id: 'la-lipid-dosis',
    front: 'Wie wird die Lipidemulsion dosiert?',
    back: 'Unter 70 kg: 1,5 ml/kg Bolus über 2 bis 3 min, dann 0,25 ml/kg/min.\nAb 70 kg: 100 ml Bolus, dann 200 bis 250 ml über 15 bis 20 min.\nBis zu drei Boli, doppelte Rate bei anhaltender Instabilität; Obergrenze etwa 12 ml/kg.',
  },
  {
    id: 'la-last-vermeiden',
    front: 'Welche Substanzen werden bei systemischer Toxizität nicht gegeben?',
    back: 'Vasopressin, Kalziumantagonisten, Betablocker, weiteres Lokalanästhetikum.\nKein hoch dosiertes Propofol bei instabilem Kreislauf: es ist Kreislaufdepressivum, keine Lipidtherapie.\nAdrenalin nur in kleinen Dosen.',
  },
  {
    id: 'la-vorbeugung',
    front: 'Wie beugt man einer systemischen Toxizität vor?',
    back: 'Kleinste wirksame Dosis, nach Idealgewicht gerechnet.\nFraktioniert injizieren, je 3 bis 5 ml, dazwischen aspirieren.\nTestdosis mit Adrenalin erwägen, unter Ultraschallsicht arbeiten.\nMindestens 30 Minuten überwachen.',
  },
  {
    id: 'la-prilocain',
    front: 'Welche besondere Gefahr hat Prilocain?',
    back: 'Methämoglobinämie über den Metaboliten o-Toluidin.\nKlinisch ab etwa 10 % Zyanose, die sich durch Sauerstoff nicht bessert; Blut schokoladenbraun.\nBehandlung mit Methylenblau 1 bis 2 mg/kg; Vorsicht bei G6PD-Mangel.',
  },
  {
    id: 'la-pulsoxy',
    front: 'Was zeigt die Pulsoxymetrie bei Methämoglobinämie?',
    back: 'Werte um 85 %, unabhängig vom tatsächlichen Sauerstoffgehalt.\nUrsache: Methämoglobin absorbiert beide Wellenlängen ähnlich stark.\nGemessen wird mit der CO-Oxymetrie aus der Blutgasanalyse.',
  },
  {
    id: 'la-enantiomere',
    front: 'Warum sind Ropivacain und Levobupivacain sicherer als Bupivacain?',
    back: 'Reine S-Enantiomere; das R-Enantiomer bindet den kardialen Kanal stärker und löst sich langsamer.\nLevobupivacain: gleiche Wirkung, etwa ein Drittel geringere Kardiotoxizität.\nRopivacain: etwas schwächer, blockiert sensibel stärker als motorisch.',
  },
  {
    id: 'la-tumeszenz',
    front: 'Was ist die Tumeszenzanästhesie?',
    back: 'Stark verdünntes Lidocain mit Adrenalin, in Fettgewebe infiltriert.\nDosen bis 35 mg/kg möglich, da die Resorption sehr langsam ist.\nSpitzenspiegel erst nach 12 bis 14 Stunden, deshalb verlängerte Überwachung.',
  },
  {
    id: 'la-chloroprocain',
    front: 'Wofür wird Chloroprocain verwendet?',
    back: 'Ester mit Abbau durch die Plasmacholinesterase, Halbwertszeit unter einer Minute.\nKurze Spinalanästhesie für ambulante Eingriffe.\nHöchstdosis 11 mg/kg, mit Adrenalin 14.',
  },
  {
    id: 'la-freier-anteil',
    front: 'Warum zählt nur der freie Anteil?',
    back: 'Gebundenes Lokalanästhetikum wirkt nicht am Natriumkanal.\nBupivacain 95 % gebunden, Lidocain 65 %, Procain nahezu 0 %.\nBindung überwiegend an α₁-saures Glykoprotein.',
  },
  {
    id: 'la-aag',
    front: 'Wann steigt der freie Anteil?',
    back: 'Neugeborenes (Bindungsprotein noch niedrig), Schwangerschaft (Plasmaexpansion), Azidose.\nEs sinkt nach Operation, Trauma und Infektion: Akutphaseprotein steigt.',
  },
  {
    id: 'la-clearance',
    front: 'Elimination von Lidocain gegen Bupivacain?',
    back: 'Lidocain: hohe hepatische Extraktion, Clearance hängt von der Leberdurchblutung ab.\nBupivacain und Ropivacain: niedrige Extraktion, Clearance hängt von der Enzymaktivität ab (CYP3A4, CYP1A2).',
  },
  {
    id: 'la-megx',
    front: 'Aktive Metaboliten des Lidocains?',
    back: 'Monoethylglycinxylidid und Glycinxylidid.\nSelbst krampfauslösend, Kumulation bei Niereninsuffizienz.',
  },
  {
    id: 'la-dauerinfusion',
    front: 'Obergrenzen der Katheterdauerinfusion beim Erwachsenen?',
    back: 'Bupivacain etwa 0,4 mg/kg/h, Ropivacain etwa 0,5 mg/kg/h.\nBei 70 kg rund 28 bzw. 37 mg/h. Bei zwei Kathetern addieren sich die Dosen.',
  },
  {
    id: 'la-saeugling-rate',
    front: 'Dauerinfusion beim Säugling?',
    back: 'Etwa halbe Rate: Bupivacain 0,2 mg/kg/h statt 0,4 mg/kg/h.\nGrund: niedriges α₁-saures Glykoprotein und unreife hepatische Clearance.',
  },
  {
    id: 'la-dexamethason',
    front: 'Bester Zusatz zur Verlängerung einer peripheren Blockade?',
    back: 'Dexamethason: perineural Faktor etwa 1,8, intravenös 8 mg Faktor etwa 1,6.\nIntravenös zugelassen und zugleich antiemetisch, deshalb bevorzugt.',
  },
  {
    id: 'la-adjuvans-opioid',
    front: 'Warum wirken Opioide perineural kaum?',
    back: 'Periphere Nerven tragen kaum Opioidrezeptoren.\nAusnahme Buprenorphin (Faktor etwa 1,6, häufig Übelkeit). Rückenmarknah wirken Opioide dagegen spinal.',
  },
  {
    id: 'la-alkalisierung',
    front: 'Alkalisierung von Lokalanästhetika?',
    back: 'Natriumbikarbonat 8,4 %: 1 ml auf 10 ml Lidocain, nur 0,1 ml auf 10 ml Bupivacain.\nMehr freie Base → schnellerer Anschlag, weniger Brennen. Keine längere Wirkdauer.',
  },
  {
    id: 'la-tachyphylaxie',
    front: 'Tachyphylaxie bei Periduralanalgesie?',
    back: 'Wirkungsverlust bei wiederholten Boli, vor allem bei Lidocain.\nUrsachen: lokale Azidose, Ödem, zentrale Sensibilisierung.\nKonsequenz: kontinuierliche Infusion oder PCEA statt Bedarfsboli.',
  },
  {
    id: 'la-emla',
    front: 'EMLA: Zusammensetzung und Einwirkzeit?',
    back: 'Eutektische Mischung Lidocain und Prilocain je 25 mg/g.\n60 min etwa 3 mm, 120 min etwa 5 mm Tiefe unter Okklusion.\nZunächst Vasokonstriktion, danach Hyperämie.',
  },
  {
    id: 'la-emla-grenzen',
    front: 'Grenzen von EMLA?',
    back: 'Prilocainanteil → Methämoglobinämie: unter 3 Monaten höchstens 1 g für 1 h.\nNicht auf Wunden und Schleimhäuten (unkontrollierte Resorption).',
  },
  {
    id: 'la-spray-dosis',
    front: 'Rechenfalle Lidocainspray?',
    back: 'Ein Sprühstoß Lidocain 10 % enthält 10 mg.\nZehn Stöße sind 100 mg und zählen zur Höchstdosis.\nSchluck- und Hustenreflex danach etwa 1 h aufgehoben: Karenz.',
  },
  {
    id: 'la-bier',
    front: 'Intravenöse Regionalanästhesie nach Bier?',
    back: 'Extremität auswickeln, doppelte Manschette 100 mmHg über systolisch, dann etwa 40 ml Prilocain 0,5 % in den leeren Venenraum.\nWirkung nach 5–10 min, endet nach Öffnen der Manschette.',
  },
  {
    id: 'la-bier-sicherheit',
    front: 'Sicherheitsregeln des Bier-Blocks?',
    back: 'Manschette frühestens nach 20–30 min und dann in Intervallen öffnen.\nBupivacain verboten, Prilocain bevorzugt.\nObergrenze etwa 90 min Ischämie.',
  },
]

export default cards
