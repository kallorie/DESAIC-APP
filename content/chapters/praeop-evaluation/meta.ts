import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'praeop-evaluation',
  title: 'Präoperative Evaluation und Prämedikation',
  summary: 'Risikoeinschätzung, ASA, RCRI und Biomarker, pulmonales Risiko, gezielte Diagnostik, Dauermedikation, Nüchternheit, Prämedikation und Aufklärung, Risikomodifikation und Anästhesieanamnese',
  syllabus: ['anaes.preop'],
  sources: [
    { book: 'dgai_preop', chapter: 'Empfehlungen A–C, Tab. 1–11, Abb. 1–4', pages: '240–265' },
    { book: 'zwissler', chapter: 'Kap. 1 Anästhesiologische Visite', pages: '29–42' },
    { book: 'zwissler', chapter: 'Kap. 2 Beurteilung des Patienten: Kardiovaskuläres System', pages: '43–75' },
    { book: 'zwissler', chapter: 'Kap. 35 Medikamentöse Prämedikation', pages: '658–661' },
    { book: 'zwissler', chapter: 'Kap. 38 Prä- und perioperative Aspirationsprophylaxe', pages: '674–676' },
    { book: 'morgan', chapter: 'Kap. 18 Preoperative Assessment, Premedication, & Perioperative Documentation', pages: '295–310' },
    { book: 'morgan', chapter: 'Kap. 21 Anesthesia for Patients with Cardiovascular Disease', pages: '935' },
  ],
  minutes: 60,
  practiceMinutes: 35,
  version: 2,
}

export default meta
