import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'kinderanaesthesie',
  title: 'Kinderanästhesie',
  summary: 'Anatomie und Physiologie des Kindes, Nüchternheit, Rechenregeln, Einleitung, Laryngospasmus, Frühgeborene, Kaudalblock und Fehlbildungen',
  syllabus: ['special.paediatric'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 89 Anästhesie bei Kindern', pages: '1507–1546' },
    { book: 'zwissler', chapter: 'Kap. 62 Periphere Regionalanästhesie im Kindesalter', pages: '943–946' },
    { book: 'morgan', chapter: 'Kap. 42 Pediatric Anesthesia' },
  ],
  minutes: 60,
  version: 1,
}

export default meta
