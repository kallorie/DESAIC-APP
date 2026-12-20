import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'kinderanaesthesie',
  title: 'Kinderanästhesie',
  summary: 'Anatomie und Physiologie des Kindes, Nüchternheit, Rechenregeln, Einleitung, Laryngospasmus, Frühgeborene, Kaudalblock, Fehlbildungen sowie Shuntvitien, Schlafapnoe und neuromuskuläre Erkrankungen',
  syllabus: ['special.paediatric'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 89 Anästhesie bei Kindern', pages: '1489–1527' },
    { book: 'zwissler', chapter: 'Kap. 62 Periphere Regionalanästhesie im Kindesalter', pages: '939–942' },
    { book: 'morgan', chapter: 'Kap. 42 Pediatric Anesthesia' },
  ],
  minutes: 50,
  practiceMinutes: 40,
  version: 2,
}

export default meta
