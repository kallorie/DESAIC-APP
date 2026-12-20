import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'physik-narkosegeraet',
  title: 'Narkosegerät und Beatmung',
  summary:
    'Der Weg des Gases durch das Narkosegerät: zentrale Gasversorgung, Druckgasflaschen und Druckminderung mit gasartspezifischen Anschlüssen; die Flussmessung im Rotameter mit laminarer und turbulenter Strömung; der Bypass-Verdampfer mit Teilungsverhältnis und Temperaturkompensation sowie der beheizte Desfluran-Verdampfer; die halboffenen Atemsysteme nach Mapleson; Kreissystem und CO₂-Absorption im Atemkalk; Spitzen- und Plateaudruck als Zerlegung von Resistance und Compliance; die Zeitkonstante der Exspiration mit Air Trapping; die Gasbilanz der Niedrigflussnarkose mit Rückatmung, Zeitkonstante des Systems und nötigem Sauerstoffanteil im Frischgas; Antrieb, Kompressionsvolumen und Frischgasentkopplung der Beatmungsgeräte; sowie die Sicherheitseinrichtungen und der Gerätecheck',
  syllabus: ['physics.equipment'],
  sources: [
    { book: 'davis', chapter: 'Gas supply, flowmeters, vaporizers, breathing systems and ventilators' },
  ],
  minutes: 45,
  practiceMinutes: 40,
  version: 2,
}

export default meta
