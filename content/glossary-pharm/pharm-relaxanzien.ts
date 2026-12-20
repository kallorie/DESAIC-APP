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
const S8 = 'priming-präkurarisierung-und-der-schnelle-anschlag'
const S9 = 'relaxierung-in-schwangerschaft-und-stillzeit'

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
  {
    term: 'Priming',
    aliases: ['Priming-Prinzip', 'Vordosis'],
    chapter: C,
    section: S8,
    short: 'Gabe von etwa einem Zehntel der Intubationsdosis drei Minuten vorweg; verkürzt den Anschlag um 30 bis 60 s, belastet aber den wachen Patienten.',
  },
  {
    term: 'Präkurarisierung',
    aliases: ['Präcurarisierung'],
    chapter: C,
    section: S8,
    short: 'Kleine nichtdepolarisierende Dosis vor Succinylcholin gegen Faszikulationen; erhöht den Succinylcholinbedarf um etwa die Hälfte und ist bei der Blitzeinleitung verlassen.',
  },
  {
    term: 'Wirkstärke und Anschlagzeit',
    aliases: ['Potenz-Anschlag-Beziehung'],
    chapter: C,
    section: S8,
    short: 'Je schwächer eine Substanz, desto schneller der Anschlag: Die größere Molekülzahl baut den Konzentrationsgradienten zur Endplatte rascher auf.',
  },
  {
    term: 'Zentrale Muskelgruppen',
    aliases: ['Zwerchfell und Larynxmuskulatur'],
    chapter: C,
    section: S8,
    short: 'Besser durchblutet und etwa anderthalbfach resistenter als der Daumenadduktor: früher blockiert, früher erholt, aber mit höherem Dosisbedarf.',
  },
  {
    term: 'Quartäre Ammoniumverbindung',
    aliases: ['permanent geladenes Molekül'],
    chapter: C,
    section: S9,
    short: 'Baumerkmal aller Muskelrelaxanzien: bei jedem pH geladen, kaum lipidlöslich, daher weder plazentagängig noch oral wirksam.',
  },
  {
    term: 'Nabelschnur-Mutter-Quotient',
    aliases: ['UV/MV-Quotient'],
    chapter: C,
    section: S9,
    short: 'Verhältnis der Konzentration in Nabelschnur- und mütterlichem Blut; für Muskelrelaxanzien etwa 0,1 bis 0,2, deshalb wird das Kind nicht mitrelaxiert.',
  },
  {
    term: 'Cholinesteraseabfall in der Schwangerschaft',
    aliases: ['Enzymabfall im Wochenbett'],
    chapter: C,
    section: S9,
    short: 'Rückgang der Plasmacholinesterase um etwa 25 Prozent bis in die erste Woche nach der Geburt; verlängert Succinylcholin nur um ein bis zwei Minuten.',
  },
  {
    term: 'Magnesiumpotenzierung',
    aliases: ['Magnesium als Blockadeverstärker'],
    chapter: C,
    section: S9,
    short: 'Verstärkung der nichtdepolarisierenden Blockade durch gehemmten präsynaptischen Kalziumeinstrom; Dosis reduzieren, Relaxometrie, verlängerte Erholung. Succinylcholindosis unverändert.',
  },
  {
    term: 'Relaxierung und Stillen',
    aliases: ['Stillpause nach Narkose'],
    chapter: C,
    section: S9,
    short: 'Keine Pause nötig: Relaxanzien gehen kaum in die Milch über und werden vom Säugling nicht resorbiert.',
  },
]
