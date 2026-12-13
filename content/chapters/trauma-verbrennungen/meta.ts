import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'trauma-verbrennungen',
  title: 'Trauma und Verbrennungen',
  summary:
    'Schockraum und Primary Survey, hämorrhagischer Schock, traumainduzierte Koagulopathie, Schädel-Hirn-Trauma, Thorax- und Beckentrauma, Verbrennungen, Inhalationstrauma und Elektrounfall',
  syllabus: ['special.trauma'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 87 Anästhesie des vitalbedrohten Traumapatienten', pages: '1467–1488' },
    {
      book: 'zwissler',
      chapter: 'Kap. 88 Anästhesie in der Verbrennungschirurgie und plastisch-rekonstruktiven Chirurgie',
      pages: '1489–1506',
    },
    { book: 'morgan', chapter: 'Kap. 39 Anesthesia for Trauma & Emergency Surgery' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
