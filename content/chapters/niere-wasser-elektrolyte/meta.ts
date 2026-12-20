import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'niere-wasser-elektrolyte',
  title: 'Niere, Wasser- und Elektrolythaushalt',
  summary:
    'Flüssigkeitsräume, Nephron und Autoregulation, Filtration und Clearance, Harnkonzentrierung, Harnstoff und Glukose, Natrium- und Kaliumhaushalt, Kalzium, Magnesium und Phosphat, akute Nierenschädigung',
  syllabus: ['physio.renal'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 7 Anästhesiologische Beurteilung des Patienten: Urogenitalsystem', pages: '153–162' },
    { book: 'morgan', chapter: 'Kap. 29–31 Renal Physiology, Anesthesia for Patients with Kidney Disease, Fluid Management' },
    { book: 'zwissler', chapter: 'Kap. 8 Anästhesiologische Beurteilung des Patienten: Wasser- und Elektrolythaushalt', pages: '163–178' },
    { book: 'striebel', chapter: 'Kap. 9 Wasser- und Elektrolythaushalt, Kap. 10 Infusionstherapie' },
    {
      book: 'deranged',
      chapter: 'Renal handling of urea and glucose',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/renal-system/Chapter-017/renal-handling-urea-and-glucose',
    },
    {
      book: 'deranged',
      chapter: 'The counter-current mechanisms in the kidney',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/renal-system/Chapter-006/counter-current-mechanisms-kidney',
    },
  ],
  minutes: 55,
  practiceMinutes: 45,
  version: 3,
}

export default meta
