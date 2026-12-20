import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'reanimation-neugeborene-kinder',
  title: 'Reanimation von Neugeborenen und Kindern',
  summary:
    'Anpassung nach der Geburt, Wärme, Abnabeln und Apgar-Score; Neugeborenenreanimation mit Blähhüben, PEEP, Sauerstofftitration nach Zielsättigung, Thoraxkompressionen 3:1, Adrenalin über Nabelvene und Hypothermie bei Enzephalopathie; Erkennen des kritisch kranken Kindes mit Beurteilungsdreieck, ABCDE und Schocktherapie; Basismaßnahmen und Fremdkörperaspiration; erweiterte Maßnahmen und Postreanimationsbehandlung bei Kindern nach den Leitlinien des ERC von 2025; Kinderreanimation unter besonderen Umständen; Behandlung nach der Wiederbelebung, Eltern und Nachbesprechung',
  syllabus: ['emergency.newborn', 'special.paediatric', 'special.obstetric'],
  sources: [
    {
      book: 'erc_nls2025',
      chapter: 'European Resuscitation Council Guidelines 2025 Newborn Resuscitation and Support of Transition of Infants at Birth',
      url: 'https://www.resus.org.uk/node/36506',
    },
    {
      book: 'erc_pls2025',
      chapter: 'European Resuscitation Council Guidelines 2025 Paediatric Life Support',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41117571/',
    },
    { book: 'zwissler', chapter: 'Kap. 89 Anästhesie bei Kindern', pages: '1489–1527' },
    { book: 'zwissler', chapter: 'Kap. 134 Kardiopulmonale Reanimation', pages: '1893–1911' },
    { book: 'morgan', chapter: 'Kap. 41 Obstetric Anesthesia' },
    { book: 'morgan', chapter: 'Kap. 42 Pediatric Anesthesia' },
    { book: 'morgan', chapter: 'Kap. 55 Cardiopulmonary Resuscitation' },
  ],
  minutes: 35,
  practiceMinutes: 35,
  version: 2,
}

export default meta
