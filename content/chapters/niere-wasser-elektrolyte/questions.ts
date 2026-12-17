import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-fluessigkeitsraeume',
    type: 'mtf',
    stem: 'Zu den Körperflüssigkeitsräumen des 70 kg schweren Mannes:',
    items: [
      {
        text: 'Das Gesamtkörperwasser beträgt etwa 42 l.',
        correct: true,
        explanation: '60 % von 70 kg. Bei der Frau sind es etwa 50 %, jenseits des 65. Lebensjahres jeweils etwa 5 Prozentpunkte weniger.',
      },
      {
        text: 'Das Plasmavolumen beträgt etwa 7 l.',
        correct: false,
        explanation: 'Das Plasma umfasst 5 % des Körpergewichts, also etwa 3,5 l. 7 l wäre das doppelte Volumen und entspricht eher dem Blutvolumen plus Interstitium.',
      },
      {
        text: 'Der Intrazellulärraum enthält zwei Drittel des Gesamtkörperwassers.',
        correct: true,
        explanation: '28 von 42 l, entsprechend 40 % des Körpergewichts. Leitelektrolyt ist Kalium mit 140 mmol/l.',
      },
      {
        text: 'Die Osmolalität ist im Intrazellulärraum höher als im Plasma.',
        correct: false,
        explanation: 'Wasser diffundiert frei, deshalb ist die Osmolalität in allen Räumen gleich, etwa 290 mosmol/kg. Unterschiede bestehen in der Zusammensetzung, nicht in der Teilchenzahl.',
      },
      {
        text: 'Von einem Liter Glukose 5 % bleiben nach dem Ausgleich etwa 80 ml intravasal.',
        correct: true,
        explanation: 'Glukose 5 % ist praktisch freies Wasser und verteilt sich über die 42 l Gesamtkörperwasser; der Plasmaanteil von 3,5 l entspricht etwa einem Dreizehntel, also rund 80 ml.',
      },
    ],
  },
  {
    id: 'mtf-filtration',
    type: 'mtf',
    stem: 'Zur glomerulären Filtration und ihrer Regulation:',
    items: [
      {
        text: 'Der effektive Filtrationsdruck beträgt etwa 13 mmHg.',
        correct: true,
        explanation: 'Kapillardruck 48 mmHg minus onkotischer Druck 25 mmHg minus Druck in der Bowman-Kapsel 10 mmHg.',
      },
      {
        text: 'Angiotensin II verengt vorwiegend das Vas afferens.',
        correct: false,
        explanation: 'Es wirkt vorwiegend am Vas efferens und hält so den Filtrationsdruck bei niedriger Perfusion aufrecht. Deshalb fällt die GFR unter ACE-Hemmern bei Hypotonie ab.',
      },
      {
        text: 'Die Autoregulation hält die GFR zwischen 80 und 180 mmHg Mitteldruck annähernd konstant.',
        correct: true,
        explanation: 'Getragen vom myogenen Bayliss-Effekt und vom tubuloglomerulären Feedback über die Macula densa.',
      },
      {
        text: 'Die Clearance von para-Aminohippursäure entspricht der GFR.',
        correct: false,
        explanation: 'PAH wird filtriert und zusätzlich vollständig sezerniert, seine Clearance entspricht daher dem renalen Plasmafluss. Der GFR entspricht die Inulinclearance.',
      },
      {
        text: 'Ein normales Serumkreatinin schließt eine Halbierung der GFR nicht aus.',
        correct: true,
        explanation: 'Der kreatininblinde Bereich: Erst ab etwa 50 % Funktionsverlust steigt das Kreatinin über die Norm, besonders spät beim muskelarmen alten Patienten.',
      },
    ],
  },
  {
    id: 'mtf-harnkonzentrierung',
    type: 'mtf',
    stem: 'Zur Harnkonzentrierung:',
    items: [
      {
        text: 'Der absteigende Schenkel der Henle-Schleife ist wasserdurchlässig und praktisch salzundurchlässig.',
        correct: true,
        explanation: 'Dadurch wird die Tubulusflüssigkeit im hypertonen Interstitium des Marks konzentriert.',
      },
      {
        text: 'Der dicke aufsteigende Schenkel transportiert Natrium über den Na⁺-K⁺-2Cl⁻-Kotransporter.',
        correct: true,
        explanation: 'Dort werden 25 % des filtrierten Natriums rückresorbiert; hier wirken die Schleifendiuretika.',
      },
      {
        text: 'Vasopressin wirkt über V₁-Rezeptoren am Sammelrohr.',
        correct: false,
        explanation: 'Am Sammelrohr wirkt es über V₂-Rezeptoren und Aquaporin 2. V₁-Rezeptoren vermitteln die Vasokonstriktion an der Gefäßmuskulatur.',
      },
      {
        text: 'Die maximale Harnosmolalität liegt beim Gesunden bei etwa 1200 mosmol/kg.',
        correct: true,
        explanation: 'Die maximale Verdünnung liegt bei etwa 50 mosmol/kg; daraus ergibt sich die obligate Harnmenge von etwa 500 ml am Tag.',
      },
      {
        text: 'Harnstoff trägt nicht zur Hypertonie des Nierenmarks bei.',
        correct: false,
        explanation: 'Über die Rezirkulation aus dem Sammelrohr trägt Harnstoff etwa die Hälfte der Markhypertonie bei.',
      },
    ],
  },
  {
    id: 'mtf-hyponatriaemie',
    type: 'mtf',
    stem: 'Zur Hyponatriämie:',
    items: [
      {
        text: 'Eine Hyponatriämie bei einer Osmolalität von 300 mosmol/kg ist keine hypotone Hyponatriämie.',
        correct: true,
        explanation: 'Dann liegt eine hypertone oder isotone Form vor, etwa bei Hyperglykämie, nach Mannitol oder als Messartefakt bei Hyperproteinämie.',
      },
      {
        text: 'Beim SIADH liegt das Urinnatrium typischerweise unter 20 mmol/l.',
        correct: false,
        explanation: 'Beim SIADH ist der Patient annähernd euvolämisch und das Urinnatrium liegt über 40 mmol/l. Werte unter 20 bis 30 mmol/l sprechen für einen Volumenmangel.',
      },
      {
        text: 'Bei akuter symptomatischer Hyponatriämie sind 100 bis 150 ml NaCl 3 % als Bolus indiziert.',
        correct: true,
        explanation: 'Ziel ist ein Anstieg um 4 bis 6 mmol/l, der den Hirndruck senkt; bei fortbestehenden Symptomen bis zu zweimal wiederholen.',
      },
      {
        text: 'Die chronische Hyponatriämie darf um 15 mmol/l in 24 Stunden korrigiert werden.',
        correct: false,
        explanation: 'Die Grenze liegt bei 8 bis 10 mmol/l in 24 Stunden; darüber droht ein osmotisches Demyelinisierungssyndrom mit Latenz von zwei bis sechs Tagen.',
      },
      {
        text: 'Alkoholkranke und mangelernährte Patienten sind für ein osmotisches Demyelinisierungssyndrom besonders gefährdet.',
        correct: true,
        explanation: 'Ebenso Leberkranke und hypokaliämische Patienten; bei ihnen wird noch langsamer korrigiert.',
      },
    ],
  },
  {
    id: 'mtf-kalium',
    type: 'mtf',
    stem: 'Zum Kaliumhaushalt und zur Hyperkaliämie:',
    items: [
      {
        text: 'Etwa 98 % des Körperkaliums liegen intrazellulär.',
        correct: true,
        explanation: 'Von etwa 3500 mmol Gesamtbestand liegen nur rund 70 mmol extrazellulär; das Serumkalium sagt daher wenig über den Bestand aus.',
      },
      {
        text: 'Eine metabolische Azidose senkt das Serumkalium.',
        correct: false,
        explanation: 'Sie hebt es an: Protonen gelangen im Austausch gegen Kalium in die Zelle, etwa 0,3 bis 0,6 mmol/l je 0,1 Einheiten pH-Abfall.',
      },
      {
        text: 'Calciumgluconat senkt das Serumkalium nicht.',
        correct: true,
        explanation: 'Es stabilisiert die Membran und behandelt damit die EKG-Veränderungen; die Senkung übernehmen Insulin-Glukose, β₂-Mimetika, Diurese oder Dialyse.',
      },
      {
        text: 'Insulin mit Glukose senkt das Serumkalium innerhalb von 15 bis 30 Minuten.',
        correct: true,
        explanation: '10 IE Insulin in 50 ml Glukose 50 % verschieben Kalium über die Na⁺/K⁺-ATPase nach intrazellulär; der Blutzucker muss kontrolliert werden.',
      },
      {
        text: 'Eine Hypomagnesiämie ist für die Korrektur einer Hypokaliämie unerheblich.',
        correct: false,
        explanation: 'Ohne Magnesiumausgleich bleibt der renale Kaliumverlust bestehen und die Substitution ist unwirksam.',
      },
    ],
  },
  {
    id: 'mtf-aki',
    type: 'mtf',
    stem: 'Zur akuten Nierenschädigung:',
    items: [
      {
        text: 'Ein Kreatininanstieg um 0,3 mg/dl innerhalb von 48 Stunden erfüllt die KDIGO-Definition.',
        correct: true,
        explanation: 'Alternativ das 1,5-Fache des Ausgangswerts in sieben Tagen oder eine Diurese unter 0,5 ml/kg/h über mehr als sechs Stunden.',
      },
      {
        text: 'Eine FENa unter 1 % spricht für eine prärenale Ursache.',
        correct: true,
        explanation: 'Der Tubulus arbeitet noch und hält Natrium zurück; passend sind eine Urinosmolalität über 500 mosmol/kg und ein Urinnatrium unter 20 mmol/l.',
      },
      {
        text: 'Unter Schleifendiuretika bleibt die FENa gut verwertbar.',
        correct: false,
        explanation: 'Sie steigt unabhängig von der Ursache. Dann ist die fraktionelle Harnstoffexkretion aussagekräftiger, weil Harnstoff überwiegend proximal rückresorbiert wird.',
      },
      {
        text: 'Dopamin in niedriger Dosis schützt die Niere perioperativ.',
        correct: false,
        explanation: 'Die Nierendosis ist obsolet: Sie steigert die Diurese, ohne Nierenfunktion oder Prognose zu verbessern, und erhöht die Rate an Tachyarrhythmien.',
      },
      {
        text: 'Cisatracurium ist bei eingeschränkter Nierenfunktion gegenüber Pancuronium zu bevorzugen.',
        correct: true,
        explanation: 'Die Hofmann-Elimination verläuft organunabhängig, während Pancuronium und in geringerem Maß Rocuronium verlängert wirken.',
      },
    ],
  },
  {
    id: 'sba-natriumkorrektur',
    type: 'sba',
    stem: 'Ein 70 kg schwerer Mann hat ein Serumnatrium von 120 mmol/l, das seit mehreren Wochen besteht. Er ist wach und beschwerdefrei. Welches Vorgehen ist am besten?',
    options: [
      'Bolus von 150 ml NaCl 3 %, dann Wiederholung bis 130 mmol/l erreicht sind',
      'Ursache klären und das Natrium um höchstens 8 bis 10 mmol/l in 24 Stunden anheben',
      'Anhebung auf 140 mmol/l innerhalb von 12 Stunden mit NaCl 0,9 %',
      'Infusion von Glukose 5 % zur Verdünnung der Osmolalität',
    ],
    answer: 1,
    explanation:
      'Chronisch und asymptomatisch: Die Korrekturgeschwindigkeit, nicht der Zielwert, bestimmt das Risiko. Höchstens 8 bis 10 mmol/l in 24 Stunden, parallel die Ursache klären, meist SIADH, Diuretika oder Volumenmangel. Hypertone Lösung ist nur bei neurologischen Symptomen indiziert; Glukose 5 % würde das Natrium weiter senken.',
  },
  {
    id: 'sba-oligurie',
    type: 'sba',
    stem: 'Eine Stunde nach Narkoseeinleitung zu einer laparoskopischen Hemikolektomie beträgt die Urinausscheidung 15 ml/h bei einem Mitteldruck von 75 mmHg, normalem Laktat und unauffälligem Volumenstatus. Was ist angezeigt?',
    options: [
      'Bolus von 1000 ml balancierter Vollelektrolytlösung',
      '20 mg Furosemid intravenös',
      'Beobachten und Perfusionsdruck sowie Volumenstatus weiter überwachen',
      'Beginn einer Dopamininfusion in Nierendosis',
    ],
    answer: 2,
    explanation:
      'Eine Oligurie unter Narkose ist zunächst physiologisch: ADH-Freisetzung durch Operation und Beatmung, dazu das erhöhte intraabdominelle Druckniveau bei Laparoskopie. Ohne Hinweis auf Hypovolämie oder Minderperfusion braucht sie keine Volumengabe und kein Diuretikum; die Nierendosis Dopamin ist obsolet.',
  },
  {
    id: 'sba-hyperkaliaemie',
    type: 'sba',
    stem: 'Ein dialysepflichtiger Patient soll notfallmäßig operiert werden. Das Kalium beträgt 7,2 mmol/l, im EKG zeigen sich breite QRS-Komplexe. Welche Maßnahme steht als erste an?',
    options: [
      '10 ml Calciumgluconat 10 % intravenös',
      '10 IE Insulin in 50 ml Glukose 50 %',
      'Sofortige Hämodialyse vor der Operation',
      '50 mmol Natriumbikarbonat intravenös',
    ],
    answer: 0,
    explanation:
      'Bei EKG-Veränderungen wird zuerst die Membran stabilisiert: Calcium wirkt innerhalb von Minuten, senkt das Kalium aber nicht. Unmittelbar danach folgen Insulin-Glukose und β₂-Mimetika zur Verschiebung, die Dialyse zur Elimination. Bikarbonat wirkt nur bei metabolischer Azidose und ist beim Dialysepatienten wegen der Volumenlast problematisch.',
  },
  {
    id: 'mtf-harnstoff',
    type: 'mtf',
    stem: 'Zum tubulären Umgang mit Harnstoff:',
    items: [
      {
        text: 'Harnstoff wird frei filtriert und anschließend teilweise rückresorbiert.',
        correct: true,
        explanation: 'Im proximalen Tubulus werden 40 bis 50 % mit dem Wasser mitgenommen; die Rückresorption nimmt zu, wenn mehr Wasser rückresorbiert wird.',
      },
      {
        text: 'Die Markhypertonie beruht ausschließlich auf Natriumchlorid.',
        correct: false,
        explanation: 'An der Papillenspitze stammt etwa die Hälfte der 1200 mosmol/kg aus Harnstoff, der über das terminale Sammelrohr rezirkuliert.',
      },
      {
        text: 'ADH macht das terminale Sammelrohr auch für Harnstoff durchlässiger.',
        correct: true,
        explanation: 'Dadurch tritt angereicherter Harnstoff in das innere Mark über und verstärkt den Gradienten; ohne ADH bricht die Konzentrierungsfähigkeit zusammen.',
      },
      {
        text: 'Ein überproportionaler Harnstoffanstieg gegenüber dem Kreatinin spricht für eine renale Ursache.',
        correct: false,
        explanation: 'Er spricht für Hypovolämie, gastrointestinale Blutung oder hohen Eiweißumsatz. Harnstoff folgt dem Wasser und bildet deshalb zusätzlich den Volumenstatus ab.',
      },
      {
        text: 'Bei Anurie steigt der Serumharnstoff um etwa 10 mmol/l am Tag.',
        correct: true,
        explanation: 'Rund 420 mmol tägliche Produktion verteilen sich auf etwa 42 l Gesamtkörperwasser. Der Wert steigt bei Katabolismus und fällt bei eiweißarmer Ernährung.',
      },
    ],
  },
  {
    id: 'mtf-glukose-tubulus',
    type: 'mtf',
    stem: 'Zur tubulären Rückresorption der Glukose:',
    items: [
      {
        text: 'SGLT2 im frühen proximalen Tubulus holt den größten Teil der filtrierten Glukose zurück.',
        correct: true,
        explanation: 'Etwa 90 %; SGLT1 weiter distal übernimmt mit höherer Affinität, aber kleinerer Kapazität den Rest.',
      },
      {
        text: 'Die Nierenschwelle ist eine feste Größe von 10 mmol/l.',
        correct: false,
        explanation: 'Sie liegt bei etwa 11 mmol/l, hängt aber von der GFR ab: Eine hohe GFR senkt sie, eine niedrige hebt sie. Deshalb hat die Schwangere bei normalem Blutzucker oft eine Glukosurie.',
      },
      {
        text: 'Der Transport nutzt den Natriumgradienten als Energiequelle.',
        correct: true,
        explanation: 'Die basolaterale Na⁺-K⁺-ATPase hält den Gradienten aufrecht; der Austritt aus der Zelle erfolgt über GLUT-Transporter. Der Transport ist damit sekundär aktiv.',
      },
      {
        text: 'Oberhalb der Schwelle wirkt Glukose als osmotisches Diuretikum.',
        correct: true,
        explanation: 'Sie hält Wasser im Tubulus und nimmt Natrium und Kalium mit. Das erklärt Polyurie und Elektrolytverluste bei der entgleisten Hyperglykämie.',
      },
      {
        text: 'Der Übergang zur Glukosurie ist schlagartig.',
        correct: false,
        explanation: 'Er ist weich (Splay), weil die einzelnen Nephrone unterschiedliche Transportkapazitäten haben: Einige sind gesättigt, während andere noch Reserve haben.',
      },
    ],
  },
  {
    id: 'sba-sglt2-perioperativ',
    type: 'sba',
    stem: 'Ein Patient unter Empagliflozin wird zwei Tage nach einer großen Bauchoperation azidotisch: pH 7,21, HCO₃⁻ 14 mmol/l, Anionenlücke 22 mmol/l, Blutzucker 8,4 mmol/l, Laktat 1,2 mmol/l. Welche Untersuchung führt am ehesten zur Diagnose?',
    options: [
      'Bestimmung der Osmolalität zur Berechnung der osmolalen Lücke',
      'Bestimmung der Ketonkörper im Serum',
      'Bestimmung der Kreatinkinase',
      'Bestimmung des Urin-pH und der Urin-Anionenlücke',
    ],
    answer: 1,
    explanation:
      'Die Konstellation aus vergrößerter Anionenlücke, normalem Laktat und nur leicht erhöhtem Blutzucker unter einem SGLT2-Hemmer spricht für eine euglykäme Ketoazidose. Der Glukoseverlust über den Harn senkt den Insulinspiegel und treibt die Ketogenese an; Nahrungskarenz und Operationsstress verstärken das. Der Blutzucker führt hier in die Irre, die Ketonkörper nicht.',
  },
  {
    id: 'mtf-kalzium-bindung',
    type: 'mtf',
    stem: 'Kalzium im Serum:',
    items: [
      { text: 'Etwa die Hälfte liegt ionisiert vor, der größere Rest ist an Albumin gebunden.', correct: true, explanation: 'Rund 50 % ionisiert, 40 % albumingebunden, 10 % an Zitrat, Laktat und Bikarbonat komplexiert.' },
      { text: 'Eine Alkalose senkt das ionisierte Kalzium bei unverändertem Gesamtkalzium.', correct: true, explanation: 'Albumin gibt Protonen ab und bindet dafür Kalzium; eine Hyperventilation kann so eine Tetanie auslösen.' },
      { text: 'Eine Hypalbuminämie senkt das ionisierte Kalzium.', correct: false, explanation: 'Sie senkt nur das Gesamtkalzium; der wirksame ionisierte Anteil bleibt zunächst unverändert.' },
      { text: 'Thiazide steigern die Kalziumausscheidung.', correct: false, explanation: 'Thiazide vermindern sie und werden bei Hyperkalziurie genutzt; Schleifendiuretika steigern sie.' },
      { text: 'Parathormon steigert die Rückresorption im distalen Tubulus.', correct: true, explanation: 'Dort liegt der kleine, aber hormonell regelbare Anteil der Kalziumrückresorption.' },
    ],
  },
  {
    id: 'mtf-magnesium-niere',
    type: 'mtf',
    stem: 'Magnesium:',
    items: [
      { text: 'Es wird überwiegend im dicken aufsteigenden Schenkel zurückgewonnen.', correct: true, explanation: 'Deshalb führen Schleifendiuretika auch zu Magnesiumverlusten.' },
      { text: 'Es verstärkt und verlängert die Wirkung nicht depolarisierender Relaxanzien.', correct: true, explanation: 'Über die gehemmte präsynaptische Acetylcholinfreisetzung; Dosis reduzieren, Relaxometrie obligat.' },
      { text: 'Eine Hypomagnesiämie erschwert die Korrektur einer Hypokaliämie.', correct: true, explanation: 'Hypokaliämie und Hypokalzämie bleiben therapierefraktär, solange das Magnesium nicht ausgeglichen ist.' },
      { text: 'Bei Hypermagnesiämie fällt zuerst die Atmung aus, danach erlöschen die Reflexe.', correct: false, explanation: 'Umgekehrt: Reflexverlust etwa ab 4 mmol/l, Atemlähmung ab 6 mmol/l.' },
      { text: 'Es ist Mittel der Wahl bei Torsade de pointes.', correct: true, explanation: 'Ebenso bei Eklampsie und als Zusatz beim schweren Asthmaanfall.' },
    ],
  },
  {
    id: 'sba-phosphat-weaning',
    type: 'sba',
    stem: 'Intensivpatient am siebten Tag, Beginn der enteralen Ernährung, Phosphat 0,25 mmol/l, erfolglose Entwöhnungsversuche. Welche Aussage trifft zu?',
    options: [
      'Die Hypophosphatämie schwächt Zwerchfell und Myokard und senkt das 2,3-Bisphosphoglyzerat; sie wird ausgeglichen.',
      'Phosphat ist für die Muskelkraft ohne Bedeutung, die Ursache liegt anderswo.',
      'Eine Hypophosphatämie entsteht nur bei Niereninsuffizienz.',
      'Die Werte sind durch Hypalbuminämie falsch niedrig.',
      'Ein Phosphatausgleich ist erst unter 0,1 mmol/l indiziert.',
    ],
    answer: 0,
    explanation: 'Refeeding, Insulintherapie, respiratorische Alkalose und Nierenersatzverfahren senken das Phosphat. Unter 0,3 mmol/l sinken Kontraktilität und 2,3-BPG, die Sauerstoffabgabe wird erschwert und das Weaning verzögert.',
  },
  {
    id: 'sba-ekg-elektrolyte',
    type: 'sba',
    stem: 'Welche Zuordnung von Elektrolytstörung und EKG-Bild ist richtig?',
    options: [
      'Hypokalzämie verlängert die QT-Zeit, Hyperkalzämie verkürzt sie.',
      'Hyperkaliämie verlängert die QT-Zeit bei flacher T-Welle.',
      'Hypokaliämie zeigt hohe, spitze T-Wellen.',
      'Hyperkalzämie verlängert die QT-Zeit.',
      'Eine Hypomagnesiämie wirkt am Herzen wie eine Hyperkaliämie.',
    ],
    answer: 0,
    explanation: 'Kalzium wirkt über die Plateauphase auf die ST-Strecke: Hypokalzämie verlängert, Hyperkalzämie verkürzt die QT-Zeit, die T-Welle bleibt dabei weitgehend unverändert. Spitze T-Wellen gehören zur Hyperkaliämie, U-Wellen zur Hypokaliämie; Magnesiummangel wirkt wie eine Hypokaliämie.',
  },
  {
    id: 'mtf-niere-endokrin',
    type: 'mtf',
    stem: 'Endokrine Leistungen der Niere:',
    items: [
      { text: 'Erythropoetin wird in peritubulären Fibroblasten des Interstitiums gebildet.', correct: true, explanation: 'Bei Fibrosierung gehen diese Zellen unter: renale Anämie, normochrom und normozytär.' },
      { text: 'Die 1α-Hydroxylase des proximalen Tubulus bildet das wirksame Calcitriol.', correct: true, explanation: 'Ihr Ausfall senkt die enterale Kalziumaufnahme und treibt den sekundären Hyperparathyreoidismus.' },
      { text: 'Renin wird im Sammelrohr gebildet.', correct: false, explanation: 'Bildungsort ist der juxtaglomeruläre Apparat am Vas afferens.' },
      { text: 'Die renale Osteopathie erhöht das Frakturrisiko bei der Lagerung.', correct: true, explanation: 'Dazu kommt die vermehrte Gefäßverkalkung mit erschwerter Punktion.' },
      { text: 'Die renale Anämie geht mit erhöhten Retikulozyten einher.', correct: false, explanation: 'Die Retikulozyten sind niedrig, Eisen- und Vitaminspeicher sind erhalten.' },
    ],
  },
]

export default questions
