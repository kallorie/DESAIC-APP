import type { GlossaryEntry } from '../glossary.ts'

/** Fachbegriffe aus dem Kapitel „Kreislauf und Herzfunktion“. */
const CHAPTER = 'kreislauf-herzfunktion'

export const entries: GlossaryEntry[] = [
  {
    term: 'Druck-Volumen-Schleife',
    aliases: ['PV-Schleife', 'pressure–volume loop'],
    chapter: CHAPTER,
    section: 'druck-volumen-schleife',
    short: 'Darstellung eines Herzzyklus mit Vorlast, Nachlast, Kontraktilität und Schlagarbeit.',
  },
  {
    term: 'ESPVR',
    aliases: ['endsystolische Druck-Volumen-Beziehung', 'Ees', 'maximale Elastance'],
    chapter: CHAPTER,
    section: 'druck-volumen-schleife',
    short: 'Endsystolische Druck-Volumen-Beziehung, deren Steigung die lastunabhängige Kontraktilität misst.',
  },
  {
    term: 'Frank-Starling-Mechanismus',
    aliases: ['Frank-Starling', 'Frank–Starling mechanism'],
    chapter: CHAPTER,
    section: 'vorlast-nachlast-kontraktilität',
    short: 'Mehr enddiastolische Füllung führt intrinsisch zu größerem Schlagvolumen.',
  },
  {
    term: 'Vorlast',
    aliases: ['preload'],
    chapter: CHAPTER,
    section: 'vorlast-nachlast-kontraktilität',
    short: 'Faserlänge am Ende der Diastole, praktisch das enddiastolische Volumen.',
  },
  {
    term: 'Nachlast',
    aliases: ['afterload'],
    chapter: CHAPTER,
    section: 'vorlast-nachlast-kontraktilität',
    short: 'Wandspannung, gegen die der Ventrikel auswirft; mehr als nur der Blutdruck.',
  },
  {
    term: 'Laplace-Gesetz',
    aliases: ['Gesetz von Laplace', "Laplace's law", 'Wandspannung'],
    chapter: CHAPTER,
    section: 'vorlast-nachlast-kontraktilität',
    short: 'T = P · r / (2 · h): Wandspannung steigt mit Druck und Radius, sinkt mit Wanddicke.',
  },
  {
    term: 'Herzzeitvolumen',
    aliases: ['HZV', 'cardiac output', 'Herzindex', 'cardiac index'],
    chapter: CHAPTER,
    section: 'herzzeitvolumen-und-gefäßwiderstand',
    short: 'Schlagvolumen mal Herzfrequenz, in Ruhe etwa 5 l/min.',
  },
  {
    term: 'Systemischer Gefäßwiderstand',
    aliases: ['SVR', 'systemische Gefäßwiderstand', 'systemic vascular resistance'],
    chapter: CHAPTER,
    section: 'herzzeitvolumen-und-gefäßwiderstand',
    short: 'SVR = (MAP − ZVD) · 80 / HZV, normal 800 bis 1200 dyn·s·cm⁻⁵.',
  },
  {
    term: 'Windkesselfunktion',
    aliases: ['Windkessel'],
    chapter: CHAPTER,
    section: 'herzzeitvolumen-und-gefäßwiderstand',
    short: 'Die elastische Aorta wandelt den pulsatilen Auswurf in kontinuierlichen Fluss.',
  },
  {
    term: 'Barorezeptorenreflex',
    aliases: ['Barorezeptoren', 'baroreceptor reflex'],
    chapter: CHAPTER,
    section: 'erregungsbildung-rhythmus-und-reflexe',
    short: 'Druckabhängige Gegenregulation von Herzfrequenz und Gefäßtonus, in Narkose gedämpft.',
  },
  {
    term: 'Bezold-Jarisch-Reflex',
    aliases: ['Bezold-Jarisch'],
    chapter: CHAPTER,
    section: 'erregungsbildung-rhythmus-und-reflexe',
    short: 'Leerer, stark kontrahierender Ventrikel löst Bradykardie und Vasodilatation aus.',
  },
  {
    term: 'Koronarperfusionsdruck',
    aliases: ['CPP', 'coronary perfusion pressure'],
    chapter: CHAPTER,
    section: 'koronardurchblutung-und-sauerstoffbilanz',
    short: 'Diastolischer Aortendruck minus LVEDP; der linke Ventrikel wird fast nur diastolisch perfundiert.',
  },
  {
    term: 'Druck-Frequenz-Produkt',
    aliases: ['rate–pressure product'],
    chapter: CHAPTER,
    section: 'koronardurchblutung-und-sauerstoffbilanz',
    short: 'Systolischer Druck mal Herzfrequenz, grobes Maß des myokardialen O₂-Verbrauchs.',
  },
]
