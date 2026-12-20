import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'pharm-lokalanaesthetika',
  title: 'Lokalanästhetika',
  summary:
    'Blockade des Natriumkanals und Frequenzabhängigkeit, pKa und Gewebe-pH, Differenzialblock der Fasern, die Substanzen im Vergleich, Höchstdosen und Resorption, systemische Toxizität und Lipidrescue, besondere Substanzen und Situationen; Pharmakokinetik mit Proteinbindung, freiem Anteil und Kumulation bei Dauerinfusion; Zusätze zur Verlängerung der Blockade, Alkalisierung und Tachyphylaxie; Oberflächenanästhesie, EMLA und intravenöse Regionalanästhesie nach Bier',
  syllabus: ['pharm.la'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 23 Lokalanästhetika', pages: '419–432' },
    { book: 'striebel', chapter: 'Kap. 7 Lokalanästhetika' },
    { book: 'morgan', chapter: 'Kap. 16 Local Anesthetics' },
    {
      book: 'asra_last',
      chapter: 'Checkliste zur Behandlung der systemischen Toxizität',
      url: 'https://asra.com/the-asra-family/special-interest-groups/ultrasonography-sig/ultrasonography-in-pain-medicine-sig-article-item/guidelines/2020/11/01/checklist-for-treatment-of-local-anesthetic-systemic-toxicity',
    },
    {
      book: 'last_review',
      chapter: 'Systemische Toxizität der Lokalanästhetika: Erkennen und Behandeln',
      url: 'https://www.cmaj.ca/content/194/37/E1288',
    },
    {
      book: 'deranged',
      chapter: 'Local anaesthetics',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/pharmacology/Chapter-414/local-anaesthetics',
    },
  ],
  minutes: 45,
  practiceMinutes: 40,
  version: 2,
}

export default meta
