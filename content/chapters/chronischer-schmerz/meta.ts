import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'chronischer-schmerz',
  title: 'Chronischer Schmerz',
  summary:
    'Definition, Chronifizierung und biopsychosoziales Modell; chronischer postoperativer Schmerz und Phantomschmerz; neuropathischer Schmerz mit Screening und Stufentherapie, postzosterische Neuralgie, Trigeminusneuralgie und CRPS mit Budapest-Kriterien; Pharmakotherapie mit NNT, Dosierung und Wechselwirkungen; Rückenschmerz mit Red Flags und Kopfschmerzsyndrome; Tumorschmerz, WHO-Stufenschema, Durchbruchschmerz und Opioidumstellung; interventionelle Verfahren mit Sympathikusblockaden, Neuromodulation und multimodaler Schmerztherapie',
  syllabus: ['pain.chronic'],
  sources: [
    { book: 'morgan', chapter: 'Kap. 47 Chronic Pain Management' },
    { book: 'morgan', chapter: 'Kap. 48 Perioperative Pain Management & Enhanced Outcomes, Abb. 48-3' },
    { book: 'zwissler', chapter: 'Kap. 127 Postoperative Schmerztherapie: Physiologische Konsequenzen unbehandelter Schmerzen', pages: '1838–1841' },
    { book: 'zwissler', chapter: 'Kap. 126 Postoperative Schmerztherapie: Neurophysiologische Aspekte von Schmerz', pages: '1829–1837' },
    { book: 'zwissler', chapter: 'Kap. 131 Postoperative Schmerztherapie bei opioidgewöhnten Patienten', pages: '1879–1882' },
  ],
  minutes: 35,
  practiceMinutes: 55,
  version: 2,
}

export default meta
