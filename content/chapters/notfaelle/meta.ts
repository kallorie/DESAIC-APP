import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'notfaelle',
  title: 'Präklinische und innerklinische Notfälle',
  summary:
    'ABCDE-Untersuchung, innerklinisches Notfallteam und Crisis Resource Management; akutes Koronarsyndrom und Lungenembolie mit Risikostratifizierung; akute Atemnot bei Asthma, COPD und kardialem Lungenödem; Bewusstseinsstörung, Hypoglykämie, diabetische Ketoazidose, hyperosmolares Syndrom und Hyperkaliämie; Vergiftungen mit Toxidromen, Dekontamination und Antidoten; akzidentelle Hypothermie, Ertrinken, Hitzschlag, Höhen- und Tauchunfall; Intra- und Interhospitaltransport',
  syllabus: ['emergency.other'],
  sources: [
    { book: 'morgan', chapter: 'Kap. 57 Common Clinical Concerns in Critical Care Medicine' },
    { book: 'morgan', chapter: 'Kap. 24 Anesthesia for Patients with Respiratory Disease' },
    { book: 'morgan', chapter: 'Kap. 52 Thermoregulation, Hypothermia, & Malignant Hyperthermia' },
    { book: 'zwissler', chapter: 'Kap. 103 Anästhesie bei Patienten mit Asthma bronchiale', pages: '1637–1644' },
    { book: 'zwissler', chapter: 'Kap. 150 Intra- und Interhospitaltransport von Intensivpatienten', pages: '2103–2114' },
    { book: 'zwissler', chapter: 'Kap. 106 Anästhesie bei Patienten mit Diabetes mellitus', pages: '1661–1669' },
    { book: 'morgan', chapter: 'Kap. 35 Anesthesia for Patients with Endocrine Disease' },
  ],
  minutes: 35,
  practiceMinutes: 55,
  version: 2,
}

export default meta
