import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'physik-statistik',
  title: 'Statistik und Studiendesign',
  summary:
    'Skalenniveaus und Lagemaße; Streuung, Normalverteilung, Standardfehler und Konfidenzintervall; Nullhypothese, p-Wert, Fehler 1. und 2. Art, Teststärke und Fallzahlplanung; die Wahl parametrischer und nichtparametrischer Tests; Sensitivität, Spezifität, prädiktive Werte, Likelihood Ratios und ROC-Kurve; relatives Risiko, absolute Risikoreduktion, NNT und Odds Ratio; Studiendesigns, Randomisierung, Verblindung, Intention-to-treat und Bias; Überlebenszeitanalyse mit Kaplan-Meier, Log-Rank-Test und Cox-Regression; Nichtunterlegenheit, Marge und Äquivalenz; sowie Metaanalyse mit Forest-Plot, Korrelation, Regression und Bland-Altman-Analyse',
  syllabus: ['physics.stats'],
  sources: [
    { book: 'myles', chapter: 'Gesamtwerk' },
    {
      book: 'consort_ni',
      chapter: 'Reporting of noninferiority and equivalence randomized trials: CONSORT-Erweiterung',
      url: 'https://jamanetwork.com/journals/jama/fullarticle/1548570',
    },
  ],
  minutes: 40,
  practiceMinutes: 35,
  version: 2,
}

export default meta
