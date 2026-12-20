import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'physio-lebensphasen',
  title: 'Physiologie in Schwangerschaft, Kindheit und Alter',
  summary:
    'Die vom Erwachsenen abweichende Physiologie dreier Lebensphasen: die Hyperzirkulation, Dilutionsanämie und aortokavale Kompression der Schwangerschaft, die respiratorische Umstellung und die anästhesiologischen Konsequenzen; der kindliche Atemweg, die rasche Entsättigung, das frequenzabhängige Herzzeitvolumen, die altersabhängigen Normwerte sowie Flüssigkeitshaushalt und Pharmakologie; und im Alter die abnehmende funktionelle Reserve von Herz, Gefäßen und Lunge, der verringerte Anästhetikabedarf mit sinkender MAC, die veränderte Pharmakokinetik und die Organveränderungen mit erhöhtem Delirrisiko; dazu der fetale Kreislauf mit seinen drei Kurzschlüssen und die Umstellung nach der Geburt sowie die plazentare Übertragung von Medikamenten mit Ion Trapping und die Pharmakokinetik in Schwangerschaft und Stillzeit',
  syllabus: ['physio.special'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 84 Anästhesie in der Geburtshilfe', pages: '1379–1405' },
    { book: 'zwissler', chapter: 'Kap. 89 Anästhesie bei Kindern', pages: '1489–1527' },
    { book: 'zwissler', chapter: 'Kap. 90 Anästhesie bei geriatrischen Patienten', pages: '1528–1546' },
    { book: 'morgan', chapter: 'Kap. 41–43 Obstetric, Pediatric and Geriatric Anesthesia' },
    { book: 'striebel', chapter: 'Kap. 40 Kinderanästhesie und Kap. 42 Geburtshilfliche Anästhesie' },
  ],
  minutes: 40,
  practiceMinutes: 40,
  version: 2,
}

export default meta
