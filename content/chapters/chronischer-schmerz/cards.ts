import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'ch-def',
    front: 'Chronischer Schmerz: Definition?',
    back: 'Länger als 3 Monate oder über die erwartete Heilungszeit hinaus.',
  },
  {
    id: 'ch-prim-sek',
    front: 'Primärer vs. sekundärer chronischer Schmerz?',
    back: 'Primär: eigene Erkrankung (Fibromyalgie, nichtspezifischer Rückenschmerz). Sekundär: Folge einer Grunderkrankung (Tumor, Nervenläsion).',
  },
  {
    id: 'ch-mech',
    front: 'Mechanismen der Chronifizierung?',
    back: 'Periphere und zentrale Sensibilisierung (NMDA), Gliaaktivierung, verminderte absteigende Hemmung, kortikale Reorganisation.',
  },
  {
    id: 'ch-yellow',
    front: 'Yellow Flags?',
    back: 'Katastrophisieren, Angst-Vermeidung, Depression, Arbeitsplatzunzufriedenheit, passive Bewältigung.',
  },
  {
    id: 'ch-iatrogen',
    front: 'Iatrogene Chronifizierung?',
    back: 'Unzureichende Akutschmerztherapie, Eingriffe ohne Konzept, passive Maßnahmen, Opioide ohne Ziel.',
  },
  {
    id: 'ch-np-def',
    front: 'Neuropathischer Schmerz?',
    back: 'Läsion oder Erkrankung des somatosensorischen Systems; brennend, einschießend, Allodynie, Plus- und Minussymptome.',
  },
  {
    id: 'ch-np-ther',
    front: 'Erste Wahl beim neuropathischen Schmerz?',
    back: 'Gabapentin/Pregabalin, Amitriptylin, Duloxetin; lokal Lidocain oder Capsaicin 8 %.',
  },
  {
    id: 'ch-gaba',
    front: 'Gabapentinoide: Wirkung und Nebenwirkungen?',
    back: 'α₂δ-Untereinheit der Calciumkanäle; Schwindel, Müdigkeit, Ödeme; renal anpassen.',
  },
  {
    id: 'ch-tca',
    front: 'Trizyklika in der Schmerztherapie?',
    back: 'Verstärken absteigende Hemmung; anticholinerg, QT, orthostatisch; Vorsicht bei Älteren und Herzkranken.',
  },
  {
    id: 'ch-capsaicin',
    front: 'Capsaicin 8 %?',
    back: 'TRPV1-Agonist, defunktionalisiert Hautnozizeptoren reversibel; bei lokalisiertem neuropathischem Schmerz.',
  },
  {
    id: 'ch-trigeminus',
    front: 'Trigeminusneuralgie?',
    back: 'Sekundenlange elektrisierende Attacken, Triggerzonen; Carbamazepin; mikrovaskuläre Dekompression.',
  },
  {
    id: 'ch-phn',
    front: 'Postzosterische Neuralgie?',
    back: 'Neuropathischer Schmerz nach Zoster; Prävention durch Impfung; Therapie wie neuropathischer Schmerz, lokal Lidocain.',
  },
  {
    id: 'ch-crps',
    front: 'CRPS: Typen?',
    back: 'Typ I ohne, Typ II mit nachweisbarer Nervenläsion; meist nach Trauma oder OP an einer Extremität.',
  },
  {
    id: 'ch-budapest',
    front: 'Budapest-Kriterien?',
    back: 'Unverhältnismäßiger Schmerz; Symptome in ≥ 3 und Befunde in ≥ 2 von 4 Kategorien (sensorisch, vasomotorisch, sudomotorisch/Ödem, motorisch/trophisch); keine bessere Erklärung.',
  },
  {
    id: 'ch-crps-ther',
    front: 'CRPS: Therapie?',
    back: 'Aktivierende Physio- und Ergotherapie, Spiegeltherapie; früh Steroide oder Bisphosphonate; Sympathikusblockaden; Rückenmarkstimulation.',
  },
  {
    id: 'ch-red',
    front: 'Red Flags beim Rückenschmerz?',
    back: 'Fraktur (Trauma, Osteoporose), Tumor (Anamnese, Gewichtsverlust, Nachtschmerz), Infektion (Fieber, i.v.-Drogen), Cauda equina, schweres Defizit.',
  },
  {
    id: 'ch-unspez',
    front: 'Nichtspezifischer Rückenschmerz: Therapie?',
    back: 'Aufklärung, Aktivität, Bewegungstherapie; keine Bettruhe, keine Routinebildgebung.',
  },
  {
    id: 'ch-radikulaer',
    front: 'Radikulärer Schmerz: Vorgehen?',
    back: 'Meist konservativ; epidurale/periradikuläre Steroide kurzfristig; OP bei progredienter Parese oder Cauda equina.',
  },
  {
    id: 'ch-facette',
    front: 'Facettengelenkschmerz?',
    back: 'Diagnose durch Medial-branch-Blockade; Therapie Radiofrequenzdenervation.',
  },
  {
    id: 'ch-migraene',
    front: 'Migräne?',
    back: '4–72 h, einseitig, pulsierend, Übelkeit, Licht- und Lärmempfindlichkeit; Triptane, NSAR; Prophylaxe Betablocker, Topiramat, CGRP-Antikörper.',
  },
  {
    id: 'ch-cluster',
    front: 'Clusterkopfschmerz?',
    back: '15–180 min, einseitig periorbital, Tränen, Rhinorrhö, Unruhe; 100 % O₂, Sumatriptan.',
  },
  {
    id: 'ch-moh',
    front: 'Medikamenteninduzierter Kopfschmerz?',
    back: 'Durch übermäßigen Gebrauch von Akutmedikation; Therapie ist der Entzug.',
  },
  {
    id: 'ch-who',
    front: 'WHO-Stufenschema?',
    back: 'Nichtopioid, schwaches Opioid, starkes Opioid; Ko-Analgetika auf jeder Stufe; nach Zeitplan, oral.',
  },
  {
    id: 'ch-durchbruch',
    front: 'Durchbruchschmerz?',
    back: 'Schmerzspitze trotz Basistherapie; schnell wirksames Opioid, etwa ein Sechstel der Tagesdosis.',
  },
  {
    id: 'ch-rotation',
    front: 'Opioidrotation: wann und wie?',
    back: 'Bei Wirkverlust, Nebenwirkungen, Applikationswechsel, Niereninsuffizienz; über OME umrechnen, 25–50 % reduzieren.',
  },
  {
    id: 'ch-ome',
    front: 'Merkwerte orales Morphinäquivalent?',
    back: 'Morphin i.v. ×3, Hydromorphon ×7,5, Oxycodon ×1,5, Tapentadol ×0,4, Tramadol ×0,1; Fentanyl TD 25 µg/h ≈ 60 mg/d.',
  },
  {
    id: 'ch-oih',
    front: 'Opioidinduzierte Hyperalgesie?',
    back: 'Zunehmender, sich ausbreitender Schmerz trotz steigender Dosis; reduzieren oder rotieren.',
  },
  {
    id: 'ch-ltot',
    front: 'Opioide bei nichttumorbedingtem Schmerz?',
    back: 'Nur mit Ziel, befristet, über 120 mg OME/d nur ausnahmsweise; Risiken Abhängigkeit, Atemdepression, Hypogonadismus, Stürze.',
  },
  {
    id: 'ch-stellatum',
    front: 'Stellatumblockade?',
    back: 'C6/C7; Arm, Kopf, Hals; Horner-Syndrom als Erfolgszeichen; Risiko intravasal, Rekurrensparese, Pneumothorax.',
  },
  {
    id: 'ch-coeliacus',
    front: 'Plexus-coeliacus-Neurolyse?',
    back: 'Prävertebral Th12–L1, mit Alkohol bei Oberbauchtumoren (Pankreas); Hypotonie, Durchfall.',
  },
  {
    id: 'ch-scs',
    front: 'Rückenmarkstimulation?',
    back: 'Epidurale Elektroden über Hintersträngen; neuropathischer Schmerz nach Wirbelsäulen-OP, CRPS, refraktäre Angina; Testphase.',
  },
  {
    id: 'ch-imst',
    front: 'Interdisziplinäre multimodale Schmerztherapie?',
    back: 'Medizin, Psychologie, Physio- und Ergotherapie mit gemeinsamem Konzept; Ziel Funktion und Teilhabe.',
  },
  {
    id: 'ch-cpsp-def',
    front: 'Chronischer postoperativer Schmerz: Definition und Häufigkeit?',
    back: 'Nach OP entstanden oder verstärkt, mindestens 3 Monate, andere Ursachen ausgeschlossen.\nAmputation 30–80 %, Thorakotomie 25–50 %, Mastektomie 20–30 %, Leistenhernie etwa 10 %; stark bei 2–10 %.',
  },
  {
    id: 'ch-cpsp-risiko',
    front: 'Risikofaktoren für chronischen postoperativen Schmerz?',
    back: 'Starker akuter Schmerz (stärkster Prädiktor), präoperativer Schmerz, Nervenläsion, Katastrophisieren, Angst, jüngeres Alter, Bestrahlung, Chemotherapie.',
  },
  {
    id: 'ch-cpsp-praevention',
    front: 'Was senkt das Risiko chronischer postoperativer Schmerzen nachweislich am ehesten?',
    back: 'Regionalverfahren: thorakale Epiduralanalgesie (Thorakotomie), Paravertebralblockade (Brust-OP).\nHinweise: Lidocain i.v., Ketamin. Gabapentinoide: kein Effekt.',
  },
  {
    id: 'ch-phantom',
    front: 'Phantomgefühl, Phantomschmerz, Stumpfschmerz?',
    back: 'Phantomgefühl: fast immer, nicht schmerzhaft.\nPhantomschmerz: 50–80 %, im fehlenden Glied, kortikale Reorganisation.\nStumpfschmerz: im Stumpf, oft Neurom oder Prothese.',
  },
  {
    id: 'ch-nnt',
    front: 'NNT der Mittel gegen neuropathischen Schmerz (Finnerup 2015)?',
    back: 'Trizyklika 3,6; Tramadol 4,7; starke Opioide 4,3; Gabapentin 6,3; SNRI 6,4; Pregabalin 7,7; Capsaicin 8 % 10,6; Botulinumtoxin 1,9.',
  },
  {
    id: 'ch-gabapentinoide-dosis',
    front: 'Gabapentin und Pregabalin: Dosierung und Besonderheiten?',
    back: 'Gabapentin 1.200–3.600 mg/d in 3 Dosen, sättigbare Resorption.\nPregabalin 300–600 mg/d in 2 Dosen, linear.\nBeide renal: Dosis nach Clearance; mit Opioiden Atemdepression; Missbrauch.',
  },
  {
    id: 'ch-tca-nw',
    front: 'Trizyklika in der Schmerztherapie: Nebenwirkungen und Kontraindikationen?',
    back: 'Anticholinerg (Mundtrockenheit, Harnverhalt, Obstipation, Delir), Orthostase, QT-Verlängerung, Sedierung.\nMeiden bei Älteren, KHK, Rhythmusstörungen, Engwinkelglaukom, Prostatahyperplasie.',
  },
  {
    id: 'ch-serotonin',
    front: 'Serotoninsyndrom in der Schmerztherapie: typische Kombinationen?',
    back: 'SNRI, SSRI oder Trizyklika plus Tramadol, Pethidin, Fentanyl, Methylenblau oder Linezolid; MAO-Hemmer plus Pethidin.',
  },
  {
    id: 'ch-oih-abgrenzung',
    front: 'Toleranz oder opioidinduzierte Hyperalgesie?',
    back: 'Toleranz: lokalisiert, bessert sich nach Steigerung.\nHyperalgesie: diffus, zunehmend trotz Steigerung.\nTherapie: reduzieren, rotieren (Methadon, Buprenorphin), Ketamin.',
  },
  {
    id: 'ch-pamora',
    front: 'Opioidbedingte Obstipation: Prophylaxe und Therapie?',
    back: 'Keine Toleranz: Laxans von Beginn an.\nRefraktär: PAMORA (Methylnaltrexon, Naloxegol); kontraindiziert bei mechanischem Ileus.',
  },
  {
    id: 'ch-it-ratio',
    front: 'Morphinäquivalenz nach Applikationsweg?',
    back: 'Oral : intravenös : epidural : intrathekal etwa 300 : 100 : 10 : 1.',
  },
  {
    id: 'ch-scs-praxis',
    front: 'Rückenmarkstimulation: Indikationen und Vorgehen?',
    back: 'Neuropathischer Schmerz nach Wirbelsäulen-OP, CRPS, refraktäre Angina.\nTestphase etwa 1 Woche, Erfolg ab 50 % Reduktion.\nMRT nur kompatibel, bei monopolarer Elektrochirurgie ausschalten.',
  },
  {
    id: 'ch-rf',
    front: 'Facettengelenk: Diagnostik und Therapie?',
    back: 'Blockade der Rami mediales, positiv ab 50–80 % Linderung, oft doppelt bestätigt.\nDann thermische Radiofrequenzdenervation (80–90 °C), Wirkung über Monate.',
  },
]

export default cards
