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
  {
    term: 'Krampfschwelle',
    aliases: ['seizure threshold'],
    chapter: CHAPTER,
    section: 'epilepsie-und-perioperatives-anfallsrisiko',
    short: 'Maß für die Anfallsbereitschaft; Sevofluran in hoher Konzentration, Etomidat, Methohexital und Pethidin senken sie.',
  },
  {
    term: 'Vagusnervstimulator',
    aliases: ['vagus nerve stimulator', 'VNS'],
    chapter: CHAPTER,
    section: 'epilepsie-und-perioperatives-anfallsrisiko',
    short: 'Implantat zur Anfallskontrolle; vor monopolarer Elektrochirurgie deaktivieren und danach kontrollieren.',
  },
  {
    term: 'Ketogene Ernährung',
    aliases: ['ketogenic diet'],
    chapter: CHAPTER,
    section: 'epilepsie-und-perioperatives-anfallsrisiko',
    short: 'Fettreiche Ernährung bei schwer behandelbarer Epilepsie; glukosehaltige Infusionen heben die Ketose auf.',
  },
  {
    term: 'Mitochondriale Erkrankung',
    aliases: ['mitochondrial disease', 'Mitochondriopathie'],
    chapter: CHAPTER,
    section: 'mitochondriale-erkrankungen-und-stoffwechselkrisen',
    short: 'Störung der Atmungskette mit Beteiligung energiehungriger Organe; Katabolismus und Laktatbelastung sind die Hauptgefahren.',
  },
  {
    term: 'Laktatazidose bei Mitochondriopathie',
    aliases: ['lactic acidosis in mitochondrial disease'],
    chapter: CHAPTER,
    section: 'mitochondriale-erkrankungen-und-stoffwechselkrisen',
    short: 'Warnzeichen der Entgleisung; Ringer-Laktat wird gemieden, Laktat und Blutzucker werden wiederholt gemessen.',
  },
  {
    term: 'Malignes Syndrom bei Parkinson',
    aliases: ['parkinsonism-hyperpyrexia syndrome', 'neuroleptic malignant-like syndrome'],
    chapter: CHAPTER,
    section: 'morbus-parkinson-perioperativ',
    short: 'Fieber, Rigor, Bewusstseinsstörung und Rhabdomyolyse nach abruptem Absetzen der dopaminergen Therapie.',
  },
  {
    term: 'Rotigotin',
    aliases: ['rotigotine'],
    chapter: CHAPTER,
    section: 'morbus-parkinson-perioperativ',
    short: 'Transdermaler Dopaminagonist zur Überbrückung, wenn orale Gaben nicht möglich sind.',
  },
  {
    term: 'Apomorphin',
    aliases: ['apomorphine'],
    chapter: CHAPTER,
    section: 'morbus-parkinson-perioperativ',
    short: 'Subkutan gegebener Dopaminagonist zur Überbrückung bei ausgefallenem Magen-Darm-Trakt.',
  },
]

export default entries
