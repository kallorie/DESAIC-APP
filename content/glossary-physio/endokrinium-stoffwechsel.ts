import type { GlossaryEntry } from '../glossary.ts'

const CHAPTER = 'endokrinium-stoffwechsel'

const S1 = 'prinzipien-der-hormonregulation-und-rückkopplung'
const S2 = 'hypothalamus-hypophysen-system'
const S3 = 'schilddrüsenhormone-und-ihre-störungen'
const S4 = 'nebennierenrinde-kortisol-und-die-stressantwort'
const S5 = 'nebennierenmark-und-phäochromozytom'
const S6 = 'glukosehomöostase-insulin-und-glukagon'
const S7 = 'diabetes-mellitus-und-perioperatives-management'
const S8 = 'kalziumhomöostase-und-nebenschilddrüse'
const S9 = 'wasserhaushalt-adh-siadh-und-diabetes-insipidus'
const S10 = 'karzinoid-und-neuroendokrine-tumoren'
const S11 = 'wachstumshormon-prolaktin-und-ihre-überproduktion'

export const entries: GlossaryEntry[] = [
  {
    term: 'Negative Rückkopplung',
    aliases: ['Feedback-Hemmung'],
    chapter: CHAPTER,
    section: S1,
    short: 'Hemmung der übergeordneten Ebenen durch das periphere Zielhormon; hält den Spiegel konstant und erklärt die Laborkonstellationen.',
  },
{
    term: 'Releasing-Hormon',
    aliases: ['Liberin'],
    chapter: CHAPTER,
    section: S1,
    short: 'Hypothalamisches Steuerhormon (CRH, TRH, GnRH, GHRH), das die Hypophyse zur Ausschüttung ihres Hormons anregt.',
  },
{
    term: 'Adenohypophyse',
    aliases: ['Hypophysenvorderlappen'],
    chapter: CHAPTER,
    section: S2,
    short: 'Drüsiger Vorderlappen, der ACTH, TSH, LH, FSH, Wachstumshormon und Prolaktin bildet; über ein Pfortadersystem gesteuert.',
  },
{
    term: 'Neurohypophyse',
    aliases: ['Hypophysenhinterlappen'],
    chapter: CHAPTER,
    section: S2,
    short: 'Hinterlappen, der ADH und Oxytocin nicht bildet, sondern nur speichert und freisetzt; im Hypothalamus produziert.',
  },
{
    term: 'Thyreotropes Hormon',
    aliases: ['TSH'],
    chapter: CHAPTER,
    section: S3,
    short: 'Hypophysäres Steuerhormon der Schilddrüse; empfindlichster Suchtest, da es logarithmisch gegenläufig auf freies T4 reagiert.',
  },
{
    term: 'Dejodierung',
    aliases: ['T4-zu-T3-Umwandlung'],
    chapter: CHAPTER,
    section: S3,
    short: 'Periphere Abspaltung eines Jodatoms, die aus dem Prohormon T4 das wirksame T3 bildet; etwa 80 % des T3 entstehen so.',
  },
{
    term: 'Thyreotoxische Krise',
    aliases: ['thyreotoxische Entgleisung'],
    chapter: CHAPTER,
    section: S3,
    short: 'Entgleiste Hyperthyreose mit Hyperthermie, Tachyarrhythmie und Bewusstseinsstörung; Therapie mit Thiamazol, Betablockade, Hydrokortison.',
  },
{
    term: 'Myxödemkoma',
    aliases: [],
    chapter: CHAPTER,
    section: S3,
    short: 'Entgleiste Hypothyreose mit Hypothermie, Bradykardie und Hypoventilation; Therapie mit Levothyroxin, Hydrokortison und Wärme.',
  },
{
    term: 'Kortisol',
    aliases: ['Hydrocortison'],
    chapter: CHAPTER,
    section: S4,
    short: 'Glukokortikoid der Nebennierenrinde mit morgendlichem Gipfel; mobilisiert Glukose, wirkt permissiv auf Katecholamine, zentrales Stresshormon.',
  },
{
    term: 'Addison-Krise',
    aliases: ['Nebennierenkrise'],
    chapter: CHAPTER,
    section: S4,
    short: 'Akute Nebenniereninsuffizienz mit therapierefraktärer Hypotonie, Hyponatriämie und Hyperkaliämie; Hydrokortison und Volumen, nicht auf Labor warten.',
  },
{
    term: 'Glukokortikoid',
    aliases: ['Glukokortikoide'],
    chapter: CHAPTER,
    section: S4,
    short: 'Steroidklasse mit antiinflammatorischer und blutzuckersteigernder Wirkung; Potenz und Wirkdauer bezogen auf Hydrokortison.',
  },
{
    term: 'Phäochromozytom',
    aliases: ['Phaeochromozytom'],
    chapter: CHAPTER,
    section: S5,
    short: 'Katecholaminproduzierender Tumor des Nebennierenmarks mit paroxysmaler Hypertonie; Diagnose über Metanephrine, Vorbereitung mit α-Blockade zuerst.',
  },
{
    term: 'PNMT',
    aliases: ['Phenylethanolamin-N-Methyltransferase'],
    chapter: CHAPTER,
    section: S5,
    short: 'Enzym des letzten Syntheseschritts, das Noradrenalin zu Adrenalin methyliert; fast nur im Nebennierenmark, durch Kortisol induziert.',
  },
{
    term: 'Metanephrine',
    aliases: ['Metanephrin'],
    chapter: CHAPTER,
    section: S5,
    short: 'Abbauprodukte der Katecholamine und empfindlichster Test auf ein Phäochromozytom, da sie kontinuierlich gebildet werden.',
  },
{
    term: 'Insulin',
    aliases: [],
    chapter: CHAPTER,
    section: S6,
    short: 'Einziges blutzuckersenkendes Hormon aus den β-Zellen; fördert Aufnahme und Speicherung, hemmt Lipolyse und Glukoneogenese.',
  },
{
    term: 'Glukagon',
    aliases: [],
    chapter: CHAPTER,
    section: S6,
    short: 'Gegenspieler des Insulins aus den α-Zellen; steigert Glykogenolyse und Glukoneogenese und dominiert im Fasten.',
  },
{
    term: 'Diabetische Ketoazidose',
    aliases: ['Ketoazidose', 'DKA'],
    chapter: CHAPTER,
    section: S7,
    short: 'Notfall eher des Typ-1-Diabetes: mäßige Hyperglykämie, starke Ketose, Azidose mit erhöhter Anionenlücke; Flüssigkeit, Insulin, frühes Kalium.',
  },
{
    term: 'Hyperosmolares Syndrom',
    aliases: ['HHS'],
    chapter: CHAPTER,
    section: S7,
    short: 'Notfall eher des Typ-2-Diabetes: extreme Hyperglykämie, geringe Ketose, Osmolalität über 320 mosmol/kg; vorrangig Flüssigkeit.',
  },
{
    term: 'Parathormon',
    aliases: ['PTH'],
    chapter: CHAPTER,
    section: S8,
    short: 'Hormon der Nebenschilddrüse, das Kalzium hebt: Mobilisierung aus dem Knochen, renale Rückresorption, Aktivierung von Vitamin D.',
  },
{
    term: 'Ionisiertes Kalzium',
    aliases: ['freies Kalzium'],
    chapter: CHAPTER,
    section: S8,
    short: 'Biologisch wirksame Hälfte des Serumkalziums; perioperativ direkt gemessen, da Zitrat es bindet und die Albuminkorrektur unzuverlässig ist.',
  },
{
    term: 'Calcitonin',
    aliases: [],
    chapter: CHAPTER,
    section: S8,
    short: 'Hormon der C-Zellen der Schilddrüse, das Kalzium senkt, indem es die Osteoklasten hemmt.',
  },
{
    term: 'Diabetes insipidus',
    aliases: [],
    chapter: CHAPTER,
    section: S9,
    short: 'Fehlendes (zentral) oder unwirksames (renal) ADH mit Polyurie, verdünntem Urin und Hypernatriämie; zentral mit Desmopressin behandelt.',
  },
  {
    term: 'Karzinoidsyndrom',
    aliases: ['carcinoid syndrome'],
    chapter: CHAPTER,
    section: S10,
    short: 'Flush, Durchfall, Bronchospasmus und rechtsseitige Klappenfibrose durch Mediatoren neuroendokriner Tumoren, die die Leber umgehen.',
  },
  {
    term: 'Karzinoidkrise',
    aliases: ['carcinoid crisis'],
    chapter: CHAPTER,
    section: S10,
    short: 'Perioperative Entgleisung mit extremer Hypotonie, Flush und Bronchospasmus; behandelt wird mit Octreotid, nicht mit Katecholaminen.',
  },
  {
    term: 'Hedinger-Syndrom',
    aliases: ['Karzinoidherz'],
    chapter: CHAPTER,
    section: S10,
    short: 'Fibrose der rechtsseitigen Herzklappen mit Trikuspidalinsuffizienz und Pulmonalstenose beim Karzinoidsyndrom.',
  },
  {
    term: '5-Hydroxyindolessigsäure',
    aliases: ['5-HIES'],
    chapter: CHAPTER,
    section: S10,
    short: 'Abbauprodukt des Serotonins im 24-Stunden-Urin, Marker für Diagnose und Verlauf neuroendokriner Tumoren.',
  },
  {
    term: 'Akromegalie',
    aliases: ['acromegaly'],
    chapter: CHAPTER,
    section: S11,
    short: 'Überproduktion von Wachstumshormon nach Schluss der Epiphysenfugen mit Weichteilvergrößerung, schwierigem Atemweg und Kardiomyopathie.',
  },
  {
    term: 'IGF-1',
    aliases: ['Insulin-like growth factor 1', 'Somatomedin C'],
    chapter: CHAPTER,
    section: S11,
    short: 'Mediator der Wachstumshormonwirkung aus der Leber; wegen des stabilen Tagesspiegels der diagnostische Parameter.',
  },
  {
    term: 'Prolaktinom',
    aliases: ['prolactinoma'],
    chapter: CHAPTER,
    section: S11,
    short: 'Häufigstes Hypophysenadenom; wird primär mit Dopaminagonisten behandelt und nur bei deren Versagen operiert.',
  },
  {
    term: 'Hungry-Bone-Syndrom',
    aliases: ['hungry bone syndrome'],
    chapter: CHAPTER,
    section: S8,
    short: 'Anhaltender Kalzium-, Phosphat- und Magnesiumbedarf nach Entfernung eines lange aktiven Nebenschilddrüsenadenoms.',
  },
  {
    term: 'Hyperkalzämische Krise',
    aliases: ['hypercalcaemic crisis'],
    chapter: CHAPTER,
    section: S8,
    short: 'Ab etwa 3,5 mmol/l Gesamtkalzium: Polyurie, Exsikkose, Verwirrtheit, verkürztes QT; zuerst Volumen, dann Bisphosphonat.',
  },
]
