import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'thoraxanaesthesie',
  title: 'Anästhesie in der Thoraxchirurgie',
  summary:
    'Präoperative Lungenfunktion, Seitenlage, Doppellumentubus und Bronchusblocker, Einlungenventilation, Analgesie, Pneumonektomie, Mediastinaltumor, interventionelle Bronchoskopie und Ösophagusresektion',
  syllabus: ['special.thoracic'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 79 Anästhesie in der Thoraxchirurgie', pages: '1287–1313' },
    { book: 'morgan', chapter: 'Kap. 25 Anesthesia for Thoracic Surgery' },
    {
      book: 'or_fire_advisory',
      chapter: 'Prävention des Atemwegsbrands: FiO₂, Lachgas, Zündquellen und das Vorgehen im Brandfall',
    },
    {
      book: 'eras_esophagectomy',
      chapter: 'Perioperatives Management der Ösophagusresektion: Volumentherapie, Periduralanalgesie und Durchblutung des Magenhochzugs',
    },
  ],
  minutes: 40,
  practiceMinutes: 55,
  version: 2,
}

export default meta
