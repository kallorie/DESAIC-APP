import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'physik-gase-fluss',
  title: 'Gase, Dämpfe und Fluss',
  summary:
    'Die physikalischen Grundlagen von Gasen und Strömung in der Anästhesie: die Gasgesetze von Boyle-Mariotte bis zur allgemeinen Gasgleichung; die kritische Temperatur und der Sättigungsdampfdruck, die über Lagerung als komprimiertes Gas oder als Flüssigkeit entscheiden; das unterschiedliche Verhalten von Sauerstoff- und Lachgaszylindern mit dem Füllungsverhältnis; die Partialdrücke nach Dalton; laminare und turbulente Strömung mit dem Gesetz von Hagen-Poiseuille und seiner Abhängigkeit von der vierten Potenz des Radius; die Reynolds-Zahl als Kriterium des Strömungsumschlags; das Bernoulli-Prinzip mit dem Venturi-Effekt; sowie Diffusion und Löslichkeit nach Graham, Fick und Henry',
  syllabus: ['physics.gases'],
  sources: [
    { book: 'davis', chapter: 'Gases, vapours and flow' },
    { book: 'zwissler', chapter: 'Kap. 5 Physikalische Grundlagen' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
