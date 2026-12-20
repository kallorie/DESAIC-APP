import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'vorteile',
    front: 'Vorteile peripherer Blockaden?',
    back: 'Weniger Opioide und Übelkeit, frühere Mobilisation und Entlassung, begrenzte Sympathikusblockade.\nBei Hüftfraktur frühe Analgesie bereits in der Notaufnahme.',
  },
  {
    id: 'kontra',
    front: 'Absolute und relative Kontraindikationen?',
    back: 'Absolut: Ablehnung, Infektion an der Punktionsstelle, gesicherte LA-Allergie.\nRelativ: vorbestehendes Defizit (dokumentieren), Gerinnungsstörung bei tiefen Blockaden, eingeschränkte Lungenfunktion bei Phrenikusbeteiligung.',
  },
  {
    id: 'stop',
    front: 'Was bedeutet „Stop Before You Block“?',
    back: 'Unmittelbar vor dem Einstich erneute Bestätigung der Seite anhand der Markierung, auch nach dem Team-Time-out. Ziel: Vermeidung einer Seitenverwechslung.',
  },
  {
    id: 'schallkopf',
    front: 'Welcher Schallkopf für welches Ziel?',
    back: 'Linear, hohe Frequenz (etwa 6–15 MHz): oberflächlich, gute Auflösung.\nKonvex, niedrige Frequenz: tiefe Ziele wie glutealer Ischiadicus.',
  },
  {
    id: 'nervbild',
    front: 'Wie sehen Nerven im Ultraschall aus?',
    back: 'Proximale Wurzeln: rund, echoarm mit heller Hülle.\nPeriphere Nerven: wabenartig („Honigwabe“).\nAnisotropie: Echogenität ändert sich mit dem Winkel.',
  },
  {
    id: 'inplane',
    front: 'In-plane vs. Out-of-plane?',
    back: 'In-plane: Nadel in ganzer Länge mit Spitze sichtbar, längerer Weg.\nOut-of-plane: Nadel als heller Punkt, Spitze unsicher; Hydrodissektion zeigt die Lage.',
  },
  {
    id: 'stim',
    front: 'Einstellungen und Schwellen der Nervenstimulation?',
    back: '0,1 ms, 1–2 Hz.\n0,2–0,5 mA: Nadel nahe am Nerv.\nUnter 0,2 mA: Verdacht auf intraneurale Lage.\nFehlende Antwort schließt Kontakt nicht aus.',
  },
  {
    id: 'druck',
    front: 'Grenzwert des Injektionsdrucks?',
    back: 'Öffnungsdruck über etwa 100 kPa (15 psi) spricht für Nadel-Nerv-Kontakt oder intrafaszikuläre Lage. Injektion abbrechen und Nadel korrigieren.',
  },
  {
    id: 'plexus',
    front: 'Aufbau des Plexus brachialis?',
    back: 'Wurzeln C5–Th1 → Trunci (superior C5/6, medius C7, inferior C8/Th1) → anteriore/posteriore Divisionen → Fasciculi (lateral, posterior, medial) → Endäste.',
  },
  {
    id: 'fasciculi',
    front: 'Welche Endäste aus welchem Fasciculus?',
    back: 'Lateral: N. musculocutaneus, Anteil N. medianus.\nPosterior: N. axillaris, N. radialis.\nMedial: N. ulnaris, Anteil N. medianus.',
  },
  {
    id: 'isb',
    front: 'Interskalenäre Blockade: Indikation und Nebenwirkungen?',
    back: 'Schulter, proximaler Humerus (C5–C7).\nPhrenikusparese nahezu regelhaft, Horner, Heiserkeit, Bradykardie/Hypotension im Beach-Chair.\nUlnaris oft ausgespart.',
  },
  {
    id: 'isb-ki',
    front: 'Wann ist die interskalenäre Blockade kontraindiziert, und was sind Alternativen?',
    back: 'Schwere Lungenerkrankung, kontralaterale Phrenikusparese.\nAlternativen: Truncus-superior-Blockade, N. suprascapularis plus N. axillaris, Infiltration.',
  },
  {
    id: 'scb',
    front: 'Supraklavikuläre Blockade?',
    back: 'Plexus kompakt lateral der A. subclavia auf der ersten Rippe; ganzer Arm.\n„Corner pocket“ für den Truncus inferior.\nRisiko: Pneumothorax.',
  },
  {
    id: 'icb-axb',
    front: 'Infraklavikulär vs. axillär?',
    back: 'Infraklavikulär: Fasciculi, tief, gut für Katheter, erfasst N. musculocutaneus.\nAxillär: Endäste, oberflächlich und komprimierbar; N. musculocutaneus gesondert, N. intercostobrachialis subkutan.',
  },
  {
    id: 'fnb',
    front: 'Femoralisblockade?',
    back: 'Nerv lateral der Arterie unter der Fascia iliaca (V–A–N von medial).\nOberschenkelvorderseite, Knie, N. saphenus.\nQuadrizepsschwäche, Sturzgefahr.',
  },
  {
    id: 'huefte',
    front: 'Blockaden bei Hüftfraktur?',
    back: 'Fascia-iliaca-Block (Volumenblock, auch präklinisch) oder PENG-Block (Gelenkäste der Hüftkapsel, weitgehend motorisch schonend).',
  },
  {
    id: 'acb',
    front: 'Adduktorenkanalblock?',
    back: 'N. saphenus und Ast zum M. vastus medialis unter dem M. sartorius.\nKnieendoprothese bei weitgehend erhaltener Quadrizepskraft.',
  },
  {
    id: 'pop',
    front: 'Poplitealer Ischiadicusblock?',
    back: 'Teilung in N. tibialis und N. peroneus communis 5–10 cm oberhalb der Kniekehle; Injektion in die paraneurale Hülle an der Teilung.\nFür medialen Knöchel N. saphenus ergänzen.',
  },
  {
    id: 'fuss',
    front: 'Die fünf Nerven des Fußblocks?',
    back: 'Tief: N. tibialis, N. peroneus profundus.\nSubkutan: N. peroneus superficialis, N. suralis, N. saphenus.',
  },
  {
    id: 'tap',
    front: 'TAP- und Rektusscheidenblock?',
    back: 'TAP: zwischen M. obliquus internus und M. transversus; lateral Th10–L1, subkostal Th6–Th9.\nRektusscheide: hinter dem M. rectus, Th7–Th12, beidseits.\nNur somatische Analgesie.',
  },
  {
    id: 'esp',
    front: 'ESP-, Serratus- und Paravertebralblock?',
    back: 'ESP: unter M. erector spinae am Querfortsatz, variable Ausbreitung.\nSerratus: laterale Thoraxwand Th2–Th9.\nParavertebral: einseitig somatisch und sympathisch, Pneumothoraxrisiko, tiefe Blockade.',
  },
  {
    id: 'adjuvanzien',
    front: 'Adjuvanzien peripherer Blockaden?',
    back: 'Dexamethason perineural oder i.v. (vergleichbar, perineural off-label).\nDexmedetomidin, Clonidin: Sedierung, Bradykardie.\nAdrenalin 5 µg/ml: Marker, geringere Resorption.',
  },
  {
    id: 'rebound',
    front: 'Was ist Rebound-Schmerz?',
    back: 'Starker Schmerz beim Abklingen einer Einzelinjektion, oft in der ersten Nacht nach Knochenoperationen. Vorbeugung: multimodale Analgesie vor dem Abklingen, Aufklärung, ggf. Katheter.',
  },
  {
    id: 'antithromb',
    front: 'Periphere Blockaden unter Antithrombotika (ESAIC/ESRA 2022)?',
    back: 'Oberflächlich, komprimierbar: nach individueller Abwägung möglich.\nTief, nicht komprimierbar (z. B. Plexus lumbalis, paravertebral): wie rückenmarknahe Verfahren.',
  },
  { id: 'an-plexus-brachialis', front: 'Aufbau des Plexus brachialis?', back: 'Wurzeln C5–Th1 → Trunci (superior, medius, inferior) → Divisionen → Faszikel (lateral, medial, posterior zur A. axillaris) → Endäste.' },
  { id: 'an-faszikel', front: 'Endäste der Faszikel?', back: 'Lateral: N. musculocutaneus, Anteil N. medianus\nMedial: N. ulnaris, Anteil N. medianus\nPosterior: N. radialis, N. axillaris' },
  { id: 'an-dermatome', front: 'Dermatom-Landmarken?', back: 'C4 Schulter, Th4 Mamille, Th6 Xiphoid, Th10 Nabel, L1 Leiste, S1 lateraler Fußrand' },
  {
    id: 'rp-punctum',
    front: 'Punctum nervosum und Plexus cervicalis?',
    back: 'Mitte des Hinterrands des M. sternocleidomastoideus; dort treten N. occipitalis minor, N. auricularis magnus, N. transversus colli und Nn. supraclaviculares aus (C1–C4).',
  },
  {
    id: 'rp-hals-tiefen',
    front: 'Drei Tiefen der Plexus-cervicalis-Blockade?',
    back: 'Oberflächlich subkutan: sicher, Standard.\nIntermediär unter der Lamina superficialis: wirksamer, ebenso sicher.\nTief an den Querfortsätzen C2–C4: kein belegter Vorteil, dafür Phrenikus- und Rekurrensparese, A. vertebralis, hohe Spinalanästhesie.',
  },
  {
    id: 'rp-karotis-wach',
    front: 'Karotisendarteriektomie am wachen Patienten?',
    back: 'Oberflächlicher oder intermediärer Plexus-cervicalis-Block, Patient spricht und drückt einen Ball zur neurologischen Überwachung. Die Karotisgabel (N. glossopharyngeus) infiltriert der Operateur. Umstieg auf Allgemeinanästhesie jederzeit möglich halten.',
  },
  {
    id: 'rp-skalpblock',
    front: 'Skalpblock: welche Nerven?',
    back: 'Beidseits sechs Nerven: N. supraorbitalis und N. supratrochlearis (V1), N. zygomaticotemporalis (V2), N. auriculotemporalis (V3), N. occipitalis major (C2), N. occipitalis minor.\nDazu Pinstellen infiltrieren, Gesamtdosis rechnen, Adrenalin zusetzen.',
  },
  {
    id: 'rp-gesichtspunkte',
    front: 'Austrittspunkte im Gesicht?',
    back: 'N. supraorbitalis am Orbitaoberrand, N. infraorbitalis 1 cm unter dem Orbitarand, N. mentalis zwischen den Prämolaren – alle drei auf einer senkrechten Linie durch die Pupille. 1–2 ml je Nerv.',
  },
  {
    id: 'rp-kern-mantel',
    front: 'Kern-Mantel-Anordnung?',
    back: 'Das Lokalanästhetikum diffundiert von außen nach innen: Mantelfasern fallen zuerst aus. Am Plexus brachialis liegen die distalen Fasern außen, deshalb wird die Hand oft vor dem Oberarm taub.',
  },
  {
    id: 'rp-differenziell',
    front: 'Reihenfolge des Ausfalls bei der Nervenblockade?',
    back: 'Sympathisch (B-Fasern) → Temperatur und Schmerz → Berührung → Motorik. Rückbildung umgekehrt.\nFolge: Eine warme Hand belegt noch keine Schnittfähigkeit.',
  },
  {
    id: 'rp-ausgespart',
    front: 'Regelhaft ausgesparte Gebiete?',
    back: 'Axillär: N. musculocutaneus (im M. coracobrachialis ergänzen).\nInterskalenär: Ulnarisgebiet C8/Th1.\nPopliteal: N. saphenus (am Adduktorenkanal ergänzen).',
  },
  {
    id: 'rp-rescue',
    front: 'Unvollständige Blockade: Vorgehen?',
    back: 'Vor 20 min abwarten.\nEin fehlendes Gebiet: diesen Nerv gezielt mit kleinem Volumen ergänzen.\nMehrere Gebiete: Nadel neu platzieren, Infiltration oder Verfahrenswechsel.\nAb etwa 90 % der Höchstdosis: Allgemeinanästhesie statt weiterer Spritze.',
  },
]

export default cards
