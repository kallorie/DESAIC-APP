import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'tr-polytrauma',
    front: 'Polytrauma: Definition?',
    back: 'Gleichzeitige Verletzung mehrerer Körperregionen oder Organsysteme, wovon mindestens eine oder die Kombination lebensbedrohlich ist.',
  },
  {
    id: 'tr-abcde',
    front: 'Primary Survey nach ATLS?',
    back: 'A Atemweg mit HWS-Schutz, B Belüftung, C Kreislauf und Blutung, D Neurologie, E Entkleiden und Wärmeerhalt. Behandlung vor Diagnose.',
  },
  {
    id: 'tr-efast',
    front: 'eFAST: was wird gesucht?',
    back: 'Freie Flüssigkeit im Abdomen, Perikarderguss, Pneumothorax und Hämatothorax, direkt am Patienten im Schockraum.',
  },
  {
    id: 'tr-wbct',
    front: 'Ganzkörper-CT beim Polytrauma?',
    back: 'Früh beim ausreichend stabilen Patienten; nicht stabilisierbare Patienten gehen direkt in OP oder Angiographie.',
  },
  {
    id: 'tr-intub-ind',
    front: 'Intubationsindikationen beim Trauma?',
    back: 'Apnoe/Hypoventilation, SpO₂ unter 90 % trotz O₂, GCS unter 9, Atemfrequenz unter 10 oder über 30/min, schwerer Schock, bedrohter Atemweg, Inhalationstrauma.',
  },
  {
    id: 'tr-mils',
    front: 'Intubation bei möglicher HWS-Verletzung?',
    back: 'RSI mit manueller Inline-Stabilisierung durch einen Helfer, vorderer Teil der Halskrause offen, bevorzugt Videolaryngoskop.',
  },
  {
    id: 'tr-einleitung-schock',
    front: 'Narkoseeinleitung im hämorrhagischen Schock?',
    back: 'Stark reduzierte, titrierte Hypnotikadosis; Ketamin kreislaufschonend; Etomidat wegen NNR-Suppression zurückhaltend; Rocuronium oder Succinylcholin.',
  },
  {
    id: 'tr-blutvolumen',
    front: 'Blutvolumen nach Alter?',
    back: 'Erwachsene etwa 70 ml/kg, Kinder 80 ml/kg, Säuglinge 90 ml/kg.',
  },
  {
    id: 'tr-atls-klassen',
    front: 'Blutungsklassen nach ATLS?',
    back: 'I unter 15 %, II 15–30 % (HF ↑, syst. normal), III 30–40 % (Hypotension, Azidose), IV über 40 % (lebensbedrohlich).',
  },
  {
    id: 'tr-schockindex',
    front: 'Schockindex?',
    back: 'Herzfrequenz durch systolischen Blutdruck; normal etwa 0,5–0,7, über 1 spricht für relevanten Volumenmangel.',
  },
  {
    id: 'tr-perm-hypo',
    front: 'Permissive Hypotension?',
    back: 'Systolisch etwa 80–90 mmHg bis zur Blutstillung; kontraindiziert bei SHT und Rückenmarkverletzung.',
  },
  {
    id: 'tr-dcr',
    front: 'Damage Control Resuscitation?',
    back: 'Frühe Blutprodukte in festem Verhältnis, wenig Kristalloide, permissive Hypotension, Gerinnungstherapie und Damage Control Surgery.',
  },
  {
    id: 'tr-dcs',
    front: 'Damage Control Surgery?',
    back: 'Rasche Blutstillung und Kontaminationskontrolle, Stabilisierung auf der Intensivstation, definitive Versorgung nach Tagen.',
  },
  {
    id: 'tr-tic',
    front: 'Traumainduzierte Koagulopathie: Mechanismen?',
    back: 'Gewebstrauma und Schock: Protein-C-Aktivierung, Hyperfibrinolyse, früher Fibrinogenabfall; dazu Verdünnung, Verbrauch, Hypothermie, Azidose, Hypokalzämie.',
  },
  {
    id: 'tr-trias',
    front: 'Letale Trias?',
    back: 'Hypothermie, Azidose und Koagulopathie, die sich gegenseitig verstärken.',
  },
  {
    id: 'tr-rahmen',
    front: 'Rahmenbedingungen der Gerinnung beim Trauma?',
    back: 'Temperatur über 34 °C, pH über 7,2, ionisiertes Ca²⁺ über 0,9 mmol/l, Hb 7–9 g/dl.',
  },
  {
    id: 'tr-txa',
    front: 'Tranexamsäure beim Trauma?',
    back: 'Innerhalb von 3 h: 1 g über 10 min, dann 1 g über 8 h. Spätere Gabe erhöht die Letalität.',
  },
  {
    id: 'tr-fib',
    front: 'Fibrinogen bei Massivblutung?',
    back: 'Ziel über 1,5–2 g/l, Gabe von 3–4 g Konzentrat; fällt als erster Faktor kritisch ab.',
  },
  {
    id: 'tr-ffp-ek',
    front: 'Verhältnis FFP zu EK bei Massivtransfusion?',
    back: '1:2 bis 1:1; Thrombozyten über 100/nl bei Massivblutung oder SHT.',
  },
  {
    id: 'tr-gcs',
    front: 'Glasgow Coma Scale?',
    back: 'Augen 1–4, verbal 1–5, motorisch 1–6; Summe 3–15. 14–15 leicht, 9–13 mittelschwer, 3–8 schwer.',
  },
  {
    id: 'tr-sht-ziele',
    front: 'Zielwerte beim schweren SHT?',
    back: 'SpO₂ über 90 %, systolisch über 90 mmHg (MAD etwa 90), CPP 60–70 mmHg, ICP unter 20–22 mmHg, Normoventilation.',
  },
  {
    id: 'tr-sht-nicht',
    front: 'Was wird beim SHT vermieden?',
    back: 'Hypotension, Hypoxie, hypotone Lösungen, Glukokortikoide, prophylaktische Hyperventilation, Hyperthermie, Hyperglykämie.',
  },
  {
    id: 'tr-neurogen',
    front: 'Neurogener Schock?',
    back: 'Hohe Rückenmarkverletzung (über etwa Th6): Vasodilatation, Hypotension, Bradykardie. Volumen maßvoll, Vasopressoren, Atropin.',
  },
  {
    id: 'tr-thorax-6',
    front: 'Sofort lebensbedrohliche Thoraxverletzungen?',
    back: 'Spannungspneumothorax, massiver Hämatothorax, Perikardtamponade, offener Pneumothorax, instabiler Thorax, Atemwegsverletzung.',
  },
  {
    id: 'tr-spannungs',
    front: 'Spannungspneumothorax unter Beatmung?',
    back: 'Steigende Beatmungsdrücke, Hypoxie, Hypotension, einseitig fehlendes Atemgeräusch. Sofortige Entlastung ohne Röntgen, dann Drainage.',
  },
  {
    id: 'tr-haematothorax',
    front: 'Massiver Hämatothorax: Thorakotomie?',
    back: 'Erwägen bei initial über etwa 1,5 l Blut aus der Drainage oder anhaltend über 200 ml/h.',
  },
  {
    id: 'tr-becken',
    front: 'Instabile Beckenfraktur?',
    back: 'Großer retroperitonealer Blutverlust. Beckengurt auf Höhe der Trochanteren, Beckenzwinge, Packing, Angioembolisation.',
  },
  {
    id: 'tr-verbr-tiefe',
    front: 'Verbrennungstiefe?',
    back: 'I Epidermis; IIa obere Dermis (heilt spontan); IIb tiefe Dermis; III ganze Haut; IV Muskel, Faszie, Knochen.',
  },
  {
    id: 'tr-neuner',
    front: 'Neunerregel beim Erwachsenen?',
    back: 'Kopf 9, je Arm 9, Rumpf vorne 18, hinten 18, je Bein 18, Genitale 1 %. Handfläche etwa 1 %. Nur II.- und III.-gradige Areale.',
  },
  {
    id: 'tr-parkland',
    front: 'Parkland-Formel?',
    back: '4 ml × kg × % KOF balancierte Kristalloide in 24 h; Hälfte in den ersten 8 h ab Unfall, Rest über 16 h. Urin 0,5–1 ml/kg/h.',
  },
  {
    id: 'tr-fluid-creep',
    front: 'Fluid creep?',
    back: 'Zunehmende Überinfusion über die Formel hinaus, z. B. bei Hypotension durch Sedierung. Folgen: Ödeme, Pneumonie, abdominelles Kompartmentsyndrom.',
  },
  {
    id: 'tr-inhalation',
    front: 'Inhalationstrauma: Hinweise und Vorgehen?',
    back: 'Brand in geschlossenem Raum, Bewusstlosigkeit, Gesichts- und Rachenverbrennung, Ruß, Heiserkeit, Stridor. FiO₂ 1,0, frühe Intubation, keine Kortikosteroide.',
  },
  {
    id: 'tr-co',
    front: 'CO-Vergiftung?',
    back: 'CO-Hb täuscht in der Pulsoxymetrie normale Sättigung vor; Diagnose per CO-Oxymetrie. FiO₂ 1,0, bei Koma oder sehr hohen Werten HBO erwägen.',
  },
  {
    id: 'tr-hcn',
    front: 'Cyanidvergiftung bei Rauchgasinhalation?',
    back: 'Schwere Laktatazidose trotz Oxygenierung. Hydroxocobalamin als Mittel der Wahl; 4-DMAP kontraindiziert; nicht mit Thiosulfat zusammen.',
  },
  {
    id: 'tr-elektro',
    front: 'Elektrounfall: Besonderheiten?',
    back: 'Gewebeschaden größer als sichtbar, Formeln unterschätzen den Bedarf; Myoglobinurie, Rhythmusstörungen, Begleitverletzungen, Kompartmentsyndrom.',
  },
  {
    id: 'tr-verbr-relax',
    front: 'Relaxanzien beim Brandverletzten?',
    back: 'Succinylcholin nur in den ersten 24 h, danach Hyperkaliämiegefahr über Monate; Resistenz gegen nichtdepolarisierende Relaxanzien.',
  },
  {
    id: 'tr-baux',
    front: 'Verbrennungsindex?',
    back: 'Alter plus % verbrannte KOF; über etwa 120 ist ein Überleben unwahrscheinlich.',
  },
  {
    id: 'tr-kind-schock',
    front: 'Kompensierter Schock beim Kind?',
    back: 'Der Blutdruck bleibt bis etwa 30 % Blutverlust normal, dann fällt er steil.\nGesteuert wird nach Rekapillarisierungszeit, Herzfrequenz, Hautfarbe und Bewusstsein. Bolus 10 ml/kg, nach zwei Boli Blutprodukte.',
  },
  {
    id: 'tr-kind-anatomie',
    front: 'Anatomische Besonderheiten beim verletzten Kind?',
    back: 'Nachgiebige Brustwand: Lungenkontusion ohne Rippenfraktur, Rippenserienfraktur bedeutet sehr große Gewalt.\nGroßer Kopf: Hyperflexion, Hinterkopf unterpolstern, SCIWORA möglich.\nGroße Oberfläche: schnelle Auskühlung.',
  },
  {
    id: 'tr-kind-praktisch',
    front: 'Zugang und Tranexamsäure beim Kind?',
    back: 'Intraossär nach zwei Fehlversuchen oder 90 s, proximale Tibia.\nTranexamsäure 15 mg/kg über 10 min (max. 1 g), dann 2 mg/kg/h, innerhalb von 3 h.',
  },
  {
    id: 'tr-alter-untertriage',
    front: 'Warum wird der alte Traumapatient übersehen?',
    back: 'Sturz aus dem Stand gilt als geringe Energie, Betablocker und Schrittmacher verhindern die Tachykardie, chronische Hypertonie lässt 110 mmHg normal erscheinen. Folge: Untertriage. Schwelle senken, nach Basendefizit und Laktat steuern.',
  },
  {
    id: 'tr-alter-antikoag',
    front: 'Schädel-Hirn-Trauma unter Antikoagulation?',
    back: 'Frühe Bildgebung, sofortige Aufhebung bei Blutung: PPSB und Vitamin K (VKA), Idarucizumab (Dabigatran), Andexanet alfa oder PPSB (Faktor-Xa-Hemmer). Kontrolle auch bei unauffälligem Erstbefund, weil die Blutung verzögert auftreten kann.',
  },
  {
    id: 'tr-alter-rippen',
    front: 'Rippenfrakturen im Alter?',
    back: 'Jede weitere Rippe erhöht Sterblichkeit und Pneumonierate deutlich. Behandlung: ausreichende Basisanalgesie, Opioide zurückhaltend (Delir), früh Regionalverfahren (PDK, Erector-spinae-Block, paravertebral), Atemtherapie, Mobilisation.',
  },
]

export default cards
