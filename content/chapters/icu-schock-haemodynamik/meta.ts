import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'icu-schock-haemodynamik',
  title: 'Schock und hämodynamisches Monitoring',
  summary: 'Schockformen, Sauerstoffangebot und Laktat, Monitoring, Volumenreagibilität, Vasopressoren, kardiogener Schock und Anaphylaxie',
  syllabus: ['icu.shock'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 137–141 Kreislaufinsuffizienz', pages: '2007–2040' },
    { book: 'zwissler', chapter: 'Kap. 27 Kardiozirkulatorisches und respiratorisches Monitoring', pages: '489–520' },
    { book: 'zwissler', chapter: 'Kap. 24 Herz-Kreislauf-wirksame Medikamente', pages: '417–442' },
    { book: 'morgan', chapter: 'Kap. 5 Cardiovascular Monitoring; Kap. 14 Adrenergic Agonists; Kap. 57 Critical Care' },
  ],
  minutes: 50,
  version: 1,
}

export default meta
