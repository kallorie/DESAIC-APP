import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'saeure-basen-haushalt',
  title: 'Säure-Basen-Haushalt',
  summary:
    'Puffersysteme, respiratorische und renale Regulation, die vier Primärstörungen mit ihrer Kompensation, Anionenlücke, Stewart-Ansatz, Laktatstoffwechsel, Alpha-stat, die metabolische Alkalose und die Befundung der Blutgasanalyse',
  syllabus: ['physio.acidbase'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 9 Anästhesiologische Beurteilung des Patienten: Blutgasanalyse und Säure-Basen-Haushalt', pages: '179–198' },
    { book: 'morgan', chapter: 'Kap. 50 Acid-Base Management' },
    { book: 'striebel', chapter: 'Kap. 9 Säure-Basen-Haushalt und Blutgasanalyse' },
    {
      book: 'deranged',
      chapter: 'Assessment of compensation: Boston and Copenhagen methods',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/acid-base-physiology/Chapter-605/assessment-compensation-boston-and-copenhagen-methods',
    },
    {
      book: 'deranged',
      chapter: 'The urinary anion gap in normal anion gap metabolic acidosis',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/acid-base-physiology/Chapter-521/urinary-anion-gap-normal-anion-gap-metabolic-acidosis',
    },
    {
      book: 'deranged',
      chapter: 'Alpha-stat and pH-stat models of blood gas interpretation',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/acid-base-physiology/Chapter-115/alpha-stat-and-ph-stat-models-blood-gas-interpretation',
    },
    {
      book: 'deranged',
      chapter: 'Metabolic origins and metabolic fate of lactate',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/acid-base-physiology/Chapter-802/metabolic-origins-and-metabolic-fate-lactate',
    },
    {
      book: 'deranged',
      chapter: 'Causes of acidosis in hyperlactataemia',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/acid-base-physiology/Chapter-803/causes-acidosis-hyperlactataemia',
    },
  ],
  minutes: 50,
  practiceMinutes: 40,
  version: 3,
}

export default meta
