import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel physik-elektrizitaet erklärt.
 * chapter ist stets 'physik-elektrizitaet', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'physik-elektrizitaet'
const SW = 'wechselstrom-effektivwert-impedanz-und-kapazität'

export const entries: GlossaryEntry[] = [
  {
    term: 'Ohmsches Gesetz',
    chapter: CHAPTER,
    section: 'elektrische-grundgrößen',
    short: 'Zusammenhang von Spannung, Widerstand und Stromstärke: U = R · I.',
  },
  {
    term: 'Impedanz',
    aliases: ['Wechselstromwiderstand'],
    chapter: CHAPTER,
    section: 'elektrische-grundgrößen',
    short: 'Widerstand eines Stromkreises gegenüber Wechselstrom; bei Kondensatoren sinkt er mit steigender Frequenz.',
  },
  {
    term: 'Makroschock',
    chapter: CHAPTER,
    section: 'wirkungen-des-stroms-auf-den-körper',
    short: 'Stromunfall mit Durchströmung über die Haut; Kammerflimmern bei netzfrequentem Strom um 100 mA.',
  },
  {
    term: 'Mikroschock',
    chapter: CHAPTER,
    section: 'wirkungen-des-stroms-auf-den-körper',
    short: 'Stromunfall mit direkter Einleitung ins Herz über Katheter oder Sonden; Kammerflimmern schon ab etwa 100 µA.',
  },
  {
    term: 'Flimmerschwelle',
    chapter: CHAPTER,
    section: 'wirkungen-des-stroms-auf-den-körper',
    short: 'Stromstärke, die Kammerflimmern auslöst; am niedrigsten bei Netzfrequenz, steil ansteigend oberhalb von etwa 1 kHz.',
  },
  {
    term: 'Kondensator',
    aliases: ['Kapazität'],
    chapter: CHAPTER,
    section: 'kondensator-und-defibrillation',
    short: 'Bauteil aus zwei isolierten Leitern, das Ladung speichert; gespeicherte Energie E = ½ · C · U².',
  },
  {
    term: 'Biphasische Defibrillation',
    aliases: ['biphasischer Impuls'],
    chapter: CHAPTER,
    section: 'kondensator-und-defibrillation',
    short: 'Defibrillationsimpuls mit Polaritätswechsel, bei geringerer Energie wirksam und an die Thoraximpedanz angepasst.',
  },
  {
    term: 'Schutzklasse',
    aliases: ['Schutzklasse I', 'Schutzklasse II'],
    chapter: CHAPTER,
    section: 'schutzklassen-und-anwendungsteile',
    short:
      'Einteilung elektrischer Geräte nach dem Schutz gegen Berührungsspannung: Schutzleiter (I), doppelte Isolierung (II), Schutzkleinspannung (III).',
  },
  {
    term: 'Anwendungsteil Typ CF',
    aliases: ['Typ CF', 'cardiac floating'],
    chapter: CHAPTER,
    section: 'schutzklassen-und-anwendungsteile',
    short:
      'Potenzialfreies Anwendungsteil für die direkte Anwendung am Herzen; Patientenableitstrom höchstens 10 µA, im ersten Fehlerfall 50 µA.',
  },
  {
    term: 'Anwendungsteil Typ BF',
    aliases: ['Typ BF', 'body floating'],
    chapter: CHAPTER,
    section: 'schutzklassen-und-anwendungsteile',
    short: 'Potenzialfreies Anwendungsteil mit Körperkontakt, etwa EKG-Elektroden und Blutdruckmanschetten.',
  },
  {
    term: 'Ableitstrom',
    aliases: ['Leckstrom', 'Patientenableitstrom'],
    chapter: CHAPTER,
    section: 'schutzklassen-und-anwendungsteile',
    short: 'Strom, der auch bei intakter Isolierung durch kapazitive Kopplung vom Gerät zu Gehäuse oder Patient abfließt.',
  },
  {
    term: 'Trenntransformator',
    aliases: ['IT-Netz', 'isolierter Transformator'],
    chapter: CHAPTER,
    section: 'erdung-trenntransformator-und-fehlerstromschutz',
    short:
      'Transformator, der einen potenzialfreien Stromkreis ohne Erdverbindung speist, sodass der erste Isolationsfehler ungefährlich bleibt.',
  },
  {
    term: 'Isolationsüberwachung',
    aliases: ['Isolationswächter'],
    chapter: CHAPTER,
    section: 'erdung-trenntransformator-und-fehlerstromschutz',
    short: 'Gerät, das im IT-Netz den Isolationswiderstand gegen Erde misst und den ersten Fehler meldet, ohne abzuschalten.',
  },
  {
    term: 'Fehlerstromschutzschalter',
    aliases: ['FI-Schalter', 'RCD'],
    chapter: CHAPTER,
    section: 'erdung-trenntransformator-und-fehlerstromschutz',
    short: 'Schutzschalter, der bei einer Differenz zwischen Hin- und Rückstrom, typisch 30 mA, abschaltet.',
  },
  {
    term: 'Potenzialausgleich',
    chapter: CHAPTER,
    section: 'erdung-trenntransformator-und-fehlerstromschutz',
    short: 'Leitende Verbindung aller leitfähigen Teile eines Raumes, die Spannungen zwischen ihnen verhindert.',
  },
  {
    term: 'Hochfrequenzchirurgie',
    aliases: ['Diathermie', 'Elektrochirurgie', 'Elektrokauter'],
    chapter: CHAPTER,
    section: 'hochfrequenzchirurgie',
    short: 'Schneiden und Koagulieren von Gewebe durch Wärme hochfrequenten Wechselstroms von 0,3 bis 3 MHz.',
  },
  {
    term: 'Neutralelektrode',
    aliases: ['Patientenplatte'],
    chapter: CHAPTER,
    section: 'hochfrequenzchirurgie',
    short: 'Großflächige Rückleitungselektrode der monopolaren Hochfrequenzchirurgie mit niedriger Stromdichte.',
  },
  {
    term: 'Bipolare Koagulation',
    aliases: ['bipolare Technik'],
    chapter: CHAPTER,
    section: 'hochfrequenzchirurgie',
    short: 'Hochfrequenzchirurgie, bei der der Strom nur zwischen den Branchen einer Pinzette fließt; keine Neutralelektrode.',
  },
  {
    term: 'Differenzverstärker',
    chapter: CHAPTER,
    section: 'biosignale-und-störungen',
    short: 'Verstärker, der nur die Spannungsdifferenz zweier Eingänge verstärkt und gleichphasige Störungen unterdrückt.',
  },
  {
    term: 'Gleichtaktunterdrückung',
    aliases: ['CMRR', 'Common mode rejection'],
    chapter: CHAPTER,
    section: 'biosignale-und-störungen',
    short: 'Maß dafür, wie stark ein Differenzverstärker an beiden Eingängen gleich anliegende Signale unterdrückt, meist über 100 dB.',
  },
  {
    term: 'Laser',
    chapter: CHAPTER,
    section: 'laser-und-brandschutz',
    short: 'Quelle monochromatischen, kohärenten und kollimierten Lichts; die Wellenlänge bestimmt Absorption und Eindringtiefe.',
  },
  {
    term: 'Atemwegsbrand',
    aliases: ['Airway fire'],
    chapter: CHAPTER,
    section: 'laser-und-brandschutz',
    short:
      'Brand im Atemweg durch Zusammentreffen von Brennstoff (Tubus), Oxidationsmittel (O₂, N₂O) und Zündquelle (Laser, HF-Chirurgie).',
  },
  {
    term: 'Effektivwert',
    aliases: ['root mean square', 'RMS-Wert'],
    chapter: CHAPTER,
    section: SW,
    short: 'Derjenige Gleichspannungswert, der dieselbe Wärmeleistung erzeugt; beim Sinus um √2 kleiner als der Scheitelwert.',
  },
  {
    term: 'Kapazitiver Blindwiderstand',
    aliases: ['kapazitive Reaktanz'],
    chapter: CHAPTER,
    section: SW,
    short: 'Xc = 1/(2πfC): Widerstand eines Kondensators für Wechselstrom, der mit steigender Frequenz fällt.',
  },
  {
    term: 'Kapazitive Kopplung',
    aliases: ['capacitive coupling'],
    chapter: CHAPTER,
    section: SW,
    short: 'Stromübertragung zwischen zwei Leitern ohne Kontakt; bei Megahertz die Ursache unbemerkter Verletzungen in der Laparoskopie.',
  },
  {
    term: 'Stromdichte',
    aliases: ['current density'],
    chapter: CHAPTER,
    section: 'hochfrequenzchirurgie',
    short: 'Strom je Fläche; die Wärmeentwicklung wächst mit ihrem Quadrat, weshalb halbe Kontaktfläche vierfache Erwärmung bedeutet.',
  },
  {
    term: 'Crest-Faktor',
    aliases: ['Scheitelfaktor'],
    chapter: CHAPTER,
    section: 'hochfrequenzchirurgie',
    short: 'Verhältnis von Spitzen- zu Effektivspannung: etwa 1,4 beim Schneiden, 6 oder mehr bei der Koagulation.',
  },
  {
    term: 'Argon-Plasma-Koagulation',
    aliases: ['Argonbeamer'],
    chapter: CHAPTER,
    section: 'hochfrequenzchirurgie',
    short: 'Berührungslose Koagulation über ionisiertes Argon; wirkt flächig, aber nur wenige Millimeter tief.',
  },
  {
    term: 'Impedanzkompensation',
    aliases: ['impedance compensation'],
    chapter: CHAPTER,
    section: 'kondensator-und-defibrillation',
    short: 'Anpassung von Dauer und Verlauf des Defibrillationsimpulses an die gemessene Thoraximpedanz.',
  },
  {
    term: 'Kerbfilter',
    aliases: ['Notch-Filter'],
    chapter: CHAPTER,
    section: 'biosignale-und-störungen',
    short: 'Schmalbandiger Filter gegen das 50-Hz-Netzbrummen, der zugleich Signalanteile in diesem Bereich dämpft.',
  },
  {
    term: 'Diagnostischer Modus',
    aliases: ['diagnostische Bandbreite'],
    chapter: CHAPTER,
    section: 'biosignale-und-störungen',
    short: 'EKG-Bandbreite von 0,05–100 Hz, die die ST-Strecke korrekt wiedergibt; der Monitormodus verfälscht sie.',
  },
]
