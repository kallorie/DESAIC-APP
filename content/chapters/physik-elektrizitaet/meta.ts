import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'physik-elektrizitaet',
  title: 'Elektrizität und Sicherheit',
  summary:
    'Elektrische Grundgrößen und das Ohmsche Gesetz; die Wirkung des Stroms auf den Körper mit Makro- und Mikroschock und der Frequenzabhängigkeit der Flimmerschwelle; Kondensator und Defibrillator; Schutzklassen und Anwendungsteile vom Typ B, BF und CF mit ihren Ableitstromgrenzen; geerdetes Netz, Trenntransformator, Isolationsüberwachung und Fehlerstromschutz; monopolare und bipolare Hochfrequenzchirurgie mit der Neutralelektrode; der Differenzverstärker und die Gleichtaktunterdrückung bei Biosignalen; Laser und Atemwegsbrand; Wechselstrom mit Effektivwert, Impedanz, Ableitströmen und kapazitiver Kopplung sowie die elektromagnetische Störung implantierter Geräte',
  syllabus: ['physics.electric'],
  sources: [{ book: 'davis', chapter: 'Electricity, electrical safety, diathermy and lasers' }],
  minutes: 45,
  practiceMinutes: 40,
  version: 2,
}

export default meta
