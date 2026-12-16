import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'neurointensivmedizin',
  title: 'Neurointensivmedizin',
  summary:
    'Neuromonitoring und Stufentherapie des Hirndrucks, ischämischer Schlaganfall und intrazerebrale Blutung, Intensivphase nach Subarachnoidalblutung, Meningitis und Enzephalitis, Status epilepticus, Guillain-Barré-Syndrom, myasthene Krise, ICU-erworbene Schwäche und Feststellung des irreversiblen Hirnfunktionsausfalls',
  syllabus: ['icu.neuro'],
  sources: [
    {
      book: 'zwissler',
      chapter: 'Kap. 151 Feststellung des irreversiblen Hirnfunktionsausfalls',
      pages: '2175 ff.',
    },
    {
      book: 'zwissler',
      chapter: 'Kap. 73 Anästhesie in der Neurochirurgie',
      pages: '1115–1158',
    },
    {
      book: 'zwissler',
      chapter: 'Kap. 147 Intensivmedizinisch relevante Infektionskrankheiten, Abschn. Meningitis und Hirnabszess',
      pages: '2133–2135',
    },
    { book: 'zwissler', chapter: 'Kap. 28 Zerebrales und spinales Monitoring', pages: '595–610' },
    { book: 'morgan', chapter: 'Kap. 27 Anesthesia for Neurosurgery' },
    {
      book: 'morgan',
      chapter: 'Kap. 28 Anesthesia for Patients with Neurological & Psychiatric Diseases',
    },
    {
      book: 'morgan',
      chapter: 'Kap. 29 Anesthesia for Patients with Neuromuscular Disease',
    },
  ],
  minutes: 75,
  version: 2,
}

export default meta
