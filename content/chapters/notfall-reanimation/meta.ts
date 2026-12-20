import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'notfall-reanimation',
  title: 'Reanimation',
  summary:
    'Rettungskette und Erkennen des Kreislaufstillstands; Thoraxkompression mit Tiefe, Frequenz, Pausen und koronarem Perfusionsdruck; defibrillierbare und nicht defibrillierbare Rhythmen; der ALS-Algorithmus mit Adrenalin, Amiodaron und Lidocain; Defibrillation mit Energie, Elektrodenlage und Vektorwechsel; Atemweg und Kapnografie; reversible Ursachen, ECPR und besondere Situationen einschließlich perioperativem Stillstand und Schwangerschaft; Peri-Arrest-Arrhythmien; Postreanimationsbehandlung mit Zielwerten und Temperaturkontrolle sowie die multimodale Prognoseabschätzung nach den Leitlinien des ERC von 2025',
  syllabus: ['emergency.cpr'],
  sources: [
    {
      book: 'erc_als2025',
      chapter: 'European Resuscitation Council Guidelines 2025 Adult Advanced Life Support',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41117572/',
    },
    {
      book: 'erc_post2025',
      chapter: 'ERC and ESICM guidelines 2025: post-resuscitation care',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41123621/',
    },
  ],
  minutes: 35,
  practiceMinutes: 25,
  version: 1,
}

export default meta
