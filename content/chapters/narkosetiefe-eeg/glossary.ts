import type { GlossaryEntry } from '../../glossary.ts'

const C = 'narkosetiefe-eeg'

const entries: GlossaryEntry[] = [
  {
    term: 'Spektrogramm',
    aliases: ['Dichtespektralarray', 'density spectral array', 'Spektrogramms'],
    chapter: C,
    section: 'roh-eeg-spektrum-und-spektrogramm',
    short: 'Fortlaufend aneinandergereihte EEG-Spektren: Zeit auf der x-Achse, Frequenz auf der y-Achse, Leistung als Farbe.',
  },
  {
    term: 'Spektrale Eckfrequenz',
    aliases: ['SEF95', 'spectral edge frequency'],
    chapter: C,
    section: 'roh-eeg-spektrum-und-spektrogramm',
    short: 'Frequenz, unterhalb der 95 % der EEG-Leistung liegen; substanzabhängiger Trendparameter.',
  },
  {
    term: 'Medianfrequenz',
    aliases: ['median frequency'],
    chapter: C,
    section: 'roh-eeg-spektrum-und-spektrogramm',
    short: 'Frequenz, die die Leistung des EEG-Spektrums in zwei gleich große Hälften teilt.',
  },
  {
    term: 'Slow-Delta',
    aliases: ['Slow-Delta-Oszillationen', 'slow-delta oscillations'],
    chapter: C,
    section: 'propofol-und-inhalationsanästhetika',
    short: 'Große EEG-Wellen unter 4 Hz; Ausdruck des Wechsels kortikaler Up- und Down-States in Bewusstlosigkeit.',
  },
  {
    term: 'Anteriorisierung',
    aliases: ['anteriorization'],
    chapter: C,
    section: 'propofol-und-inhalationsanästhetika',
    short: 'Verlagerung der Alpha-Leistung von okzipital nach frontal beim Bewusstseinsverlust unter Propofol.',
  },
  {
    term: 'Paradoxe Erregung',
    aliases: ['paradoxical excitation', 'paradoxen Erregung'],
    chapter: C,
    section: 'propofol-und-inhalationsanästhetika',
    short: 'Zunahme der Beta-Aktivität und Enthemmung bei niedriger Dosis GABAerger Hypnotika.',
  },
  {
    term: 'Spindeln',
    aliases: ['Schlafspindeln', 'spindles'],
    chapter: C,
    section: 'ketamin-dexmedetomidin-lachgas-und-opioide',
    short: 'Salven von 9–15 Hz und 1–2 s Dauer; EEG-Zeichen der Dexmedetomidin-Sedierung und des NREM-Schlafs.',
  },
  {
    term: 'Bispektralindex',
    aliases: ['BIS-Wert', 'BIS-Index', 'bispectral index', 'BIS-Monitoring'],
    chapter: C,
    section: 'prozessierte-indizes',
    short: 'Prozessierter EEG-Index von 0 bis 100; Zielbereich für die Allgemeinanästhesie 40–60.',
  },
  {
    term: 'Narcotrend',
    aliases: ['Narcotrend-Index'],
    chapter: C,
    section: 'prozessierte-indizes',
    short: 'EEG-Index mit Einteilung in Stadien von A (wach) bis F (sehr tiefe Narkose).',
  },
  {
    term: 'Spektrale Entropie',
    aliases: ['State Entropy', 'Response Entropy'],
    chapter: C,
    section: 'prozessierte-indizes',
    short: 'EEG-Index aus der Unordnung des Spektrums; die Differenz von Response und State Entropy spiegelt den EMG-Anteil.',
  },
  {
    term: 'Burst Suppression',
    aliases: ['Burst-Suppression', 'burst suppression', 'Burst-suppression'],
    chapter: C,
    section: 'burst-suppression-delir-und-zerebrale-minderversorgung',
    short: 'Wechsel von Aktivitätssalven und Suppressionsphasen unter etwa 5 µV; tiefe Narkose oder zerebrale Mangelversorgung.',
  },
  {
    term: 'Burst-Suppression-Ratio',
    aliases: ['BSR', 'burst suppression ratio'],
    chapter: C,
    section: 'burst-suppression-delir-und-zerebrale-minderversorgung',
    short: 'Zeitanteil der Suppression im EEG, meist bezogen auf die letzten 60 Sekunden.',
  },
  {
    term: 'Alpha-Dropout',
    aliases: ['alpha dropout'],
    chapter: C,
    section: 'eeg-gestützte-narkoseführung',
    short: 'Verlust des frontalen Alpha unter chirurgischer Stimulation als Hinweis auf unzureichende Antinozizeption.',
  },
]

export default entries
