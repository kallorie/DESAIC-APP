import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'pharm-pk-pd',
  title: 'Pharmakokinetik und Pharmakodynamik',
  summary: 'Bioverfügbarkeit, Verteilung, Ionisation, Clearance, nichtlineare Kinetik, Dosierung bei Adipositas, Kompartimentmodelle, kontextsensitive Halbwertszeit, Effektkompartiment, Rezeptortheorie, Pharmakogenetik und Interaktionen',
  syllabus: ['pharm.general'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 13 Pharmakologische Grundlagen in der Anästhesiologie', pages: '239–259' },
    { book: 'morgan', chapter: 'Kap. 7 Pharmacological Principles' },
    {
      book: 'deranged',
      chapter: 'First order, zero order and non-linear elimination kinetics',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/pharmacokinetics/Chapter-337/first-order-zero-order-and-non-linear-elimination-kinetics',
    },
    {
      book: 'deranged',
      chapter: 'Ideal body weight and other measures of body composition',
      url: 'https://derangedphysiology.com/main/required-reading/applied-pharmacology-intensive-care/Chapter-82/ideal-body-weight-and-other-measures-body-composition',
    },
    {
      book: 'deranged',
      chapter: 'Changes in drug response due to obesity',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/required-reading/variability-drug-response/Chapter%20321/changes-drug-response-due-obesity',
    },
  ],
  minutes: 60,
  practiceMinutes: 40,
  version: 3,
}

export default meta
