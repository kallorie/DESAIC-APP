import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'innere-herz-kreislauf',
  title: 'Herz-Kreislauf-Erkrankungen bei nichtkardialen Eingriffen',
  summary:
    'Koronare Herzkrankheit mit Stents, dualer Plättchenhemmung und MINS, arterielle Hypertonie, Aortenstenose und weitere Klappenvitien, hypertrophe obstruktive Kardiomyopathie, Vorhofflimmern, AV-Blockierungen, WPW- und Long-QT-Syndrom, angeborene Herzfehler beim Erwachsenen und Endokarditisprophylaxe',
  syllabus: ['special.disease'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 91 Anästhesie bei Patienten mit Erkrankungen von Herz und Kreislauf: Allgemeine Prinzipien', pages: '1567–1583' },
    { book: 'zwissler', chapter: 'Kap. 92 Anästhesie bei Patienten mit arterieller Hypertonie', pages: '1585–1587' },
    { book: 'zwissler', chapter: 'Kap. 93 Anästhesie bei Patienten mit koronarer Herzkrankheit', pages: '1589–1605' },
    { book: 'zwissler', chapter: 'Kap. 95 Störungen von Herzrhythmus und Erregungsausbreitung', pages: '1618' },
    { book: 'zwissler', chapter: 'Kap. 96 Anästhesie bei Patienten mit Erkrankungen der Herzklappen', pages: '1619–1627' },
    { book: 'zwissler', chapter: 'Kap. 97 Anästhesie bei Patienten mit Shuntvitien', pages: '1629–1631' },
    { book: 'morgan', chapter: 'Kap. 21 Anesthesia for Patients with Cardiovascular Disease' },
    { book: 'esc_ncs2022', chapter: '2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery', url: 'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/non-cardiac-surgery/' },
  ],
  minutes: 50,
  version: 1,
}

export default meta
