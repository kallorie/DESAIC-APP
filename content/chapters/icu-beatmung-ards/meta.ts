import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'icu-beatmung-ards',
  title: 'Respiratorisches Versagen, Beatmung und ARDS',
  summary: 'Typ-I- und Typ-II-Versagen, Beatmungsformen, Beatmungskurven und Asynchronien, lungenprotektive Beatmung, ARDS, High-Flow, NIV und Entwöhnung; Bauchlage im Detail; extrakorporaler Gasaustausch mit Rezirkulation und Kohlendioxidelimination; prolongiertes Weaning und Tracheotomie',
  syllabus: ['icu.resp'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 135 Respiratorische Insuffizienz', pages: '1912–1924' },
    { book: 'zwissler', chapter: 'Kap. 136 Maschinelle Beatmung und Weaning', pages: '1925–1956' },
    { book: 'morgan', chapter: 'Kap. 57 Common Clinical Concerns in Critical Care Medicine; Kap. 58 Inhalation Therapy & Mechanical Ventilation' },
    {
      book: 'deranged',
      chapter: 'Patient-ventilator dyssynchrony',
      url: 'https://derangedphysiology.com/main/required-reading/mechanical-ventilation/Chapter-627/patient-ventilator-dyssynchrony',
    },
    {
      book: 'deranged',
      chapter: 'Interpreting the shape of the pressure waveform',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/required-reading/respiratory-system/Chapter%20552/interpreting-shape-pressure-waveform',
    },
  ],
  minutes: 45,
  practiceMinutes: 40,
  version: 3,
}

export default meta
