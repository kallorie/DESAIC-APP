import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'neuroanaesthesie',
  title: 'Anästhesie in der Neurochirurgie',
  summary:
    'Hirndruck und Perfusion, Anästhetika und Gehirn, Osmotherapie, Tumorchirurgie, Wachkraniotomie, Aneurysma und SAB, sitzende Position, Hypophyse und Natriumstörungen',
  syllabus: ['special.neuro'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 73 Anästhesie in der Neurochirurgie', pages: '1115–1158' },
    { book: 'morgan', chapter: 'Kap. 26 Neurophysiology & Anesthesia' },
    { book: 'morgan', chapter: 'Kap. 27 Anesthesia for Neurosurgery' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
