import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'iv-gaba',
    front: 'Wie wirken die intravenösen Anästhetika am GABA-A-Rezeptor?',
    back: 'Positive allosterische Modulation: Empfindlichkeit für GABA steigt, Kurve verschiebt sich nach links.\nPropofol, Etomidat und Barbiturate öffnen den Kanal in hoher Konzentration auch direkt.\nBenzodiazepine nur modulierend, daher Wirkobergrenze.\nBindungsstellen: Benzodiazepine α-γ, Propofol und Etomidat β2/β3.',
  },
  {
    id: 'iv-nmda',
    front: 'Wie wirkt Ketamin?',
    back: 'Nichtkompetitive Blockade des NMDA-Kanals von innen.\nHemmt zusätzlich die Wiederaufnahme von Noradrenalin.\nFolge: dissoziative Anästhesie mit erhaltenem Atemantrieb, Sympathikusanstieg, Bronchodilatation.',
  },
  {
    id: 'iv-umverteilung',
    front: 'Warum endet eine Einzeldosis Thiopental nach wenigen Minuten?',
    back: 'Durch Umverteilung aus dem Gehirn in Muskulatur und Fett.\nEliminationshalbwertszeit dagegen etwa 10 Stunden.\nWiederholte Gaben füllen die Speicher; dann bestimmt die langsame, sättigbare Metabolisierung das Erwachen.',
  },
  {
    id: 'iv-ke0',
    front: 'Was beschreibt ke0?',
    back: 'Geschwindigkeit des Ausgleichs zwischen Plasma und Wirkort.\ndCe/dt = ke0 · (Cp − Ce)\nPropofol etwa 1,2 min⁻¹, Höchstwert am Effektort nach rund 90 s.\nMidazolam klein, Wirkmaximum erst nach Minuten.',
  },
  {
    id: 'iv-propofol-dosis',
    front: 'Dosierung und Kenngrößen von Propofol?',
    back: 'Einleitung 1,5 bis 2,5 mg/kg, im Alter 1 bis 1,5 mg/kg.\nTIVA-Erhaltung 4 bis 10 mg/kg/h mit Opioid.\nClearance 1,5 bis 2 l/min, über der Leberdurchblutung.\nProteinbindung etwa 98 %.',
  },
  {
    id: 'iv-propofol-wirkung',
    front: 'Welche Wirkungen hat Propofol außer der Hypnose?',
    back: 'Blutdruckabfall um etwa 25 % über Vor- und Nachlast und gedämpften Barorezeptorreflex.\nApnoe bei den meisten Patienten.\nSenkt zerebralen Stoffwechsel und Hirndruck, wirkt antikonvulsiv und antiemetisch.\nInjektionsschmerz, keine Analgesie.',
  },
  {
    id: 'iv-pris',
    front: 'Was ist das Propofol-Infusionssyndrom?',
    back: 'Entkopplung der oxidativen Phosphorylierung und Hemmung der Carnitin-Palmitoyltransferase.\nAb etwa 4 mg/kg/h und mehr als 48 h, besonders Kinder, Sepsis, Schädel-Hirn-Trauma.\nAzidose mit Laktat, Bradykardie, Rhabdomyolyse, Hypertriglyzeridämie, Nierenversagen.\nHäufigkeit etwa 1 %, Sterblichkeit 18 bis 32 %. Sofort absetzen.',
  },
  {
    id: 'iv-thiopental',
    front: 'Was muss man zu Thiopental wissen?',
    back: '3 bis 5 mg/kg, Wirkende durch Umverteilung.\npH etwa 10,5: Ausfällung mit sauren Lösungen, schwere Schäden bei arterieller Fehlinjektion.\nVenöses Pooling, Tachykardie, Histaminfreisetzung.\nKontraindiziert bei akuter intermittierender Porphyrie.',
  },
  {
    id: 'iv-etomidat',
    front: 'Vor- und Nachteile von Etomidat?',
    back: 'Vorteil: kreislaufstabilstes Einleitungsmittel, 0,15 bis 0,3 mg/kg.\nNachteile: Myoklonien, Injektionsschmerz, Übelkeit.\nHemmt die 11β-Hydroxylase, Kortisolantwort für Stunden gedämpft.\nBeim kritisch Kranken höhere Sterblichkeit als Ketamin (adjustierte OR 1,28).',
  },
  {
    id: 'iv-ketamin-dosis',
    front: 'Dosisbereiche von Ketamin intravenös?',
    back: 'Analgesie 0,1 bis 0,3 mg/kg.\nSedierung 0,3 bis 0,8 mg/kg.\nDissoziative Anästhesie 1 bis 2 mg/kg.\nIntramuskulär 4 bis 10 mg/kg.\nEsketamin jeweils die halbe Dosis.',
  },
  {
    id: 'iv-ketamin-kreislauf',
    front: 'Wie wirkt Ketamin auf den Kreislauf?',
    back: 'Über den Sympathikus steigen Blutdruck, Herzfrequenz und Herzzeitvolumen.\nDirekt am Myokard negativ inotrop.\nBeim katecholaminerschöpften Patienten überwiegt daher der Abfall: Dosis auf ein Viertel bis die Hälfte reduzieren.',
  },
  {
    id: 'iv-ketamin-hirndruck',
    front: 'Ist Ketamin bei erhöhtem Hirndruck kontraindiziert?',
    back: 'Nach heutiger Datenlage nein.\nUnter kontrollierter Beatmung und ausreichender Narkosetiefe steigt der Hirndruck nicht, er fällt eher.\nDer alte Lehrsatz stammt aus Untersuchungen an spontan atmenden Patienten mit Hyperkapnie.',
  },
  {
    id: 'iv-midazolam',
    front: 'Was kennzeichnet Midazolam?',
    back: 'Wasserlöslich im sauren Fläschchen, lipophil bei Körper-pH.\nAnschlag 2 bis 5 min, also langsamer als erwartet.\nAbbau über CYP3A4 zu wirksamem 1-Hydroxymidazolam, Anhäufung bei Niereninsuffizienz.\nPrämedikation 3,75 bis 7,5 mg oral, Sedierung 0,05 bis 0,1 mg/kg i. v.',
  },
  {
    id: 'iv-remimazolam',
    front: 'Was kennzeichnet Remimazolam?',
    back: 'Benzodiazepin mit Estergruppe, Spaltung durch Gewebsesterasen zum unwirksamen CNS7054.\nKontextsensitive Halbwertszeit über Stunden konstant, organunabhängig.\nSedierung 2,5 bis 5 mg Bolus, Einleitung 0,2 bis 0,3 mg/kg oder 6 bis 12 mg/kg/h.\nWeniger Hypotonie als Propofol, kein Injektionsschmerz, mit Flumazenil aufhebbar.',
  },
  {
    id: 'iv-flumazenil',
    front: 'Worauf ist bei Flumazenil zu achten?',
    back: 'Kompetitiver Antagonist an der Benzodiazepin-Bindungsstelle.\nKürzere Wirkdauer als die meisten Benzodiazepine: Nachsedierung möglich.\nKrampfanfälle bei Abhängigkeit oder Mischintoxikation beschrieben.\nNach Antagonisierung weiter überwachen.',
  },
  {
    id: 'iv-csht',
    front: 'Was ist die kontextsensitive Halbwertszeit?',
    back: 'Zeit, bis die Konzentration nach Ende einer Infusion um die Hälfte fällt, abhängig von der Infusionsdauer.\nSteigt, wenn periphere Kompartimente gefüllt sind.\nRemimazolam bleibt flach, Propofol steigt mäßig, Thiopental steil.',
  },
  {
    id: 'iv-tci-modelle',
    front: 'Welche TCI-Modelle für Propofol gibt es?',
    back: 'Marsh: nur Körpergewicht, modifiziertes ke0 1,21 min⁻¹.\nSchnider: Alter, Größe, Magermasse; feste Zeit bis zum Wirkmaximum.\nEleveld: größte Datenbasis, allometrische Skalierung, breit einsetzbar.\nKein Modell ist überall überlegen; die Anzeige ist eine Rechnung, keine Messung.',
  },
  {
    id: 'iv-tci-ziele',
    front: 'Welche Effektortkonzentrationen von Propofol werden angesteuert?',
    back: 'Einleitung 4 bis 6 µg/ml.\nErhaltung mit Opioid 2,5 bis 4 µg/ml.\nSedierung 0,8 bis 1,8 µg/ml.\nErwachen bei etwa 1 bis 1,8 µg/ml.',
  },
  {
    id: 'iv-tiva-awareness',
    front: 'Warum ist Awareness unter TIVA ein besonderes Thema?',
    back: 'Es fehlt die endtidale Messgröße der volatilen Anästhetika.\nEin unbemerkt diskonnektierter Zugang bleibt lange unentdeckt.\nDeshalb: Zugang sichtbar halten, Pumpe nach jedem Lagewechsel prüfen, bei Relaxierung EEG verwenden.',
  },
  {
    id: 'iv-wahl',
    front: 'Welches Einleitungsmittel in welcher Lage?',
    back: 'Elektiv und gesund: Propofol.\nSchock oder Sepsis: Ketamin, Dosis reduziert.\nSchwere Herzinsuffizienz elektiv: Etomidat oder Propofol kleinschrittig.\nEndoskopiesedierung: Propofol oder Remimazolam.\nLangzeitsedierung: Propofol nur begrenzt.',
  },
  {
    id: 'iv-alter',
    front: 'Wie ändert sich die Einleitung beim älteren Patienten?',
    back: 'Kleinere Dosis: Propofol 1 bis 1,5 mg/kg.\nLangsamerer Anschlag durch niedrigeres Herzzeitvolumen.\nLangsam injizieren und abwarten statt nachdosieren.\nHöhere Empfindlichkeit auch gegenüber Benzodiazepinen.',
  },
  {
    id: 'iv-propofol-emulsion',
    front: 'Was folgt aus der Fettemulsion von Propofol?',
    back: 'Injektionsschmerz, Linderung durch Lidocain oder große Vene.\nKeimwachstum: angebrochene Spritzen nach wenigen Stunden verwerfen.\nEtwa 1,1 kcal/ml, bei Langzeitsedierung in die Ernährung einrechnen.\nAllergie bei Ei- oder Sojaallergie ist selten.',
  },
  {
    id: 'iv-esketamin',
    front: 'Was unterscheidet Esketamin vom Racemat?',
    back: 'Etwa doppelte Wirkstärke am NMDA-Rezeptor, daher halbe Dosis.\nGeringfügig kürzere Aufwachzeit.\nWeniger psychotrope Nebenwirkungen nicht sicher belegt.\nAls Nasenspray bei therapieresistenter Depression zugelassen.',
  },
  {
    id: 'iv-alpha2-mechanismus',
    front: 'Wie wirken α₂-Agonisten?',
    back: 'Präsynaptische α₂-Rezeptoren im Locus coeruleus hemmen die Noradrenalinfreisetzung.\nFolge: Sedierung, Anxiolyse, Analgesie, Sympathikolyse.\nEEG zeigt Spindeln und langsame Wellen wie im Non-REM-Schlaf.\nKein GABA-A-Rezeptor beteiligt, daher kaum Atemdepression.',
  },
  {
    id: 'iv-alpha2-erweckbar',
    front: 'Was heißt erweckbare Sedierung?',
    back: 'Patient reagiert auf Ansprache, befolgt Aufforderungen, schläft wieder ein.\nSpontanatmung bleibt erhalten.\nDeshalb geeignet für wache fiberoptische Intubation.\nUnd für tiefe Hirnstimulation mit Mikroelektrodenableitung.',
  },
  {
    id: 'iv-alpha2-biphasisch',
    front: 'Warum ist die Kreislaufwirkung biphasisch?',
    back: 'Hohe Konzentration nach Bolus besetzt postsynaptische α₂B-Rezeptoren der Gefäße.\nDiese wirken α₁-artig: Vasokonstriktion, Hypertonie, Reflexbradykardie.\nBei fallender Konzentration überwiegt die zentrale Sympathikolyse.\nDann Blutdruckabfall bei weiter bestehender Bradykardie.',
  },
  {
    id: 'iv-clonidin-dexmed',
    front: 'Clonidin gegen Dexmedetomidin?',
    back: 'Clonidin: Selektivität etwa 200:1, Halbwertszeit rund 12 h, i.v./oral/transdermal.\nDexmedetomidin: etwa 1600:1, Halbwertszeit rund 2 h, gut steuerbar.\nDosis Dexmedetomidin 0,2 bis 1,4 µg/kg/h, ohne Bolus.\nClonidin nicht abrupt absetzen: Rebound-Hypertonie.',
  },
  {
    id: 'iv-alpha2-grenzen',
    front: 'Wann sind α₂-Agonisten zurückhaltend einzusetzen?',
    back: 'AV-Block höheren Grades ohne Schrittmacher.\nDekompensierte Herzinsuffizienz.\nHypovolämie und manifester Schock.\nAusgeprägte Bradykardie: Atropin geben und Infusion reduzieren.',
  },
  {
    id: 'iv-alpha2-delir',
    front: 'Was ist zur Delirprophylaxe mit Dexmedetomidin belegt?',
    back: 'Nächtliche niedrige Dosis senkte Delirraten in kleinen randomisierten Studien.\nSPICE III zeigte keinen Letalitätsvorteil, ältere Patienten profitierten in der Subgruppe.\nBradykardie und Hypotonie traten häufiger auf.\nKeine prophylaktische Indikation; wirksamer sind nichtmedikamentöse Maßnahmen.',
  },
  {
    id: 'iv-gewichtsbezuege',
    front: 'Welche vier Gewichtsbezüge gibt es?',
    back: 'Tatsächliches Gewicht: die gewogene Masse.\nIdealgewicht nach Devine: 50 bzw. 45,5 kg plus 0,91 kg je cm über 152,4 cm.\nMagermasse: fettfreie Masse, wächst mit dem Gewicht etwas mit.\nAngepasstes Gewicht: Idealgewicht plus 40 Prozent des Überschusses.',
  },
  {
    id: 'iv-dosis-zuordnung',
    front: 'Welche Substanz nach welchem Gewicht?',
    back: 'Propofol und Thiopental zur Einleitung nach Magermasse, zur Erhaltung nach angepasstem Gewicht.\nRemifentanil nach Magermasse.\nRocuronium nach Idealgewicht, weil hydrophil.\nSuccinylcholin nach tatsächlichem Gewicht.',
  },
  {
    id: 'iv-succinylcholin-ausnahme',
    front: 'Warum ist Succinylcholin die Ausnahme?',
    back: 'Plasmacholinesterase-Aktivität steigt mit der Gesamtmasse.\nDas extrazelluläre Volumen, in dem es sich verteilt, ebenfalls.\nDeshalb Dosierung nach tatsächlichem Körpergewicht.\nNach Idealgewicht dosiert droht unzureichende Relaxierung bei der Intubation.',
  },
  {
    id: 'iv-dosis-alter',
    front: 'Warum sinkt die Dosis im Alter um 30 bis 50 Prozent?',
    back: 'Vor allem Pharmakodynamik: höhere zerebrale Empfindlichkeit bei gleicher Wirkortkonzentration.\nDazu kleineres zentrales Verteilungsvolumen und geringere Clearance.\nVerlängerte Kreislaufzeit täuscht fehlende Wirkung vor.\nAntwort: langsam titrieren, nicht nachinjizieren.',
  },
  {
    id: 'iv-dosis-organ-schock',
    front: 'Was ändert sich bei Organversagen und Schock?',
    back: 'Zirrhose und Niereninsuffizienz: niedriges Albumin, höhere freie Fraktion, stärkere Wirkung.\nSchock: kleineres zentrales Verteilungsvolumen, höherer Hirnanteil am Herzzeitvolumen.\nDosis auf ein Viertel bis die Hälfte reduzieren.\nLangsam injizieren, Vasopressor bereithalten; Substanzwahl ist zweitrangig.',
  },
]

export default cards
