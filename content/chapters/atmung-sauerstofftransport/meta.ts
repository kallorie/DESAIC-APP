import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'atmung-sauerstofftransport',
  title: 'Sauerstofftransport: von der Alveole zur Zelle',
  summary:
    'O₂-Kaskade, alveoläre Gasgleichung, West-Zonen und V̇/Q̇, Totraum, Hypoxämie, Bindungskurve, CO₂-Transport, O₂-Gehalt und O₂-Angebot, Atemmechanik und Atemregulation',
  syllabus: ['physio.resp', 'physio.blood'],
  sources: [
    { book: 'morgan', chapter: 'Kap. 23 Respiratory Physiology & Anesthesia' },
    { book: 'zwissler', chapter: 'Kap. 9 Blutgasanalyse und Säure-Basen-Haushalt', pages: '179–198' },
    { book: 'zwissler', chapter: 'Kap. 48 Lungenphysiologie und Beatmung in Allgemeinanästhesie', pages: '745–775' },
    {
      book: 'deranged',
      chapter: "West's zones of the lung",
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/respiratory-system/Chapter-072/wests-zones-lung',
    },
    {
      book: 'deranged',
      chapter: 'Dead space and its components',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/respiratory-system/Chapter-074/dead-space-and-its-components',
    },
    {
      book: 'deranged',
      chapter: 'Transport of carbon dioxide in the blood',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/respiratory-system/Chapter-114/transport-carbon-dioxide-blood',
    },
    {
      book: 'deranged',
      chapter: 'The erythrocyte chloride shift (Hamburger effect)',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/respiratory-system/Chapter-1144/erythrocyte-chloride-shift-hamburger-effect',
    },
  ],
  minutes: 60,
  practiceMinutes: 40,
  version: 3,
}

export default meta
