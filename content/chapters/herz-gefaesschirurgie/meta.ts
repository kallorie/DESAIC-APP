import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'herz-gefaesschirurgie',
  title: 'Anästhesie in der Herz- und Gefäßchirurgie',
  summary: 'Extrakorporale Zirkulation, Antikoagulation, Klappenvitien, Entwöhnung von der HLM, TEE, Aorten- und Karotischirurgie',
  syllabus: ['special.cardiac'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 77 Anästhesie in der Chirurgie des Herzens und der herznahen Gefäße', pages: '1204–1249' },
    { book: 'zwissler', chapter: 'Kap. 78 Anästhesie in der Gefäßchirurgie', pages: '1250–1286' },
    { book: 'zwissler', chapter: 'Kap. 96 Anästhesie bei Patienten mit Erkrankungen der Herzklappen', pages: '1596–1604' },
    { book: 'morgan', chapter: 'Kap. 22 Anesthesia for Cardiovascular Surgery' },
  ],
  minutes: 35,
  practiceMinutes: 25,
  version: 1,
}

export default meta
