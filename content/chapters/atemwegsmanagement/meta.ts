import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'atemwegsmanagement',
  title: 'Atemwegsmanagement',
  summary: 'Anatomie, Evaluation, Präoxygenierung, Maske und SGA, Laryngoskopie, schwieriger Atemweg, Wachintubation, Koniotomie, Extubation',
  syllabus: ['anaes.airway'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 1 Anästhesiologische Visite', pages: '3–16' },
    { book: 'zwissler', chapter: 'Kap. 41–45 Atemwegshilfen, Masken, Intubation', pages: '697–724' },
    { book: 'zwissler', chapter: 'Kap. 46 Intubation bei Aspirationsrisiko', pages: '725–728' },
    { book: 'zwissler', chapter: 'Kap. 47 Intubation bei schwierigem Atemweg', pages: '729–740' },
    { book: 'morgan', chapter: 'Kap. 19 Airway Management', pages: '309–343' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
