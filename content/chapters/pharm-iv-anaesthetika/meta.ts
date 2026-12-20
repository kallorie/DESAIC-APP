import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'pharm-iv-anaesthetika',
  title: 'Intravenöse Anästhetika',
  summary:
    'GABA-A und NMDA als Angriffspunkte, Umverteilung als Ende der Einzeldosis, Propofol und das Infusionssyndrom, Thiopental und Etomidat, Ketamin, Benzodiazepine und Remimazolam, TIVA und Zielsteuerung, α₂-Agonisten sowie die Dosierung nach Gewicht, Alter und Organfunktion',
  syllabus: ['pharm.iv'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 14 Hypnotika in der Anästhesiologie: Barbiturate, Propofol, Etomidat', pages: '260–273' },
    { book: 'striebel', chapter: 'Kap. 4 Injektionsanästhetika' },
    { book: 'morgan', chapter: 'Kap. 9 Intravenous Anesthetics' },
    {
      book: 'tci_review',
      chapter: 'Zielgesteuerte Propofolinfusion: Modelle nach Marsh, Schnider und Eleveld',
      url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12034585/',
    },
    {
      book: 'remimazolam',
      chapter: 'Remimazolam: Pharmakologie, Dosierung, Kreislaufprofil und Aufhebung mit Flumazenil',
      url: 'https://link.springer.com/article/10.1007/s44254-023-00021-7',
    },
    {
      book: 'pris',
      chapter: 'Propofol-Infusionssyndrom: Risikofaktoren, Befunde, Behandlung',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK541077/',
    },
    {
      book: 'etomidate_mortality',
      chapter: 'Etomidat und Sterblichkeit beim kritisch kranken Patienten: Einordnung der Kohortendaten',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11568430/',
    },
    {
      book: 'dexmedetomidin',
      chapter: 'Dexmedetomidin: Pharmakologie, biphasische Kreislaufwirkung und Anwendungen in der Anästhesie',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK513303/',
    },
    {
      book: 'deranged',
      chapter: 'Intravenous anaesthetic agents',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/pharmacology/Chapter-412/intravenous-anaesthetic-agents',
    },
  ],
  minutes: 40,
  practiceMinutes: 35,
  version: 2,
}

export default meta
