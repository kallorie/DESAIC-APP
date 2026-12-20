import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'regionalanaesthesie-peripher',
  title: 'Periphere Regionalanästhesie',
  summary:
    'Indikationen und Sicherheitsstandards peripherer Blockaden; Ultraschall mit In-plane- und Out-of-plane-Technik, Nervenstimulation und Injektionsdruck; Plexus brachialis mit interskalenärem, supraklavikulärem, infraklavikulärem und axillärem Zugang; Blockaden der unteren Extremität von Femoralis und Fascia iliaca über PENG und Adduktorenkanal bis Ischiadicus und Fußblock; Faszienebenenblockaden des Rumpfs; Lokalanästhetika, Adjuvanzien und Katheter; Nervenschäden, LAST und Antithrombotika nach ESAIC/ESRA 2022; Blockaden an Kopf und Hals mit Plexus cervicalis und Skalpblock; Ursachen und Rettung der unvollständigen Blockade',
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
  minutes: 45,
  practiceMinutes: 40,
  version: 2,
}

export default meta
