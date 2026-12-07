import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'physik-statistik',
  title: 'Statistik und Studiendesign',
  summary:
    'Skalenniveaus und Lagemaße; Streuung, Normalverteilung, Standardfehler und Konfidenzintervall; Nullhypothese, p-Wert, Fehler 1. und 2. Art, Teststärke und Fallzahlplanung; die Wahl parametrischer und nichtparametrischer Tests; Sensitivität, Spezifität, prädiktive Werte, Likelihood Ratios und ROC-Kurve; relatives Risiko, absolute Risikoreduktion, NNT und Odds Ratio; Studiendesigns, Randomisierung, Verblindung, Intention-to-treat und Bias; sowie Metaanalyse mit Forest-Plot, Korrelation, Regression und Bland-Altman-Analyse',
  syllabus: ['physics.stats'],
  sources: [{ book: 'myles', chapter: 'Gesamtwerk' }],
  minutes: 60,
  version: 1,
}

export default meta
