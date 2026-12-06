import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-inhalationsanaesthetika erklärt.
 * chapter ist stets 'pharm-inhalationsanaesthetika', section die Id der erklärenden ##-Überschrift.
 */

const C = 'pharm-inhalationsanaesthetika'
const S_PHYS = 'physikochemische-eigenschaften-und-dosierung'
const S_WASHIN = 'anflutung-der-weg-zum-alveolären-gleichgewicht'
const S_VERT = 'verteilung-in-den-geweben'
const S_MAC = 'wirkmechanismen-und-das-mac-konzept'
const S_TOX = 'metabolismus-toxizität-und-atemkalk'
const S_SUB = 'substanzprofile-steuerbarkeit-und-umwelt'

export const entries: GlossaryEntry[] = [
  {
    term: 'Dampfdruck',
    aliases: ['vapour pressure', 'vapor pressure'],
    chapter: C,
    section: S_PHYS,
    short: 'Druck im Gleichgewicht zwischen flüssiger und gasförmiger Phase, allein temperaturabhängig.',
  },
  {
    term: 'Sättigungskonzentration',
    aliases: ['saturated vapour concentration'],
    chapter: C,
    section: S_PHYS,
    short: 'Konzentration in der Gasphase im Gleichgewicht: Dampfdruck geteilt durch Umgebungsdruck.',
  },
  {
    term: 'Blut-Gas-Verteilungskoeffizient',
    aliases: ['Blut-Gas-Koeffizient', 'blood–gas partition coefficient', 'blood-gas partition coefficient', 'λ(Blut/Gas)'],
    chapter: C,
    section: S_WASHIN,
    short: 'Konzentrationsverhältnis Blut zu Gas im Gleichgewicht; bestimmt die Geschwindigkeit von An- und Abflutung.',
  },
  {
    term: 'Öl-Gas-Verteilungskoeffizient',
    aliases: ['Öl-Gas-Koeffizient', 'oil–gas partition coefficient', 'oil-gas partition coefficient'],
    chapter: C,
    section: S_MAC,
    short: 'Maß der Lipophilie; korreliert umgekehrt mit der MAC (Meyer-Overton-Regel).',
  },
  {
    term: 'FA/FI',
    aliases: ['FA/FI-Verhältnis', 'wash-in'],
    chapter: C,
    section: S_WASHIN,
    short: 'Verhältnis von alveolärer zu inspiratorischer Konzentration, Maß der Anflutung.',
  },
  {
    term: 'Konzentrationseffekt',
    aliases: ['concentration effect'],
    chapter: C,
    section: S_WASHIN,
    short: 'Beschleunigter alveolärer Anstieg bei hoher inspiratorischer Konzentration durch Volumenverlust und Nachstrom.',
  },
  {
    term: 'Zweitgaseffekt',
    aliases: ['second gas effect', 'Second-Gas-Effekt'],
    chapter: C,
    section: S_WASHIN,
    short: 'Schnellerer Anstieg eines volatilen Anästhetikums, wenn gleichzeitig Lachgas aufgenommen wird.',
  },
  {
    term: 'Gaskaskade',
    aliases: [],
    chapter: C,
    section: S_WASHIN,
    short: 'Partialdruckgefälle von Verdampfer über Inspirationsluft, Alveole und Blut bis zum Zentralnervensystem.',
  },
  {
    term: 'MAC',
    aliases: ['MAC50', 'minimale alveoläre Konzentration', 'minimum alveolar concentration'],
    chapter: C,
    section: S_MAC,
    short: 'Alveoläre Konzentration, bei der 50 % der Patienten auf einen Hautschnitt keine Abwehrbewegung zeigen.',
  },
  {
    term: 'MAC-awake',
    aliases: ['MAC awake'],
    chapter: C,
    section: S_MAC,
    short: 'Konzentration, bei der 50 % auf Ansprache die Augen öffnen; etwa ein Drittel bis die Hälfte der MAC50.',
  },
  {
    term: 'MAC-BAR',
    aliases: ['MAC BAR'],
    chapter: C,
    section: S_MAC,
    short: 'Konzentration, die die adrenerge Kreislaufantwort auf den Hautschnitt blockiert; etwa 1,5-fache MAC50.',
  },
  {
    term: 'Meyer-Overton-Regel',
    aliases: ['Meyer-Overton-Beziehung', 'Meyer-Overton rule'],
    chapter: C,
    section: S_MAC,
    short: 'Proportionalität zwischen Lipophilie und anästhetischer Potenz: MAC mal Öl-Gas-Koeffizient ist annähernd konstant.',
  },
  {
    term: 'Compound A',
    aliases: [],
    chapter: C,
    section: S_TOX,
    short: 'Haloalken aus Sevofluran und hydroxidhaltigem Atemkalk; im Tierversuch nephrotoxisch.',
  },
  {
    term: 'Trifluoressigsäure',
    aliases: ['trifluoroacetic acid'],
    chapter: C,
    section: S_TOX,
    short: 'Metabolit von Halothan, Isofluran und Desfluran; als Hapten Auslöser der immunvermittelten Halothanhepatitis.',
  },
  {
    term: 'Halothanhepatitis',
    aliases: [],
    chapter: C,
    section: S_TOX,
    short: 'Immunvermittelte Lebernekrose nach Halothan, Inzidenz etwa 1:35 000, mit Fieber, Transaminasenanstieg und Ikterus.',
  },
  {
    term: 'Anästhetikainduzierte Präkonditionierung',
    aliases: ['APC', 'anaesthetic-induced preconditioning'],
    chapter: C,
    section: 'zentralnervensystem',
    short: 'Erhöhte Ischämietoleranz von Myokard und Gehirn nach kurzer Exposition gegenüber volatilen Anästhetika.',
  },
  {
    term: 'Treibhauspotenzial',
    aliases: ['GWP', 'GWP₁₀₀', 'global warming potential'],
    chapter: C,
    section: S_SUB,
    short: 'Klimawirkung eines Gases über 100 Jahre, bezogen auf dieselbe Masse CO₂.',
  },
  {
    term: 'Niedrigflussnarkose',
    aliases: ['Low-Flow-Narkose', 'Minimal-Flow-Narkose'],
    chapter: C,
    section: S_SUB,
    short: 'Rückatmungsnarkose mit Frischgasfluss unter etwa 1 l/min; senkt Verbrauch und Klimawirkung direkt proportional.',
  },
  {
    term: 'Aufwachagitation',
    aliases: ['emergence delirium', 'emergence agitation'],
    chapter: C,
    section: S_SUB,
    short: 'Unruhezustand nach dem Erwachen, besonders bei Kleinkindern nach Sevofluran.',
  },
  {
    term: 'Verteilungskoeffizient',
    aliases: ['Verteilungskoeffizienten', 'partition coefficient'],
    chapter: C,
    section: S_WASHIN,
    short: 'Verhältnis der Konzentrationen einer Substanz in zwei Phasen im Gleichgewicht.',
  },
  {
    term: 'Gewebeperfusion',
    aliases: [],
    chapter: C,
    section: S_VERT,
    short: 'Durchblutung je Gewebemasse; bestimmt, wie schnell ein Kompartiment aufgesättigt wird.',
  },
]
