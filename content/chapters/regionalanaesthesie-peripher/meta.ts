import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'regionalanaesthesie-peripher',
  title: 'Periphere Regionalanästhesie',
  summary:
    'Indikationen und Sicherheitsstandards peripherer Blockaden; Ultraschall mit In-plane- und Out-of-plane-Technik, Nervenstimulation und Injektionsdruck; Plexus brachialis mit interskalenärem, supraklavikulärem, infraklavikulärem und axillärem Zugang; Blockaden der unteren Extremität von Femoralis und Fascia iliaca über PENG und Adduktorenkanal bis Ischiadicus und Fußblock; Faszienebenenblockaden des Rumpfs; Lokalanästhetika, Adjuvanzien und Katheter; Nervenschäden, LAST und Antithrombotika nach ESAIC/ESRA 2022',
  syllabus: ['anaes.regional'],
  sources: [
    { book: 'morgan', chapter: 'Kap. 46 Peripheral Nerve Blocks' },
    { book: 'zwissler', chapter: 'Kap. 55–58 Periphere Regionalanästhesie: Plexus cervicalis, Plexus brachialis, untere Extremität', pages: '879–928' },
    { book: 'esaic_esra_antithrombotic', chapter: 'Gesamtwerk', url: 'https://pubmed.ncbi.nlm.nih.gov/34980845/' },
    {
      book: 'asra_last',
      chapter: 'Gesamtwerk',
      url: 'https://asra.com/the-asra-family/special-interest-groups/ultrasonography-sig/ultrasonography-in-pain-medicine-sig-article-item/guidelines/2020/11/01/checklist-for-treatment-of-local-anesthetic-systemic-toxicity',
    },
  ],
  minutes: 35,
  practiceMinutes: 30,
  version: 1,
}

export default meta
