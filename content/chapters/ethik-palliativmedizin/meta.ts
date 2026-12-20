import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'ethik-palliativmedizin',
  title: 'Ethik, Therapiebegrenzung und Palliativmedizin',
  summary:
    'Vier Prinzipien der Medizinethik, Indikation und Patientenwille; Einwilligungsfähigkeit, Patientenverfügung, Vorsorgevollmacht, Betreuung und Notvertretungsrecht; Therapiezieländerung, Therapiebegrenzung und Rechtslage der Sterbehilfe; Verzicht auf Reanimation und DNAR im Operationssaal; Grundsätze der Palliativmedizin mit Schmerz, Atemnot, Übelkeit und Delir; Sterbephase, Rasselatmung, palliative Sedierung und Überbringen schlechter Nachrichten; Zwischenfälle, offene Fehlerkommunikation und das zweite Opfer; klinische Forschung und Priorisierung knapper Ressourcen',
  syllabus: ['icu.ethics'],
  sources: [
    {
      book: 'divi_ethik2016',
      chapter: 'Grenzen der Sinnhaftigkeit von Intensivmedizin. Positionspapier der Sektion Ethik der DIVI',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27457820/',
    },
    {
      book: 'erc_ethics2025',
      chapter: 'European Resuscitation Council Guidelines 2025 Ethics in Resuscitation',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41117566/',
    },
    {
      book: 's3_palliativ',
      chapter: 'S3-Leitlinie Palliativmedizin für Patientinnen und Patienten mit einer nicht-heilbaren Krebserkrankung',
      url: 'https://register.awmf.org/assets/guidelines/128-001OLk_S3_Palliativmedizin-PatientInnen-nicht-heilbaren-Krebserkrankung_2026-07.pdf',
    },
    { book: 'zwissler', chapter: 'Kap. 155 Patientenverfügungsgesetz', pages: '2140–2144' },
  ],
  minutes: 35,
  practiceMinutes: 35,
  version: 2,
}

export default meta
