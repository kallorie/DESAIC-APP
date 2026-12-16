import type { GlossaryEntry } from '../../glossary.ts'

const CHAPTER = 'innere-herz-kreislauf'

const entries: GlossaryEntry[] = [
  {
    term: 'Myokardschaden nach nichtkardialer Operation',
    aliases: ['MINS', 'myocardial injury after non-cardiac surgery'],
    chapter: CHAPTER,
    section: 'koronare-herzkrankheit',
    short: 'Postoperativer Troponinanstieg ischämischer Ursache, meist ohne Symptome, mit erhöhter 30-Tages-Letalität.',
  },
  {
    term: 'Duale Plättchenhemmung',
    aliases: ['DAPT', 'dual antiplatelet therapy'],
    chapter: CHAPTER,
    section: 'koronare-herzkrankheit',
    short: 'ASS plus P2Y₁₂-Hemmer nach Stentimplantation; vorzeitiges Absetzen birgt das Risiko der Stentthrombose.',
  },
  {
    term: 'Stentthrombose',
    aliases: ['stent thrombosis'],
    chapter: CHAPTER,
    section: 'koronare-herzkrankheit',
    short: 'Thrombotischer Verschluss eines Koronarstents, meist nach Unterbrechung der Plättchenhemmung; hohe Letalität.',
  },
  {
    term: 'Hypertensiver Notfall',
    aliases: ['hypertensive emergency'],
    chapter: CHAPTER,
    section: 'arterielle-hypertonie',
    short: 'Stark erhöhter Blutdruck mit akutem Organschaden; Senkung des MAP um höchstens 25 % in der ersten Stunde.',
  },
  {
    term: 'Hypertrophe obstruktive Kardiomyopathie',
    aliases: ['HOCM', 'HOCMP', 'hypertrophic obstructive cardiomyopathy'],
    chapter: CHAPTER,
    section: 'herzklappenerkrankungen-und-hypertrophe-kardiomyopathie',
    short: 'Dynamische Obstruktion des linksventrikulären Ausflusstrakts; verschlechtert durch Hypovolämie, Tachykardie, Vasodilatation, Inotropika.',
  },
  {
    term: 'Systolic anterior motion',
    aliases: ['SAM', 'SAM-Phänomen'],
    chapter: CHAPTER,
    section: 'herzklappenerkrankungen-und-hypertrophe-kardiomyopathie',
    short: 'Systolische Vorwärtsbewegung des vorderen Mitralsegels in den Ausflusstrakt bei HOCM.',
  },
  {
    term: 'Low-Flow-Low-Gradient-Aortenstenose',
    aliases: ['low-flow low-gradient'],
    chapter: CHAPTER,
    section: 'herzklappenerkrankungen-und-hypertrophe-kardiomyopathie',
    short: 'Hochgradige Aortenstenose mit niedrigem Gradienten wegen kleinen Schlagvolumens; Abklärung mit Dobutamin-Stressecho.',
  },
  {
    term: 'Wolff-Parkinson-White-Syndrom',
    aliases: ['WPW-Syndrom', 'WPW', 'Präexzitation'],
    chapter: CHAPTER,
    section: 'herzrhythmus--und-leitungsstörungen',
    short: 'Akzessorische AV-Leitungsbahn; bei Vorhofflimmern keine reinen AV-Knoten-Blocker.',
  },
  {
    term: 'Long-QT-Syndrom',
    aliases: ['LQTS', 'long QT syndrome'],
    chapter: CHAPTER,
    section: 'herzrhythmus--und-leitungsstörungen',
    short: 'Verlängerte Repolarisation mit Neigung zu Torsade de pointes; QT-verlängernde Substanzen meiden.',
  },
  {
    term: 'Eisenmenger-Reaktion',
    aliases: ['Eisenmenger-Syndrom', 'Eisenmenger syndrome'],
    chapter: CHAPTER,
    section: 'angeborene-herzfehler-beim-erwachsenen-und-endokarditisprophylaxe',
    short: 'Shuntumkehr durch fixierte pulmonale Hypertonie nach langjährigem Links-rechts-Shunt; Zyanose, sehr hohes Risiko.',
  },
  {
    term: 'Fontan-Kreislauf',
    aliases: ['Fontan circulation', 'Fontan-Zirkulation'],
    chapter: CHAPTER,
    section: 'angeborene-herzfehler-beim-erwachsenen-und-endokarditisprophylaxe',
    short: 'Palliation des univentrikulären Herzens mit passiver Lungendurchblutung; empfindlich gegen positiven Atemwegsdruck und Hypovolämie.',
  },
  {
    term: 'Endokarditisprophylaxe',
    aliases: ['endocarditis prophylaxis'],
    chapter: CHAPTER,
    section: 'angeborene-herzfehler-beim-erwachsenen-und-endokarditisprophylaxe',
    short: 'Antibiotikagabe vor zahnärztlichen Eingriffen an der Gingiva, nur bei Hochrisikopatienten.',
  },
]

export default entries
