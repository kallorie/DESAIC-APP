import type { GlossaryEntry } from '../../glossary.ts'

const CHAPTER = 'allgemeinanaesthesie'

const entries: GlossaryEntry[] = [
  {
    term: 'Balancierte Anästhesie',
    aliases: ['balanced anaesthesia', 'balancierte Narkose'],
    chapter: CHAPTER,
    section: 'aufrechterhaltung-balancierte-anästhesie-tiva-und-tci',
    short: 'Kombination eines volatilen Anästhetikums mit einem Opioid, gesteuert über die endtidale Konzentration.',
  },
  {
    term: 'WHO-Checkliste',
    aliases: ['Surgical Safety Checklist', 'Team-Time-out', 'Sign-in', 'Sign-out'],
    chapter: CHAPTER,
    section: 'komponenten-und-planung-der-allgemeinanästhesie',
    short: 'Checkliste für sichere Chirurgie mit Sign-in vor Einleitung, Team-Time-out vor Schnitt und Sign-out vor Verlassen des Saals.',
  },
  {
    term: 'Inhalative Einleitung',
    aliases: ['inhalational induction', 'Maskeneinleitung'],
    chapter: CHAPTER,
    section: 'narkoseeinleitung',
    short: 'Narkoseeinleitung mit Sevofluran über die Maske, Standard bei Kindern; Spontanatmung bleibt erhalten.',
  },
  {
    term: 'Tiefe Extubation',
    aliases: ['deep extubation'],
    chapter: CHAPTER,
    section: 'ausleitung-und-extubation',
    short: 'Extubation in ausreichender Anästhesietiefe, um Husten zu vermeiden; nicht bei schwierigem Atemweg oder Aspirationsrisiko.',
  },
  {
    term: 'Seldinger-Technik',
    aliases: ['Seldinger technique', 'Seldinger'],
    chapter: CHAPTER,
    section: 'gefäßzugänge-periphervenös-zentralvenös-und-arteriell',
    short: 'Punktion mit Nadel, Einführen eines Führungsdrahts, Dilatation und Vorschieben des Katheters über den Draht.',
  },
  {
    term: 'Zentralvenöser Katheter',
    aliases: ['ZVK', 'central venous catheter', 'zentraler Venenkatheter'],
    chapter: CHAPTER,
    section: 'gefäßzugänge-periphervenös-zentralvenös-und-arteriell',
    short: 'Katheter mit Spitze an der Einmündung der V. cava superior in den rechten Vorhof; für Katecholamine, Ernährung, ScvO₂.',
  },
  {
    term: 'Allen-Test',
    aliases: ['Allen test'],
    chapter: CHAPTER,
    section: 'gefäßzugänge-periphervenös-zentralvenös-und-arteriell',
    short: 'Prüfung der ulnaren Kollaterale vor Radialispunktion; sagt Ischämien schlecht voraus.',
  },
  {
    term: 'Katheterassoziierte Blutstrominfektion',
    aliases: ['CRBSI', 'CLABSI', 'catheter-related bloodstream infection'],
    chapter: CHAPTER,
    section: 'gefäßzugänge-periphervenös-zentralvenös-und-arteriell',
    short: 'Infektion durch einen Gefäßkatheter; Prävention durch Bündel aus Barrieremaßnahmen, Chlorhexidin und täglicher Indikationsprüfung.',
  },
  {
    term: 'Postoperativer Visusverlust',
    aliases: ['postoperative visual loss', 'POVL'],
    chapter: CHAPTER,
    section: 'lagerung-und-lagerungsschäden',
    short: 'Seltener, meist bleibender Sehverlust nach langen Eingriffen in Bauchlage, meist durch ischämische Optikusneuropathie.',
  },
  {
    term: 'Anästhesie außerhalb des OP',
    aliases: ['NORA', 'non-operating room anaesthesia', 'non-operating room anesthesia'],
    chapter: CHAPTER,
    section: 'ambulante-anästhesie-und-anästhesie-außerhalb-des-operationssaals',
    short: 'Anästhesie in Endoskopie, Radiologie, Kardiologie oder MRT; gleiche Standards wie im Operationssaal.',
  },
  {
    term: 'Femoralisdreieck',
    aliases: ['Trigonum femorale', 'femoral triangle'],
    chapter: CHAPTER,
    section: 'gefäße-für-zentrale-und-arterielle-zugänge',
    short: 'Von lateral nach medial Nerv, Arterie, Vene; Punktion unterhalb des Leistenbands.',
  },
]

export default entries
