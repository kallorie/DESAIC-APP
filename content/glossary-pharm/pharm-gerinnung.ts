import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-gerinnung erklärt.
 * chapter ist stets 'pharm-gerinnung', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'pharm-gerinnung'

export const entries: GlossaryEntry[] = [
  {
    term: 'Antithrombin',
    aliases: ['Antithrombin III'],
    chapter: CHAPTER,
    section: 'heparine',
    short: 'Körpereigener Hemmstoff von Thrombin und Faktor Xa; Kofaktor, über den Heparine indirekt wirken.',
  },
  {
    term: 'Unfraktioniertes Heparin',
    aliases: ['UFH'],
    chapter: CHAPTER,
    section: 'heparine',
    short: 'Langes Heparin, das antithrombinvermittelt IIa und Xa gleich stark hemmt; aPTT-gesteuert, durch Protamin vollständig antagonisierbar.',
  },
  {
    term: 'Niedermolekulares Heparin',
    aliases: ['NMH', 'Enoxaparin'],
    chapter: CHAPTER,
    section: 'heparine',
    short: 'Kurzes Heparin, das vorwiegend Faktor Xa hemmt; meist ohne Monitoring, renal eliminiert, durch Protamin nur partiell antagonisierbar.',
  },
  {
    term: 'Fondaparinux',
    aliases: ['Pentasaccharid'],
    chapter: CHAPTER,
    section: 'heparine',
    short: 'Synthetisches Pentasaccharid, das antithrombinvermittelt ausschließlich Faktor Xa hemmt; kein spezifisches Antidot.',
  },
  {
    term: 'Heparininduzierte Thrombozytopenie',
    aliases: ['HIT II', 'HIT Typ II'],
    chapter: CHAPTER,
    section: 'heparine',
    short: 'Immunvermittelte Reaktion gegen den Heparin-PF4-Komplex mit paradoxen Thrombosen; erzwingt Umstellung auf heparinfreie Antikoagulation.',
  },
  {
    term: 'Direkte orale Antikoagulanzien',
    aliases: ['DOAK', 'NOAK'],
    chapter: CHAPTER,
    section: 'direkte-orale-antikoagulanzien',
    short: 'Antikoagulanzien, die ohne Antithrombin direkt an Thrombin (Dabigatran) oder Faktor Xa (die „-xabane") binden.',
  },
  {
    term: 'Dabigatran',
    aliases: ['Dabigatranetexilat'],
    chapter: CHAPTER,
    section: 'direkte-orale-antikoagulanzien',
    short: 'Direkter Thrombinhemmer, zu etwa 80 % renal eliminiert; spezifisch durch Idarucizumab antagonisierbar.',
  },
  {
    term: 'Faktor-Xa-Hemmer',
    aliases: ['Xabane', 'Rivaroxaban', 'Apixaban'],
    chapter: CHAPTER,
    section: 'direkte-orale-antikoagulanzien',
    short: 'Direkte orale Antikoagulanzien gegen Faktor Xa (Rivaroxaban, Apixaban, Edoxaban); Antidot Andexanet alfa oder ersatzweise PPSB.',
  },
  {
    term: 'Idarucizumab',
    aliases: ['Praxbind'],
    chapter: CHAPTER,
    section: 'direkte-orale-antikoagulanzien',
    short: 'Monoklonaler Antikörper, der Dabigatran spezifisch bindet und seine Wirkung sofort aufhebt.',
  },
  {
    term: 'Andexanet alfa',
    aliases: ['Andexanet'],
    chapter: CHAPTER,
    section: 'antagonisierung-und-antidote',
    short: 'Rekombinanter, wirkungsloser Faktor-Xa-Lockvogel, der die direkten Xa-Hemmer bindet und neutralisiert.',
  },
  {
    term: 'Vitamin-K-Antagonist',
    aliases: ['VKA', 'Cumarine'],
    chapter: CHAPTER,
    section: 'vitamin-k-antagonisten',
    short: 'Hemmt VKORC1 und vermindert die Synthese der Faktoren II, VII, IX, X sowie Protein C und S; wirkt verzögert über Tage.',
  },
  {
    term: 'VKORC1',
    aliases: ['Vitamin-K-Epoxid-Reduktase'],
    chapter: CHAPTER,
    section: 'vitamin-k-antagonisten',
    short: 'Enzym, das oxidiertes Vitamin K zur reduzierten Form regeneriert; Angriffspunkt der Vitamin-K-Antagonisten.',
  },
  {
    term: 'Phenprocoumon',
    aliases: ['Marcumar'],
    chapter: CHAPTER,
    section: 'vitamin-k-antagonisten',
    short: 'In Deutschland gebräuchlicher Vitamin-K-Antagonist mit langer Halbwertszeit.',
  },
  {
    term: 'Thrombozytenaggregationshemmer',
    aliases: ['Thrombozytenhemmer', 'Plättchenhemmer'],
    chapter: CHAPTER,
    section: 'thrombozytenaggregationshemmer',
    short: 'Wirkstoffe gegen die Thrombozytenaktivierung an COX-1, P2Y₁₂-Rezeptor oder GP-IIb/IIIa-Rezeptor.',
  },
  {
    term: 'Acetylsalicylsäure',
    aliases: ['ASS'],
    chapter: CHAPTER,
    section: 'thrombozytenaggregationshemmer',
    short: 'Irreversibler COX-1-Hemmer; blockiert die Thromboxan-A₂-Bildung für die Lebensdauer des Thrombozyten (7–10 Tage).',
  },
  {
    term: 'P2Y₁₂-Hemmer',
    aliases: ['P2Y12-Rezeptorhemmer'],
    chapter: CHAPTER,
    section: 'thrombozytenaggregationshemmer',
    short: 'Blocker des ADP-Rezeptors: Clopidogrel und Prasugrel irreversibel, Ticagrelor reversibel.',
  },
  {
    term: 'Clopidogrel',
    aliases: ['Thienopyridin'],
    chapter: CHAPTER,
    section: 'thrombozytenaggregationshemmer',
    short: 'Prodrug, das den P2Y₁₂-Rezeptor irreversibel hemmt; Karenz etwa 5–7 Tage.',
  },
  {
    term: 'Ticagrelor',
    aliases: ['Brilique'],
    chapter: CHAPTER,
    section: 'thrombozytenaggregationshemmer',
    short: 'Direkt und reversibel wirkender P2Y₁₂-Hemmer mit kürzerer Erholungszeit als Clopidogrel.',
  },
  {
    term: 'GP-IIb/IIIa-Antagonist',
    aliases: ['Tirofiban'],
    chapter: CHAPTER,
    section: 'thrombozytenaggregationshemmer',
    short: 'Hemmt die finale Fibrinogen-vermittelte Quervernetzung der Thrombozyten; intravenös, kurze Wirkdauer.',
  },
  {
    term: 'Fibrinolytikum',
    aliases: ['Thrombolytikum'],
    chapter: CHAPTER,
    section: 'fibrinolytika-und-antifibrinolytika',
    short: 'Aktiviert Plasminogen zu Plasmin und löst den Thrombus auf; Hauptgefahr ist die Blutung.',
  },
  {
    term: 'Alteplase',
    aliases: ['rt-PA', 'Gewebeplasminogenaktivator'],
    chapter: CHAPTER,
    section: 'fibrinolytika-und-antifibrinolytika',
    short: 'Rekombinanter Gewebeplasminogenaktivator, der bevorzugt das fibringebundene Plasminogen aktiviert.',
  },
  {
    term: 'Antifibrinolytikum',
    aliases: ['Antifibrinolyse'],
    chapter: CHAPTER,
    section: 'fibrinolytika-und-antifibrinolytika',
    short: 'Hemmt die Fibrinolyse, indem es die Lysin-Bindungsstelle des Plasminogens blockiert (Tranexamsäure).',
  },
]
