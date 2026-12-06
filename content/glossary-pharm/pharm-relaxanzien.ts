import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-relaxanzien erklärt.
 * chapter ist stets 'pharm-relaxanzien', section die Id der erklärenden ##-Überschrift.
 */

const C = 'pharm-relaxanzien'
const S1 = 'wirkstärke-einzelzuckung-und-warum-die-tof-ratio-zuerst-fällt'
const S2 = 'succinylcholin-der-preis-für-den-schnellen-anschlag'
const S3 = 'die-nichtdepolarisierenden-substanzen-im-vergleich'
const S4 = 'monitoring-welches-reizmuster-wann-auskunft-gibt'
const S5 = 'antagonisierung-neostigmin-und-sugammadex'
const S6 = 'besondere-situationen'
const S7 = 'restblockade-das-eigentliche-problem'

export const entries: GlossaryEntry[] = [
  {
    term: 'ED95',
    chapter: C,
    section: S1,
    short: 'Dosis, die die Einzelzuckung um 95 % senkt. Die Intubationsdosis liegt beim Zwei- bis Dreifachen.',
  },
  {
    term: 'TOF-Ratio als Erholungsmaß',
    aliases: ['T4/T1'],
    chapter: C,
    section: S1,
    short: 'Verhältnis der vierten zur ersten Antwort im Train-of-four; empfindlichstes Maß der Erholung, Schwelle 0,9.',
  },
  {
    term: 'Präsynaptische Rezeptoren',
    chapter: C,
    section: S1,
    short: 'Nikotinerge Rezeptoren an der Nervenendigung, die die Nachlieferung von Acetylcholin steuern; ihre Blockade erzeugt den Fade.',
  },
  {
    term: 'Dauerdepolarisation',
    chapter: C,
    section: S2,
    short: 'Anhaltende Öffnung des Kanals durch Succinylcholin; die umliegende Membran kann kein Aktionspotenzial mehr bilden.',
  },
  {
    term: 'Atypische Plasmacholinesterase',
    chapter: C,
    section: S2,
    short: 'Erbliche Enzymvariante; homozygot bei etwa 1 von 3000 Menschen, mit stundenlanger Lähmung nach Succinylcholin.',
  },
  {
    term: 'Faszikulationen',
    chapter: C,
    section: S2,
    short: 'Ungeordnete Muskelzuckungen zu Beginn der depolarisierenden Blockade; Ursache des nachfolgenden Muskelkaters.',
  },
  {
    term: 'Aminosteroide',
    aliases: ['Aminosteroid'],
    chapter: C,
    section: S3,
    short: 'Rocuronium, Vecuronium und Pancuronium; hepatisch und renal ausgeschieden, mit Sugammadex aufhebbar.',
  },
  {
    term: 'Benzylisochinoline',
    aliases: ['Benzylisochinolin'],
    chapter: C,
    section: S3,
    short: 'Atracurium, Cisatracurium und Mivacurium; organunabhängiger Zerfall oder Abbau durch die Plasmacholinesterase, kein Sugammadex.',
  },
  {
    term: 'Laudanosin',
    chapter: C,
    section: S3,
    short: 'Metabolit von Atracurium und Cisatracurium; im Tierversuch krampffördernd, beim Menschen in klinischen Dosen bedeutungslos.',
  },
  {
    term: '3-Desacetylvecuronium',
    chapter: C,
    section: S3,
    short: 'Aktiver, renal ausgeschiedener Metabolit von Vecuronium; Ursache tagelanger Blockade beim Nierenversagen.',
  },
  {
    term: 'Klinische Wirkdauer',
    chapter: C,
    section: S3,
    short: 'Zeit vom Bolus bis zur Erholung der Einzelzuckung auf 25 % des Ausgangswerts.',
  },
  {
    term: 'Akzeleromyographie',
    chapter: C,
    section: S4,
    short: 'Quantitatives Verfahren, das die Beschleunigung des Daumens misst; braucht eine Kalibrierung vor der Relaxierung.',
  },
  {
    term: 'Quantitatives Monitoring',
    chapter: C,
    section: S4,
    short: 'Gerätegestützte Messung der TOF-Ratio statt tastender Beurteilung; seit 2023 von ASA und ESAIC gefordert.',
  },
  {
    term: 'M. adductor pollicis',
    aliases: ['Adductor pollicis'],
    chapter: C,
    section: S4,
    short: 'Messmuskel am Daumen nach Reizung des N. ulnaris; erholt sich später als Zwerchfell und Larynx und ist damit das sichere Maß.',
  },
  {
    term: 'Doppelreizstimulation',
    aliases: ['Double-Burst-Stimulation'],
    chapter: C,
    section: S4,
    short: 'Zwei Dreierpakete mit 50 Hz; der Fade ist dabei von Hand besser tastbar als im Train-of-four.',
  },
  {
    term: 'Neostigmin',
    chapter: C,
    section: S5,
    short: 'Hemmer der Acetylcholinesterase; erhöht das Angebot an Acetylcholin, hat eine Obergrenze und braucht eine begonnene Erholung.',
  },
  {
    term: 'Sugammadex',
    chapter: C,
    section: S5,
    short: 'Modifiziertes γ-Cyclodextrin, das Rocuronium und Vecuronium umhüllt und damit der Wirkung entzieht.',
  },
  {
    term: 'Enkapsulierung',
    chapter: C,
    section: S5,
    short: 'Aufnahme des Relaxansmoleküls in den Hohlraum des Cyclodextrins zu einem pharmakologisch stummen Komplex.',
  },
  {
    term: 'Glycopyrronium',
    aliases: ['Glycopyrrolat'],
    chapter: C,
    section: S5,
    short: 'Anticholinergikum ohne zentrale Wirkung; wird mit Neostigmin gegeben, um Bradykardie und Sekretion zu verhindern.',
  },
  {
    term: 'Rekurarisierung',
    chapter: C,
    section: S5,
    short: 'Wiederauftreten der Blockade nach scheinbarer Erholung, etwa nach zu niedriger Dosis Sugammadex.',
  },
  {
    term: 'Lambert-Eaton-Syndrom',
    chapter: C,
    section: S6,
    short: 'Störung der präsynaptischen Acetylcholinfreisetzung; beide Relaxansgruppen wirken verstärkt.',
  },
  {
    term: 'Hypoxische Atemantwort',
    chapter: C,
    section: S7,
    short: 'Antwort der Glomera carotica auf einen Sauerstoffmangel; schon bei einer TOF-Ratio um 0,7 um etwa ein Drittel gedämpft.',
  },
]
