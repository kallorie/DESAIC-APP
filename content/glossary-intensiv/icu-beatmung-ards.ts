import type { GlossaryEntry } from '../glossary.ts'

const CHAPTER = 'icu-beatmung-ards'

export const entries: GlossaryEntry[] = [
  {
    term: 'Driving Pressure',
    aliases: ['Driving-Pressure', 'treibender Druck', 'ΔP'],
    chapter: CHAPTER,
    section: 'lungenprotektive-beatmung',
    short: 'Plateaudruck minus PEEP, entspricht Tidalvolumen geteilt durch Compliance; Ziel unter 15 cmH₂O.',
  },
  {
    term: 'Ideales Körpergewicht',
    aliases: ['idealen Körpergewicht', 'ideales KG', 'predicted body weight', 'PBW'],
    chapter: CHAPTER,
    section: 'lungenprotektive-beatmung',
    short: 'Aus Größe und Geschlecht berechnetes Gewicht, auf das das Tidalvolumen bezogen wird.',
  },
  {
    term: 'Lungenprotektive Beatmung',
    aliases: ['lungenprotektiv', 'lungenprotektiven Beatmung', 'lung protective ventilation'],
    chapter: CHAPTER,
    section: 'lungenprotektive-beatmung',
    short: 'VT 6 ml/kg ideales Körpergewicht, Plateau ≤ 30 cmH₂O, Driving Pressure ≤ 15 cmH₂O.',
  },
  {
    term: 'Intrinsischer PEEP',
    aliases: ['Auto-PEEP', 'intrinsic PEEP', 'PEEPi', 'dynamische Überblähung'],
    chapter: CHAPTER,
    section: 'beatmungsformen',
    short: 'Endexspiratorischer Alveolardruck über dem eingestellten PEEP bei unvollständiger Ausatmung.',
  },
  {
    term: 'Horovitz-Quotient',
    aliases: ['Horovitz-Index', 'paO₂/FiO₂', 'P/F-Quotient', 'P/F ratio'],
    chapter: CHAPTER,
    section: 'ards-definition-und-pathophysiologie',
    short: 'paO₂ in mmHg geteilt durch FiO₂; normal 400 bis 500, ARDS ≤ 300.',
  },
  {
    term: 'ARDS',
    aliases: ['acute respiratory distress syndrome', 'akutes Lungenversagen'],
    chapter: CHAPTER,
    section: 'ards-definition-und-pathophysiologie',
    short: 'Akutes, nicht kardial erklärtes Lungenödem mit bilateralen Verschattungen und Oxygenierungsstörung.',
  },
  {
    term: 'Bauchlage',
    aliases: ['Bauchlagerung', 'prone positioning'],
    chapter: CHAPTER,
    section: 'ards-therapie',
    short: 'Lagerung beim ARDS ab P/F unter 150 mmHg für mindestens 16 Stunden täglich; senkt die Letalität.',
  },
  {
    term: 'Spontanatmungsversuch',
    aliases: ['spontaneous breathing trial', 'SBT'],
    chapter: CHAPTER,
    section: 'nichtinvasive-verfahren-und-entwöhnung',
    short: '30- bis 120-minütiger Test mit niedriger Druckunterstützung oder T-Stück vor der Extubation.',
  },
  {
    term: 'High-Flow-Sauerstoff',
    aliases: ['High-Flow', 'HFNO', 'high-flow nasal oxygen', 'nasaler High-Flow'],
    chapter: CHAPTER,
    section: 'nichtinvasive-verfahren-und-entwöhnung',
    short: 'Erwärmter, angefeuchteter Sauerstoff mit bis zu 60 l/min über die Nase.',
  },
  {
    term: 'Nichtinvasive Beatmung',
    aliases: ['NIV', 'nichtinvasiven Beatmung', 'non-invasive ventilation'],
    chapter: CHAPTER,
    section: 'nichtinvasive-verfahren-und-entwöhnung',
    short: 'Beatmung über Maske oder Helm ohne Tubus; Standard bei hyperkapnischer COPD-Exazerbation.',
  },
]
