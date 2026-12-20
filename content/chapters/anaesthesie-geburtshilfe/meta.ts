import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'anaesthesie-geburtshilfe',
  title: 'Anästhesie in der Geburtshilfe',
  summary:
    'Plazentapassage und Wirkung von Anästhetika auf den Feten; Leitung des Geburtsschmerzes; systemische Analgesie, Peridural-, Spinal- und kombinierte Spinal-Peridural-Analgesie unter der Geburt; Anästhesie zur Sectio caesarea mit Dringlichkeitskategorien, Spinalanästhesie, Hypotonieprophylaxe und Allgemeinanästhesie; Komplikationen der Regionalanästhesie; Präeklampsie, Eklampsie und HELLP-Syndrom mit Magnesiumtherapie; postpartale Hämorrhagie, Uterotonika und Gerinnungstherapie; Fruchtwasserembolie, mütterliche Begleiterkrankungen und Operationen in der Schwangerschaft',
  syllabus: ['special.obstetric'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 84 Anästhesie in der Geburtshilfe', pages: '1379–1405' },
    { book: 'morgan', chapter: 'Kap. 41 Obstetric Anesthesia' },
    { book: 'kinsella2018', chapter: 'Gesamtwerk', url: 'https://pubmed.ncbi.nlm.nih.gov/29090733/' },
  ],
  minutes: 30,
  practiceMinutes: 25,
  version: 1,
}

export default meta
