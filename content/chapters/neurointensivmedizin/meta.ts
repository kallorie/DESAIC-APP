import type { ChapterMeta } from "../../../src/content/types";

const meta: ChapterMeta = {
  id: "neurointensivmedizin",
  title: "Neurointensivmedizin",
  summary:
    "Neuromonitoring und Stufentherapie des Hirndrucks, ischämischer Schlaganfall und intrazerebrale Blutung, Status epilepticus, Guillain-Barré-Syndrom, myasthene Krise, ICU-erworbene Schwäche und Feststellung des irreversiblen Hirnfunktionsausfalls",
  syllabus: ["icu.neuro"],
  sources: [
    {
      book: "zwissler",
      chapter: "Kap. 151 Feststellung des irreversiblen Hirnfunktionsausfalls",
      pages: "2175 ff.",
    },
    {
      book: "zwissler",
      chapter: "Kap. 73 Anästhesie in der Neurochirurgie",
      pages: "1115–1158",
    },
    { book: "morgan", chapter: "Kap. 27 Anesthesia for Neurosurgery" },
    {
      book: "morgan",
      chapter:
        "Kap. 28 Anesthesia for Patients with Neurological & Psychiatric Diseases",
    },
    {
      book: "morgan",
      chapter: "Kap. 29 Anesthesia for Patients with Neuromuscular Disease",
    },
  ],
  minutes: 50,
  version: 1,
};

export default meta;
