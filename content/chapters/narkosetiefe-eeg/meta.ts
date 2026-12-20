import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'narkosetiefe-eeg',
  title: 'Narkosetiefe, EEG und Awareness',
  summary:
    'Komponenten der Narkose, Entstehung des EEG, Spektrogramm, Signaturen der Anästhetika, Burst Suppression, Indexmonitore und ihre Grenzen, Alter und Hirnreserve, Awareness, Messung der Nozizeption',
  syllabus: ['anaes.general', 'physics.monitoring'],
  sources: [
    { book: 'eeg1', chapter: 'Teil 1: Grundlagen und Signaturen der Anästhetika', pages: '937–960' },
    { book: 'eeg2', chapter: 'Teil 2: Physiologische Signaturen und aktive Steuerung', pages: '1595–1618' },
    { book: 'zwissler', chapter: 'Kap. 28 Zerebrales und spinales Monitoring', pages: '535–550' },
    { book: 'striebel', chapter: 'Kap. 20 Überwachung des Patienten' },
    { book: 'morgan', chapter: 'Kap. 6 Noncardiovascular Monitoring' },
    {
      book: 'nap5',
      chapter: 'Accidental awareness during general anaesthesia: Häufigkeiten, Risikofaktoren, Empfehlungen',
      url: 'https://rcoa.ac.uk/research/research-projects/national-audit-projects-naps/nap5-accidental-awareness-during-general',
    },
    {
      book: 'nice_doa',
      chapter: 'Empfehlungen zum Einsatz von BIS, E-Entropy und Narcotrend',
      url: 'https://www.nice.org.uk/guidance/HTG292',
    },
    {
      book: 'deranged',
      chapter: 'Sedation monitoring',
      url: 'https://derangedphysiology.com/main/required-reading/structure-and-process/Chapter-107/sedation-monitoring',
    },
    {
      book: 'deranged',
      chapter: 'The utility of the EEG in the ICU',
      url: 'https://derangedphysiology.com/main/required-reading/neurological-intensive-care/Chapter-441/utility-eeg-icu',
    },
  ],
  minutes: 55,
  practiceMinutes: 35,
  version: 2,
}

export default meta
