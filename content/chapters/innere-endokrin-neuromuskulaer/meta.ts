import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'innere-endokrin-neuromuskulaer',
  title: 'Neuromuskuläre und endokrine Erkrankungen',
  summary:
    'Myasthenia gravis mit Leventhal-Score, Lambert-Eaton-Syndrom und Succinylcholin-Hyperkaliämie bei denervierter Muskulatur, Muskeldystrophien, Myotonien und RYR1-Myopathien, Multiple Sklerose, ALS und autonome Neuropathie, perioperatives Diabetesmanagement mit SGLT2-Hemmern und GLP-1-Rezeptoragonisten, Eingriffe an Schilddrüse und Nebenniere, Steroidsubstitution',
  syllabus: ['special.disease', 'special.other'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 116 Anästhesie bei Patienten mit Myopathien', pages: '1799–1805' },
    { book: 'zwissler', chapter: 'Kap. 117 Anästhesie bei Patienten mit Myasthenia gravis', pages: '1807–1811' },
    { book: 'zwissler', chapter: 'Kap. 119 Anästhesie bei Patienten mit Multipler Sklerose', pages: '1815–1817' },
    { book: 'zwissler', chapter: 'Kap. 120 Anästhesie bei Patienten mit Parkinson-Syndrom', pages: '1819–1822' },
    { book: 'zwissler', chapter: 'Kap. 106 Anästhesie bei Patienten mit Diabetes mellitus', pages: '1693–1701' },
    { book: 'zwissler', chapter: 'Kap. 85 Anästhesie bei Eingriffen an endokrinen Organen', pages: '1421–1437' },
    { book: 'morgan', chapter: 'Kap. 29 Anesthesia for Patients with Neuromuscular Disease' },
    { book: 'morgan', chapter: 'Kap. 35 Anesthesia for Patients with Endocrine Disease' },
  ],
  minutes: 45,
  version: 1,
}

export default meta
