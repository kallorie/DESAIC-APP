import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'narkosetiefe-eeg',
  title: 'Narkosetiefe und EEG-Monitoring',
  summary: 'Frontales EEG, Spektrogramm, Signaturen der Anästhetika, Alterseffekte, Indizes, Burst Suppression und EEG-gestützte Narkoseführung',
  syllabus: ['anaes.general'],
  sources: [
    { book: 'eeg1', chapter: 'Part I: Background and Basic Signatures', pages: '937–960' },
    { book: 'eeg2', chapter: 'Part 2: Physiologic Signatures and Active Management', pages: '1595–1618' },
    { book: 'zwissler', chapter: 'Kap. 28 Zerebrales und spinales Monitoring', pages: '521–536' },
  ],
  minutes: 50,
  version: 1,
}

export default meta
