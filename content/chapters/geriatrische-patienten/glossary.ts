import type { GlossaryEntry } from '../../glossary.ts'

const C = 'geriatrische-patienten'

const entries: GlossaryEntry[] = [
  { term: 'Frailty', aliases: ['Gebrechlichkeit', 'Altersgebrechlichkeit'], chapter: C, section: 'frailty-und-präoperatives-assessment', short: 'Verminderte physiologische Reserve über mehrere Organsysteme, stärkster Einzelprädiktor für postoperative Komplikationen im Alter.' },
  { term: 'Clinical Frailty Scale', aliases: ['CFS'], chapter: C, section: 'frailty-und-präoperatives-assessment', short: 'Neunstufige klinische Skala der Gebrechlichkeit; gebrechlich ab Stufe 5.' },
  { term: 'Mapleson-Gleichung', aliases: ['altersadjustierte MAC'], chapter: C, section: 'pharmakologie-im-alter', short: 'Beschreibt die Abnahme der MAC um etwa 6 % je Lebensjahrzehnt.' },
  { term: 'Postoperatives Delir', aliases: ['postoperativen Delir', 'postoperativen Delirs', 'postoperative delirium', 'POD'], chapter: C, section: 'postoperatives-delir-und-neurokognitive-störungen', short: 'Akute, fluktuierende Störung von Aufmerksamkeit und Bewusstsein nach einer Operation, meist in den ersten fünf Tagen.' },
  { term: 'Perioperative neurokognitive Störungen', aliases: ['perioperative neurocognitive disorders', 'PND'], chapter: C, section: 'postoperatives-delir-und-neurokognitive-störungen', short: 'Sammelbegriff für prä- und postoperative kognitive Störungen einschließlich Delir, nach Zeitverlauf gegliedert.' },
  { term: 'Postoperative kognitive Dysfunktion', aliases: ['POCD', 'postoperative cognitive dysfunction'], chapter: C, section: 'postoperatives-delir-und-neurokognitive-störungen', short: 'Testpsychologisch messbare kognitive Verschlechterung über Wochen bis Monate nach einer Operation.' },
  { term: 'Hypoaktives Delir', aliases: ['hypoaktive Delir', 'hypoaktiven Delir'], chapter: C, section: 'postoperatives-delir-und-neurokognitive-störungen', short: 'Häufigste und prognostisch ungünstigste Delirform mit Antriebsarmut, oft verkannt.' },
  { term: 'Anticholinerge Last', aliases: ['anticholinergen Last', 'anticholinergic burden'], chapter: C, section: 'dauermedikation-und-polypharmazie', short: 'Summe der anticholinergen Wirkungen aller eingenommenen Medikamente, assoziiert mit Delir und kognitivem Abbau.' },
  { term: 'Polypharmazie', aliases: ['polypharmacy'], chapter: C, section: 'dauermedikation-und-polypharmazie', short: 'Gleichzeitige Einnahme von fünf oder mehr Dauermedikamenten.' },
  { term: 'PRISCUS-Liste', aliases: ['PRISCUS-2.0-Liste', 'Beers-Kriterien'], chapter: C, section: 'dauermedikation-und-polypharmazie', short: 'Liste potenziell inadäquater Medikamente für ältere Menschen mit Therapiealternativen.' },
  { term: 'Fascia-iliaca-Kompartmentblock', aliases: ['Fascia-iliaca-Block', 'fascia iliaca compartment block'], chapter: C, section: 'proximale-femurfraktur', short: 'Volumenblock unter der Fascia iliaca, erfasst N. femoralis und N. cutaneus femoris lateralis; Analgesie bei Hüftfraktur.' },
  { term: 'Proximale Femurfraktur', aliases: ['hüftgelenknahe Femurfraktur', 'Hüftfraktur', 'hip fracture'], chapter: C, section: 'proximale-femurfraktur', short: 'Typische Sturzverletzung des alten Menschen; Operation innerhalb von 24 Stunden anzustreben.' },
]

export default entries
