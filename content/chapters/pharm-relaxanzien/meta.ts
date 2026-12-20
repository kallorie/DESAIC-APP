import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'pharm-relaxanzien',
  title: 'Muskelrelaxanzien und Antagonisten',
  summary:
    'Depolarisierende und nichtdepolarisierende Blockade, Succinylcholin und die Plasmacholinesterase, die nichtdepolarisierenden Substanzen im Vergleich, Monitoring, Antagonisierung mit Neostigmin und Sugammadex, besondere Situationen, die Restblockade, der schnelle Anschlag sowie Schwangerschaft und Stillzeit',
  syllabus: ['pharm.nmb'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 22 Muskelrelaxanzien und ihre Antagonisten', pages: '388–418' },
    { book: 'striebel', chapter: 'Kap. 6 Muskelrelaxanzien und Kap. 15 Neuromuskuläres Monitoring' },
    { book: 'morgan', chapter: 'Kap. 11 Neuromuscular Blocking Agents' },
    {
      book: 'asa_nmb',
      chapter: 'Empfehlungen zu quantitativem Monitoring, Messort und Antagonisierung',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36520073/',
    },
    {
      book: 'esaic_nmb',
      chapter: 'Europäische Empfehlungen zur Relaxierung, Überwachung und Antagonisierung',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36377554/',
    },
    {
      book: 'residual_block',
      chapter: 'Häufigkeit der Restblockade im Aufwachraum nach Monitoring und Antagonist',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10395735/',
    },
    {
      book: 'nmb_pregnancy',
      chapter: 'Muskelrelaxanzien in der Geburtshilfe: Plazentapassage, Magnesium und Antagonisierung',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6688427/',
    },
    {
      book: 'deranged',
      chapter: 'Neuromuscular blocking agents',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/pharmacology/Chapter-413/neuromuscular-junction-blockers',
    },
  ],
  minutes: 40,
  practiceMinutes: 35,
  version: 2,
}

export default meta
