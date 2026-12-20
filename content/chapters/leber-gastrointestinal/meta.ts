import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'leber-gastrointestinal',
  title: 'Leber und Gastrointestinaltrakt',
  summary:
    'Doppelte Blutversorgung und hepatische arterielle Pufferantwort, metabolische Zonierung des Leberläppchens, Synthese- und Stoffwechselleistung, Biotransformation in zwei Phasen und das Cytochrom-P450-System, hepatische Clearance und Extraktionsrate, Bilirubinstoffwechsel und Ikterusformen, enterohepatischer Kreislauf, Splanchnikuskreislauf sowie die portale Hypertension mit Varizen und Aszites, akutes Leberversagen und hepatische Enzephalopathie, Leberfunktionsdiagnostik mit Child-Pugh- und MELD-Score und das anästhesiologische Vorgehen bei Leberinsuffizienz',
  syllabus: ['physio.liver'],
  sources: [
    {
      book: 'portal_hypertension',
      chapter: 'Portale Hypertension: Druckgradient, Varizenblutung, Aszites und Albuminersatz',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9099117/',
    },
    {
      book: 'acute_liver_failure',
      chapter: 'Akutes Leberversagen: Hirnödem, Gerinnung und die King’s-College-Kriterien',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6396327/',
    },
    { book: 'zwissler', chapter: 'Kap. 6 Anästhesiologische Beurteilung des Patienten: Leber', pages: '140–152' },
    { book: 'morgan', chapter: 'Kap. 33 Anesthesia for Patients with Liver Disease' },
    { book: 'striebel', chapter: 'Kap. 20 Lebererkrankungen und Anästhesie' },
    {
      book: 'deranged',
      chapter: 'Hepatic blood flow',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/cardiovascular-system/Chapter-475/hepatic-blood-flow',
    },
    {
      book: 'deranged',
      chapter: 'Hepatic clearance',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/pharmacokinetics/Chapter-3336/hepatic-clearance',
    },
  ],
  minutes: 45,
  practiceMinutes: 35,
  version: 2,
}

export default meta
