import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'geriatrische-patienten',
  title: 'Anästhesie bei geriatrischen Patienten',
  summary: 'Altersphysiologie, Pharmakologie, Frailty, Hämodynamik, postoperatives Delir, Polypharmazie und Femurfraktur',
  syllabus: ['special.geriatric'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 90 Anästhesie bei geriatrischen Patienten', pages: '1547–1563' },
    { book: 'zwissler', chapter: 'Kap. 86 Anästhesie bei Eingriffen am Bewegungsapparat (Schenkelhalsfraktur)', pages: '1453–1460' },
    { book: 'morgan', chapter: 'Kap. 43 Geriatric Anesthesia' },
    { book: 'dgai_preop', chapter: 'A.1.1.5 Frailty, Abschnitt neurokognitive Störungen', pages: '243–246' },
    { book: 'eeg2', chapter: 'Altersabhängige EEG-Signaturen und Burst Suppression' },
  ],
  minutes: 40,
  version: 1,
}

export default meta
