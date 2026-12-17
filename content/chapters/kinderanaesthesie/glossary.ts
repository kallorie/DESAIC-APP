import type { GlossaryEntry } from '../../glossary.ts'

const C = 'kinderanaesthesie'

const entries: GlossaryEntry[] = [
  {
    term: 'Laryngospasmus',
    aliases: ['laryngospasm', 'Laryngospasmen'],
    chapter: C,
    section: 'laryngospasmus-und-emergence-delirium',
    short: 'Reflektorischer Glottisverschluss bei Atemwegsreiz in flacher Narkose; Therapie mit CPAP, Propofol, notfalls Succinylcholin.',
  },
  {
    term: 'Emergence Delirium',
    aliases: ['Emergence Delir', 'Aufwachdelir'],
    chapter: C,
    section: 'laryngospasmus-und-emergence-delirium',
    short: 'Unruhe mit fehlendem Blickkontakt beim Erwachen, vor allem bei Vorschulkindern nach volatilen Anästhetika.',
  },
  {
    term: 'Postkonzeptionelles Alter',
    aliases: ['postkonzeptionellen Alters', 'postkonzeptionelle Alter', 'postconceptional age'],
    chapter: C,
    section: 'frühgeborene-und-neugeborene',
    short: 'Gestationsalter bei Geburt plus Lebensalter in Wochen; bestimmt das Apnoerisiko ehemaliger Frühgeborener.',
  },
  {
    term: 'Frühgeborenenretinopathie',
    aliases: ['retinopathy of prematurity', 'ROP'],
    chapter: C,
    section: 'frühgeborene-und-neugeborene',
    short: 'Durch Hyperoxie geförderte Gefäßfehlentwicklung der Netzhaut Frühgeborener; SpO₂-Ziel etwa 90–95 %.',
  },
  {
    term: 'Zitterfreie Thermogenese',
    aliases: ['non-shivering thermogenesis', 'braunes Fettgewebe', 'braunen Fettgewebe'],
    chapter: C,
    section: 'herz-kreislauf-wärmehaushalt-und-normwerte',
    short: 'Wärmebildung im braunen Fett über β₃-Rezeptoren und mitochondriale Entkopplung, unter Narkose gehemmt.',
  },
  {
    term: 'Kaudalanästhesie',
    aliases: ['Kaudalblock', 'caudal block', 'Kaudalblockade'],
    chapter: C,
    section: 'kaudalanästhesie-und-regionalverfahren',
    short: 'Periduralanästhesie über den Hiatus sacralis, häufigstes Regionalverfahren im Kindesalter.',
  },
  {
    term: 'Hiatus sacralis',
    aliases: ['sacral hiatus'],
    chapter: C,
    section: 'kaudalanästhesie-und-regionalverfahren',
    short: 'Untere Öffnung des Sakralkanals zwischen den Cornua sacralia, Punktionsort der Kaudalanästhesie.',
  },
  {
    term: 'Pylorusstenose',
    aliases: ['hypertrophe Pylorusstenose', 'pyloric stenosis'],
    chapter: C,
    section: 'kinderchirurgische-krankheitsbilder',
    short: 'Pylorushypertrophie junger Säuglinge mit hypochlorämischer Alkalose; erst Korrektur, dann Operation.',
  },
  {
    term: 'Kongenitale Zwerchfellhernie',
    aliases: ['Zwerchfellhernie', 'congenital diaphragmatic hernia', 'Bochdalek-Hernie'],
    chapter: C,
    section: 'kinderchirurgische-krankheitsbilder',
    short: 'Zwerchfelldefekt mit Lungenhypoplasie und pulmonaler Hypertonie; keine Maskenbeatmung, schonende Beatmung.',
  },
  {
    term: '4-2-1-Regel',
    aliases: ['Holliday-Segar', 'Holliday und Segar'],
    chapter: C,
    section: 'rechenregeln-infusion-und-transfusion',
    short: 'Erhaltungsbedarf: 4 ml/kg/h für die ersten 10 kg, 2 ml/kg/h für die nächsten 10 kg, 1 ml/kg/h darüber.',
  },
  {
    term: 'Kontrollierte Ileuseinleitung',
    aliases: ['controlled rapid sequence induction'],
    chapter: C,
    section: 'narkoseeinleitung-und-narkoseführung',
    short: 'Ileuseinleitung beim Kind mit vorsichtiger Zwischenbeatmung bei niedrigem Druck statt Apnoe, ohne Krikoiddruck.',
  },
  {
    term: 'Atemwegsinfekt',
    aliases: ['upper respiratory tract infection', 'Infekt der oberen Atemwege'],
    chapter: C,
    section: 'präoperative-evaluation-nüchternheit-und-prämedikation',
    short: 'Erhöht für Wochen die bronchiale Reagibilität und das Risiko für Laryngo- und Bronchospasmus.',
  },
  {
    term: 'Links-rechts-Shunt',
    aliases: ['Links-rechts-Shunts', 'left-to-right shunt'],
    chapter: C,
    section: 'das-kind-mit-begleiterkrankungen',
    short: 'Zusätzlicher Lungenfluss bei normaler Sättigung; hohe Sauerstoffkonzentration und Hyperventilation verstärken ihn.',
  },
  {
    term: 'Zyanotisches Vitium',
    aliases: ['zyanotischen Vitiums', 'zyanotische Vitien', 'cyanotic heart disease'],
    chapter: C,
    section: 'das-kind-mit-begleiterkrankungen',
    short: 'Herzfehler mit Rechts-links-Shunt; die Zyanose bessert sich durch Sauerstoff kaum, der systemische Widerstand wird hochgehalten.',
  },
  {
    term: 'Pulmonaler Gefäßwiderstand',
    aliases: ['pulmonalen Gefäßwiderstands', 'pulmonary vascular resistance', 'PVR'],
    chapter: C,
    section: 'das-kind-mit-begleiterkrankungen',
    short: 'Steigt bei Hypoxie, Hyperkapnie, Azidose, Schmerz, Kälte und hohen Beatmungsdrücken und steuert damit die Shuntrichtung.',
  },
  {
    term: 'Atrioventrikulärer Septumdefekt',
    aliases: ['AV-Kanal', 'atrioventricular septal defect', 'AVSD'],
    chapter: C,
    section: 'das-kind-mit-begleiterkrankungen',
    short: 'Häufigster Herzfehler bei Trisomie 21; kombinierter Vorhof- und Kammerseptumdefekt mit Klappenbeteiligung.',
  },
  {
    term: 'Opioidempfindlichkeit bei Schlafapnoe',
    aliases: ['erhöhte Opioidempfindlichkeit', 'Opioidempfindlichkeit'],
    chapter: C,
    section: 'das-kind-mit-begleiterkrankungen',
    short: 'Nächtliche Hypoxie regelt zentrale µ-Rezeptoren hoch; die Opioiddosis wird bei schwerer Ausprägung etwa halbiert.',
  },
  {
    term: 'Luftblasenfilter',
    aliases: ['Luftfilter', 'air filter'],
    chapter: C,
    section: 'das-kind-mit-begleiterkrankungen',
    short: 'Pflicht bei jedem Shuntvitium, weil Luftblasen über eine passagere Shuntumkehr in den Körperkreislauf gelangen können.',
  },
]

export default entries
