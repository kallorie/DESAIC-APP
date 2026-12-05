import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'atmung-sauerstofftransport',
  title: 'Sauerstofftransport: von der Alveole zur Zelle',
  summary: 'O₂-Kaskade, alveoläre Gasgleichung, Hypoxämie, Bindungskurve, O₂-Gehalt und O₂-Angebot',
  syllabus: ['physio.resp', 'physio.blood'],
  sources: [
    { book: 'morgan', chapter: 'Kap. 23 Respiratory Physiology & Anesthesia' },
    { book: 'zwissler', chapter: 'Kap. 9 Blutgasanalyse und Säure-Basen-Haushalt' },
    { book: 'zwissler', chapter: 'Kap. 48 Lungenphysiologie und Beatmung in Allgemeinanästhesie' },
  ],
  minutes: 35,
  version: 1,
}

export default meta
