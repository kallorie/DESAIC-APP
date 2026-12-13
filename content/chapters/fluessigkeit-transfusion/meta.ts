import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'fluessigkeit-transfusion',
  title: 'Flüssigkeitstherapie, Transfusion und Patient Blood Management',
  summary:
    'Flüssigkeitsräume, endotheliale Glykokalyx und vaskuläre Barriere; Kristalloide, balancierte Lösungen und Kolloide mit ihrem Volumeneffekt; perioperativer Flüssigkeitsbedarf, Perspiratio insensibilis und zielgerichtete Therapie; Anämietoleranz, Sauerstoffangebot und tolerabler Blutverlust; die drei Säulen des Patient Blood Management mit Eisentherapie, maschineller Autotransfusion und Hämodilution; Verdünnungskoagulopathie und Gerinnungstherapie bei Massivblutung; Transfusionspraxis im Operationssaal und Komplikationen der Massivtransfusion',
  syllabus: ['anaes.fluids'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 12 Patient Blood Management', pages: '211–218' },
    { book: 'zwissler', chapter: 'Kap. 25 Volumenersatzlösungen', pages: '443–474' },
    { book: 'zwissler', chapter: 'Kap. 67 Intraoperatives Flüssigkeitsmanagement', pages: '995–1008' },
    {
      book: 'zwissler',
      chapter: 'Kap. 68 Intraoperativer Volumenersatz, Transfusion und Behandlung von Gerinnungsstörungen',
      pages: '1009–1046',
    },
    { book: 'morgan', chapter: 'Kap. 51 Fluid Management & Blood Component Therapy' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
