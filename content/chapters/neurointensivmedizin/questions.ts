import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'ni-mtf-1',
    type: 'mtf',
    stem: 'Zur Vermeidung sekundärer Hirnschäden:',
    items: [
      {
        text: 'Kurze Hypotensionsepisoden verschlechtern das Ergebnis nach Hirnschädigung.',
        correct: true,
        explanation: 'Ebenso Hypoxie.',
      },
      {
        text: 'Fieber ist bei akuter Hirnschädigung ohne Bedeutung.',
        correct: false,
        explanation: 'Es steigert den Stoffwechsel und verschlechtert das Ergebnis.',
      },
      {
        text: 'Hyponatriämie verstärkt das Hirnödem.',
        correct: true,
        explanation: 'Natrium wird im oberen Normbereich gehalten.',
      },
      {
        text: 'Hyperglykämie verschlechtert ischämisches Hirngewebe.',
        correct: true,
        explanation: 'Normoglykämie ist Ziel.',
      },
      {
        text: 'Nichtkonvulsive Anfälle werden durch kontinuierliches EEG erkannt.',
        correct: true,
        explanation: 'Klinisch oft unsichtbar.',
      },
    ],
  },
  {
    id: 'ni-mtf-2',
    type: 'mtf',
    stem: 'Zum Neuromonitoring:',
    items: [
      {
        text: 'Die Ventrikeldrainage kann den ICP messen und Liquor ablassen.',
        correct: true,
        explanation: 'Nachteil: Infektionsrisiko.',
      },
      {
        text: 'Parenchymsonden erlauben eine Liquordrainage.',
        correct: false,
        explanation: 'Sie messen nur.',
      },
      {
        text: 'Behandelt wird ab einem ICP von etwa 22 mmHg.',
        correct: true,
        explanation: 'Therapieschwelle.',
      },
      {
        text: 'Ein Hirngewebs-pO₂ unter etwa 20 mmHg spricht für eine Hypoxie des Gewebes.',
        correct: true,
        explanation: 'Teil des multimodalen Monitorings.',
      },
      {
        text: 'Ein CPP über 90 mmHg durch Vasopressoren verbessert regelhaft das Ergebnis.',
        correct: false,
        explanation: 'Er erhöht das Risiko eines Lungenversagens.',
      },
    ],
  },
  {
    id: 'ni-mtf-3',
    type: 'mtf',
    stem: 'Zur Stufentherapie des Hirndrucks:',
    items: [
      {
        text: 'Oberkörperhochlagerung um etwa 30° mit gerader Kopfhaltung gehört zur Basis.',
        correct: true,
        explanation: 'Fördert den venösen Abfluss.',
      },
      {
        text: 'Hyperventilation auf einen paCO₂ von 25 mmHg ist erste Maßnahme.',
        correct: false,
        explanation: 'Erst Stufe 2, und nur milde (32–35 mmHg).',
      },
      {
        text: 'Osmotherapie und Liquordrainage gehören zur ersten Stufe.',
        correct: true,
        explanation: 'Nach Ausschöpfen der Basis.',
      },
      {
        text: 'Die Dekompressionskraniektomie senkt den ICP zuverlässig.',
        correct: true,
        explanation: 'Oft um den Preis schwerer Behinderung.',
      },
      {
        text: 'Glukokortikoide werden beim traumatischen Hirnödem empfohlen.',
        correct: false,
        explanation: 'Sie sind beim Trauma schädlich.',
      },
    ],
  },
  {
    id: 'ni-mtf-4',
    type: 'mtf',
    stem: 'Zur Rekanalisation beim ischämischen Schlaganfall:',
    items: [
      {
        text: 'Die systemische Lyse ist innerhalb von 4,5 h nach Symptombeginn zugelassen.',
        correct: true,
        explanation: 'Später nur mit passender Bildgebung.',
      },
      {
        text: 'Vor der Lyse muss der Blutdruck unter 185/110 mmHg liegen.',
        correct: true,
        explanation: 'Danach 24 h unter 180/105 mmHg.',
      },
      {
        text: 'Die Thrombektomie ist bei Großgefäßverschluss nur bis 3 h möglich.',
        correct: false,
        explanation: 'Bis 6 h, mit Mismatch bis 24 h.',
      },
      {
        text: 'Die Anlage einer arteriellen Kanüle darf die Thrombektomie nicht verzögern.',
        correct: true,
        explanation: 'Time is brain.',
      },
      {
        text: 'Ohne Rekanalisation wird eine Hypertonie bis etwa 220/120 mmHg toleriert.',
        correct: true,
        explanation: 'Die Penumbra ist druckpassiv perfundiert.',
      },
    ],
  },
  {
    id: 'ni-mtf-5',
    type: 'mtf',
    stem: 'Zur Anästhesie bei Thrombektomie:',
    items: [
      {
        text: 'Blutdruckabfälle bei der Einleitung gefährden die Penumbra.',
        correct: true,
        explanation: 'Ihre Autoregulation ist aufgehoben.',
      },
      {
        text: 'Allgemeinanästhesie ist stets kontraindiziert.',
        correct: false,
        explanation: 'Analgosedierung oder Allgemeinanästhesie sind möglich.',
      },
      {
        text: 'Nach erfolgreicher Rekanalisation wird der Blutdruck enger geführt.',
        correct: true,
        explanation: 'Um Reperfusionsblutungen zu vermeiden.',
      },
      {
        text: 'Hypokapnie verbessert die Perfusion der Penumbra.',
        correct: false,
        explanation: 'Sie verengt die Gefäße.',
      },
      {
        text: 'Große Mediainfarkte können raumfordernd anschwellen.',
        correct: true,
        explanation: 'Frühe Dekompression bei Jüngeren.',
      },
    ],
  },
  {
    id: 'ni-mtf-6',
    type: 'mtf',
    stem: 'Zur intrazerebralen Blutung:',
    items: [
      {
        text: 'Eine frühe Senkung des systolischen Drucks auf etwa 140 mmHg wird angestrebt.',
        correct: true,
        explanation: 'Vermindert die Hämatomausdehnung.',
      },
      {
        text: 'Ein systolischer Druck unter 110 mmHg ist vorteilhaft.',
        correct: false,
        explanation: 'Starke Abfälle werden vermieden.',
      },
      {
        text: 'Dabigatran wird mit Idarucizumab antagonisiert.',
        correct: true,
        explanation: 'Spezifisches Antidot.',
      },
      {
        text: 'Vitamin-K-Antagonisten werden mit Prothrombinkomplexkonzentrat und Vitamin K antagonisiert.',
        correct: true,
        explanation: 'Rasche Normalisierung.',
      },
      {
        text: 'Raumfordernde Kleinhirnblutungen werden nie operiert.',
        correct: false,
        explanation: 'Sie werden operativ entlastet.',
      },
    ],
  },
  {
    id: 'ni-mtf-7',
    type: 'mtf',
    stem: 'Zum Status epilepticus:',
    items: [
      {
        text: 'Er liegt bei einem Anfall von mehr als 5 min Dauer vor.',
        correct: true,
        explanation: 'Oder Anfallsserie ohne Erholung.',
      },
      {
        text: 'Mit zunehmender Dauer wirken Benzodiazepine besser.',
        correct: false,
        explanation: 'GABA-A-Rezeptoren werden internalisiert, die Wirkung nimmt ab.',
      },
      {
        text: 'Eine zu niedrige erste Benzodiazepindosis ist ein häufiger Grund für Therapieversagen.',
        correct: true,
        explanation: 'Ausreichend dosieren.',
      },
      {
        text: 'Bei Verdacht auf Alkoholabusus wird Thiamin vor Glukose gegeben.',
        correct: true,
        explanation: 'Wernicke-Prophylaxe.',
      },
      {
        text: 'Eine Hypoglykämie wird früh ausgeschlossen.',
        correct: true,
        explanation: 'Behandelbare Ursache.',
      },
    ],
  },
  {
    id: 'ni-mtf-8',
    type: 'mtf',
    stem: 'Zur Therapie des Status epilepticus:',
    items: [
      {
        text: 'Lorazepam 0,1 mg/kg i.v. ist eine Option der ersten Stufe.',
        correct: true,
        explanation: 'Alternativ Midazolam i.m.',
      },
      {
        text: 'Levetiracetam ist eine Option der zweiten Stufe.',
        correct: true,
        explanation: 'Ebenso Valproat und Fosphenytoin.',
      },
      {
        text: 'Valproat ist bei Leberinsuffizienz Mittel der Wahl.',
        correct: false,
        explanation: 'Es wird dort gemieden.',
      },
      {
        text: 'Der refraktäre Status erfordert eine Narkose mit EEG-Kontrolle.',
        correct: true,
        explanation: 'Midazolam, Propofol oder Thiopental.',
      },
      {
        text: 'Muskelrelaxanzien beenden die zerebrale Anfallsaktivität.',
        correct: false,
        explanation: 'Sie unterdrücken nur die motorischen Zeichen.',
      },
    ],
  },
  {
    id: 'ni-mtf-9',
    type: 'mtf',
    stem: 'Zum Guillain-Barré-Syndrom:',
    items: [
      {
        text: 'Typisch sind aufsteigende schlaffe Paresen mit Areflexie.',
        correct: true,
        explanation: 'Meist nach Infekt.',
      },
      {
        text: 'Glukokortikoide sind die Therapie der Wahl.',
        correct: false,
        explanation: 'Sie wirken nicht; IVIG oder Plasmapherese.',
      },
      {
        text: 'Die autonome Beteiligung kann Arrhythmien bis zur Asystolie verursachen.',
        correct: true,
        explanation: 'Engmaschiges Monitoring.',
      },
      {
        text: 'Succinylcholin ist kontraindiziert.',
        correct: true,
        explanation: 'Hyperkaliämiegefahr.',
      },
      {
        text: 'IVIG und Plasmapherese sind etwa gleich wirksam.',
        correct: true,
        explanation: 'Kombination ohne Zusatznutzen.',
      },
    ],
  },
  {
    id: 'ni-mtf-10',
    type: 'mtf',
    stem: 'Zur myasthenen und cholinergen Krise:',
    items: [
      {
        text: 'Aminoglykoside und Magnesium können eine myasthene Krise auslösen.',
        correct: true,
        explanation: 'Sie schwächen die Übertragung.',
      },
      {
        text: 'Die cholinerge Krise zeigt zusätzlich Muskarinzeichen.',
        correct: true,
        explanation: 'Speichelfluss, Miosis, Bradykardie, Durchfall.',
      },
      {
        text: 'Bei cholinerger Krise wird die Dosis der Cholinesterasehemmer erhöht.',
        correct: false,
        explanation: 'Sie werden pausiert.',
      },
      {
        text: 'Die myasthene Krise wird mit IVIG oder Plasmapherese behandelt.',
        correct: true,
        explanation: 'Plus Atemunterstützung.',
      },
      {
        text: 'Hyperkapnie ist ein frühes Zeichen der Ateminsuffizienz.',
        correct: false,
        explanation: 'Sie ist ein Spätzeichen.',
      },
    ],
  },
  {
    id: 'ni-mtf-11',
    type: 'mtf',
    stem: 'Zur respiratorischen Überwachung neuromuskulärer Patienten:',
    items: [
      {
        text: 'Eine Vitalkapazität unter 20 ml/kg spricht für eine Intubation.',
        correct: true,
        explanation: 'Teil der 20/30/40-Regel.',
      },
      {
        text: 'Ein maximaler Inspirationsdruck schwächer als −30 cmH₂O ist ein Warnzeichen.',
        correct: true,
        explanation: 'Teil der 20/30/40-Regel.',
      },
      {
        text: 'Die Pulsoxymetrie zeigt die Gefährdung zuverlässig früh an.',
        correct: false,
        explanation: 'Die Sättigung fällt spät.',
      },
      {
        text: 'Schluckstörung und schwacher Hustenstoß erhöhen das Aspirationsrisiko.',
        correct: true,
        explanation: 'Bulbäre Beteiligung.',
      },
      {
        text: 'Früh und elektiv zu intubieren ist sicherer als in der Erschöpfung.',
        correct: true,
        explanation: 'Vermeidet Notfallintubationen.',
      },
    ],
  },
  {
    id: 'ni-mtf-12',
    type: 'mtf',
    stem: 'Zur ICU-erworbenen Schwäche:',
    items: [
      {
        text: 'Sie umfasst Critical-Illness-Polyneuropathie und -Myopathie.',
        correct: true,
        explanation: 'Oft kombiniert.',
      },
      {
        text: 'Sepsis und Multiorganversagen sind Risikofaktoren.',
        correct: true,
        explanation: 'Ebenso Hyperglykämie und Immobilisation.',
      },
      {
        text: 'Sie beschleunigt die Entwöhnung vom Beatmungsgerät.',
        correct: false,
        explanation: 'Sie verzögert das Weaning.',
      },
      {
        text: 'Frühe Mobilisation wirkt vorbeugend.',
        correct: true,
        explanation: 'Ebenso flache Sedierung.',
      },
      {
        text: 'Längere Relaxierung erhöht das Risiko einer Myopathie.',
        correct: true,
        explanation: 'Besonders zusammen mit Steroiden.',
      },
    ],
  },
  {
    id: 'ni-mtf-13',
    type: 'mtf',
    stem: 'Zu den Voraussetzungen der Feststellung des irreversiblen Hirnfunktionsausfalls:',
    items: [
      {
        text: 'Eine akute schwere Hirnschädigung muss vorliegen.',
        correct: true,
        explanation: 'Primär oder sekundär.',
      },
      {
        text: 'Intoxikationen und Sedativa müssen als Ursache ausgeschlossen sein.',
        correct: true,
        explanation: 'Reversible Ursachen ausschließen.',
      },
      {
        text: 'Ein Schock schließt die Feststellung nicht aus, solange der Blutdruck messbar ist.',
        correct: false,
        explanation: 'Schockzustände sind auszuschließen.',
      },
      {
        text: 'Bei unklarer Medikamentenwirkung kann der Perfusionsstillstand nachgewiesen werden.',
        correct: true,
        explanation: 'Er ist unabhängig von Medikamenten.',
      },
      {
        text: 'Die Reihenfolge der Untersuchungsschritte ist verbindlich.',
        correct: true,
        explanation: 'Laut Richtlinie.',
      },
    ],
  },
  {
    id: 'ni-mtf-14',
    type: 'mtf',
    stem: 'Zur klinischen Untersuchung beim irreversiblen Hirnfunktionsausfall:',
    items: [
      {
        text: 'Im Apnoetest wird ein paCO₂ von mindestens 60 mmHg erreicht.',
        correct: true,
        explanation: 'Ohne Atembewegung.',
      },
      {
        text: 'Spinale Reflexe schließen die Diagnose aus.',
        correct: false,
        explanation: 'Sie sind mit der Diagnose vereinbar.',
      },
      {
        text: 'Ein fehlender Diabetes insipidus widerspricht der Diagnose nicht.',
        correct: true,
        explanation: 'Ebenso normale Temperatur.',
      },
      {
        text: 'Die Pupillen sind lichtstarr und mittelweit bis weit.',
        correct: true,
        explanation: 'Klinisches Ausfallsymptom.',
      },
      {
        text: 'Ein Hustenreflex beim Absaugen ist mit der Diagnose vereinbar.',
        correct: false,
        explanation: 'Er zeigt erhaltene Hirnstammfunktion.',
      },
    ],
  },
  {
    id: 'ni-mtf-15',
    type: 'mtf',
    stem: 'Zum Nachweis der Irreversibilität:',
    items: [
      {
        text: 'Bei primär supratentorieller Läsion ab dem 3. Lebensjahr beträgt die Beobachtungszeit 12 h.',
        correct: true,
        explanation: 'Oder ergänzende Verfahren.',
      },
      {
        text: 'Bei sekundärer Hirnschädigung beträgt sie 72 h.',
        correct: true,
        explanation: 'Z. B. nach Reanimation.',
      },
      {
        text: 'Bei primär infratentorieller Läsion genügt die klinische Untersuchung.',
        correct: false,
        explanation: 'EEG oder Perfusionsnachweis sind obligat.',
      },
      {
        text: 'Ein Null-Linien-EEG muss mindestens 30 min abgeleitet werden.',
        correct: true,
        explanation: 'Standardisiert.',
      },
      {
        text: 'Ein Untersucher genügt für die gesamte Feststellung.',
        correct: false,
        explanation: 'Zwei qualifizierte Fachärzte untersuchen unabhängig.',
      },
    ],
  },
  {
    id: 'ni-mtf-sab',
    type: 'mtf',
    stem: 'Zur Intensivtherapie nach aneurysmatischer Subarachnoidalblutung:',
    items: [
      {
        text: 'Die verzögerte zerebrale Ischämie tritt typischerweise zwischen Tag 4 und 14 auf.',
        correct: true,
        explanation: 'Sie betrifft etwa ein Drittel der Patienten und ist die wichtigste vermeidbare Ursache von Behinderung nach SAB.',
      },
      {
        text: 'Nimodipin verbessert das Ergebnis vor allem, weil es den angiographischen Vasospasmus beseitigt.',
        correct: false,
        explanation:
          'Nimodipin verbessert das Ergebnis, senkt aber die angiographische Spasmusrate kaum; vermutet wird eine neuroprotektive Wirkung.',
      },
      {
        text: 'Eine prophylaktische Hypervolämie senkt die Rate verzögerter Ischämien.',
        correct: false,
        explanation:
          'Die prophylaktische Triple-H-Therapie ist verlassen; sie verursacht Lungenödem und kardiale Dekompensation ohne Nutzen. Ziel ist Euvolämie.',
      },
      {
        text: 'Bei symptomatischer verzögerter Ischämie wird eine induzierte Hypertension eingesetzt.',
        correct: true,
        explanation: 'Meist mit Noradrenalin, schrittweise bis zur Besserung des Defizits; refraktär folgen Spasmolyse oder Angioplastie.',
      },
      {
        text: 'Eine routinemäßige Anfallsprophylaxe mit Phenytoin wird empfohlen.',
        correct: false,
        explanation: 'Phenytoin war in Beobachtungsstudien mit schlechterem Ergebnis verbunden; behandelt werden manifeste Anfälle.',
      },
    ],
  },
  {
    id: 'ni-mtf-meningitis',
    type: 'mtf',
    stem: 'Zur akuten bakteriellen Meningitis beim Erwachsenen:',
    items: [
      {
        text: 'Pneumokokken und Meningokokken sind die häufigsten Erreger.',
        correct: true,
        explanation: 'Listerien kommen bei Älteren, Schwangeren und Immunsupprimierten hinzu, nach Neurochirurgie Staphylokokken und Gramnegative.',
      },
      {
        text: 'Cephalosporine der dritten Generation erfassen Listerien.',
        correct: false,
        explanation: 'Listerien sind gegen Cephalosporine resistent; bei Risiko wird Ampicillin ergänzt.',
      },
      {
        text: 'Dexamethason wird kurz vor oder mit der ersten Antibiotikadosis gegeben.',
        correct: true,
        explanation: '10 mg alle 6 h über vier Tage senken bei Pneumokokkenmeningitis Letalität und Hörverlust; nach begonnener Antibiose ist der Nutzen unklar.',
      },
      {
        text: 'Bei Bewusstseinsstörung wird die Antibiotikagabe bis nach dem CT aufgeschoben.',
        correct: false,
        explanation: 'Das CT vor der Lumbalpunktion ist sinnvoll, Dexamethason und Antibiotika werden aber vorher gegeben. Verzögerung verschlechtert die Prognose.',
      },
      {
        text: 'Ein Liquor-Serum-Glukosequotient unter 0,4 spricht für eine bakterielle Genese.',
        correct: true,
        explanation: 'Typisch sind dazu über 1.000 Zellen/µl, überwiegend Granulozyten, und ein Protein über 100 mg/dl.',
      },
    ],
  },
  {
    id: 'ni-mtf-icp-kurve',
    type: 'mtf',
    stem: 'Zur Interpretation des intrakraniellen Drucks:',
    items: [
      {
        text: 'Überragt der zweite Gipfel der ICP-Pulswelle den ersten, ist die intrakranielle Compliance vermindert.',
        correct: true,
        explanation: 'P2 spiegelt die Hirnelastance; normalerweise ist P1 der höchste Gipfel.',
      },
      {
        text: 'Lundberg-A-Wellen sind harmlose atemabhängige Schwankungen.',
        correct: false,
        explanation: 'A-Wellen sind Plateauwellen auf 50–100 mmHg über Minuten und kündigen eine Einklemmung an; C-Wellen sind harmlos.',
      },
      {
        text: 'Ein positiver Druckreaktivitätsindex (PRx) spricht für gestörte Autoregulation.',
        correct: true,
        explanation: 'Der ICP folgt dann passiv dem arteriellen Druck; Werte über etwa 0,25 sind prognostisch ungünstig.',
      },
      {
        text: 'Glukokortikoide senken den Hirndruck beim Schädel-Hirn-Trauma und verbessern das Ergebnis.',
        correct: false,
        explanation: 'Beim Trauma sind sie schädlich; indiziert sind sie nur beim vasogenen peritumoralen Ödem.',
      },
      {
        text: 'Hyperventilation auf einen paCO₂ unter 30 mmHg ist als Dauertherapie geeignet.',
        correct: false,
        explanation: 'Starke Hypokapnie verursacht zerebrale Ischämie; milde Hyperventilation (32–35 mmHg) dient nur zur Überbrückung.',
      },
    ],
  },
  {
    id: 'ni-sba-1',
    type: 'sba',
    stem: 'Ein 68-jähriger Patient mit Aphasie und Hemiparese seit 2 h hat einen Verschluss der A. cerebri media; Blutdruck 205/115 mmHg, keine Antikoagulation. Was ist das nächste Vorgehen?',
    options: [
      'Lyse sofort ohne Blutdrucksenkung',
      'Blutdruck unter 185/110 mmHg senken, dann Lyse und Thrombektomie',
      'Nur Thrombektomie, Lyse ist kontraindiziert',
      'Blutdruck auf 120/70 mmHg senken',
      'Abwarten bis zur MRT am Folgetag',
    ],
    answer: 1,
    explanation:
      'Vor der Lyse muss der Druck unter 185/110 mmHg liegen. Bei Großgefäßverschluss innerhalb von 6 h folgt die Thrombektomie; zu starke Senkung gefährdet die Penumbra.',
  },
  {
    id: 'ni-sba-2',
    type: 'sba',
    stem: 'Ein Patient krampft seit 8 min; er hat bereits 4 mg Lorazepam i.v. erhalten, der Anfall dauert an. Welcher Schritt folgt?',
    options: [
      'Rocuronium zur Beendigung der Krämpfe',
      'Levetiracetam 60 mg/kg i.v.',
      'Abwarten weiterer 30 min',
      'Haloperidol i.v.',
      'Physostigmin',
    ],
    answer: 1,
    explanation:
      'Benzodiazepinrefraktärer Status: zweites Antiepileptikum wie Levetiracetam, Valproat oder Fosphenytoin. Relaxanzien beenden die zerebrale Aktivität nicht.',
  },
  {
    id: 'ni-sba-3',
    type: 'sba',
    stem: 'Ein Patient mit Guillain-Barré-Syndrom hat eine Vitalkapazität von 15 ml/kg, einen maximalen Inspirationsdruck von −20 cmH₂O und normale Blutgase. Was ist angemessen?',
    options: [
      'Abwarten, da die Blutgase normal sind',
      'Elektive Intubation erwägen',
      'Glukokortikoide hochdosiert',
      'Succinylcholin zur Intubation',
      'Verlegung auf Normalstation',
    ],
    answer: 1,
    explanation: 'Zwei Kriterien der 20/30/40-Regel sind erfüllt. Hyperkapnie tritt spät auf; elektiv intubieren, ohne Succinylcholin.',
  },
  {
    id: 'ni-sba-4',
    type: 'sba',
    stem: 'Ein Patient mit Myasthenie unter hoch dosiertem Pyridostigmin wird schwächer und zeigt Speichelfluss, Miosis und Bradykardie. Was ist am wahrscheinlichsten?',
    options: ['Myasthene Krise', 'Cholinerge Krise', 'Guillain-Barré-Syndrom', 'Lambert-Eaton-Syndrom', 'Hypokaliämie'],
    answer: 1,
    explanation:
      'Schwäche plus muskarinerge Zeichen bei Überdosis von Cholinesterasehemmern sprechen für eine cholinerge Krise; die Hemmer werden pausiert.',
  },
  {
    id: 'ni-sba-5',
    type: 'sba',
    stem: 'Nach Reanimation mit hypoxischer Hirnschädigung soll bei einem Erwachsenen der irreversible Hirnfunktionsausfall festgestellt werden. Welche Mindestbeobachtungszeit gilt ohne ergänzende Verfahren?',
    options: ['6 h', '12 h', '24 h', '72 h', 'keine'],
    answer: 3,
    explanation:
      'Bei sekundärer Hirnschädigung ab dem 3. Lebensjahr beträgt die Beobachtungszeit 72 h, sofern kein ergänzendes Verfahren die Irreversibilität belegt.',
  },
  {
    id: 'ni-sba-natrium-sab',
    type: 'sba',
    stem: 'Am sechsten Tag nach Coiling eines Aneurysmas fällt das Serumnatrium auf 127 mmol/l. Die Patientin ist polyurisch, der Hämatokrit steigt, sie wird somnolent. Welche Maßnahme ist am ehesten richtig?',
    options: [
      'Flüssigkeitsrestriktion auf 800 ml/d',
      'Isotone oder hypertone Kochsalzlösung, Euvolämie anstreben, gegebenenfalls Fludrocortison',
      'Desmopressin',
      'Furosemid und freie Wasserzufuhr',
      'Nimodipin absetzen',
    ],
    answer: 1,
    explanation:
      'Polyurie und Hämokonzentration sprechen für ein zerebrales Salzverlustsyndrom mit Hypovolämie. Restriktion wäre beim SIADH richtig, verschlechtert hier aber die verzögerte Ischämie. Desmopressin verstärkt die Hyponatriämie, Nimodipin wird fortgeführt.',
  },
  {
    id: 'ni-sba-tcd',
    type: 'sba',
    stem: 'Nach SAB misst der transkranielle Doppler in der A. cerebri media 180 cm/s, in der extrakraniellen A. carotis interna 90 cm/s. Der Patient erhält Noradrenalin und hat 38,9 °C Fieber. Wie ist der Befund einzuordnen?',
    options: [
      'Schwerer Vasospasmus, sofortige Angioplastie',
      'Am ehesten Hyperämie, Lindegaard-Index 2',
      'Normalbefund',
      'Zerebraler Kreislaufstillstand',
      'Leichter Vasospasmus mit Index 4',
    ],
    answer: 1,
    explanation:
      'Der Lindegaard-Index beträgt 180/90 = 2. Unter 3 spricht er für erhöhten Gesamtfluss, etwa durch Hypertension und Fieber, nicht für einen Spasmus. Ein Spasmus würde nur die intrakranielle Geschwindigkeit erhöhen.',
  },
  {
    id: 'ni-sba-hsv',
    type: 'sba',
    stem: 'Eine 54-Jährige wird mit Fieber, Wesensänderung, Aphasie und einem fokalen Anfall aufgenommen. Das MRT zeigt eine Signalanhebung im linken Temporallappen. Was ist der dringlichste Schritt?',
    options: [
      'PCR-Ergebnis abwarten, dann behandeln',
      'Aciclovir 10 mg/kg alle 8 h sofort beginnen',
      'Hochdosiert Glukokortikoide allein',
      'Ceftriaxon allein',
      'Stereotaktische Biopsie vor jeder Therapie',
    ],
    answer: 1,
    explanation:
      'Das Bild entspricht einer Herpes-simplex-Enzephalitis. Unbehandelt liegt die Letalität bei etwa 70 %; Aciclovir wird bei Verdacht sofort gegeben. Bis zum Ausschluss einer bakteriellen Meningitis werden oft zusätzlich Antibiotika gegeben, Ceftriaxon allein deckt die Virusinfektion aber nicht ab.',
  },
]

export default questions
