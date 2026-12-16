import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'anatomie-anaesthesie',
  title: 'Anatomie für die Anästhesie',
  summary:
    'Larynx und Innervation des oberen Atemwegs, Trachea und Bronchialbaum, Pleura und Zwerchfell, Koronararterien und Reizleitung, Gefäße für zentrale und arterielle Zugänge, Plexus und Dermatome, Hirnnerven und Hirngefäße, Oberflächenanatomie und Landmarken',
  syllabus: ['anatomy.airway', 'anatomy.thorax', 'anatomy.vessels', 'anatomy.nerves', 'anatomy.head'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 39 Zugänge zum Gefäßsystem', pages: '669–690' },
    { book: 'zwissler', chapter: 'Kap. 43 Endotracheale Intubation', pages: '707–717' },
    { book: 'zwissler', chapter: 'Kap. 51 Rückenmarknahe Regionalanästhesie: Anatomie, Physiologie, Kontraindikationen, Komplikationen, Antikoagulation' },
    { book: 'zwissler', chapter: 'Kap. 55–58 Periphere Regionalanästhesie: Plexus cervicalis, Plexus brachialis, untere Extremität' },
    { book: 'zwissler', chapter: 'Kap. 79 Anästhesie in der Thoraxchirurgie' },
    { book: 'morgan', chapter: 'Kap. 19 Airway Management' },
    { book: 'morgan', chapter: 'Kap. 20 Cardiovascular Physiology & Anesthesia' },
    { book: 'morgan', chapter: 'Kap. 26 Neurophysiology & Anesthesia' },
  ],
  minutes: 50,
  version: 1,
}

export default meta
