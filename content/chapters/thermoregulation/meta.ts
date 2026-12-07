import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'thermoregulation',
  title: 'Thermoregulation',
  summary:
    'Wärmebilanz und Kern-Schale-Modell, die physikalischen Wege des Wärmeverlusts, die physiologische Gegenregulation mit ihren Schwellen und dem interthreshold range, die Aufhebung der Regelung unter Allgemein- und Regionalanästhesie, der dreiphasige Temperaturverlauf mit der Umverteilungshypothermie, die Folgen schon milder perioperativer Hypothermie, die Stufenfolge der Wärmeerhaltung und aktiven Erwärmung, die maligne Hyperthermie mit RyR1-Defekt und Dantrolentherapie, die Abgrenzung von Fieber und den Hyperthermie-Syndromen sowie die Kerntemperaturmessung und ihr Monitoring',
  syllabus: ['physio.thermo'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 3 Physiologie: Temperaturregulation' },
    { book: 'morgan', chapter: 'Kap. 52 Thermoregulation, Hypothermia, and Malignant Hyperthermia' },
    { book: 'striebel', chapter: 'Kap. 3 Wärmehaushalt und maligne Hyperthermie' },
  ],
  minutes: 55,
  version: 1,
}

export default meta
