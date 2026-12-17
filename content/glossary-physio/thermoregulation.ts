import type { GlossaryEntry } from '../glossary.ts'

const CHAPTER = 'thermoregulation'

const S1 = 'wärmebilanz-und-kerntemperatur'
const S2 = 'wege-des-wärmeverlusts'
const S3 = 'physiologische-gegenregulation'
const S5 = 'umverteilung-und-perioperative-hypothermie'
const S6 = 'folgen-der-perioperativen-hypothermie'
const S7 = 'wärmeerhaltung-und-aktive-erwärmung'
const S8 = 'maligne-hyperthermie'
const S9 = 'fieber-und-andere-hyperthermien'
const S10 = 'temperaturmessung-und-monitoring'

export const entries: GlossaryEntry[] = [
  {
    term: 'Kerntemperatur',
    aliases: ['Körperkerntemperatur'],
    chapter: CHAPTER,
    section: S1,
    short: 'Temperatur der zentralen Organe, die hypothalamisch eng um 37 °C geregelt wird; die klinisch maßgebliche Messgröße.',
  },
  {
    term: 'Körperschale',
    aliases: ['Schalentemperatur'],
    chapter: CHAPTER,
    section: S1,
    short: 'Äußere Zone aus Haut und Extremitäten, deren Temperatur mit der Umgebung schwankt; isoliert und speichert kühles Blut.',
  },
  {
    term: 'Wärmebilanz',
    aliases: ['Wärmehaushalt'],
    chapter: CHAPTER,
    section: S1,
    short: 'Differenz aus Wärmeproduktion durch den Stoffwechsel und Wärmeabgabe über die physikalischen Verlustwege.',
  },
  {
    term: 'Wärmestrahlung',
    aliases: ['Radiation (Wärme)'],
    chapter: CHAPTER,
    section: S2,
    short: 'Abgabe von Infrarot an kältere Flächen ohne direkten Kontakt; perioperativ der größte Verlustweg.',
  },
  {
    term: 'Konvektion',
    aliases: ['Wärmekonvektion'],
    chapter: CHAPTER,
    section: S2,
    short: 'Wärmeabgabe an die bewegte Luftschicht am Körper; im klimatisierten Operationssaal erheblich.',
  },
  {
    term: 'Evaporation',
    aliases: ['Verdunstungskälte'],
    chapter: CHAPTER,
    section: S2,
    short: 'Wärmeentzug durch Verdunstung über Haut, Atemwege und offenes Operationsfeld; steigt bei großen Wundflächen.',
  },
  {
    term: 'Konduktion',
    aliases: ['Wärmeleitung'],
    chapter: CHAPTER,
    section: S2,
    short: 'Direkte Wärmeleitung an kühle Kontaktflächen wie Operationstisch oder kalte Infusionen.',
  },
  {
    term: 'Thermoregulatorische Vasokonstriktion',
    aliases: ['Kältevasokonstriktion'],
    chapter: CHAPTER,
    section: S3,
    short: 'Erste Kälteantwort: Engstellung der Hautgefäße, die den Wärmeverlust der Schale drosselt.',
  },
  {
    term: 'Zittern',
    aliases: ['Shivering'],
    chapter: CHAPTER,
    section: S3,
    short: 'Unwillkürliche rhythmische Muskelkontraktion zur Wärmebildung; hebt den Sauerstoffverbrauch auf ein Mehrfaches.',
  },
  {
    term: 'Nicht-zitternde Thermogenese',
    aliases: ['Zitterfreie Wärmebildung'],
    chapter: CHAPTER,
    section: S3,
    short: 'Wärmebildung über den Stoffwechsel und das braune Fettgewebe; beim Neugeborenen der Hauptmechanismus.',
  },
  {
    term: 'Thermoregulatorisches Schwitzen',
    aliases: ['Schweißsekretion'],
    chapter: CHAPTER,
    section: S3,
    short: 'Wärmeantwort: Verdunstung von Schweiß gibt Wärme ab; setzt oberhalb der Schwitzschwelle ein und ist unter Narkose gedämpft.',
  },
  {
    term: 'Interthreshold Range',
    aliases: ['Interschwellenbereich'],
    chapter: CHAPTER,
    section: S3,
    short: 'Spanne zwischen Schwitz- und Vasokonstriktionsschwelle ohne Gegenregulation; wach ~0,2 °C, unter Narkose 2 bis 4 °C.',
  },
  {
    term: 'Umverteilungshypothermie',
    aliases: ['Redistribution (Wärme)'],
    chapter: CHAPTER,
    section: S5,
    short: 'Hauptmechanismus des frühen Kernabfalls: Vasodilatation verlagert warmes Kernblut in die kühle Peripherie.',
  },
  {
    term: 'Perioperative Hypothermie',
    aliases: ['Intraoperative Auskühlung'],
    chapter: CHAPTER,
    section: S6,
    short: 'Ungewollte Kerntemperatur unter 36 °C im Rahmen einer Operation; schon mild mit Blutungs- und Infektionsfolgen.',
  },
  {
    term: 'Hypothermiegrade',
    aliases: ['Hypothermieeinteilung'],
    chapter: CHAPTER,
    section: S6,
    short: 'Einteilung nach Kerntemperatur: mild 32–35 °C, moderat 28–32 °C, schwer unter 28 °C.',
  },
  {
    term: 'Vorwärmen',
    aliases: ['Prewarming'],
    chapter: CHAPTER,
    section: S7,
    short: 'Aktives Erwärmen der Peripherie vor der Einleitung; einzige Maßnahme, die die Umverteilung mildert.',
  },
  {
    term: 'Konvektionswärmer',
    aliases: ['Forced-Air-Wärmer'],
    chapter: CHAPTER,
    section: S7,
    short: 'Gerät, das warme Luft über eine Decke auf die Haut bläst; wirksamste intraoperative aktive Erwärmung.',
  },
  {
    term: 'Maligne Hyperthermie',
    aliases: ['MH-Krise'],
    chapter: CHAPTER,
    section: S8,
    short: 'Seltene, genetisch bedingte hypermetabole Reaktion auf volatile Anästhetika und Succinylcholin durch RyR1-Defekt.',
  },
  {
    term: 'Ryanodinrezeptor',
    aliases: ['RyR1'],
    chapter: CHAPTER,
    section: S8,
    short: 'Kalziumkanal des sarkoplasmatischen Retikulums im Skelettmuskel; seine Mutation liegt der malignen Hyperthermie zugrunde.',
  },
  {
    term: 'Dantrolen',
    aliases: ['Dantrolene'],
    chapter: CHAPTER,
    section: S8,
    short: 'Kausales Medikament der malignen Hyperthermie; hemmt die Kalziumfreisetzung am RyR1. 2,5 mg/kg, bis 10 mg/kg.',
  },
  {
    term: 'Malignes neuroleptisches Syndrom',
    aliases: ['NMS'],
    chapter: CHAPTER,
    section: S9,
    short: 'Hyperthermie durch Dopaminblockade unter Neuroleptika; Verlauf über Tage mit Rigidität, Therapie mit Dantrolen oder Bromocriptin.',
  },
  {
    term: 'Serotonin-Syndrom',
    aliases: ['Serotonerge Hyperthermie'],
    chapter: CHAPTER,
    section: S9,
    short: 'Hyperthermie durch serotonerge Überaktivität; Verlauf über Stunden mit Klonus und Hyperreflexie, Therapie mit Cyproheptadin.',
  },
  {
    term: 'Ösophageale Temperaturmessung',
    aliases: ['Ösophagustemperatur'],
    chapter: CHAPTER,
    section: S10,
    short: 'Messung im distalen Ösophagus nahe Herz und Aorta; kernnah, rasch und einfach, intraoperativer Standard.',
  },
  {
    term: 'Kältezittern',
    aliases: ['Postanästhetisches Shivering', 'postoperatives Muskelzittern'],
    chapter: CHAPTER,
    section: 'postoperatives-kältezittern',
    short: 'Unwillkürliche Muskelaktivität zur Wärmebildung, die den Sauerstoffverbrauch auf das Zwei- bis Vierfache steigert.',
  },
  {
    term: 'In-vitro-Kontrakturtest',
    aliases: ['IVCT', 'Koffein-Halothan-Kontrakturtest', 'CHCT'],
    chapter: CHAPTER,
    section: 'veranlagung-zur-malignen-hyperthermie-diagnostik-und-sichere-narkose',
    short: 'Goldstandard zur Abklärung der Veranlagung zur malignen Hyperthermie an frischem Muskelgewebe.',
  },
  {
    term: 'Triggerfreie Narkose',
    aliases: ['trigger-free anaesthesia'],
    chapter: CHAPTER,
    section: 'veranlagung-zur-malignen-hyperthermie-diagnostik-und-sichere-narkose',
    short: 'Narkose ohne volatile Anästhetika und ohne Succinylcholin bei Veranlagung zur malignen Hyperthermie.',
  },
  {
    term: 'Central-Core-Erkrankung',
    aliases: ['Central Core Disease', 'Multi-Minicore-Myopathie'],
    chapter: CHAPTER,
    section: 'veranlagung-zur-malignen-hyperthermie-diagnostik-und-sichere-narkose',
    short: 'RYR1-assoziierte Myopathie, die als Veranlagung zur malignen Hyperthermie gilt.',
  },
  {
    term: 'Aktivkohlefilter',
    aliases: ['Charcoal filter'],
    chapter: CHAPTER,
    section: 'veranlagung-zur-malignen-hyperthermie-diagnostik-und-sichere-narkose',
    short: 'Filter im Beatmungsschlauch, der die Spülzeit des Narkosegeräts von Volatilen auf wenige Minuten verkürzt.',
  },
  {
    term: 'Nullwärmefluss-Thermometer',
    aliases: ['zero-heat-flux', 'Doppelsensor-Hautthermometer'],
    chapter: CHAPTER,
    section: 'temperaturmessung-und-monitoring',
    short: 'Hautsensor, der über einen aufgehobenen Wärmefluss die Kerntemperatur schätzt.',
  },
]
