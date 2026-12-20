import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'notfall-reanimation',
  title: 'Reanimation',
  summary:
    'Rettungskette und Erkennen des Kreislaufstillstands; Thoraxkompression mit Tiefe, Frequenz, Pausen und koronarem Perfusionsdruck; defibrillierbare und nicht defibrillierbare Rhythmen; der ALS-Algorithmus mit Adrenalin, Amiodaron und Lidocain; Defibrillation mit Energie, Elektrodenlage und Vektorwechsel; Atemweg und Kapnografie; reversible Ursachen, ECPR und besondere Situationen einschließlich perioperativem Stillstand und Schwangerschaft; Peri-Arrest-Arrhythmien; Postreanimationsbehandlung mit Zielwerten und Temperaturkontrolle sowie die multimodale Prognoseabschätzung nach den Leitlinien des ERC von 2025; traumatischer Kreislaufstillstand nach HOTT mit Notfallthorakotomie und Kreislaufstillstand nach Herzchirurgie mit Resternotomie',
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
    {
      book: 'erc_special2021',
      chapter: 'Kreislaufstillstand unter besonderen Umständen: traumatischer Kreislaufstillstand und Stillstand nach herzchirurgischem Eingriff',
      url: 'https://pubmed.ncbi.nlm.nih.gov/33773826/',
    },
  ],
  minutes: 40,
  practiceMinutes: 35,
  version: 2,
}

export default meta
