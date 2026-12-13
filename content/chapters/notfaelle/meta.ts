import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'notfaelle',
  title: 'Präklinische und innerklinische Notfälle',
  summary:
    'ABCDE-Untersuchung, innerklinisches Notfallteam und Crisis Resource Management; akutes Koronarsyndrom und Lungenembolie mit Risikostratifizierung; akute Atemnot bei Asthma, COPD und kardialem Lungenödem; Vergiftungen mit Toxidromen, Dekontamination und Antidoten; akzidentelle Hypothermie, Ertrinken und Hitzschlag',
  syllabus: ['emergency.other'],
  sources: [
    { book: 'morgan', chapter: 'Kap. 57 Common Clinical Concerns in Critical Care Medicine' },
    { book: 'morgan', chapter: 'Kap. 24 Anesthesia for Patients with Respiratory Disease' },
    { book: 'morgan', chapter: 'Kap. 52 Thermoregulation, Hypothermia, & Malignant Hyperthermia' },
    { book: 'zwissler', chapter: 'Kap. 103 Anästhesie bei Patienten mit Asthma bronchiale', pages: '1667–1674' },
  ],
  minutes: 50,
  version: 1,
}

export default meta
