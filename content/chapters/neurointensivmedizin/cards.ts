import type { Flashcard } from "../../../src/content/types";

const cards: Flashcard[] = [
  {
    id: "ni-sekundaer",
    front: "Sekundäre Hirnschäden: Auslöser?",
    back: "Hypoxie, Hypotension, Hyper- und Hypokapnie, Fieber, Hyper- und Hypoglykämie, Hyponatriämie, Anfälle, Hirndruck.",
  },
  {
    id: "ni-evd",
    front: "Ventrikeldrainage vs. Parenchymsonde?",
    back: "EVD misst und drainiert Liquor, Infektionsrisiko. Parenchymsonde misst zuverlässig, kann nicht drainieren.",
  },
  {
    id: "ni-icp-ziele",
    front: "ICP- und CPP-Ziele?",
    back: "Therapie ab ICP etwa 22 mmHg; CPP 60–70 mmHg; höhere CPP-Ziele mit Vasopressoren erhöhen das ARDS-Risiko.",
  },
  {
    id: "ni-multimodal",
    front: "Multimodales Neuromonitoring?",
    back: "Hirngewebs-pO₂ (Ziel über etwa 20 mmHg), kontinuierliches EEG, transkranieller Doppler, Mikrodialyse.",
  },
  {
    id: "ni-stufen",
    front: "Stufentherapie des Hirndrucks?",
    back: "Basis: 30°, Kopf gerade, Sedierung, Normokapnie, Normothermie. Stufe 1: Liquordrainage, Osmotherapie. Stufe 2: paCO₂ 32–35, Relaxierung. Stufe 3: Barbiturate, Hypothermie, Dekompression.",
  },
  {
    id: "ni-dekompression",
    front: "Dekompressionskraniektomie?",
    back: "Senkt den ICP zuverlässig, kann das Überleben verbessern, oft mit schwerer Behinderung; mutmaßlichen Willen berücksichtigen.",
  },
  {
    id: "ni-penumbra",
    front: "Penumbra?",
    back: "Funktionsgestörtes, aber noch rettbares Gewebe um den Infarktkern; druckpassiv perfundiert, geht zeitabhängig in den Infarkt über.",
  },
  {
    id: "ni-lyse",
    front: "Systemische Lyse beim Schlaganfall?",
    back: "Innerhalb von 4,5 h (später nur mit Mismatch-Bildgebung); Blutdruck vorher unter 185/110, danach 24 h unter 180/105 mmHg.",
  },
  {
    id: "ni-mt",
    front: "Mechanische Thrombektomie?",
    back: "Bei Großgefäßverschluss bis 6 h, mit Mismatch bis 24 h. Keine Verzögerung durch Zugänge; Blutdruckabfälle vermeiden.",
  },
  {
    id: "ni-bp-ohne",
    front: "Blutdruck beim Schlaganfall ohne Rekanalisation?",
    back: "Hypertonie bis etwa 220/120 mmHg tolerieren.",
  },
  {
    id: "ni-icb",
    front: "Intrazerebrale Blutung: Blutdruck und Gerinnung?",
    back: "Systolisch etwa 140 mmHg (nicht unter 110); VKA: PPSB + Vitamin K; Dabigatran: Idarucizumab; Xa-Hemmer: PPSB oder Antidot.",
  },
  {
    id: "ni-se-def",
    front: "Status epilepticus: Definition?",
    back: "Anfall über 5 min oder Anfallsserie ohne zwischenzeitliche Erholung des Bewusstseins.",
  },
  {
    id: "ni-se-1",
    front: "Status epilepticus Stufe 1?",
    back: "Benzodiazepin ausreichend dosiert: Lorazepam 0,1 mg/kg i.v., Midazolam 10 mg i.m./intranasal oder Diazepam.",
  },
  {
    id: "ni-se-2",
    front: "Status epilepticus Stufe 2?",
    back: "Levetiracetam 60 mg/kg, Valproat 40 mg/kg oder Fosphenytoin/Phenytoin 20 mg/kg.",
  },
  {
    id: "ni-se-3",
    front: "Refraktärer Status epilepticus?",
    back: "Intubation und Narkose mit Midazolam, Propofol oder Thiopental bis Anfallsfreiheit oder Burst-Suppression im EEG.",
  },
  {
    id: "ni-se-relax",
    front: "Muskelrelaxanzien im Status epilepticus?",
    back: "Beenden nur die motorischen Zeichen, nicht die zerebrale Anfallsaktivität; EEG nötig.",
  },
  {
    id: "ni-ncse",
    front: "Nichtkonvulsiver Status?",
    back: "Nur im EEG erkennbar; an ihn denken bei unklarer Vigilanzminderung nach Anfall oder Hirnschädigung.",
  },
  {
    id: "ni-gbs",
    front: "Guillain-Barré-Syndrom?",
    back: "Aufsteigende schlaffe Parese, Areflexie, oft nach Infekt; Atem- und autonome Beteiligung. IVIG oder Plasmapherese; keine Steroide; kein Succinylcholin.",
  },
  {
    id: "ni-mg-krise",
    front: "Myasthene Krise?",
    back: "Atemversagen oder Schluckstörung bei Myasthenie; Auslöser Infekt, OP, Aminoglykoside, Magnesium. IVIG oder Plasmapherese.",
  },
  {
    id: "ni-chol-krise",
    front: "Cholinerge Krise?",
    back: "Überdosis Cholinesterasehemmer: Schwäche plus Speichelfluss, Miosis, Bradykardie, Durchfall. Hemmer pausieren.",
  },
  {
    id: "ni-2030",
    front: "20/30/40-Regel?",
    back: "VK unter 20 ml/kg, PImax schwächer als −30 cmH₂O, PEmax unter 40 cmH₂O: frühe elektive Intubation erwägen.",
  },
  {
    id: "ni-icuaw",
    front: "ICU-erworbene Schwäche?",
    back: "CIP und CIM nach Sepsis, MOV, Hyperglykämie, Steroiden, Relaxierung; verzögert Weaning. Prävention: flache Sedierung, Mobilisation.",
  },
  {
    id: "ni-iha-def",
    front: "Irreversibler Hirnfunktionsausfall?",
    back: "Endgültig erloschene Gesamtfunktion von Großhirn, Kleinhirn und Hirnstamm bei maschinell erhaltenem Kreislauf; sicheres Todeszeichen.",
  },
  {
    id: "ni-iha-schritte",
    front: "Drei Schritte der Feststellung?",
    back: "1 Voraussetzungen und Ausschluss reversibler Ursachen, 2 klinische Ausfallsymptome, 3 Nachweis der Irreversibilität.",
  },
  {
    id: "ni-iha-klinik",
    front: "Klinische Ausfallsymptome?",
    back: "Koma, lichtstarre Pupillen, fehlende Hirnstammreflexe (Kornea, Okulozephal, Würgen, Husten, Trigeminusschmerz), Apnoe.",
  },
  {
    id: "ni-apnoe",
    front: "Apnoetest?",
    back: "Hypoventilation ab normalem paCO₂ bis mindestens 60 mmHg; jede Atembewegung schließt die Diagnose aus.",
  },
  {
    id: "ni-iha-zeit",
    front: "Beobachtungszeiten ab 3. Lebensjahr?",
    back: "Primär supratentoriell 12 h, sekundär 72 h, jeweils oder ergänzende Verfahren; primär infratentoriell immer EEG oder Perfusionsstillstand.",
  },
  {
    id: "ni-iha-app",
    front: "Ergänzende Verfahren?",
    back: "Null-Linien-EEG über 30 min, erloschene evozierte Potenziale, Perfusionsstillstand (Doppler/Duplex, Szintigraphie, CT-Angiographie).",
  },
  {
    id: "ni-iha-unter",
    front: "Wer stellt fest?",
    back: "Zwei Fachärzte mit mehrjähriger Intensiverfahrung, einer davon Neurologe oder Neurochirurg, unabhängig voneinander.",
  },
  {
    id: "ni-iha-falle",
    front: "Was schließt den Hirnfunktionsausfall nicht aus?",
    back: "Spinale Reflexe, fehlender Diabetes insipidus, normale Temperatur, ausreichender Blutdruck ohne Katecholamine.",
  },
];

export default cards;
