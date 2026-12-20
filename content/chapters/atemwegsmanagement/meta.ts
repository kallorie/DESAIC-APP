import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'atemwegsmanagement',
  title: 'Atemwegsmanagement',
  summary:
    'Einschätzung und ihre Grenzen, Präoxygenierung und Apnoetoleranz, Maske und supraglottische Atemwege, Laryngoskopie und Videolaryngoskopie, Rapid Sequence Induction, Algorithmus Plan A bis D, Wachintubation und Extubation; Tubus, Cuffdruck und Lagekontrolle; der Atemweg beim Kind sowie bei immobilisierter Halswirbelsäule, Inhalationstrauma und Blutung; Koniotomie in der Praxis',
  syllabus: ['anaes.airway'],
  sources: [
    {
      book: 'das2025',
      chapter: 'Leitlinie zum unerwartet schwierigen Atemweg beim Erwachsenen: Plan A bis D, Peroxygenierung, menschliche Faktoren',
      url: 'https://www.bjanaesthesia.org.uk/article/S0007-0912(25)00693-2/fulltext',
    },
    {
      book: 'dgai_airway',
      chapter: 'S1-Leitlinie Atemwegsmanagement: Definitionen, Präoxygenierung, Videolaryngoskopie, Algorithmus, Koniotomie',
      url: 'https://register.awmf.org/de/leitlinien/detail/001-028',
    },
    {
      book: 'das_ati',
      chapter: 'Wachintubation beim Erwachsenen: Oxygenierung, Topikalisierung, Sedierung, Durchführung',
      url: 'https://das.uk.com/guidelines/das-guidelines-for-awake-tracheal-intubation-ati-in-adults/',
    },
    {
      book: 'nap4',
      chapter: 'Schwere Atemwegskomplikationen in Anästhesie, Intensiv- und Notaufnahme: Häufigkeit und wiederkehrende Fehler',
      url: 'https://rcoa.ac.uk/research/research-projects/national-audit-projects-naps/nap4-major-complications-airway',
    },
    {
      book: 'cochrane_vl',
      chapter: 'Videolaryngoskopie gegen direkte Laryngoskopie: 222 Studien, 26 149 Patienten',
      url: 'https://www.cochrane.org/CD011136',
    },
    {
      book: 'cochrane_airwaytests',
      chapter: 'Bedside-Tests zur Vorhersage des schwierigen Atemwegs: 133 Studien, 844 206 Patienten',
      url: 'https://www.cochrane.org/CD008874',
    },
    { book: 'zwissler', chapter: 'Kap. 41–47 Atemwegssicherung: Masken, Larynxmasken, Intubation und schwieriger Atemweg', pages: '704–744' },
    { book: 'zwissler', chapter: 'Kap. 43 Endotracheale Intubation', pages: '713–723' },
    { book: 'striebel', chapter: 'Kap. 13 Freihalten der Atemwege und Intubation' },
    { book: 'morgan', chapter: 'Kap. 19 Airway Management' },
    {
      book: 'deranged',
      chapter: 'At-risk extubation',
      url: 'https://derangedphysiology.com/main/required-reading/airway-management/Chapter-115/risk-extubation',
    },
  ],
  minutes: 60,
  practiceMinutes: 45,
  version: 3,
}

export default meta
