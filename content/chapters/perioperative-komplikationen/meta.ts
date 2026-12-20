import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'perioperative-komplikationen',
  title: 'Perioperative Komplikationen',
  summary:
    'Häufigkeit und Risiko perioperativer Komplikationen; Myokardischämie und Myokardschaden nach nichtkardialen Eingriffen, Stents und Thrombozytenhemmung; intraoperative Hypotension und Hypertension; Hypoxämie, Kapnographiemuster und Störungen der Beatmungseinheit; Bronchospasmus, Aspiration, Lungenödem und Pneumothorax; Lagerungsschäden an Nerven, Augen und Haut; venöse Thromboembolie, Thromboseprophylaxe und venöse Luftembolie; Medikationsfehler und ihre Schranken; Zahnschäden und Verletzungen im Mund-Rachen-Raum',
  syllabus: ['anaes.complications'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 69 Häufige perioperative kardiovaskuläre und respiratorische Komplikationen', pages: '1039–1055' },
    { book: 'zwissler', chapter: 'Kap. 40 Perioperative Lagerung des Patienten', pages: '699–703' },
    { book: 'zwissler', chapter: 'Kap. 36 Prophylaxe thromboembolischer Komplikationen', pages: '662–668' },
    { book: 'morgan', chapter: 'Kap. 54 Anesthetic Complications' },
    { book: 'morgan', chapter: 'Kap. 27 Anesthesia for Neurosurgery' },
    {
      book: 'medication_safety',
      chapter: 'Medikationsfehler in der Anästhesie: Häufigkeit, Arten und wirksame Schranken',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5704774/',
    },
    {
      book: 'dental_injury',
      chapter: 'Zahnschäden bei der Atemwegssicherung: Häufigkeit, Risikofaktoren, Vorgehen',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6465742/',
    },
  ],
  minutes: 40,
  practiceMinutes: 50,
  version: 2,
}

export default meta
