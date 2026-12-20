import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'icu-nierenversagen',
  title: 'Akutes Nierenversagen und Nierenersatzverfahren',
  summary:
    'Akute Nierenschädigung auf der Intensivstation: Verlauf und Diagnostik, konservative Therapie, Indikation und Zeitpunkt der Nierenersatztherapie, Verfahren, Dosis, Antikoagulation, Kontrastmittel und Rhabdomyolyse, hepatorenales Syndrom und die Dosierung von Antiinfektiva unter Nierenersatz',
  syllabus: ['icu.renal'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 144 Akutes Nierenversagen und Nierenersatzverfahren', pages: '2018–2042' },
    { book: 'morgan', chapter: 'Kap. 30 Kidney Physiology & Anesthesia' },
    { book: 'morgan', chapter: 'Kap. 31 Anesthesia for Patients with Kidney Disease' },
    {
      book: 'hrs_ica',
      chapter: 'Hepatorenales Syndrom: Definition des HRS-AKI, Abgrenzung und Behandlung mit Terlipressin und Albumin',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8637104/',
    },
    {
      book: 'crrt_dosing',
      chapter: 'Antiinfektiva unter kontinuierlicher Nierenersatztherapie: Siebkoeffizient, Ladedosis und verlängerte Infusion',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7079471/',
    },
  ],
  minutes: 40,
  practiceMinutes: 50,
  version: 2,
}

export default meta
