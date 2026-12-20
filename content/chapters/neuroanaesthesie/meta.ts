import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'neuroanaesthesie',
  title: 'Anästhesie in der Neurochirurgie',
  summary:
    'Hirndruck und Perfusion, Anästhetika und Gehirn, Osmotherapie, Tumorchirurgie, Wachkraniotomie, Aneurysma und SAB, sitzende Position, Hypophyse und Natriumstörungen, Eingriffe an Wirbelsäule und Rückenmark mit Neuromonitoring, Epilepsiechirurgie und tiefe Hirnstimulation',
  syllabus: ['special.neuro'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 73 Anästhesie in der Neurochirurgie', pages: '1105–1148' },
    { book: 'morgan', chapter: 'Kap. 26 Neurophysiology & Anesthesia' },
    { book: 'morgan', chapter: 'Kap. 27 Anesthesia for Neurosurgery' },
    { book: 'zwissler', chapter: 'Kap. 74 Anästhesie bei Eingriffen an der Wirbelsäule', pages: '1149–1166' },
    { book: 'morgan', chapter: 'Kap. 37 Anesthesia for Patients with Neuromuscular Disease' },
  ],
  minutes: 45,
  practiceMinutes: 55,
  version: 2,
}

export default meta
