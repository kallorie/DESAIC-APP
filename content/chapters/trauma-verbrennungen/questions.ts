import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'tr-mtf-1',
    type: 'mtf',
    stem: 'Zur Schockraumversorgung des Schwerverletzten:',
    items: [
      {
        text: 'Die Versorgung folgt der Reihenfolge ABCDE.',
        correct: true,
        explanation: 'Lebensbedrohungen werden in der Reihenfolge ihrer Dringlichkeit behandelt.',
      },
      {
        text: 'Eine vollständige Diagnose ist Voraussetzung jeder Therapie.',
        correct: false,
        explanation: 'Behandlung der Lebensbedrohung geht der vollständigen Diagnose voraus.',
      },
      {
        text: 'Eine frühe Ganzkörper-CT wird beim ausreichend stabilen Patienten empfohlen.',
        correct: true,
        explanation: 'Sie verkürzt die Zeit bis zur Diagnose.',
      },
      {
        text: 'Ein nicht stabilisierbarer Patient wird zunächst vollständig computertomographisch untersucht.',
        correct: false,
        explanation: 'Er geht direkt in OP oder Angiographie.',
      },
      {
        text: 'Ungekreuzte Erythrozytenkonzentrate der Blutgruppe 0 Rhesus-negativ werden bereitgehalten.',
        correct: true,
        explanation: 'Für die ersten Minuten der Transfusion.',
      },
    ],
  },
  {
    id: 'tr-mtf-2',
    type: 'mtf',
    stem: 'Zur Atemwegssicherung beim Traumapatienten:',
    items: [
      {
        text: 'Jeder Traumapatient gilt als nicht nüchtern.',
        correct: true,
        explanation: 'Die Einleitung erfolgt als Rapid Sequence Induction.',
      },
      {
        text: 'Ein GCS unter 9 ist eine Intubationsindikation.',
        correct: true,
        explanation: 'Schutzreflexe sind dann unsicher.',
      },
      {
        text: 'Während der Laryngoskopie bleibt die geschlossene Halskrause angelegt.',
        correct: false,
        explanation: 'Der vordere Teil wird geöffnet; ein Helfer stabilisiert manuell.',
      },
      {
        text: 'Videolaryngoskope verbessern die Sicht bei geringerer HWS-Bewegung.',
        correct: true,
        explanation: 'Sie werden bevorzugt eingesetzt.',
      },
      {
        text: 'Ein Plan für den schwierigen Atemweg wird erst nach dem ersten Fehlversuch erstellt.',
        correct: false,
        explanation: 'Er muss vor der Einleitung feststehen.',
      },
    ],
  },
  {
    id: 'tr-mtf-3',
    type: 'mtf',
    stem: 'Zur Narkoseeinleitung im hämorrhagischen Schock:',
    items: [
      {
        text: 'Die Hypnotikadosis wird deutlich reduziert.',
        correct: true,
        explanation: 'Der Sympathikotonus trägt den Kreislauf.',
      },
      {
        text: 'Ketamin erhält den Blutdruck vergleichsweise gut.',
        correct: true,
        explanation: 'Über sympathomimetische Wirkung.',
      },
      {
        text: 'Etomidat wird beim Trauma wegen der Nebennierenrindensuppression zurückhaltend bewertet.',
        correct: true,
        explanation: 'Schon eine Einzeldosis hemmt die Kortisolsynthese.',
      },
      {
        text: 'Überdruckbeatmung steigert den venösen Rückstrom.',
        correct: false,
        explanation: 'Sie vermindert ihn und kann die Hypotension verstärken.',
      },
      {
        text: 'Ein moderater PEEP und Normoventilation werden angestrebt.',
        correct: true,
        explanation: 'Hohe Drücke verschlechtern den Kreislauf.',
      },
    ],
  },
  {
    id: 'tr-mtf-4',
    type: 'mtf',
    stem: 'Zu den Blutungsklassen nach ATLS:',
    items: [
      {
        text: 'Klasse I entspricht einem Verlust unter 15 % des Blutvolumens.',
        correct: true,
        explanation: 'Meist ohne Kreislaufwirkung.',
      },
      {
        text: 'In Klasse II ist der systolische Druck typischerweise deutlich erniedrigt.',
        correct: false,
        explanation: 'Er bleibt meist normal, der diastolische steigt.',
      },
      {
        text: 'Ab Klasse III fällt der Blutdruck regelhaft.',
        correct: true,
        explanation: 'Die Kompensation reicht nicht mehr aus.',
      },
      {
        text: 'Klasse IV entspricht einem Verlust über 40 %.',
        correct: true,
        explanation: 'Unmittelbar lebensbedrohlich.',
      },
      {
        text: 'Das Blutvolumen des Erwachsenen beträgt etwa 70 ml/kg.',
        correct: true,
        explanation: 'Kinder etwa 80, Säuglinge 90 ml/kg.',
      },
    ],
  },
  {
    id: 'tr-mtf-5',
    type: 'mtf',
    stem: 'Zur permissiven Hypotension:',
    items: [
      {
        text: 'Sie toleriert bis zur Blutstillung einen systolischen Druck von etwa 80–90 mmHg.',
        correct: true,
        explanation: 'Das begrenzt Verdünnung und Gerinnselablösung.',
      },
      {
        text: 'Sie ist beim Schädel-Hirn-Trauma indiziert.',
        correct: false,
        explanation: 'Sie ist dort kontraindiziert, da der CPP gesichert werden muss.',
      },
      {
        text: 'Sie ist bei Rückenmarkverletzung kontraindiziert.',
        correct: true,
        explanation: 'Das Rückenmark braucht einen ausreichenden Perfusionsdruck.',
      },
      {
        text: 'Sie endet mit der chirurgischen oder interventionellen Blutstillung.',
        correct: true,
        explanation: 'Danach wird normale Perfusion angestrebt.',
      },
      {
        text: 'Isotone Kochsalzlösung ist das bevorzugte Kristalloid.',
        correct: false,
        explanation: 'Balancierte Lösungen vermeiden die hyperchlorämische Azidose.',
      },
    ],
  },
  {
    id: 'tr-mtf-6',
    type: 'mtf',
    stem: 'Zur traumainduzierten Koagulopathie:',
    items: [
      {
        text: 'Sie kann bereits vor jeder Infusion bestehen.',
        correct: true,
        explanation: 'Gewebstrauma und Schock lösen sie aus.',
      },
      {
        text: 'Aktiviertes Protein C und Hyperfibrinolyse tragen zur Pathogenese bei.',
        correct: true,
        explanation: 'Faktoren Va und VIIIa werden gehemmt.',
      },
      {
        text: 'Fibrinogen fällt als einer der letzten Faktoren ab.',
        correct: false,
        explanation: 'Es fällt als erster Faktor kritisch ab.',
      },
      {
        text: 'Ein Basendefizit über etwa 6 mmol/l geht mit häufigerer Koagulopathie einher.',
        correct: true,
        explanation: 'Hypoperfusion ist ein Haupttreiber.',
      },
      {
        text: 'Citrat aus Blutprodukten senkt das ionisierte Kalzium.',
        correct: true,
        explanation: 'Kalzium ist Kofaktor der Gerinnung.',
      },
    ],
  },
  {
    id: 'tr-mtf-7',
    type: 'mtf',
    stem: 'Zur Gerinnungstherapie bei Massivblutung:',
    items: [
      {
        text: 'Tranexamsäure wird innerhalb von 3 h nach Trauma gegeben.',
        correct: true,
        explanation: '1 g über 10 min, dann 1 g über 8 h.',
      },
      {
        text: 'Eine Tranexamsäuregabe nach 6 h ist besonders wirksam.',
        correct: false,
        explanation: 'Späte Gabe war mit erhöhter Letalität verbunden.',
      },
      {
        text: 'Ein Verhältnis von FFP zu EK von 1:2 bis 1:1 wird angestrebt.',
        correct: true,
        explanation: 'Bei Massivtransfusion.',
      },
      {
        text: 'Fibrinogen wird über 1,5–2 g/l gehalten.',
        correct: true,
        explanation: 'Mit 3–4 g Konzentrat.',
      },
      {
        text: 'Rekombinanter Faktor VIIa ist Mittel der ersten Wahl.',
        correct: false,
        explanation: 'Er ist ein Off-label-Reserveversuch.',
      },
    ],
  },
  {
    id: 'tr-mtf-8',
    type: 'mtf',
    stem: 'Zur letalen Trias:',
    items: [
      {
        text: 'Sie umfasst Hypothermie, Azidose und Koagulopathie.',
        correct: true,
        explanation: 'Die drei verstärken sich gegenseitig.',
      },
      {
        text: 'Hypothermie verlangsamt die enzymatischen Gerinnungsreaktionen.',
        correct: true,
        explanation: 'Auch die Thrombozytenfunktion leidet.',
      },
      {
        text: 'Ein pH unter 7,2 vermindert die Aktivität der Gerinnungsfaktoren.',
        correct: true,
        explanation: 'Ziel ist ein pH über 7,2.',
      },
      {
        text: 'Eine Körpertemperatur von 32 °C ist unproblematisch.',
        correct: false,
        explanation: 'Ziel ist mindestens über 34 °C, besser Normothermie.',
      },
      {
        text: 'Gerinnungsfaktoren wirken auch ohne Korrektur der Rahmenbedingungen zuverlässig.',
        correct: false,
        explanation: 'Temperatur, pH und Kalzium müssen stimmen.',
      },
    ],
  },
  {
    id: 'tr-mtf-9',
    type: 'mtf',
    stem: 'Zum Schädel-Hirn-Trauma:',
    items: [
      {
        text: 'Ein GCS von 9–13 entspricht einem mittelschweren SHT.',
        correct: true,
        explanation: '14–15 leicht, 3–8 schwer.',
      },
      {
        text: 'Schon einzelne hypotone oder hypoxische Episoden verschlechtern das Ergebnis.',
        correct: true,
        explanation: 'Sie verursachen Sekundärschäden.',
      },
      {
        text: 'Glukokortikoide senken die Letalität.',
        correct: false,
        explanation: 'Sie erhöhten in einer großen Studie die Letalität.',
      },
      {
        text: 'Hypotone Infusionen sind kontraindiziert.',
        correct: true,
        explanation: 'Sie verstärken das Hirnödem.',
      },
      {
        text: 'Eine dauerhafte Hyperventilation auf einen paCO₂ von 25 mmHg ist Standard.',
        correct: false,
        explanation: 'Es wird normoventiliert, Hyperventilation nur kurz bei drohender Einklemmung.',
      },
    ],
  },
  {
    id: 'tr-mtf-10',
    type: 'mtf',
    stem: 'Zur Wirbelsäulenverletzung:',
    items: [
      {
        text: 'Bis zum Ausschluss gilt jede Halswirbelsäule eines Schwerverletzten als instabil.',
        correct: true,
        explanation: 'Besonders bei Bewusstlosigkeit.',
      },
      {
        text: 'Der neurogene Schock geht typischerweise mit Hypotension und Bradykardie einher.',
        correct: true,
        explanation: 'Durch Ausfall des Sympathikus bei hoher Läsion.',
      },
      {
        text: 'Beim neurogenen Schock wird der Kreislauf ausschließlich mit großen Volumenmengen stabilisiert.',
        correct: false,
        explanation: 'Volumen in Maßen, Vasopressoren und Atropin.',
      },
      {
        text: 'Hohe zervikale Läsionen beeinträchtigen die Atemmuskulatur.',
        correct: true,
        explanation: 'Frühe Atemwegssicherung.',
      },
      {
        text: 'Succinylcholin ist Wochen nach einer Querschnittslähmung sicher.',
        correct: false,
        explanation: 'Wegen extrajunktionaler Rezeptoren droht Hyperkaliämie.',
      },
    ],
  },
  {
    id: 'tr-mtf-11',
    type: 'mtf',
    stem: 'Zu Thoraxverletzungen:',
    items: [
      {
        text: 'Ein Spannungspneumothorax unter Beatmung zeigt steigende Beatmungsdrücke und Hypotension.',
        correct: true,
        explanation: 'Der venöse Rückstrom wird behindert.',
      },
      {
        text: 'Vor der Entlastung eines Spannungspneumothorax ist ein Röntgenbild obligat.',
        correct: false,
        explanation: 'Die Diagnose ist klinisch, entlastet wird sofort.',
      },
      {
        text: 'Eine initiale Drainagemenge über etwa 1,5 l Blut lässt eine Thorakotomie erwägen.',
        correct: true,
        explanation: 'Ebenso anhaltend über 200 ml/h.',
      },
      {
        text: 'Die Perikardtamponade zeigt Hypotension und Halsvenenstauung.',
        correct: true,
        explanation: 'Nachweis im Ultraschall.',
      },
      {
        text: 'Beim instabilen Thorax kann eine gute Analgesie die Beatmung vermeiden.',
        correct: true,
        explanation: 'Auch mit Regionalverfahren.',
      },
    ],
  },
  {
    id: 'tr-mtf-12',
    type: 'mtf',
    stem: 'Zu Becken- und Extremitätentrauma:',
    items: [
      {
        text: 'Instabile Beckenfrakturen können mehrere Liter Blut verlieren.',
        correct: true,
        explanation: 'In den Retroperitonealraum.',
      },
      {
        text: 'Der Beckengurt wird auf Höhe der Beckenkämme angelegt.',
        correct: false,
        explanation: 'Er wird auf Höhe der Trochanteren angelegt.',
      },
      {
        text: 'Ein Tourniquet ist bei anders nicht kontrollierbarer Extremitätenblutung indiziert.',
        correct: true,
        explanation: 'Lebensrettende Sofortmaßnahme.',
      },
      {
        text: 'Fettembolie zeigt sich mit Hypoxie, Verwirrtheit und Petechien.',
        correct: true,
        explanation: 'Typisch nach Frakturen langer Röhrenknochen.',
      },
      {
        text: 'Rhabdomyolyse kann eine akute Nierenschädigung verursachen.',
        correct: true,
        explanation: 'Durch Myoglobin.',
      },
    ],
  },
  {
    id: 'tr-mtf-13',
    type: 'mtf',
    stem: 'Zur Einschätzung von Verbrennungen:',
    items: [
      {
        text: 'Erstgradige Verbrennungen werden bei der Flächenberechnung mitgezählt.',
        correct: false,
        explanation: 'Nur zweit- und drittgradige Areale zählen.',
      },
      {
        text: 'Die Handfläche des Patienten entspricht etwa 1 % der Körperoberfläche.',
        correct: true,
        explanation: 'Hilfreich bei verstreuten Arealen.',
      },
      {
        text: 'Beim Erwachsenen entfallen auf ein Bein etwa 18 %.',
        correct: true,
        explanation: 'Nach der Neunerregel.',
      },
      {
        text: 'Beim Kleinkind ist der Kopfanteil kleiner als beim Erwachsenen.',
        correct: false,
        explanation: 'Er ist größer, die Beine kleiner.',
      },
      {
        text: 'IIa-gradige Verbrennungen heilen in der Regel spontan.',
        correct: true,
        explanation: 'IIb und tiefer erfordern meist Exzision und Deckung.',
      },
    ],
  },
  {
    id: 'tr-mtf-14',
    type: 'mtf',
    stem: 'Zur Flüssigkeitstherapie beim Brandverletzten:',
    items: [
      {
        text: 'Die Parkland-Formel sieht 4 ml × kg × % KOF in 24 h vor.',
        correct: true,
        explanation: 'Mit balancierten Kristalloiden.',
      },
      {
        text: 'Die erste Hälfte wird in den ersten 8 h ab Klinikaufnahme gegeben.',
        correct: false,
        explanation: 'Gezählt wird ab dem Unfallzeitpunkt.',
      },
      {
        text: 'Steuergröße ist eine Urinausscheidung von 0,5–1 ml/kg/h beim Erwachsenen.',
        correct: true,
        explanation: 'Kinder etwa 1 ml/kg/h.',
      },
      {
        text: 'Überinfusion kann ein abdominelles Kompartmentsyndrom verursachen.',
        correct: true,
        explanation: 'Fluid creep.',
      },
      {
        text: 'Diuretika sind in der frühen Schockphase Standard.',
        correct: false,
        explanation: 'Primär Volumen, keine Diuretika.',
      },
    ],
  },
  {
    id: 'tr-mtf-15',
    type: 'mtf',
    stem: 'Zur Narkose beim Brandverletzten:',
    items: [
      {
        text: 'Succinylcholin ist nach den ersten 24 h kontraindiziert.',
        correct: true,
        explanation: 'Hyperkaliämiegefahr über Monate.',
      },
      {
        text: 'Für nichtdepolarisierende Relaxanzien besteht eine Resistenz.',
        correct: true,
        explanation: 'Der Dosisbedarf steigt.',
      },
      {
        text: 'Der freie Anteil vieler Medikamente ist durch Hypoproteinämie erniedrigt.',
        correct: false,
        explanation: 'Er ist erhöht; es wird nach Wirkung dosiert.',
      },
      {
        text: 'Bei der Nekrosenabtragung sind große Blutverluste zu erwarten.',
        correct: true,
        explanation: 'Großlumige Zugänge sind nötig.',
      },
      {
        text: 'Gefäßzugänge dürfen notfalls durch verbrannte Haut gelegt werden.',
        correct: true,
        explanation: 'Wenn kein anderer Zugang möglich ist.',
      },
    ],
  },
  {
    id: 'tr-sba-1',
    type: 'sba',
    stem: 'Ein 40-jähriger Patient nach Wohnungsbrand ist somnolent, die Pulsoxymetrie zeigt 99 % unter Raumluft, das Laktat beträgt 9 mmol/l. Welche Aussage trifft am ehesten zu?',
    options: [
      'Eine Hypoxie ist wegen der normalen Sättigung ausgeschlossen.',
      'Die Sättigung ist durch CO-Hb falsch hoch; zusätzlich ist an eine Cyanidvergiftung zu denken.',
      'Die Laktatazidose spricht für eine Hyperventilation.',
      'Es ist 4-DMAP zu geben.',
      'Eine Sauerstoffgabe ist erst nach Vorliegen der Blutgasanalyse indiziert.',
    ],
    answer: 1,
    explanation:
      'Konventionelle Pulsoxymeter werten CO-Hb als Oxyhämoglobin. Eine schwere Laktatazidose trotz Oxygenierung weist auf Cyanid hin; Mittel der Wahl ist Hydroxocobalamin, 4-DMAP ist bei CO-Vergiftung kontraindiziert. Sauerstoff wird sofort mit FiO₂ 1,0 gegeben.',
  },
  {
    id: 'tr-sba-2',
    type: 'sba',
    stem: 'Ein 80 kg schwerer Patient hat 30 % KOF zweit- und drittgradige Verbrennungen und wird 2 h nach dem Unfall aufgenommen, bisher ohne Infusion. Welche Infusionsrate ergibt sich nach Parkland für die folgenden 6 h?',
    options: ['300 ml/h', '600 ml/h', '800 ml/h', '1 200 ml/h', '400 ml/h'],
    answer: 2,
    explanation:
      '4 × 80 × 30 = 9 600 ml in 24 h; die Hälfte, 4 800 ml, soll bis Stunde 8 nach Unfall laufen. Da 2 h vergangen sind, verbleiben 6 h: 800 ml/h.',
  },
  {
    id: 'tr-sba-3',
    type: 'sba',
    stem: 'Ein beatmeter Polytraumapatient wird im CT plötzlich hypoton, die Beatmungsdrücke steigen und die Sättigung fällt. Rechts ist kein Atemgeräusch zu hören. Was ist der nächste Schritt?',
    options: [
      'Röntgenaufnahme des Thorax anfertigen',
      'Sofortige Entlastung der rechten Pleurahöhle',
      'Noradrenalin erhöhen und abwarten',
      'Tubus um 3 cm zurückziehen',
      'Perikardpunktion',
    ],
    answer: 1,
    explanation:
      'Die Konstellation entspricht einem Spannungspneumothorax; die Diagnose ist klinisch, die Entlastung erfolgt sofort, gefolgt von einer Thoraxdrainage.',
  },
  {
    id: 'tr-sba-4',
    type: 'sba',
    stem: 'Ein Patient mit schwerem Schädel-Hirn-Trauma und Milzruptur blutet weiter. Welches Kreislaufziel ist am ehesten angemessen?',
    options: [
      'Systolisch 70 mmHg bis zur Splenektomie',
      'Permissive Hypotension mit MAD 50 mmHg',
      'MAD etwa 90 mmHg bzw. CPP 60–70 mmHg',
      'Systolisch über 180 mmHg',
      'Kein Kreislaufziel, nur Hämoglobin über 10 g/dl',
    ],
    answer: 2,
    explanation:
      'Beim Schädel-Hirn-Trauma ist die permissive Hypotension kontraindiziert; ein ausreichender Perfusionsdruck des Gehirns hat Vorrang.',
  },
  {
    id: 'tr-sba-5',
    type: 'sba',
    stem: 'Ein Patient mit 40 % KOF Verbrennungen soll 10 Tage nach dem Unfall zur Nekrektomie notfallmäßig intubiert werden. Welche Aussage zur Relaxierung trifft zu?',
    options: [
      'Succinylcholin ist Mittel der Wahl.',
      'Rocuronium wird gegebenenfalls in erhöhter Dosis eingesetzt.',
      'Nichtdepolarisierende Relaxanzien wirken verstärkt.',
      'Relaxanzien sind bei Brandverletzten kontraindiziert.',
      'Succinylcholin ist nur bei Kindern kontraindiziert.',
    ],
    answer: 1,
    explanation:
      'Nach 24 h droht unter Succinylcholin eine Hyperkaliämie. Für nichtdepolarisierende Relaxanzien besteht eine Resistenz, daher ist der Dosisbedarf erhöht.',
  },
  {
    id: 'tr-mtf-kind',
    type: 'mtf',
    stem: 'Zum Trauma beim Kind:',
    items: [
      {
        text: 'Ein normaler Blutdruck schließt einen erheblichen Blutverlust aus.',
        correct: false,
        explanation: 'Das Kind hält den Druck bis zu einem Verlust von etwa 30 % des Blutvolumens; die Hypotonie ist ein spätes Zeichen.',
      },
      {
        text: 'Der Volumenbolus beträgt 10 ml/kg.',
        correct: true,
        explanation: 'Er wird nach Wirkung wiederholt; sind zwei Boli nötig, werden Blutprodukte gegeben.',
      },
      {
        text: 'Eine Lungenkontusion ohne Rippenfraktur ist beim Kind ungewöhnlich.',
        correct: false,
        explanation: 'Die nachgiebige Brustwand überträgt die Energie nach innen, ohne selbst zu brechen; genau das ist typisch.',
      },
      {
        text: 'Beim Immobilisieren wird der Hinterkopf unterpolstert oder der Rumpf unterlegt.',
        correct: true,
        explanation: 'Der große, schwere Kopf beugt die Halswirbelsäule sonst auf flacher Unterlage.',
      },
      {
        text: 'Tranexamsäure wird mit 15 mg/kg über 10 Minuten gegeben, höchstens 1 g.',
        correct: true,
        explanation: 'Anschließend 2 mg/kg/h; die erste Gabe erfolgt innerhalb von drei Stunden nach dem Unfall.',
      },
    ],
  },
  {
    id: 'tr-sba-kind',
    type: 'sba',
    stem: 'Ein vierjähriges Kind nach Sturz aus dem Fenster: Puls 160/min, systolisch 95 mmHg, Rekapillarisierungszeit 4 s, blass, teilnahmslos. Wie bewerten Sie den Kreislauf?',
    options: [
      'Stabil, weil der Blutdruck altersentsprechend normal ist.',
      'Kompensierter Schock mit erheblichem Volumenmangel.',
      'Vagale Reaktion ohne Volumenmangel.',
      'Kardiogener Schock bei Myokardkontusion.',
      'Schmerzbedingte Tachykardie ohne Blutverlust.',
    ],
    answer: 1,
    explanation:
      'Tachykardie, verlängerte Rekapillarisierungszeit, Blässe und Teilnahmslosigkeit zeigen die Zentralisation. Der normale Blutdruck gehört zum kompensierten Schock des Kindes und kippt abrupt; behandelt wird sofort mit Boli von 10 ml/kg und früher Transfusion.',
  },
  {
    id: 'tr-mtf-alter',
    type: 'mtf',
    stem: 'Zum Trauma im Alter:',
    items: [
      {
        text: 'Der Sturz aus dem Stand ist die häufigste Ursache eines schweren Traumas im Alter.',
        correct: true,
        explanation: 'Trotz geringer Energie drohen Becken- und Rippenfrakturen sowie subdurale Hämatome.',
      },
      {
        text: 'Ein systolischer Druck von 110 mmHg schließt einen Schock aus.',
        correct: false,
        explanation: 'Bei chronischer Hypertonie kann das bereits eine Hypotonie sein; Betablocker verhindern zusätzlich die Tachykardie.',
      },
      {
        text: 'Basendefizit und Laktat sind im Alter zuverlässiger als Herzfrequenz und Blutdruck.',
        correct: true,
        explanation: 'Sie zeigen die Minderperfusion auch dann, wenn die Vitalparameter unauffällig bleiben.',
      },
      {
        text: 'Bei unauffälligem erstem Schädel-CT unter Antikoagulation ist keine Kontrolle nötig.',
        correct: false,
        explanation: 'Die Blutung kann sich verzögert zeigen; kontrolliert wird auch nach unauffälligem Erstbefund.',
      },
      {
        text: 'Die Analgesie bei Rippenfrakturen senkt Pneumonierate und Sterblichkeit.',
        correct: true,
        explanation: 'Sie ermöglicht Husten, Atemtherapie und Mobilisation; Regionalverfahren sind früh zu erwägen.',
      },
    ],
  },
  {
    id: 'tr-sba-alter',
    type: 'sba',
    stem: 'Eine 84-jährige Patientin unter Apixaban stürzt zu Hause, ist wach und orientiert, das Schädel-CT ist unauffällig. Was ist richtig?',
    options: [
      'Entlassung nach Hause, da das CT unauffällig ist.',
      'Stationäre Überwachung mit Kontrollbildgebung, weil sich eine Blutung verzögert zeigen kann.',
      'Sofortige Gabe von Andexanet alfa auch ohne Blutungsnachweis.',
      'Umstellung auf niedermolekulares Heparin und ambulante Kontrolle.',
      'Verzicht auf weitere Diagnostik bei fehlendem Bewusstseinsverlust.',
    ],
    answer: 1,
    explanation:
      'Unter direkten oralen Antikoagulanzien kann eine intrakranielle Blutung verzögert auftreten. Überwacht und kontrolliert wird deshalb; die Aufhebung der Gerinnungshemmung erfolgt erst bei nachgewiesener Blutung.',
  },
]

export default questions
