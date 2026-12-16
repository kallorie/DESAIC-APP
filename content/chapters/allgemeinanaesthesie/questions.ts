import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'ga-mtf-komponenten',
    type: 'mtf',
    stem: 'Zu Komponenten und Monitoring der Allgemeinanästhesie:',
    items: [
      { text: 'Opioide senken den MAC-Wert volatiler Anästhetika.', correct: true, explanation: 'Schon niedrige Konzentrationen reduzieren die MAC um 50 % und mehr.' },
      { text: 'Die Kapnographie gehört zum Basismonitoring jeder Allgemeinanästhesie.', correct: true, explanation: 'Sie bestätigt die Tubuslage und überwacht Ventilation und Kreislauf.' },
      { text: 'Die Relaxometrie ist nur bei Risikopatienten erforderlich.', correct: false, explanation: 'Sie wird bei jeder Gabe eines Muskelrelaxans empfohlen, quantitativ.' },
      { text: 'Das Team-Time-out der WHO-Checkliste erfolgt vor dem Hautschnitt.', correct: true, explanation: 'Sign-in vor Einleitung, Time-out vor Schnitt, Sign-out vor Verlassen des Saals.' },
      { text: 'Ein Hypnotikum allein erzeugt in kreislaufverträglicher Dosis zuverlässig Immobilität bei Hautschnitt.', correct: false, explanation: 'Dafür sind sehr hohe Konzentrationen nötig; deshalb die Kombination mit Opioid.' },
    ],
  },
  {
    id: 'ga-mtf-einleitung',
    type: 'mtf',
    stem: 'Zur Narkoseeinleitung beim Erwachsenen:',
    items: [
      { text: 'Der Erfolg der Präoxygenierung wird an der exspiratorischen Sauerstofffraktion gemessen.', correct: true, explanation: 'Ziel FeO₂ ≥ 0,9; die Zeit allein ist kein Maß.' },
      { text: 'Beim älteren Patienten tritt die Wirkung von Propofol schneller ein als beim jungen.', correct: false, explanation: 'Die längere Kreislaufzeit verzögert den Wirkungseintritt; die Dosis wird trotzdem reduziert, weil die Spitzenkonzentration höher ist.' },
      { text: 'Fentanyl erreicht sein Wirkmaximum erst nach 3–5 min.', correct: true, explanation: 'Deshalb wird es vor dem Hypnotikum gegeben.' },
      { text: 'Oberkörperhochlagerung verlängert die Apnoetoleranz bei Adipositas.', correct: true, explanation: 'Sie vergrößert die FRC und vermindert Atelektasen.' },
      { text: 'Die inhalative Einleitung verläuft ohne Exzitationsstadium.', correct: false, explanation: 'Sie durchläuft ein Exzitationsstadium mit erhöhter Reflexbereitschaft und Laryngospasmusgefahr.' },
    ],
  },
  {
    id: 'ga-mtf-tiva',
    type: 'mtf',
    stem: 'Zur totalen intravenösen Anästhesie (TIVA):',
    items: [
      { text: 'TIVA senkt das Risiko für postoperative Übelkeit und Erbrechen.', correct: true, explanation: 'Etwa so stark wie ein einzelnes Antiemetikum.' },
      { text: 'TIVA ist bei Disposition zur malignen Hyperthermie geeignet.', correct: true, explanation: 'Propofol und Opioide sind keine Triggersubstanzen.' },
      { text: 'Bei TIVA zeigt die endtidale Gasmessung die Narkosetiefe an.', correct: false, explanation: 'Propofol wird nicht endtidal gemessen; daher die Gefahr unbemerkter Unterdosierung.' },
      { text: 'In NAP5 war TIVA mit Relaxierung unter den Wachheitsfällen überrepräsentiert.', correct: true, explanation: 'Häufig durch Zufuhrprobleme; prozessiertes EEG wird empfohlen.' },
      { text: 'Die kontextsensitive Halbwertszeit von Remifentanil steigt mit der Infusionsdauer stark an.', correct: false, explanation: 'Sie bleibt durch die Esterasen-Hydrolyse bei 3–4 min.' },
    ],
  },
  {
    id: 'ga-mtf-tci',
    type: 'mtf',
    stem: 'Zur zielgesteuerten Infusion (TCI):',
    items: [
      { text: 'Im Effektmodus überschießt die Plasmakonzentration zu Beginn.', correct: true, explanation: 'Damit das Effektkompartiment schneller erreicht wird; beim älteren Patienten stärkere Hypotonie.' },
      { text: 'Das Marsh-Modell berücksichtigt das Alter.', correct: false, explanation: 'Marsh skaliert nur mit dem Gewicht; Schnider berücksichtigt Alter, Größe, Gewicht und Geschlecht.' },
      { text: 'Das Schnider-Modell hat ein festes zentrales Verteilungsvolumen.', correct: true, explanation: 'Etwa 4,3 l, deshalb kleinere Einleitungsdosen als bei Marsh.' },
      { text: 'Eine konstante Laufrate hält die Propofolkonzentration über Stunden konstant.', correct: false, explanation: 'Die Konzentration steigt weiter, weil sich die peripheren Kompartimente füllen.' },
      { text: 'Das Eleveld-Modell wurde für Kinder, Erwachsene und Adipöse gemeinsam entwickelt.', correct: true, explanation: 'Ein allgemeines Modell über alle Altersgruppen.' },
    ],
  },
  {
    id: 'ga-mtf-ausleitung',
    type: 'mtf',
    stem: 'Zur Ausleitung und Extubation:',
    items: [
      { text: 'Ein TOF-Quotient ≥ 0,9 ist Voraussetzung der Extubation nach Relaxierung.', correct: true, explanation: 'Quantitativ gemessen am M. adductor pollicis.' },
      { text: 'Kopfheben über 5 s schließt eine Restrelaxierung aus.', correct: false, explanation: 'Klinische Tests sind bei TOF-Quotienten von 0,5–0,7 oft schon positiv.' },
      { text: 'Neostigmin wirkt auch bei tiefer Blockade ohne TOF-Antwort.', correct: false, explanation: 'Es braucht eine beginnende Spontanerholung und hat einen Deckeneffekt.' },
      { text: 'Die tiefe Extubation eignet sich nicht bei Aspirationsrisiko.', correct: true, explanation: 'Die Schutzreflexe fehlen noch.' },
      { text: 'Extubationen im Exzitationsstadium erhöhen das Laryngospasmusrisiko.', correct: true, explanation: 'Daher wach oder sicher tief.' },
    ],
  },
  {
    id: 'ga-mtf-zvk',
    type: 'mtf',
    stem: 'Zur Anlage zentralvenöser Katheter:',
    items: [
      { text: 'Ultraschall senkt die Rate an Fehlpunktionen der V. jugularis interna.', correct: true, explanation: 'Er ist dort Standard.' },
      { text: 'Die Katheterspitze sollte tief im rechten Ventrikel liegen.', correct: false, explanation: 'Am Übergang der V. cava superior in den rechten Vorhof.' },
      { text: 'Vor der Dilatation wird die venöse Lage des Drahts bestätigt.', correct: true, explanation: 'Verhindert die Dilatation einer Arterie.' },
      { text: 'Die femorale Lage ist beim Erwachsenen der infektiologisch günstigste Ort.', correct: false, explanation: 'Femoral wird wegen Infektion und Thrombose eher vermieden.' },
      { text: 'Kopftieflage beugt der Luftembolie bei jugulärer Punktion vor.', correct: true, explanation: 'Sie erhöht den Venendruck und füllt die Vene.' },
    ],
  },
  {
    id: 'ga-mtf-fluss',
    type: 'mtf',
    stem: 'Zur Flussrate venöser Zugänge:',
    items: [
      { text: 'Der Fluss steigt mit der vierten Potenz des Radius.', correct: true, explanation: 'Hagen-Poiseuille bei laminarer Strömung.' },
      { text: 'Doppelte Kanülenlänge halbiert den Fluss.', correct: true, explanation: 'Fluss ist umgekehrt proportional zur Länge.' },
      { text: 'Ein Schenkel eines Standard-ZVK fördert mehr als eine 14-G-Kanüle.', correct: false, explanation: 'Der lange, enge Schenkel fördert weniger.' },
      { text: 'Höhere Viskosität senkt den Fluss.', correct: true, explanation: 'Deshalb laufen Erythrozytenkonzentrate langsamer.' },
      { text: 'Druckinfusion hat keinen Einfluss auf den Fluss.', correct: false, explanation: 'Der Fluss steigt mit dem Druckgradienten.' },
    ],
  },
  {
    id: 'ga-mtf-lagerung',
    type: 'mtf',
    stem: 'Zu Lagerungsschäden:',
    items: [
      { text: 'Der N. ulnaris ist der am häufigsten betroffene periphere Nerv.', correct: true, explanation: 'Am Epicondylus medialis, besonders bei Pronation.' },
      { text: 'In der Steinschnittlage ist der N. fibularis communis am Fibulaköpfchen gefährdet.', correct: true, explanation: 'Durch Druck der Beinhalter.' },
      { text: 'Der postoperative Visusverlust nach Bauchlage entsteht meist durch Druck auf den Bulbus.', correct: false, explanation: 'Meist durch ischämische Optikusneuropathie.' },
      { text: 'Abduktion des Arms über 90° dehnt den Plexus brachialis.', correct: true, explanation: 'Besonders mit Außenrotation und Kopfdrehung zur Gegenseite.' },
      { text: 'Ein Kompartmentsyndrom der Unterschenkel ist eine Komplikation langer Steinschnittlagerung.', correct: true, explanation: 'Risiko steigt bei über 4 h und Beinhochlagerung.' },
    ],
  },
  {
    id: 'ga-mtf-ambulant',
    type: 'mtf',
    stem: 'Zur ambulanten Anästhesie:',
    items: [
      { text: 'Patienten der ASA-Klasse III sind grundsätzlich ausgeschlossen.', correct: false, explanation: 'Stabile Begleiterkrankungen sind kein Ausschluss.' },
      { text: 'Eine erwachsene Begleitperson für die erste Nacht ist Voraussetzung.', correct: true, explanation: 'Sie holt ab und bleibt erreichbar.' },
      { text: 'Spontanes Wasserlassen ist nach jeder ambulanten Narkose Entlassungsvoraussetzung.', correct: false, explanation: 'Nur nach rückenmarknaher Anästhesie oder Eingriffen im Beckenbereich.' },
      { text: 'Schmerz und Übelkeit sind häufige Gründe für eine ungeplante Aufnahme.', correct: true, explanation: 'Daher multimodale Analgesie und PONV-Prophylaxe.' },
      { text: 'Im PADSS darf kein Kriterium 0 Punkte haben.', correct: true, explanation: 'Zusätzlich zu mindestens 9 von 10 Punkten.' },
    ],
  },
  {
    id: 'ga-mtf-nora',
    type: 'mtf',
    stem: 'Zur Anästhesie außerhalb des Operationssaals:',
    items: [
      { text: 'Für tiefe Sedierung ist Kapnographie zu fordern.', correct: true, explanation: 'Sie erkennt Apnoe und Hypoventilation früher als die Pulsoxymetrie.' },
      { text: 'Im MRT können ferromagnetische Gegenstände zu Projektilen werden.', correct: true, explanation: 'Nur MR-taugliche Ausstattung.' },
      { text: 'Für Sedierungen außerhalb des OP gelten geringere Ausstattungsstandards.', correct: false, explanation: 'Es gelten dieselben Standards.' },
      { text: 'Eine Sedierung kann ungewollt in eine Allgemeinanästhesie übergehen.', correct: true, explanation: 'Sedierung ist ein Kontinuum.' },
      { text: 'Bei moderater Sedierung reagiert der Patient nur auf Schmerzreize.', correct: false, explanation: 'Er reagiert gezielt auf Ansprache; nur auf Schmerz entspricht tiefer Sedierung.' },
    ],
  },
  {
    id: 'ga-sba-beach',
    type: 'sba',
    stem: 'Bei einer Schulteroperation in Beach-Chair-Position liegt der äußere Gehörgang 25 cm über der Blutdruckmanschette am Oberarm. Der gemessene MAP beträgt 70 mmHg. Wie hoch ist der MAP auf Hirnhöhe ungefähr?',
    options: ['70 mmHg', '64 mmHg', '58 mmHg', '51 mmHg', '45 mmHg'],
    answer: 3,
    explanation:
      'Pro cm Höhendifferenz sinkt der Druck um etwa 0,75 mmHg (1 mmHg ≈ 1,36 cmH₂O). 25 cm entsprechen knapp 19 mmHg, der MAP auf Hirnhöhe liegt also bei etwa 51 mmHg.',
  },
  {
    id: 'ga-sba-massiv',
    type: 'sba',
    stem: 'Welcher Zugang erlaubt bei einer Massivblutung die höchste Flussrate?',
    options: ['18-G-Venenverweilkanüle', 'Distaler Schenkel eines 20 cm langen dreilumigen ZVK', '14-G-Venenverweilkanüle', '20-G-Arterienkanüle', 'Peripher eingeführter zentraler Katheter (PICC)'],
    answer: 2,
    explanation: 'Kurze großlumige periphere Kanülen fördern am meisten; lange enge Lumen wie ZVK-Schenkel und PICC begrenzen den Fluss.',
  },
  {
    id: 'ga-sba-tiva',
    type: 'sba',
    stem: 'Bei welchem Patienten ist eine TIVA einer balancierten Anästhesie am klarsten vorzuziehen?',
    options: [
      'Patient mit bekannter Disposition zur malignen Hyperthermie',
      'Patient mit stabiler KHK zur Leistenhernie',
      'Raucher mit COPD zur Cholezystektomie',
      'Kind mit schwierigem Venenzugang',
      'Patient mit Asthma bronchiale',
    ],
    answer: 0,
    explanation:
      'Volatile Anästhetika sind Triggersubstanzen der malignen Hyperthermie und kontraindiziert. Beim Kind mit schwierigem Zugang ist die inhalative Einleitung oft vorteilhaft; bei KHK, COPD und Asthma sind beide Verfahren möglich.',
  },
  {
    id: 'ga-sba-padss',
    type: 'sba',
    stem: 'Ein Patient nach ambulanter Kniearthroskopie hat stabile Vitalparameter (2), geht sicher (2), hat mäßige Übelkeit (1), akzeptablen Schmerz (2) und mäßige Wundblutung (1). Was folgt?',
    options: [
      'Entlassung möglich, 8 Punkte reichen',
      'Entlassung nicht möglich, weil 9 Punkte nicht erreicht sind',
      'Entlassung möglich, wenn er uriniert hat',
      'Entlassung nur nach zweiter Antiemetikagabe möglich',
      'Stationäre Aufnahme zwingend',
    ],
    answer: 1,
    explanation: 'Die Summe beträgt 8 Punkte; erforderlich sind mindestens 9. Nach Behandlung der Übelkeit und erneuter Beurteilung kann die Entlassung erfolgen.',
  },
  {
    id: 'an-mtf-zugang',
    type: 'mtf',
    stem: 'Zur Anatomie zentralvenöser und arterieller Zugänge:',
    items: [
      { text: 'Die V. jugularis interna liegt meist lateral der A. carotis communis.', correct: true, explanation: 'Lateral und oberflächlich; bei starker Kopfdrehung kann sie die Arterie überlagern.' },
      { text: 'Die V. subclavia ist bei Blutung gut komprimierbar.', correct: false, explanation: 'Sie liegt unter der Klavikula und ist nicht komprimierbar.' },
      { text: 'Im Femoralisdreieck liegt die Vene medial der Arterie.', correct: true, explanation: 'Von lateral: Nerv, Arterie, Vene.' },
      { text: 'Eine Punktion der A. femoralis oberhalb des Leistenbands ist sicherer.', correct: false, explanation: 'Oberhalb droht eine nicht komprimierbare retroperitoneale Blutung.' },
      { text: 'Die linke V. jugularis interna ist wegen des geraderen Verlaufs zur V. cava superior bevorzugt.', correct: false, explanation: 'Rechts ist der Weg gerade; links liegen Ductus thoracicus und eine höher stehende Pleurakuppel.' },
    ],
  },
]

export default questions
