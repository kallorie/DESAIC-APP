import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'uo-mtf-1',
    type: 'mtf',
    stem: 'Zum Kapnoperitoneum:',
    items: [
      {
        text: 'CO₂ wird über das Peritoneum resorbiert.',
        correct: true,
        explanation: 'Atemminutenvolumen muss steigen.',
      },
      {
        text: 'CO₂ ist brennbar.',
        correct: false,
        explanation: 'Es ist nicht brennbar, daher Standardgas.',
      },
      {
        text: 'Der intraabdominelle Druck wird möglichst nicht über 15 mmHg gewählt.',
        correct: true,
        explanation: 'Venöser Rückstrom sonst vermindert.',
      },
      {
        text: 'Die Compliance des respiratorischen Systems sinkt.',
        correct: true,
        explanation: 'Zwerchfell wird nach kranial gedrängt.',
      },
      {
        text: 'Der systemische Gefäßwiderstand sinkt.',
        correct: false,
        explanation: 'Er steigt durch Katecholamine und Vasopressin.',
      },
    ],
  },
  {
    id: 'uo-mtf-2',
    type: 'mtf',
    stem: 'Zur Hämodynamik bei Laparoskopie:',
    items: [
      {
        text: 'Übersteigt der intraabdominelle Druck den Venendruck, sinkt der venöse Rückstrom.',
        correct: true,
        explanation: 'Kompression der V. cava.',
      },
      {
        text: 'Die Peritonealdehnung kann eine Bradykardie auslösen.',
        correct: true,
        explanation: 'Vagaler Reflex.',
      },
      {
        text: 'Die Kopfhochlage begünstigt Hypotonie.',
        correct: true,
        explanation: 'Blut versackt in den Beinen.',
      },
      {
        text: 'Die Urinausscheidung nimmt typischerweise zu.',
        correct: false,
        explanation: 'Sie nimmt ab.',
      },
      {
        text: 'Ein Blutdruckanstieg zu Beginn ist häufig.',
        correct: true,
        explanation: 'Erhöhte Nachlast.',
      },
    ],
  },
  {
    id: 'uo-mtf-3',
    type: 'mtf',
    stem: 'Zu Komplikationen der Laparoskopie:',
    items: [
      {
        text: 'Ein Hautemphysem steigert die CO₂-Aufnahme.',
        correct: true,
        explanation: 'Größere Resorptionsfläche.',
      },
      {
        text: 'Ein Kapnothorax erhöht den Atemwegsdruck.',
        correct: true,
        explanation: 'Und senkt die Sättigung.',
      },
      {
        text: 'Die Carina kann sich nach kranial verschieben und eine endobronchiale Lage verursachen.',
        correct: true,
        explanation: 'Besonders in Kopftieflage.',
      },
      {
        text: 'Ein Kapnothorax muss immer drainiert werden.',
        correct: false,
        explanation: 'Oft genügen PEEP und Drucksenkung; Spannung drainieren.',
      },
      {
        text: 'Ein später Anstieg des petCO₂ kann auf ein Emphysem hinweisen.',
        correct: true,
        explanation: 'Zusätzliche Resorption.',
      },
    ],
  },
  {
    id: 'uo-mtf-4',
    type: 'mtf',
    stem: 'Zur CO₂-Gasembolie bei Laparoskopie:',
    items: [
      {
        text: 'Typisch ist ein plötzlicher Abfall des petCO₂.',
        correct: true,
        explanation: 'Totraumzunahme.',
      },
      {
        text: 'Ein Mühlradgeräusch kann auftreten.',
        correct: true,
        explanation: 'Gas im rechten Herzen.',
      },
      {
        text: 'Die Insufflation wird fortgesetzt, bis die Diagnose gesichert ist.',
        correct: false,
        explanation: 'Sofort beenden.',
      },
      {
        text: 'Linksseitenlage mit Kopftieflage wird empfohlen.',
        correct: true,
        explanation: 'Gas bleibt im rechten Vorhof.',
      },
      {
        text: 'Gefährdet ist besonders die Anlage mit der Verres-Nadel.',
        correct: true,
        explanation: 'Intravasale Insufflation.',
      },
    ],
  },
  {
    id: 'uo-mtf-5',
    type: 'mtf',
    stem: 'Zur steilen Kopftieflage bei robotergestützter Prostatektomie:',
    items: [
      {
        text: 'Die Atemwegsdrücke steigen.',
        correct: true,
        explanation: 'Zwerchfell zusätzlich nach kranial.',
      },
      {
        text: 'Gesichts- und Larynxödem sind möglich.',
        correct: true,
        explanation: 'Venöse Stauung.',
      },
      {
        text: 'Der Augeninnendruck sinkt.',
        correct: false,
        explanation: 'Er steigt durch venöse Stauung.',
      },
      {
        text: 'Vor der Extubation kann ein Nebenluftleck geprüft werden.',
        correct: true,
        explanation: 'Hinweis auf Larynxödem.',
      },
      {
        text: 'Der intrakranielle Druck steigt.',
        correct: true,
        explanation: 'Behinderter venöser Abfluss.',
      },
    ],
  },
  {
    id: 'uo-mtf-6',
    type: 'mtf',
    stem: 'Zur transurethralen Resektion:',
    items: [
      {
        text: 'Monopolare Resektion erfordert elektrolytfreie Spüllösung.',
        correct: true,
        explanation: 'Strom würde sonst abgeleitet.',
      },
      {
        text: 'Glycinlösungen sind hypoosmolar.',
        correct: true,
        explanation: 'Gefahr der Hypoosmolarität.',
      },
      {
        text: 'Bipolare Resektion verwendet isotone Kochsalzlösung.',
        correct: true,
        explanation: 'Keine schwere Hyponatriämie zu erwarten.',
      },
      {
        text: 'Unter bipolarer Resektion ist keine Volumenüberladung möglich.',
        correct: false,
        explanation: 'Hypervolämie bleibt möglich.',
      },
      {
        text: 'Die Einschwemmung steigt mit Spüldruck und Resektionsdauer.',
        correct: true,
        explanation: 'Und mit der Wundfläche.',
      },
    ],
  },
  {
    id: 'uo-mtf-7',
    type: 'mtf',
    stem: 'Zum TUR-Syndrom:',
    items: [
      {
        text: 'Es beginnt oft mit Hypertonie und Bradykardie.',
        correct: true,
        explanation: 'Hypervolämie und Reflex.',
      },
      {
        text: 'Gähnen kann ein frühes Zeichen sein.',
        correct: true,
        explanation: 'Beim wachen Patienten.',
      },
      {
        text: 'Glycin kann vorübergehende Sehstörungen verursachen.',
        correct: true,
        explanation: 'Inhibitorischer Transmitter an der Netzhaut.',
      },
      {
        text: 'Ein Hirnödem entsteht durch Hyperosmolarität.',
        correct: false,
        explanation: 'Durch Hypoosmolarität und Wasserverschiebung in die Zellen.',
      },
      {
        text: 'Unter 120 mmol/l Natrium ist der Verlauf oft schwer.',
        correct: true,
        explanation: 'Hohe Letalität.',
      },
    ],
  },
  {
    id: 'uo-mtf-8',
    type: 'mtf',
    stem: 'Zur Therapie des TUR-Syndroms:',
    items: [
      {
        text: 'Die Resektion wird möglichst rasch beendet.',
        correct: true,
        explanation: 'Weitere Einschwemmung verhindern.',
      },
      {
        text: 'Bei Hypervolämie wird Furosemid gegeben.',
        correct: true,
        explanation: 'Schleifendiuretikum.',
      },
      {
        text: 'Natrium wird innerhalb einer Stunde normalisiert.',
        correct: false,
        explanation: 'Langsame Korrektur gegen osmotische Demyelinisierung.',
      },
      {
        text: 'Bei Krämpfen und schwerer Hyponatriämie wird hypertone Kochsalzlösung gegeben.',
        correct: true,
        explanation: 'Gezielte, begrenzte Anhebung.',
      },
      {
        text: 'Unter 115 mmol/l kann eine Intubation nötig werden.',
        correct: true,
        explanation: 'Krämpfe und Atemstillstand.',
      },
    ],
  },
  {
    id: 'uo-mtf-9',
    type: 'mtf',
    stem: 'Zu Anästhesieverfahren und Komplikationen in der Urologie:',
    items: [
      {
        text: 'Eine Spinalanästhesie bis Th10 eignet sich für transurethrale Eingriffe.',
        correct: true,
        explanation: 'Blase und Prostata.',
      },
      {
        text: 'Schulterschmerz bei TUR kann auf eine Blasenperforation hinweisen.',
        correct: true,
        explanation: 'Intraperitoneale Flüssigkeit reizt das Zwerchfell.',
      },
      {
        text: 'Die Spinalanästhesie verhindert den Obturatorreflex.',
        correct: false,
        explanation: 'Der Nerv wird direkt gereizt.',
      },
      {
        text: 'Ein Obturatoriusblock kann den Reflex verhindern.',
        correct: true,
        explanation: 'Alternativ Relaxierung in Narkose.',
      },
      {
        text: 'Ethanolzusatz zur Spüllösung erlaubt die Abschätzung der Einschwemmung.',
        correct: true,
        explanation: 'Messung in der Ausatemluft.',
      },
    ],
  },
  {
    id: 'uo-mtf-10',
    type: 'mtf',
    stem: 'Zur Lagerung:',
    items: [
      {
        text: 'Druck am Fibulaköpfchen schädigt den N. peroneus communis.',
        correct: true,
        explanation: 'Steinschnittlage.',
      },
      {
        text: 'Lange Steinschnittlage kann Kompartmentsyndrome auslösen.',
        correct: true,
        explanation: 'Hochgelagerte Unterschenkel.',
      },
      {
        text: 'Das Absenken der Beine kann den Blutdruck senken.',
        correct: true,
        explanation: 'Blut versackt.',
      },
      {
        text: 'In Bauchlage wird das Abdomen fest auf die Unterlage gelagert.',
        correct: false,
        explanation: 'Frei lagern, sonst Cava-Kompression und mehr Blutung.',
      },
      {
        text: 'Lange Bauchlage mit Hypotonie und Blutverlust gefährdet den Sehnerv.',
        correct: true,
        explanation: 'Ischämische Optikusneuropathie.',
      },
    ],
  },
  {
    id: 'uo-mtf-11',
    type: 'mtf',
    stem: 'Zur Beach-Chair-Lagerung:',
    items: [
      {
        text: 'Der Armblutdruck überschätzt den Druck in Gehirnhöhe.',
        correct: true,
        explanation: 'Etwa 0,74 mmHg pro cm.',
      },
      {
        text: 'Der Blutdruck wird auf Höhe des äußeren Gehörgangs bezogen.',
        correct: true,
        explanation: 'Referenzpunkt für das Gehirn.',
      },
      {
        text: 'Kontrollierte Hypotension ist unbedenklich.',
        correct: false,
        explanation: 'Schwere Hirnschäden beschrieben.',
      },
      {
        text: 'Venöse Luftembolien sind möglich.',
        correct: true,
        explanation: 'Sitzende Position.',
      },
      {
        text: 'Der Kopf wird höchstens 45 Grad seitlich geneigt.',
        correct: true,
        explanation: 'Karotiden und Vertebralarterien schonen.',
      },
    ],
  },
  {
    id: 'uo-mtf-12',
    type: 'mtf',
    stem: 'Zur pneumatischen Blutsperre:',
    items: [
      {
        text: 'Nach etwa 60 min tritt häufig Tourniquetschmerz auf.',
        correct: true,
        explanation: 'Auch unter Regionalanästhesie.',
      },
      {
        text: 'Nach mehr als 120 min drohen Neuropraxien.',
        correct: true,
        explanation: 'Nervenkompression und Ischämie.',
      },
      {
        text: 'Beim Öffnen steigt der Blutdruck.',
        correct: false,
        explanation: 'Er fällt durch Umverteilung und Mediatoren.',
      },
      {
        text: 'Beim Öffnen steigen petCO₂, Kalium und Laktat.',
        correct: true,
        explanation: 'Ausschwemmung von Metaboliten.',
      },
      {
        text: 'Venenthrombosen in der Extremität sind häufig.',
        correct: true,
        explanation: 'Thromboseprophylaxe wichtig.',
      },
    ],
  },
  {
    id: 'uo-mtf-13',
    type: 'mtf',
    stem: 'Zur Knochenzementreaktion:',
    items: [
      {
        text: 'Sie tritt typischerweise beim Zementieren des Femurschafts auf.',
        correct: true,
        explanation: 'Markraumdruck steigt.',
      },
      {
        text: 'Hypoxie und Hypotonie sind typisch.',
        correct: true,
        explanation: 'Pulmonale Embolisation und Vasodilatation.',
      },
      {
        text: 'Grad 3 entspricht einem Kreislaufstillstand.',
        correct: true,
        explanation: 'Reanimation erforderlich.',
      },
      {
        text: 'Junge, gesunde Patienten sind am stärksten gefährdet.',
        correct: false,
        explanation: 'Alte Patienten mit Fraktur und geringer Reserve.',
      },
      {
        text: 'Vor dem Zementieren wird die FiO₂ erhöht.',
        correct: true,
        explanation: 'Prophylaxe.',
      },
    ],
  },
  {
    id: 'uo-mtf-14',
    type: 'mtf',
    stem: 'Zum Fettemboliesyndrom:',
    items: [
      {
        text: 'Es beginnt typischerweise 24–72 h nach der Fraktur.',
        correct: true,
        explanation: 'Verzögerter Beginn.',
      },
      {
        text: 'Petechien an Thorax, Achseln und Bindehaut sind typisch.',
        correct: true,
        explanation: 'Teil der Trias.',
      },
      {
        text: 'Kortikosteroide sind die etablierte Therapie.',
        correct: false,
        explanation: 'Nutzen nicht belegt; Therapie supportiv.',
      },
      {
        text: 'Frühe Frakturstabilisierung senkt das Risiko.',
        correct: true,
        explanation: 'Weniger Einschwemmung.',
      },
      {
        text: 'Neurologische Störungen gehören zum Bild.',
        correct: true,
        explanation: 'Verwirrtheit bis Koma.',
      },
    ],
  },
  {
    id: 'uo-mtf-15',
    type: 'mtf',
    stem: 'Zum Neuromonitoring in der Wirbelsäulenchirurgie:',
    items: [
      {
        text: 'SSEP prüfen die Hinterstränge.',
        correct: true,
        explanation: 'Versorgt von den hinteren Spinalarterien.',
      },
      {
        text: 'MEP prüfen die motorischen Bahnen.',
        correct: true,
        explanation: 'Versorgungsgebiet der A. spinalis anterior.',
      },
      {
        text: 'Volatile Anästhetika dämpfen MEP stärker als SSEP.',
        correct: true,
        explanation: 'Daher TIVA.',
      },
      {
        text: 'Für MEP wird durchgehend tief relaxiert.',
        correct: false,
        explanation: 'Muskelantwort fiele aus.',
      },
      {
        text: 'Ein Beißblock schützt vor Zungenverletzungen.',
        correct: true,
        explanation: 'Transkranielle Stimulation löst Kaubewegungen aus.',
      },
    ],
  },
  {
    id: 'uo-sba-1',
    type: 'sba',
    stem: 'Bei laparoskopischer Cholezystektomie fallen petCO₂ und Blutdruck abrupt ab, über dem Herzen ist ein Mühlradgeräusch hörbar. Wahrscheinlichste Ursache?',
    options: ['Kapnothorax', 'Gasembolie', 'Hautemphysem', 'Endobronchiale Tubuslage'],
    answer: 1,
    explanation: 'Abfall des petCO₂ durch Totraum.',
  },
  {
    id: 'uo-sba-2',
    type: 'sba',
    stem: 'Ein 75-jähriger Patient wird während einer TUR-Prostata in Spinalanästhesie verwirrt und unruhig. Welche Untersuchung ist am dringendsten?',
    options: ['Troponin', 'Serumnatrium', 'Laktat', 'Blutzucker allein'],
    answer: 1,
    explanation: 'Verdacht auf TUR-Syndrom.',
  },
  {
    id: 'uo-sba-3',
    type: 'sba',
    stem: 'Bei Resektion eines Blasentumors an der Seitenwand in Spinalanästhesie adduziert das Bein ruckartig. Welche Maßnahme verhindert das sicher?',
    options: ['Höhere Spinalanästhesie', 'Blockade des N. obturatorius', 'Mehr Spülflüssigkeit', 'Kopftieflage'],
    answer: 1,
    explanation: 'Reflex durch direkte Nervenreizung.',
  },
  {
    id: 'uo-sba-4',
    type: 'sba',
    stem: 'Patient in Beach-Chair-Lagerung, Manschette am Oberarm, Gehirn 25 cm über dem Messort; gemessener MAP 70 mmHg. Wie hoch ist der MAP in Gehirnhöhe etwa?',
    options: ['70 mmHg', '63 mmHg', '52 mmHg', '45 mmHg'],
    answer: 2,
    explanation: '70 − 25 × 0,74 ≈ 52 mmHg.',
  },
  {
    id: 'uo-sba-5',
    type: 'sba',
    stem: 'Welche Narkoseführung erlaubt die zuverlässigste Ableitung motorisch evozierter Potenziale?',
    options: [
      'Sevofluran 1,5 MAC mit Lachgas',
      'TIVA mit Propofol und Remifentanil ohne Nachrelaxierung',
      'Desfluran mit Rocuronium-Dauerinfusion',
      'Isofluran mit Cisatracurium',
    ],
    answer: 1,
    explanation: 'Volatile und Relaxanzien dämpfen MEP.',
  },
]

export default questions
