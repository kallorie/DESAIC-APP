import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'pharm-opioide-analgetika',
  title: 'Opioide und Nichtopioidanalgetika',
  summary:
    'Opioidrezeptoren, Atemdepression und CO₂-Antwortkurve, kontextsensitive Halbwertszeit, die gebräuchlichen μ-Agonisten, äquianalgetische Dosierung, Naloxon, COX-Hemmer und multimodale Analgesie; aktive Metaboliten bei Nieren- und Leberinsuffizienz; Codein und Tramadol als Prodrugs mit CYP2D6-Abhängigkeit; Juckreiz, Harnverhalt und endokrine Wirkungen; Toleranz, Hyperalgesie und perioperatives Vorgehen bei Substitution',
  syllabus: ['pharm.opioids'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 19 Opioide', pages: '309–332' },
    { book: 'zwissler', chapter: 'Kap. 20 Nichtopioidanalgetika', pages: '333–360' },
    { book: 'morgan', chapter: 'Kap. 10 Analgesic Agents' },
    { book: 'zwissler', chapter: 'Kap. 132 Schmerztherapie bei Opioidabhängigkeit' },
  ],
  minutes: 50,
  practiceMinutes: 45,
  version: 2,
}

export default meta
