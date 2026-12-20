import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'geriatrische-patienten',
  title: 'Anästhesie bei geriatrischen Patienten',
  summary: 'Altersphysiologie, Pharmakologie, Frailty, Hämodynamik, postoperatives Delir, Polypharmazie, Femurfraktur, Demenz und Einwilligungsfähigkeit, Sturzrisiko, Sarkopenie und Prähabilitation',
  syllabus: ['special.geriatric'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 90 Anästhesie bei geriatrischen Patienten', pages: '1528–1546' },
    { book: 'zwissler', chapter: 'Kap. 86 Anästhesie bei Eingriffen am Bewegungsapparat (Schenkelhalsfraktur)', pages: '1423–1449' },
    { book: 'morgan', chapter: 'Kap. 43 Geriatric Anesthesia' },
    { book: 'dgai_preop', chapter: 'A.1.1.5 Frailty, Abschnitt neurokognitive Störungen', pages: '243–246' },
    { book: 'eeg2', chapter: 'Altersabhängige EEG-Signaturen und Burst Suppression' },
    { book: 'zwissler', chapter: 'Kap. 4 Anästhesiologische Beurteilung des Patienten: Zentralnervensystem (Demenz)', pages: '95–120' },
    {
      book: 'ewgsop2',
      chapter: 'Sarcopenia: revised European consensus on definition and diagnosis',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30312372/',
    },
  ],
  minutes: 40,
  practiceMinutes: 35,
  version: 2,
}

export default meta
