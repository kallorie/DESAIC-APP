import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'icu-sepsis',
  title: 'Sepsis und Infektionen',
  summary:
    'Sepsis-3-Definition mit SOFA-Score und septischem Schock; Screening mit NEWS, SIRS und qSOFA, Laktat und Blutkulturen; Pathophysiologie von Wirtsantwort, Endothel und Mikrozirkulation; Zeitfenster der Erstbehandlung; Antibiotikatherapie mit verlängerter β-Laktam-Infusion, Deeskalation und Fokussanierung; Flüssigkeit, Vasopressoren, Kortikosteroide und Inotropika; Organunterstützung und nicht empfohlene Zusatztherapien; die Narkose beim septischen Patienten sowie Nachsorge nach den Leitlinien der Surviving Sepsis Campaign 2026',
  syllabus: ['icu.sepsis'],
  sources: [
    {
      book: 'ssc2026',
      chapter: 'Surviving Sepsis Campaign: International Guidelines 2026 (Adult)',
      url: 'https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026',
    },
    { book: 'sepsis3', chapter: 'Sepsis-3-Konsensusdefinitionen' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
