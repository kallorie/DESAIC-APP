import type { GlossaryEntry } from "../../glossary.ts";

const entries: GlossaryEntry[] = [
  {
    term: "Ventrikeldrainage",
    aliases: ["EVD", "externe Ventrikeldrainage", "external ventricular drain"],
    chapter: "neurointensivmedizin",
    section: "neuromonitoring-und-stufentherapie-des-hirndrucks",
    short:
      "Katheter in einem Seitenventrikel zur ICP-Messung und Liquorentlastung.",
  },
  {
    term: "Hirngewebs-pO₂",
    aliases: ["PbtO2", "PbtO₂", "brain tissue oxygen"],
    chapter: "neurointensivmedizin",
    section: "neuromonitoring-und-stufentherapie-des-hirndrucks",
    short:
      "Sauerstoffpartialdruck im Hirngewebe, über eine Sonde gemessen; Werte unter etwa 20 mmHg gelten als kritisch.",
  },
  {
    term: "Dekompressionskraniektomie",
    aliases: ["decompressive craniectomy", "Entlastungskraniektomie"],
    chapter: "neurointensivmedizin",
    section: "neuromonitoring-und-stufentherapie-des-hirndrucks",
    short:
      "Entfernung eines großen Schädelknochenanteils zur Senkung eines therapierefraktären Hirndrucks.",
  },
  {
    term: "Penumbra",
    aliases: ["ischaemic penumbra", "ischämische Penumbra"],
    chapter: "neurointensivmedizin",
    section: "ischämischer-schlaganfall-und-intrazerebrale-blutung",
    short:
      "Rettbares, funktionsgestörtes Gewebe um den Infarktkern beim Schlaganfall.",
  },
  {
    term: "Mechanische Thrombektomie",
    aliases: ["Thrombektomie", "mechanical thrombectomy"],
    chapter: "neurointensivmedizin",
    section: "ischämischer-schlaganfall-und-intrazerebrale-blutung",
    short:
      "Kathetergestützte Entfernung eines Thrombus aus einer großen Hirnarterie.",
  },
  {
    term: "Systemische Thrombolyse",
    aliases: ["Thrombolyse", "Lyse", "Tenecteplase"],
    chapter: "neurointensivmedizin",
    section: "ischämischer-schlaganfall-und-intrazerebrale-blutung",
    short:
      "Intravenöse Auflösung eines Thrombus beim ischämischen Schlaganfall innerhalb von 4,5 h.",
  },
  {
    term: "Intrazerebrale Blutung",
    aliases: ["ICB", "intracerebral haemorrhage", "intracerebral hemorrhage"],
    chapter: "neurointensivmedizin",
    section: "ischämischer-schlaganfall-und-intrazerebrale-blutung",
    short:
      "Blutung in das Hirnparenchym, meist hypertensiv oder unter Antikoagulation.",
  },
  {
    term: "Status epilepticus",
    aliases: ["SE", "Anfallsstatus"],
    chapter: "neurointensivmedizin",
    section: "status-epilepticus",
    short:
      "Anfall über 5 min oder Anfallsserie ohne Erholung des Bewusstseins.",
  },
  {
    term: "Nichtkonvulsiver Status epilepticus",
    aliases: ["NCSE", "non-convulsive status"],
    chapter: "neurointensivmedizin",
    section: "status-epilepticus",
    short: "Anfallsaktivität ohne motorische Zeichen, nur im EEG erkennbar.",
  },
  {
    term: "Guillain-Barré-Syndrom",
    aliases: [
      "GBS",
      "Guillain-Barré syndrome",
      "akute inflammatorische demyelinisierende Polyneuropathie",
    ],
    chapter: "neurointensivmedizin",
    section: "neuromuskuläre-erkrankungen-und-icu-erworbene-schwäche",
    short:
      "Akute immunvermittelte Polyradikuloneuritis mit aufsteigender schlaffer Parese.",
  },
  {
    term: "ICU-erworbene Schwäche",
    aliases: [
      "ICU-acquired weakness",
      "Critical-Illness-Polyneuropathie",
      "Critical-Illness-Myopathie",
      "CIP",
      "CIM",
    ],
    chapter: "neurointensivmedizin",
    section: "neuromuskuläre-erkrankungen-und-icu-erworbene-schwäche",
    short:
      "Generalisierte Schwäche nach kritischer Erkrankung durch Polyneuropathie und/oder Myopathie.",
  },
  {
    term: "Irreversibler Hirnfunktionsausfall",
    aliases: ["Hirntod", "IHA", "brain death"],
    chapter: "neurointensivmedizin",
    section: "irreversibler-hirnfunktionsausfall",
    short:
      "Endgültig erloschene Gesamtfunktion von Groß-, Kleinhirn und Hirnstamm; sicheres Todeszeichen.",
  },
  {
    term: "Apnoetest",
    aliases: ["apnoea test", "apnea test"],
    chapter: "neurointensivmedizin",
    section: "irreversibler-hirnfunktionsausfall",
    short:
      "Prüfung des Atemantriebs bei einem paCO₂ von mindestens 60 mmHg im Rahmen der Hirntoddiagnostik.",
  },
];

export default entries;
