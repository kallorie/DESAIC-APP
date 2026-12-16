import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'innere-lunge',
  title: 'Lungenerkrankungen bei Narkose und Operation',
  summary:
    'Asthma bronchiale mit Bronchospasmus und dynamischer Überblähung, COPD mit Beatmungsstrategie und kontrollierter Sauerstoffgabe, restriktive Lungenerkrankungen, Mukoviszidose und Bronchiektasen, Raucher und Atemwegsinfekte, Prävention postoperativer pulmonaler Komplikationen',
  syllabus: ['special.disease'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 99 Anästhesie bei Patienten mit Lungenerkrankungen: Grundlagen', pages: '1647–1649' },
    { book: 'zwissler', chapter: 'Kap. 100 Anästhesie bei Patienten mit COPD', pages: '1651–1657' },
    { book: 'zwissler', chapter: 'Kap. 101 Anästhesie bei Patienten mit restriktiven Lungenerkrankungen', pages: '1659–1661' },
    { book: 'zwissler', chapter: 'Kap. 103 Anästhesie bei Patienten mit Asthma bronchiale', pages: '1667–1674' },
    { book: 'zwissler', chapter: 'Kap. 108 Anästhesie bei Patienten mit Mukoviszidose', pages: '1709–1712' },
    { book: 'zwissler', chapter: 'Kap. 48 Lungenphysiologie und Beatmung in Allgemeinanästhesie' },
    { book: 'morgan', chapter: 'Kap. 24 Anesthesia for Patients with Respiratory Disease' },
    { book: 'gold2026', chapter: 'Global Strategy for the Diagnosis, Management and Prevention of COPD, Pocket Guide 2026', url: 'https://goldcopd.org/wp-content/uploads/2025/11/GOLD-Pocket-Guide-2026-v1.1-20Nov2025_WMV.pdf' },
  ],
  minutes: 45,
  version: 1,
}

export default meta
