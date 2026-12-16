import type { GlossaryEntry } from '../../glossary.ts'

const CHAPTER = 'innere-endokrin-neuromuskulaer'

const entries: GlossaryEntry[] = [
  {
    term: 'Myasthenia gravis',
    aliases: ['Myasthenie'],
    chapter: CHAPTER,
    section: 'myasthenia-gravis',
    short: 'Autoimmunerkrankung gegen nikotinische Acetylcholinrezeptoren; empfindlich gegen nichtdepolarisierende Relaxanzien, resistent gegen Succinylcholin.',
  },
  {
    term: 'Leventhal-Score',
    aliases: ['Leventhal score'],
    chapter: CHAPTER,
    section: 'myasthenia-gravis',
    short: 'Vier Risikofaktoren für Nachbeatmung bei Myasthenie; ab 34 Punkten hohes Risiko.',
  },
  {
    term: 'Myasthene Krise',
    aliases: ['myasthenic crisis'],
    chapter: CHAPTER,
    section: 'myasthenia-gravis',
    short: 'Akute Verschlechterung der Myasthenie bis zur Ateminsuffizienz, ausgelöst durch Infekt, Operation oder Medikamente.',
  },
  {
    term: 'Lambert-Eaton-Syndrom',
    aliases: ['LEMS', 'Lambert-Eaton myasthenic syndrome'],
    chapter: CHAPTER,
    section: 'lambert-eaton-syndrom-und-denervierte-muskulatur',
    short: 'Antikörper gegen präsynaptische Calciumkanäle, oft paraneoplastisch; empfindlich gegen alle Relaxanzien.',
  },
  {
    term: 'Extrajunktionale Rezeptoren',
    aliases: ['Hochregulation von Acetylcholinrezeptoren', 'upregulation of acetylcholine receptors'],
    chapter: CHAPTER,
    section: 'lambert-eaton-syndrom-und-denervierte-muskulatur',
    short: 'Über die Muskelmembran verteilte unreife Rezeptoren nach Denervierung, Verbrennung oder Immobilisation; Ursache der Succinylcholin-Hyperkaliämie.',
  },
  {
    term: 'Muskeldystrophie Duchenne',
    aliases: ['Duchenne', 'Duchenne muscular dystrophy', 'Dystrophinopathie'],
    chapter: CHAPTER,
    section: 'muskeldystrophien-und-myotonien',
    short: 'X-chromosomaler Dystrophinmangel; Succinylcholin und Volatile können Rhabdomyolyse und Hyperkaliämie auslösen.',
  },
  {
    term: 'Myotone Dystrophie',
    aliases: ['Curschmann-Steinert', 'myotonic dystrophy', 'Myotonie'],
    chapter: CHAPTER,
    section: 'muskeldystrophien-und-myotonien',
    short: 'Verzögerte Muskelerschlaffung, ausgelöst durch Succinylcholin, Neostigmin, Kälte; Herzleitungsstörungen.',
  },
  {
    term: 'Autonome Neuropathie',
    aliases: ['autonomic neuropathy', 'diabetische autonome Neuropathie'],
    chapter: CHAPTER,
    section: 'multiple-sklerose-als-und-autonome-neuropathie',
    short: 'Ausfall der vegetativen Regulation mit Hypotonie bei Einleitung, Gastroparese und stummer Ischämie.',
  },
  {
    term: 'Autonome Dysreflexie',
    aliases: ['autonomic dysreflexia', 'autonome Hyperreflexie'],
    chapter: CHAPTER,
    section: 'multiple-sklerose-als-und-autonome-neuropathie',
    short: 'Massive Hypertonie mit Bradykardie bei Reizen unterhalb einer Querschnittläsion oberhalb Th6.',
  },
  {
    term: 'GLP-1-Rezeptoragonisten',
    aliases: ['GLP-1-Agonisten', 'Semaglutid', 'Tirzepatid', 'GLP-1 receptor agonist'],
    chapter: CHAPTER,
    section: 'diabetes-mellitus-perioperativ',
    short: 'Antidiabetika und Mittel zur Gewichtsreduktion, die die Magenentleerung verzögern; Aspirationsrisiko trotz Nüchternheit.',
  },
  {
    term: 'Stiff-Joint-Syndrom',
    aliases: ['Gebetszeichen', 'prayer sign'],
    chapter: CHAPTER,
    section: 'diabetes-mellitus-perioperativ',
    short: 'Eingeschränkte Gelenkbeweglichkeit bei langjährigem Diabetes; Hinweis auf schwierige Laryngoskopie.',
  },
  {
    term: 'Stressdosis Hydrocortison',
    aliases: ['Steroidsubstitution', 'perioperative steroid cover'],
    chapter: CHAPTER,
    section: 'eingriffe-an-schilddrüse-und-nebenniere',
    short: 'Hydrocortisongabe nach Eingriffsgröße bei Nebennierensuppression durch Steroiddauertherapie.',
  },
]

export default entries
