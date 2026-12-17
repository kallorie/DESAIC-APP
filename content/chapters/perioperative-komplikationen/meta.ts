import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'perioperative-komplikationen',
  title: 'Perioperative Komplikationen',
  summary:
    'Häufigkeit und Risiko perioperativer Komplikationen; Myokardischämie und Myokardschaden nach nichtkardialen Eingriffen, Stents und Thrombozytenhemmung; intraoperative Hypotension und Hypertension; Hypoxämie, Kapnographiemuster und Störungen der Beatmungseinheit; Bronchospasmus, Aspiration, Lungenödem und Pneumothorax; Lagerungsschäden an Nerven, Augen und Haut; venöse Thromboembolie, Thromboseprophylaxe und venöse Luftembolie',
  syllabus: ['anaes.complications'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 69 Häufige perioperative kardiovaskuläre und respiratorische Komplikationen', pages: '1039–1055' },
    { book: 'zwissler', chapter: 'Kap. 40 Perioperative Lagerung des Patienten', pages: '699–703' },
    { book: 'zwissler', chapter: 'Kap. 36 Prophylaxe thromboembolischer Komplikationen', pages: '662–668' },
    { book: 'morgan', chapter: 'Kap. 54 Anesthetic Complications' },
    { book: 'morgan', chapter: 'Kap. 27 Anesthesia for Neurosurgery' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
