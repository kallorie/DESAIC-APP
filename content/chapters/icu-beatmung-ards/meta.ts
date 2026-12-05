import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'icu-beatmung-ards',
  title: 'Respiratorisches Versagen, Beatmung und ARDS',
  summary: 'Typ-I- und Typ-II-Versagen, Beatmungsformen, lungenprotektive Beatmung, ARDS, High-Flow, NIV und Entwöhnung',
  syllabus: ['icu.resp'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 135 Respiratorische Insuffizienz', pages: '1961–1974' },
    { book: 'zwissler', chapter: 'Kap. 136 Maschinelle Beatmung und Weaning', pages: '1975–2006' },
    { book: 'morgan', chapter: 'Kap. 57 Common Clinical Concerns in Critical Care Medicine; Kap. 58 Inhalation Therapy & Mechanical Ventilation' },
  ],
  minutes: 50,
  version: 1,
}

export default meta
