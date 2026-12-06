import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'praeop-evaluation',
  title: 'Präoperative Evaluation und Prämedikation',
  summary: 'Risikoeinschätzung, ASA, RCRI und Biomarker, pulmonales Risiko, gezielte Diagnostik, Dauermedikation, Nüchternheit, Prämedikation und Aufklärung',
  syllabus: ['anaes.preop'],
  sources: [
    { book: 'dgai_preop', chapter: 'Empfehlungen A–C, Tab. 1–11, Abb. 1–4', pages: '240–265' },
    { book: 'zwissler', chapter: 'Kap. 1 Anästhesiologische Visite', pages: '3–16' },
    { book: 'zwissler', chapter: 'Kap. 2 Beurteilung des Patienten: Kardiovaskuläres System', pages: '17–50' },
    { book: 'zwissler', chapter: 'Kap. 35 Medikamentöse Prämedikation', pages: '647–650' },
    { book: 'zwissler', chapter: 'Kap. 38 Prä- und perioperative Aspirationsprophylaxe', pages: '665–667' },
    { book: 'morgan', chapter: 'Kap. 18 Preoperative Assessment, Premedication, & Perioperative Documentation', pages: '295–310' },
    { book: 'morgan', chapter: 'Kap. 21 Anesthesia for Patients with Cardiovascular Disease', pages: '935' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
