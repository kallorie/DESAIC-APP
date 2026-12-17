import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'kreislauf-herzfunktion',
  title: 'Herzfunktion: Zyklus, Vorlast, Nachlast, Koronarperfusion',
  summary:
    'Herzzyklus, Druck-Volumen-Schleife, Frank-Starling, Herzzeitvolumen, venöser Rückstrom und Arbeitspunkt, myokardiale Sauerstoffbilanz',
  syllabus: ['physio.cvs'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 2 Anästhesiologische Beurteilung des Patienten: Kardiovaskuläres System', pages: '43–75' },
    { book: 'morgan', chapter: 'Kap. 20 Cardiovascular Physiology & Anesthesia' },
    {
      book: 'deranged',
      chapter: 'Cardiac output curves and vascular function curves',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/cardiovascular-system/Chapter-028/cardiac-output-curves-and-vascular-function-curves',
    },
    {
      book: 'deranged',
      chapter: 'The concept of mean systemic filling pressure',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/cardiovascular-system/Chapter-0284/concept-mean-systemic-filling-pressure',
    },
  ],
  minutes: 55,
  version: 2,
}

export default meta
