import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'icu-sedierung-ernaehrung',
  title: 'Analgosedierung, Delir, Ernährung und Organversagen',
  summary:
    'Analgesie-zuerst-Konzept, RASS-gesteuerte Sedierung und Substanzwahl; Delirscreening mit CAM-ICU, Prävention und Therapie; Ernährung kritisch Kranker mit Energie- und Proteinziel, Refeeding-Syndrom und Glukosekontrolle; gastrointestinale Probleme, Stressulkusprophylaxe und intraabdominelle Hypertension; akute Pankreatitis nach Atlanta mit Volumen-, Ernährungs- und Nekrosetherapie; akutes Leberversagen, Multiorganversagen und Therapiezieländerung; Prognosescores, standardisierte Mortalitätsrate, Frühmobilisation und Post-Intensive-Care-Syndrom',
  syllabus: ['icu.other'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 142 Parenterale und enterale Ernährung', pages: '1988–2000' },
    { book: 'zwissler', chapter: 'Kap. 143 Gastrointestinale Probleme beim Intensivpatienten', pages: '2001–2017' },
    { book: 'zwissler', chapter: 'Kap. 15 Benzodiazepine in der Anästhesiologie', pages: '274–285' },
    { book: 'zwissler', chapter: 'Kap. 16 Alpha2-Agonisten in der Anästhesiologie', pages: '286–293' },
    { book: 'zwissler', chapter: 'Kap. 17 Neuroleptika in der Anästhesiologie', pages: '294–299' },
    { book: 'morgan', chapter: 'Kap. 53 Nutrition in Perioperative & Critical Care' },
    { book: 'morgan', chapter: 'Kap. 34 Anesthesia for Patients with Liver Disease' },
    { book: 'morgan', chapter: 'Kap. 57 Common Clinical Concerns in Critical Care Medicine' },
    {
      book: 'zwissler',
      chapter: 'Kap. 149 Systemic Inflammatory Response-Syndrome (SIRS), Sepsis und Multiorganversagen, Abschn. Scores',
      pages: '2084–2102',
    },
  ],
  minutes: 35,
  practiceMinutes: 55,
  version: 2,
}

export default meta
