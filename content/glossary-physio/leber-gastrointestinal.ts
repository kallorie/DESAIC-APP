import type { GlossaryEntry } from '../glossary.ts'

const CHAPTER = 'leber-gastrointestinal'

const S1 = 'doppelte-blutversorgung-und-die-arterielle-pufferantwort'
const S2 = 'das-leberläppchen-und-die-metabolische-zonierung'
const S3 = 'stoffwechsel--und-syntheseleistung-der-leber'
const S4 = 'biotransformation-und-das-cytochrom-p450-system'
const S5 = 'hepatische-clearance-und-extraktionsrate'
const S6 = 'bilirubinstoffwechsel-und-die-formen-des-ikterus'
const S7 = 'galle-und-der-enterohepatische-kreislauf'
const S8 = 'splanchnikuskreislauf-und-gastrointestinale-funktion'
const S9 = 'leberfunktionsdiagnostik-child-pugh-und-meld'
const S11 = 'portale-hypertension-varizen-und-aszites'
const S12 = 'akutes-leberversagen-und-hepatische-enzephalopathie'

export const entries: GlossaryEntry[] = [
  {
    term: 'Pfortader',
    aliases: ['Vena portae', 'Portalvene'],
    chapter: CHAPTER,
    section: S1,
    short: 'Sammelt das venöse Blut des Splanchnikusgebietes und liefert etwa 70 % des Leberflusses; sauerstoffarm, aber nährstoffreich.',
  },
{
    term: 'Hepatische arterielle Pufferantwort',
    aliases: ['HABR', 'arterielle Pufferantwort'],
    chapter: CHAPTER,
    section: S1,
    short: 'Adenosinvermittelte Weitstellung der Leberarterie bei fallendem Pfortaderfluss; puffert etwa die Hälfte des Verlustes und wirkt nur einseitig.',
  },
{
    term: 'Pfortaderhochdruck',
    aliases: ['portale Hypertension'],
    chapter: CHAPTER,
    section: S1,
    short: 'Pfortaderdruck über 12 mmHg; Folge von Zirrhose und Leberfibrose, führt zu Varizen, Aszites und Splenomegalie.',
  },
{
    term: 'Leberläppchen',
    aliases: ['Lobulus'],
    chapter: CHAPTER,
    section: S2,
    short: 'Funktionelle Baueinheit, sechseckig um die Zentralvene, mit Portalfeldern an den Ecken; Blutfluss von außen nach innen.',
  },
{
    term: 'Metabolische Zonierung',
    aliases: ['Zone 1', 'Zone 3'],
    chapter: CHAPTER,
    section: S2,
    short: 'Gradient entlang des Sinusoids: Zone 1 periportal und O₂-reich (Glukoneogenese), Zone 3 perizentral und O₂-arm (Biotransformation).',
  },
{
    term: 'Ischämische Hepatitis',
    aliases: ['Schockleber'],
    chapter: CHAPTER,
    section: S2,
    short: 'Zentrolobuläre Nekrose nach schwerer Hypotension; Transaminasen steigen 20- bis 50-fach und fallen bei stabilem Kreislauf rasch wieder.',
  },
{
    term: 'Glukoneogenese',
    aliases: [],
    chapter: CHAPTER,
    section: S3,
    short: 'Neubildung von Glukose, vor allem aus Laktat, Aminosäuren und Glycerin; hält im Fasten nach Erschöpfung des Glykogens den Blutzucker.',
  },
{
    term: 'Harnstoffzyklus',
    aliases: ['Ammoniakentgiftung'],
    chapter: CHAPTER,
    section: S3,
    short: 'Entgiftet Ammoniak aus dem Aminosäureabbau zu Harnstoff; sein Versagen trägt über erhöhtes Ammoniak zur hepatischen Enzephalopathie bei.',
  },
{
    term: 'Biotransformation',
    aliases: ['Metabolisierung'],
    chapter: CHAPTER,
    section: S4,
    short: 'Umwandlung lipophiler Stoffe in wasserlösliche, ausscheidbare Konjugate; Phase I (Funktionalisierung) und Phase II (Konjugation).',
  },
{
    term: 'Cytochrom P450',
    aliases: ['CYP', 'CYP3A4'],
    chapter: CHAPTER,
    section: S4,
    short: 'Enzymfamilie der perizentralen Zone, die in Phase I oxidiert; durch Rifampicin induzierbar und durch Fluconazol oder Grapefruitsaft hemmbar.',
  },
{
    term: 'Enzyminduktion',
    aliases: ['Induktion'],
    chapter: CHAPTER,
    section: S4,
    short: 'Vermehrte Enzymsynthese über Tage, die den Spiegel von Substraten senkt; klingt nach Absetzen des Induktors ebenso verzögert ab.',
  },
{
    term: 'Intrinsische Clearance',
    aliases: ['CLint'],
    chapter: CHAPTER,
    section: S5,
    short: 'Maß der reinen Enzymkapazität, unabhängig von Fluss und Bindung; bestimmt die Clearance niedrig extrahierter Stoffe.',
  },
{
    term: 'Bilirubin',
    aliases: ['Gallenfarbstoff'],
    chapter: CHAPTER,
    section: S6,
    short: 'Abbauprodukt des Häms; unkonjugiert (indirekt) lipophil und albumingebunden, nach Glucuronidierung (direkt) wasserlöslich und biliär ausscheidbar.',
  },
{
    term: 'Konjugiertes Bilirubin',
    aliases: ['direktes Bilirubin'],
    chapter: CHAPTER,
    section: S6,
    short: 'Wasserlösliches Glucuronid, das im Urin erscheint; ein bilirubinpositiver Urin spricht gegen eine rein prähepatische Ursache.',
  },
{
    term: 'Ikterus',
    aliases: ['Gelbsucht', 'Jaundice'],
    chapter: CHAPTER,
    section: S6,
    short: 'Gelbfärbung durch erhöhtes Bilirubin; an den Skleren ab etwa 2 mg/dl, an der Haut ab etwa 3 mg/dl sichtbar.',
  },
{
    term: 'Gilbert-Syndrom',
    aliases: ['Morbus Meulengracht'],
    chapter: CHAPTER,
    section: S6,
    short: 'Milde Konjugationsstörung mit indirekter Hyperbilirubinämie unter Fasten oder Stress; ohne Krankheitswert.',
  },
{
    term: 'Gallensäuren',
    aliases: ['Gallensalze'],
    chapter: CHAPTER,
    section: S7,
    short: 'Aus Cholesterin gebildete Emulgatoren, die im Darm Fette zu Mizellen bündeln; Voraussetzung der Fett- und Vitaminresorption.',
  },
{
    term: 'Enterohepatischer Kreislauf',
    aliases: [],
    chapter: CHAPTER,
    section: S7,
    short: 'Rückresorption von etwa 95 % der Gallensäuren im terminalen Ileum und Rückführung über die Pfortader; erhält einen Pool von rund 3 g.',
  },
{
    term: 'Splanchnikuskreislauf',
    aliases: ['Splanchnikusgebiet'],
    chapter: CHAPTER,
    section: S8,
    short: 'Stromgebiet von Magen, Darm, Milz, Pankreas und Leber; etwa 25 % des Herzzeitvolumens und ein mobilisierbares Blutreservoir.',
  },
{
    term: 'Bakterielle Translokation',
    aliases: ['Translokation'],
    chapter: CHAPTER,
    section: S8,
    short: 'Übertritt von Bakterien und Endotoxin durch die ischämisch geschädigte Darmbarriere; Bindeglied zwischen Schock und späterer Sepsis.',
  },
{
    term: 'Child-Pugh-Score',
    aliases: ['Child-Pugh'],
    chapter: CHAPTER,
    section: S9,
    short: 'Score aus Bilirubin, Albumin, INR, Aszites und Enzephalopathie (5 bis 15 Punkte); teilt in die Klassen A bis C ein.',
  },
{
    term: 'MELD-Score',
    aliases: ['MELD'],
    chapter: CHAPTER,
    section: S9,
    short: 'Score aus Bilirubin, INR und Kreatinin, logarithmisch gewichtet; dient der Transplantationspriorisierung und der Risikoabschätzung.',
  },
{
    term: 'Hepatorenales Syndrom',
    aliases: ['HRS'],
    chapter: CHAPTER,
    section: S9,
    short: 'Funktionelles Nierenversagen bei fortgeschrittener Lebererkrankung; erklärt das Gewicht des Kreatinins im MELD-Score.',
  },
  {
    term: 'Lebervenenverschlussdruckgradient',
    aliases: ['HVPG', 'portalvenöser Druckgradient'],
    chapter: CHAPTER,
    section: S11,
    short: 'Maß des Pfortaderhochdrucks: bis 5 mmHg normal, ab 10 mmHg klinisch bedeutsam, ab 12 mmHg können Varizen bluten.',
  },
  {
    term: 'Splanchnische Hyperämie',
    aliases: ['gesteigerter Pfortaderzufluss'],
    chapter: CHAPTER,
    section: S11,
    short: 'Weitstellung des Bauchstrombetts durch vermehrtes Stickstoffmonoxid; erhöht den Zufluss und damit den Druck in einem System mit erhöhtem Widerstand.',
  },
  {
    term: 'Serum-Aszites-Albumin-Gradient',
    aliases: ['SAAG'],
    chapter: CHAPTER,
    section: S11,
    short: 'Differenz des Albumins zwischen Serum und Aszites: ab 1,1 g/dl portal bedingt, darunter Karzinose, Tuberkulose oder nephrotisches Syndrom.',
  },
  {
    term: 'Kreislaufstörung nach Parazentese',
    aliases: ['postparazentetische Kreislaufdysfunktion'],
    chapter: CHAPTER,
    section: S11,
    short: 'Blutdruckabfall mit Hyponatriämie und Nierenversagen nach Entlastung von über fünf Litern ohne Albuminersatz; verhindert durch 8 g Albumin je Liter.',
  },
  {
    term: 'Spontan bakterielle Peritonitis',
    aliases: ['SBP'],
    chapter: CHAPTER,
    section: S11,
    short: 'Infektion des Aszites ohne Perforation; Diagnose ab 250 neutrophilen Granulozyten je µl, Behandlung mit Cefotaxim und Albumin.',
  },
  {
    term: 'Nichtselektive Betablockade bei Zirrhose',
    aliases: ['Propranolol zur Varizenprophylaxe'],
    chapter: CHAPTER,
    section: S11,
    short: 'Senkt über β₁ das Herzzeitvolumen und lässt über die freie α-Wirkung das Splanchnikusgebiet enger werden; beides senkt den Pfortaderzufluss.',
  },
  {
    term: 'Hyperakutes Leberversagen',
    aliases: ['hyperakuter Verlauf'],
    chapter: CHAPTER,
    section: S12,
    short: 'Verlaufsform des akuten Leberversagens binnen sieben Tagen: Ikterus, INR über 1,5 und Enzephalopathie bei vorher gesunder Leber, mit dem höchsten Risiko für ein Hirnödem.',
  },
  {
    term: 'West-Haven-Klassifikation',
    aliases: ['Stadien der hepatischen Enzephalopathie'],
    chapter: CHAPTER,
    section: S12,
    short: 'Vier Grade von der Schlafumkehr bis zum Koma; ab Grad III wird der Atemweg gesichert.',
  },
  {
    term: 'Astrozytenschwellung durch Glutamin',
    aliases: ['Ammoniak-Glutamin-Hypothese'],
    chapter: CHAPTER,
    section: S12,
    short: 'Ammoniak wird in Astrozyten zu osmotisch wirksamem Glutamin; erklärt das Hirnödem des hyperakuten Leberversagens ab etwa 150 bis 200 µmol/l.',
  },
  {
    term: 'King’s-College-Kriterien',
    aliases: ['Transplantationskriterien beim Leberversagen'],
    chapter: CHAPTER,
    section: S12,
    short: 'Bei Paracetamol pH unter 7,3 oder die Trias aus INR über 6,5, Kreatinin über 3,4 mg/dl und Enzephalopathie Grad III bis IV; sonst INR über 6,5 allein.',
  },
  {
    term: 'Rebalancierte Hämostase',
    aliases: ['Gerinnung bei Leberversagen'],
    chapter: CHAPTER,
    section: S12,
    short: 'Pro- und antikoagulatorische Faktoren fallen gemeinsam: Die INR ist Prognosemarker, nicht Blutungsmaß, und wird nicht routinemäßig korrigiert.',
  },
  {
    term: 'Laktulose und Rifaximin',
    aliases: ['Behandlung der chronischen Enzephalopathie'],
    chapter: CHAPTER,
    section: S12,
    short: 'Laktulose säuert den Darm an und bindet Ammonium, Rifaximin vermindert die ammoniakbildende Flora; Eiweiß wird nicht mehr eingeschränkt.',
  },
]
