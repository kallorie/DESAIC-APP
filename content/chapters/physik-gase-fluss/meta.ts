import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'physik-gase-fluss',
  title: 'Gase, Dämpfe und Fluss',
  summary:
    'Die physikalischen Grundlagen von Gasen und Strömung in der Anästhesie: die Gasgesetze von Boyle-Mariotte bis zur allgemeinen Gasgleichung; die kritische Temperatur und der Sättigungsdampfdruck, die über Lagerung als komprimiertes Gas oder als Flüssigkeit entscheiden; das unterschiedliche Verhalten von Sauerstoff- und Lachgaszylindern mit dem Füllungsverhältnis; die Partialdrücke nach Dalton; laminare und turbulente Strömung mit dem Gesetz von Hagen-Poiseuille und seiner Abhängigkeit von der vierten Potenz des Radius; die Reynolds-Zahl als Kriterium des Strömungsumschlags; das Bernoulli-Prinzip mit dem Venturi-Effekt; Diffusion und Löslichkeit nach Graham, Fick und Henry; Druckeinheiten, Absolut- und Überdruck und ihre Messung; sowie absolute und relative Feuchte und die Befeuchtung der Atemgase mit Wärme-Feuchte-Tauscher und aktiven Befeuchtern',
  syllabus: ['physics.gases'],
  sources: [
    { book: 'davis', chapter: 'Gases, vapours and flow' },
    { book: 'zwissler', chapter: 'Kap. 26 Anästhesiesysteme und Beatmungsgeräte', pages: '491–502' },
    { book: 'zwissler', chapter: 'Kap. 33 Ausstattung des Anästhesiearbeitsplatzes', pages: '633–641' },
    { book: 'morgan', chapter: 'Kap. 4 The Anesthesia Workstation' },
    { book: 'morgan', chapter: 'Kap. 3 Breathing Systems' },
  ],
  minutes: 40,
  practiceMinutes: 35,
  version: 2,
}

export default meta
