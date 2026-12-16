import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'allgemeinanaesthesie',
  title: 'Allgemeinanästhesie und Narkoseführung',
  summary:
    'Komponenten und Planung, WHO-Checkliste und Basismonitoring, Narkoseeinleitung, balancierte Anästhesie gegen TIVA und TCI, Ausleitung und Extubation, periphervenöse, zentralvenöse und arterielle Zugänge, Lagerung und Lagerungsschäden, ambulante Anästhesie und Anästhesie außerhalb des Operationssaals',
  syllabus: ['anaes.general'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 49 Allgemeinanästhesie', pages: '773–801' },
    { book: 'zwissler', chapter: 'Kap. 39 Zugänge zum Gefäßsystem', pages: '669–690' },
    { book: 'zwissler', chapter: 'Kap. 40 Perioperative Lagerung des Patienten', pages: '691–695' },
    { book: 'zwissler', chapter: 'Kap. 70 Anästhesiologische Besonderheiten bei ambulanten Eingriffen', pages: '1065–1078' },
    { book: 'striebel', chapter: 'Kap. 6–7 Formen der Allgemeinanästhesie, Narkoseeinleitung und -führung' },
    { book: 'morgan', chapter: 'Kap. 44 Ambulatory & Non–Operating Room Anesthesia' },
    { book: 'morgan', chapter: 'Kap. 54 Anesthetic Complications' },
    { book: 'nap5', chapter: 'Accidental awareness during general anaesthesia', url: 'https://rcoa.ac.uk/research/research-projects/national-audit-projects-naps/nap5-accidental-awareness-during-general' },
    { book: 'esaic_nmb', chapter: 'Peri-operative management of neuromuscular blockade', url: 'https://pubmed.ncbi.nlm.nih.gov/36377554/' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
