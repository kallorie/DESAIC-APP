import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'innere-endokrin-neuromuskulaer',
  title: 'Neuromuskuläre und endokrine Erkrankungen',
  summary:
    'Myasthenia gravis mit Leventhal-Score, Lambert-Eaton-Syndrom und Succinylcholin-Hyperkaliämie bei denervierter Muskulatur, Muskeldystrophien, Myotonien und RYR1-Myopathien, Multiple Sklerose, ALS und autonome Neuropathie, perioperatives Diabetesmanagement mit SGLT2-Hemmern und GLP-1-Rezeptoragonisten, Eingriffe an Schilddrüse und Nebenniere, Steroidsubstitution; Epilepsie und Krampfschwelle; mitochondriale Erkrankungen; Morbus Parkinson perioperativ',
  syllabus: ['special.disease', 'special.other'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 116 Anästhesie bei Patienten mit Myopathien', pages: '1762–1768' },
    { book: 'zwissler', chapter: 'Kap. 117 Anästhesie bei Patienten mit Myasthenia gravis', pages: '1769–1773' },
    { book: 'zwissler', chapter: 'Kap. 119 Anästhesie bei Patienten mit Multipler Sklerose', pages: '1776–1778' },
    { book: 'zwissler', chapter: 'Kap. 120 Anästhesie bei Patienten mit Parkinson-Syndrom', pages: '1779–1782' },
    { book: 'zwissler', chapter: 'Kap. 106 Anästhesie bei Patienten mit Diabetes mellitus', pages: '1661–1669' },
    { book: 'zwissler', chapter: 'Kap. 85 Anästhesie bei Eingriffen an endokrinen Organen', pages: '1406–1422' },
    { book: 'morgan', chapter: 'Kap. 29 Anesthesia for Patients with Neuromuscular Disease' },
    { book: 'morgan', chapter: 'Kap. 35 Anesthesia for Patients with Endocrine Disease' },
  ],
  minutes: 35,
  practiceMinutes: 40,
  version: 2,
}

export default meta
