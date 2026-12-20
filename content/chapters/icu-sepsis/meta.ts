import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'icu-sepsis',
  title: 'Sepsis und Infektionen',
  summary:
    'Sepsis-3-Definition mit SOFA-Score und septischem Schock; Screening mit NEWS, SIRS und qSOFA, Laktat und Blutkulturen; Pathophysiologie von Wirtsantwort, Endothel und Mikrozirkulation; Zeitfenster der Erstbehandlung; Antibiotikatherapie mit verlängerter β-Laktam-Infusion, Deeskalation und Antibiotic Stewardship; Fokussuche und Fokussanierung; multiresistente Erreger und Hygiene; invasive Candida- und Aspergillusinfektionen; Flüssigkeit, Vasopressoren, Kortikosteroide und Inotropika; Organunterstützung und nicht empfohlene Zusatztherapien; die Narkose beim septischen Patienten sowie Nachsorge nach den Leitlinien der Surviving Sepsis Campaign 2026',
  syllabus: ['icu.sepsis'],
  sources: [
    {
      book: 'ssc2026',
      chapter: 'Surviving Sepsis Campaign: International Guidelines 2026 (Adult)',
      url: 'https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026',
    },
    { book: 'sepsis3', chapter: 'Sepsis-3-Konsensusdefinitionen' },
    { book: 'zwissler', chapter: 'Kap. 145 Hygieneaspekte auf der Intensivstation', pages: '2043–2055' },
    { book: 'zwissler', chapter: 'Kap. 147 Intensivmedizinisch relevante Infektionskrankheiten', pages: '2062–2079' },
    { book: 'zwissler', chapter: 'Kap. 148 Infektionen durch multiresistente Erreger', pages: '2081–2083' },
    { book: 'zwissler', chapter: 'Kap. 149 SIRS, Sepsis und Multiorganversagen', pages: '2084–2100' },
    { book: 'morgan', chapter: 'Kap. 57 Critical Care: Sepsis' },
  ],
  minutes: 45,
  practiceMinutes: 40,
  version: 2,
}

export default meta
