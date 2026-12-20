import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'trauma-verbrennungen',
  title: 'Trauma und Verbrennungen',
  summary:
    'Schockraum und Primary Survey, hämorrhagischer Schock, traumainduzierte Koagulopathie, Schädel-Hirn-Trauma, Thorax- und Beckentrauma, Verbrennungen, Inhalationstrauma und Elektrounfall; das verletzte Kind und das Trauma im Alter',
  syllabus: ['special.trauma'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 87 Anästhesie des vitalbedrohten Traumapatienten', pages: '1450–1471' },
    {
      book: 'zwissler',
      chapter: 'Kap. 88 Anästhesie in der Verbrennungschirurgie und plastisch-rekonstruktiven Chirurgie',
      pages: '1472–1488',
    },
    { book: 'morgan', chapter: 'Kap. 39 Anesthesia for Trauma & Emergency Surgery' },
  ],
  minutes: 40,
  practiceMinutes: 55,
  version: 2,
}

export default meta
