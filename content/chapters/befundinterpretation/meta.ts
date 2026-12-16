import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'befundinterpretation',
  title: 'Befundinterpretation: Lungenfunktion, Röntgen, EKG, Echo und Labor',
  summary:
    'Spirometrie und Fluss-Volumen-Kurve, Bodyplethysmographie, Diffusionskapazität und Spiroergometrie vor Lungenresektion, Systematik des Thoraxröntgenbilds, EKG-Leseschema mit Lagetyp und QTc, Echokardiographie- und Rechtsherzkatheterbefund, Labormuster',
  syllabus: ['anaes.investigations', 'anaes.preop'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 2 Anästhesiologische Beurteilung des Patienten: Kardiovaskuläres System', pages: '17–49' },
    { book: 'zwissler', chapter: 'Kap. 3 Anästhesiologische Beurteilung des Patienten: Respiratorisches System', pages: '51–88' },
    { book: 'zwissler', chapter: 'Kap. 4 Anästhesiologische Beurteilung des Patienten: Röntgendiagnostik der Thoraxorgane', pages: '89–103' },
    { book: 'zwissler', chapter: 'Kap. 32 Klinisch-chemische Diagnostik in der Anästhesiologie', pages: '591–619' },
    { book: 'zwissler', chapter: 'Kap. 94 Anästhesie bei Patienten mit Herzinsuffizienz', pages: '1607–1616' },
    { book: 'zwissler', chapter: 'Kap. 166 Referenzwerte der wichtigsten Laborparameter' },
    { book: 'morgan', chapter: 'Kap. 23 Respiratory Physiology & Anesthesia' },
    { book: 'morgan', chapter: 'Kap. 24 Anesthesia for Patients with Respiratory Disease' },
    { book: 'gold2026', chapter: 'Global Strategy for the Diagnosis, Management and Prevention of COPD, Pocket Guide 2026', url: 'https://goldcopd.org/wp-content/uploads/2025/11/GOLD-Pocket-Guide-2026-v1.1-20Nov2025_WMV.pdf' },
  ],
  minutes: 50,
  version: 1,
}

export default meta
