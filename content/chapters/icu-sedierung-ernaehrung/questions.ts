import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'ie-mtf-1',
    type: 'mtf',
    stem: 'Zur Analgosedierung auf der Intensivstation:',
    items: [
      {
        text: 'Schmerz wird vor der Sedierung erfasst und behandelt.',
        correct: true,
        explanation: 'Analgesie-zuerst-Konzept.',
      },
      {
        text: 'Ohne besondere Indikation wird ein RASS von −3 bis −4 angestrebt.',
        correct: false,
        explanation: 'Ziel ist RASS 0 bis −1.',
      },
      {
        text: 'Tiefe Sedierung in den ersten 48 h ist mit höherer Letalität verbunden.',
        correct: true,
        explanation: 'Auch mit längerer Beatmung.',
      },
      {
        text: 'Beim beatmeten Patienten eignet sich die Behavioral Pain Scale.',
        correct: true,
        explanation: 'Mimik, Arme, Toleranz der Beatmung.',
      },
      {
        text: 'Erhöhter Hirndruck kann eine tiefe Sedierung rechtfertigen.',
        correct: true,
        explanation: 'Ebenso schweres ARDS mit Relaxierung.',
      },
    ],
  },
  {
    id: 'ie-mtf-2',
    type: 'mtf',
    stem: 'Zum Propofol auf der Intensivstation:',
    items: [
      {
        text: 'Es ist gut steuerbar.',
        correct: true,
        explanation: 'Kurze kontextsensitive Halbwertszeit.',
      },
      {
        text: 'Das Propofol-Infusionssyndrom geht mit metabolischer Azidose und Rhabdomyolyse einher.',
        correct: true,
        explanation: 'Dazu Rhythmusstörungen und Herzversagen.',
      },
      {
        text: 'Eine Dosis von 8 mg/kg/h über Tage gilt als sicher.',
        correct: false,
        explanation: 'Grenze etwa 4 mg/kg/h.',
      },
      {
        text: 'Triglyzeride werden bei längerer Gabe kontrolliert.',
        correct: true,
        explanation: 'Lipidemulsion als Träger.',
      },
      {
        text: 'Propofol ist Mittel der Wahl beim Alkoholentzugsdelir.',
        correct: false,
        explanation: 'Dort Benzodiazepine.',
      },
    ],
  },
  {
    id: 'ie-mtf-3',
    type: 'mtf',
    stem: 'Zu Benzodiazepinen in der Intensivmedizin:',
    items: [
      {
        text: 'Midazolam kann bei Niereninsuffizienz kumulieren.',
        correct: true,
        explanation: 'Aktiver Metabolit.',
      },
      {
        text: 'Benzodiazepine sind ein Risikofaktor für das Delir.',
        correct: true,
        explanation: 'Daher zurückhaltend einsetzen.',
      },
      {
        text: 'Beim Alkoholentzugsdelir sind sie Mittel der Wahl.',
        correct: true,
        explanation: 'Kreuztoleranz am GABA-A-Rezeptor.',
      },
      {
        text: 'Sie verursachen keine Atemdepression.',
        correct: false,
        explanation: 'Besonders in Kombination mit Opioiden.',
      },
      {
        text: 'Bei längerer Gabe verlängert sich die Aufwachzeit.',
        correct: true,
        explanation: 'Kumulation.',
      },
    ],
  },
  {
    id: 'ie-mtf-4',
    type: 'mtf',
    stem: 'Zu α₂-Agonisten:',
    items: [
      {
        text: 'Dexmedetomidin hemmt den Atemantrieb kaum.',
        correct: true,
        explanation: 'Erhaltene Spontanatmung.',
      },
      {
        text: 'Patienten bleiben unter Dexmedetomidin erweckbar.',
        correct: true,
        explanation: 'Kooperative Sedierung.',
      },
      {
        text: 'Bradykardie und Hypotonie sind typische Nebenwirkungen.',
        correct: true,
        explanation: 'Sympathikolyse.',
      },
      {
        text: 'Mit Dexmedetomidin allein wird zuverlässig ein RASS von −5 erreicht.',
        correct: false,
        explanation: 'Für tiefe Sedierung ungeeignet.',
      },
      {
        text: 'Clonidin dämpft vegetative Entzugssymptome.',
        correct: true,
        explanation: 'Wirkt im Locus coeruleus.',
      },
    ],
  },
  {
    id: 'ie-mtf-5',
    type: 'mtf',
    stem: 'Zum Delir auf der Intensivstation:',
    items: [
      {
        text: 'Die hypoaktive Form ist häufiger als die hyperaktive.',
        correct: true,
        explanation: 'Wird ohne Screening oft übersehen.',
      },
      {
        text: 'Ein Delir ist ein unabhängiger Risikofaktor für Tod.',
        correct: true,
        explanation: 'Zudem langfristige kognitive Defizite.',
      },
      {
        text: 'Benzodiazepine senken das Delirrisiko.',
        correct: false,
        explanation: 'Sie erhöhen es.',
      },
      {
        text: 'Fixierungen sind ein Risikofaktor.',
        correct: true,
        explanation: 'Nur als letztes Mittel.',
      },
      {
        text: 'Ein Delir verläuft typischerweise fluktuierend.',
        correct: true,
        explanation: 'Merkmal 1 der CAM-ICU.',
      },
    ],
  },
  {
    id: 'ie-mtf-6',
    type: 'mtf',
    stem: 'Zur CAM-ICU:',
    items: [
      {
        text: 'Sie ist beim beatmeten Patienten durchführbar.',
        correct: true,
        explanation: 'Nonverbale Antworten.',
      },
      {
        text: 'Sie setzt einen RASS von −3 oder wacher voraus.',
        correct: true,
        explanation: 'Bei −4 und −5 nicht beurteilbar.',
      },
      {
        text: 'Unaufmerksamkeit ist ein obligates Merkmal.',
        correct: true,
        explanation: 'Merkmal 2 der CAM-ICU.',
      },
      {
        text: 'Ein RASS ungleich 0 erfüllt Merkmal 3.',
        correct: true,
        explanation: 'Veränderte Bewusstseinslage.',
      },
      {
        text: 'Ohne Merkmal 1 kann die CAM-ICU positiv sein.',
        correct: false,
        explanation: 'Merkmal 1 und 2 sind beide nötig.',
      },
    ],
  },
  {
    id: 'ie-mtf-7',
    type: 'mtf',
    stem: 'Zur Delirprävention und -therapie:',
    items: [
      {
        text: 'Frühmobilisation gehört zur Prävention.',
        correct: true,
        explanation: 'Teil der Maßnahmenbündel.',
      },
      {
        text: 'Brille und Hörgerät unterstützen die Orientierung.',
        correct: true,
        explanation: 'Nichtmedikamentöse Prävention.',
      },
      {
        text: 'Haloperidol behandelt die Ursache des Delirs.',
        correct: false,
        explanation: 'Nur Symptome.',
      },
      {
        text: 'Bei intravenösem Haloperidol wird das EKG überwacht.',
        correct: true,
        explanation: 'QT-Verlängerung.',
      },
      {
        text: 'Hypoxie und Harnverhalt werden als Auslöser gesucht.',
        correct: true,
        explanation: 'Ursachensuche zuerst.',
      },
    ],
  },
  {
    id: 'ie-mtf-8',
    type: 'mtf',
    stem: 'Zum Stoffwechsel in der Akutphase kritischer Erkrankung:',
    items: [
      {
        text: 'Die Glukoneogenese ist gesteigert.',
        correct: true,
        explanation: 'Stresshormone.',
      },
      {
        text: 'Die endogene Glukoseproduktion lässt sich durch Zufuhr vollständig unterdrücken.',
        correct: false,
        explanation: 'Sie bleibt teilweise bestehen.',
      },
      {
        text: 'Volle Zufuhr ab Tag 1 kann zu Überernährung führen.',
        correct: true,
        explanation: 'Hyperglykämie, Leberverfettung, CO₂-Last.',
      },
      {
        text: 'Insulinresistenz ist typisch.',
        correct: true,
        explanation: 'Stresshyperglykämie.',
      },
      {
        text: 'Ausreichend Protein und Mobilisation begrenzen den Muskelabbau.',
        correct: true,
        explanation: 'Allein durch Ernährung nicht verhinderbar.',
      },
    ],
  },
  {
    id: 'ie-mtf-9',
    type: 'mtf',
    stem: 'Zum Energie- und Proteinbedarf:',
    items: [
      {
        text: 'Die indirekte Kalorimetrie misst den Energieumsatz.',
        correct: true,
        explanation: 'Aus O₂-Aufnahme und CO₂-Abgabe.',
      },
      {
        text: 'Richtwert in der stabilen Phase etwa 20–25 kcal/kg/d.',
        correct: true,
        explanation: 'Ohne Kalorimetrie.',
      },
      {
        text: 'Der Proteinbedarf liegt bei etwa 0,5 g/kg/d.',
        correct: false,
        explanation: 'Etwa 1,2–1,5 g/kg/d.',
      },
      {
        text: 'Bei Adipositas wird ein korrigiertes Bezugsgewicht verwendet.',
        correct: true,
        explanation: 'Sonst Überschätzung.',
      },
      {
        text: 'Fett liefert etwa 9 kcal/g.',
        correct: true,
        explanation: 'Glukose und Protein etwa 4 kcal/g.',
      },
    ],
  },
  {
    id: 'ie-mtf-10',
    type: 'mtf',
    stem: 'Zur enteralen und parenteralen Ernährung:',
    items: [
      {
        text: 'Die enterale Ernährung erhält die Darmschleimhaut.',
        correct: true,
        explanation: 'Weniger Translokation.',
      },
      {
        text: 'Beim stabilen Patienten beginnt sie innerhalb von 24–48 h.',
        correct: true,
        explanation: 'Mit kleinen Mengen.',
      },
      {
        text: 'Bei unkontrolliertem Schock wird sie aufgeschoben.',
        correct: true,
        explanation: 'Gefahr der Darmischämie.',
      },
      {
        text: 'Parenterale Ernährung ist grundsätzlich der enteralen überlegen.',
        correct: false,
        explanation: 'Enteral ist bevorzugt.',
      },
      {
        text: 'Reicht die enterale Zufuhr nicht, wird parenteral ergänzt.',
        correct: true,
        explanation: 'Supplementierende parenterale Ernährung.',
      },
    ],
  },
  {
    id: 'ie-mtf-11',
    type: 'mtf',
    stem: 'Zum Refeeding-Syndrom:',
    items: [
      {
        text: 'Leitbefund ist die Hypophosphatämie.',
        correct: true,
        explanation: 'Dazu Hypokaliämie und Hypomagnesiämie.',
      },
      {
        text: 'Ursache ist eine Insulinausschüttung nach Kohlenhydratzufuhr.',
        correct: true,
        explanation: 'Verschiebung in die Zelle.',
      },
      {
        text: 'Thiamin wird erst nach einer Woche gegeben.',
        correct: false,
        explanation: 'Vor Beginn der Ernährung.',
      },
      {
        text: 'Bei Risiko beginnt die Ernährung mit etwa 10 kcal/kg/d.',
        correct: true,
        explanation: 'Langsame Steigerung.',
      },
      {
        text: 'Alkoholabusus ist ein Risikofaktor.',
        correct: true,
        explanation: 'Ebenso niedriger BMI und lange Nahrungskarenz.',
      },
    ],
  },
  {
    id: 'ie-mtf-12',
    type: 'mtf',
    stem: 'Zur Stressulkusprophylaxe:',
    items: [
      {
        text: 'Sie ist bei jedem Intensivpatienten indiziert.',
        correct: false,
        explanation: 'Nur bei Risiko.',
      },
      {
        text: 'Koagulopathie und lange Beatmung sind Risikofaktoren.',
        correct: true,
        explanation: 'Ebenso Schock.',
      },
      {
        text: 'Frühe enterale Ernährung senkt das Blutungsrisiko.',
        correct: true,
        explanation: 'Schützt die Schleimhaut.',
      },
      {
        text: 'Säuresuppression begünstigt Clostridioides-difficile-Infektionen.',
        correct: true,
        explanation: 'Nachteil der Prophylaxe.',
      },
      {
        text: 'Protonenpumpenhemmer und H₂-Blocker sind gebräuchlich.',
        correct: true,
        explanation: 'Beide Substanzgruppen.',
      },
    ],
  },
  {
    id: 'ie-mtf-13',
    type: 'mtf',
    stem: 'Zu gastrointestinalen Motilitätsstörungen:',
    items: [
      {
        text: 'Opioide und Katecholamine verzögern die Magenentleerung.',
        correct: true,
        explanation: 'Ebenso Sepsis.',
      },
      {
        text: 'Erythromycin wirkt prokinetisch.',
        correct: true,
        explanation: 'Motilin-Agonist; QT-Verlängerung.',
      },
      {
        text: 'Ein hohes Residualvolumen erzwingt das Beenden jeder enteralen Ernährung.',
        correct: false,
        explanation: 'Die Ernährung wird angepasst.',
      },
      {
        text: 'Beim Ogilvie-Syndrom droht eine Zökumperforation.',
        correct: true,
        explanation: 'Massive Kolondilatation.',
      },
      {
        text: 'Neostigmin kann beim Ogilvie-Syndrom entlasten.',
        correct: true,
        explanation: 'Unter Monitoring wegen Bradykardie.',
      },
    ],
  },
  {
    id: 'ie-mtf-14',
    type: 'mtf',
    stem: 'Zur intraabdominellen Hypertension:',
    items: [
      {
        text: 'Sie beginnt ab einem intraabdominellen Druck von 12 mmHg.',
        correct: true,
        explanation: 'Grad I 12–15 mmHg.',
      },
      {
        text: 'Das abdominelle Kompartmentsyndrom erfordert eine neue Organdysfunktion.',
        correct: true,
        explanation: 'Bei anhaltendem IAP über 20 mmHg.',
      },
      {
        text: 'Gemessen wird transvesikal.',
        correct: true,
        explanation: 'Über den Blasenkatheter.',
      },
      {
        text: 'Sie steigert die Diurese.',
        correct: false,
        explanation: 'Die Nierenperfusion sinkt.',
      },
      {
        text: 'Der abdominelle Perfusionsdruck soll mindestens 60 mmHg betragen.',
        correct: true,
        explanation: 'APP = MAP − IAP.',
      },
    ],
  },
  {
    id: 'ie-mtf-15',
    type: 'mtf',
    stem: 'Zum akuten Leberversagen:',
    items: [
      {
        text: 'Es geht mit Koagulopathie und Enzephalopathie einher.',
        correct: true,
        explanation: 'Bei vorher gesunder Leber.',
      },
      {
        text: 'Paracetamol ist eine häufige Ursache.',
        correct: true,
        explanation: 'Antidot N-Acetylcystein.',
      },
      {
        text: 'Ein erhöhter INR bedeutet eine ausgeprägte Blutungsneigung.',
        correct: false,
        explanation: 'Pro- und Antikoagulation sind gemeinsam vermindert.',
      },
      {
        text: 'Das Hirnödem ist eine lebensbedrohliche Komplikation.',
        correct: true,
        explanation: 'Ammoniak und Glutamin in Astrozyten.',
      },
      {
        text: 'Hypoglykämien sind häufig.',
        correct: true,
        explanation: 'Fehlende Glukoneogenese.',
      },
    ],
  },
  {
    id: 'ie-sba-1',
    type: 'sba',
    stem: 'Welcher RASS-Wert ist ohne besondere Indikation das Ziel der Analgosedierung?',
    options: ['−4', '−3', '0 bis −1', '+2'],
    answer: 2,
    explanation: 'Angestrebt wird ein wacher, ruhiger, kooperativer Patient.',
  },
  {
    id: 'ie-sba-2',
    type: 'sba',
    stem: 'Welches Sedativum ist beim Alkoholentzugsdelir Mittel der Wahl?',
    options: ['Haloperidol', 'Propofol', 'Ketamin', 'Benzodiazepin', 'Dexmedetomidin'],
    answer: 3,
    explanation: 'Benzodiazepine behandeln den Entzug kausal; α₂-Agonisten und Neuroleptika ergänzen.',
  },
  {
    id: 'ie-sba-3',
    type: 'sba',
    stem: 'Ein mangelernährter Patient mit Alkoholabusus soll ernährt werden. Welche Laborwertveränderung ist am typischsten für ein Refeeding-Syndrom?',
    options: ['Hypernatriämie', 'Hypophosphatämie', 'Hyperkaliämie', 'Hyperkalzämie'],
    answer: 1,
    explanation: 'Insulin verschiebt Phosphat, Kalium und Magnesium in die Zellen.',
  },
  {
    id: 'ie-sba-4',
    type: 'sba',
    stem: 'Ein beatmeter Patient hat einen Blasendruck von 24 mmHg und eine neue Oligurie. MAP 70 mmHg. Wie lautet die Einordnung?',
    options: ['Normalbefund', 'IAH Grad I', 'Abdominelles Kompartmentsyndrom', 'IAH Grad II ohne Bedeutung'],
    answer: 2,
    explanation: 'IAP über 20 mmHg mit neuer Organdysfunktion; APP 46 mmHg.',
  },
  {
    id: 'ie-sba-5',
    type: 'sba',
    stem: 'Was beschreibt das Prinzip der Doppelwirkung am Lebensende?',
    options: [
      'Gleichzeitige Gabe zweier Sedativa',
      'Symptomlindernde Dosis trotz möglicher Lebensverkürzung als nicht beabsichtigter Nebenwirkung',
      'Absichtliche Tötung auf Verlangen',
      'Fortführen aller Maßnahmen bis zum Kreislaufstillstand',
    ],
    answer: 1,
    explanation: 'Das Ziel ist die Linderung, nicht der Tod.',
  },
  {
    id: 'ie-mtf-pankreatitis',
    type: 'mtf',
    stem: 'Zur akuten Pankreatitis:',
    items: [
      {
        text: 'Die Höhe der Lipase korreliert mit dem Schweregrad.',
        correct: false,
        explanation: 'Die Lipase dient der Diagnose (über das Dreifache der Norm), nicht der Schweregradeinschätzung.',
      },
      {
        text: 'Eine schwere Pankreatitis ist durch ein Organversagen über 48 h definiert.',
        correct: true,
        explanation: 'Revidierte Atlanta-Klassifikation; ein vorübergehendes Organversagen definiert die mittelschwere Form.',
      },
      {
        text: 'Prophylaktische Antibiotika senken die Letalität der nekrotisierenden Pankreatitis.',
        correct: false,
        explanation: 'Sie senken weder Infektionsrate noch Letalität; Antibiotika erst bei nachgewiesener oder vermuteter Infektion.',
      },
      {
        text: 'Enterale Ernährung ist der parenteralen vorzuziehen.',
        correct: true,
        explanation: 'Sie erhält die Darmbarriere und senkt Infektionen; eine Magensonde ist meist ausreichend.',
      },
      {
        text: 'Eine aggressive Volumentherapie mit 20 ml/kg Bolus und 3 ml/kg/h verbessert das Ergebnis.',
        correct: false,
        explanation: 'In einer randomisierten Studie führte sie häufiger zu Volumenüberladung ohne klinischen Vorteil; empfohlen wird ein moderates, zielgerichtetes Vorgehen.',
      },
    ],
  },
  {
    id: 'ie-mtf-scores',
    type: 'mtf',
    stem: 'Zu Prognosescores auf der Intensivstation:',
    items: [
      {
        text: 'APACHE II verwendet die schlechtesten Werte der ersten 24 h.',
        correct: true,
        explanation: 'Zwölf physiologische Variablen, Alter und chronische Erkrankungen; Maximum 71 Punkte.',
      },
      {
        text: 'Eine vorhergesagte Letalität von 90 % rechtfertigt allein die Therapiebegrenzung beim einzelnen Patienten.',
        correct: false,
        explanation: 'Scores sind für Gruppen kalibriert; über Therapieziele entscheiden Verlauf, Grunderkrankung und Patientenwille.',
      },
      {
        text: 'Die standardisierte Mortalitätsrate ist das Verhältnis aus beobachteten und erwarteten Todesfällen.',
        correct: true,
        explanation: 'Werte unter 1 sprechen für eine bessere Versorgung als erwartet, wenn das Konfidenzintervall die 1 nicht einschließt.',
      },
      {
        text: 'Der SOFA-Score wird nur bei Aufnahme erhoben.',
        correct: false,
        explanation: 'Er wird täglich erhoben und beschreibt den Verlauf des Organversagens.',
      },
      {
        text: 'Ältere Modelle überschätzen mit der Zeit oft die Letalität.',
        correct: true,
        explanation: 'Die Versorgung verbessert sich, die Kalibrierung veraltet; Modelle müssen angepasst werden.',
      },
    ],
  },
  {
    id: 'ie-mtf-pics',
    type: 'mtf',
    stem: 'Zum Post-Intensive-Care-Syndrom und zur Frühmobilisation:',
    items: [
      {
        text: 'Das Syndrom umfasst körperliche, kognitive und psychische Folgen.',
        correct: true,
        explanation: 'Muskelschwäche, Gedächtnis- und Aufmerksamkeitsstörungen, Angst, Depression und posttraumatische Belastungsstörung.',
      },
      {
        text: 'Angehörige sind nicht betroffen.',
        correct: false,
        explanation: 'Auch Angehörige entwickeln Angst, Depression und Belastungsstörungen (PICS-F).',
      },
      {
        text: 'Delir auf der Intensivstation ist ein Risikofaktor für langfristige kognitive Störungen.',
        correct: true,
        explanation: 'Die Dauer des Delirs korreliert mit den kognitiven Defiziten nach einem Jahr.',
      },
      {
        text: 'Frühmobilisation ist bei beatmeten Patienten grundsätzlich kontraindiziert.',
        correct: false,
        explanation: 'Unter Sicherheitskriterien ist sie auch beatmet möglich und verkürzt Delir und Beatmung.',
      },
      {
        text: 'Intensivtagebücher können posttraumatische Symptome vermindern.',
        correct: true,
        explanation: 'Sie füllen Erinnerungslücken und helfen, Wahnerinnerungen einzuordnen.',
      },
    ],
  },
  {
    id: 'ie-sba-pankreatitis-ercp',
    type: 'sba',
    stem: 'Ein Patient mit biliärer Pankreatitis hat Fieber, Ikterus und steigende Cholestaseparameter. Wann ist eine ERCP indiziert?',
    options: [
      'Nie während der akuten Pankreatitis',
      'Innerhalb von 24 h wegen begleitender Cholangitis',
      'Erst nach 4 Wochen',
      'Nur bei Lipase über dem Zehnfachen der Norm',
      'Routinemäßig bei jeder biliären Pankreatitis innerhalb von 6 h',
    ],
    answer: 1,
    explanation:
      'Fieber, Ikterus und Cholestase sprechen für eine Cholangitis; dann ist eine ERCP innerhalb von 24 h indiziert. Ohne Cholangitis bringt eine frühe ERCP keinen Vorteil. Die Lipasehöhe ist kein Kriterium.',
  },
  {
    id: 'ie-sba-smr',
    type: 'sba',
    stem: 'Auf einer Intensivstation sterben im Jahr 60 von 400 Patienten. Die Summe der mit SAPS II vorhergesagten Sterbewahrscheinlichkeiten beträgt 80. Wie lautet die standardisierte Mortalitätsrate?',
    options: ['0,15', '0,75', '1,33', '0,2', '6,7'],
    answer: 1,
    explanation:
      'SMR = beobachtete / erwartete Todesfälle = 60 / 80 = 0,75. Ob die Station damit signifikant besser ist, hängt vom Konfidenzintervall ab, hier etwa 0,57–0,97.',
  },
  {
    id: 'ie-sba-dexmedetomidin',
    type: 'sba',
    stem: 'Ein frisch extubierter Patient ist agitiert, aber kooperationsfähig; er soll ohne Atemdepression sediert werden. Welches Mittel ist am besten geeignet?',
    options: ['Midazolam-Bolus', 'Dexmedetomidin als Infusion ohne Bolus', 'Propofol 4 mg/kg/h', 'Haloperidol hochdosiert', 'Thiopental'],
    answer: 1,
    explanation:
      'α₂-Agonisten sedieren ohne wesentliche Atemdepression, der Patient bleibt erweckbar. Ein Bolus wird wegen Bradykardie und biphasischer Blutdruckwirkung vermieden. Midazolam fördert das Delir, hohe Propofoldosen gefährden die Atmung des extubierten Patienten.',
  },
]

export default questions
