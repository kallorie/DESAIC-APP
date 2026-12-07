import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel physik-monitoring erklärt.
 * chapter ist stets 'physik-monitoring', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'physik-monitoring'

export const entries: GlossaryEntry[] = [
  {
    term: 'Druckwandler',
    aliases: ['Transducer'],
    chapter: CHAPTER,
    section: 'druckmessung-und-druckwandler',
    short: 'Sensor, der Druck über eine Membran mit Dehnungsmessstreifen in ein elektrisches Signal umsetzt.',
  },
  {
    term: 'Dehnungsmessstreifen',
    aliases: ['DMS', 'Strain gauge'],
    chapter: CHAPTER,
    section: 'druckmessung-und-druckwandler',
    short: 'Widerstandselement, dessen elektrischer Widerstand sich bei Dehnung ändert.',
  },
  {
    term: 'Wheatstone-Brücke',
    aliases: ['Wheatstone bridge'],
    chapter: CHAPTER,
    section: 'druckmessung-und-druckwandler',
    short: 'Schaltung aus vier Widerständen, die kleine Widerstandsänderungen in eine messbare Spannung übersetzt.',
  },
  {
    term: 'Nullabgleich',
    aliases: ['Zeroing'],
    chapter: CHAPTER,
    section: 'druckmessung-und-druckwandler',
    short: 'Öffnen des Druckwandlers zur Atmosphäre und Setzen der Anzeige auf null.',
  },
  {
    term: 'Phlebostatische Achse',
    aliases: ['Referenzpunkt'],
    chapter: CHAPTER,
    section: 'druckmessung-und-druckwandler',
    short: 'Referenzpunkt der Druckmessung in Herzhöhe, im vierten Interkostalraum in der mittleren Axillarlinie.',
  },
  {
    term: 'Eigenfrequenz',
    aliases: ['Resonanzfrequenz', 'Natural frequency'],
    chapter: CHAPTER,
    section: 'resonanz-und-dämpfung',
    short: 'Frequenz, mit der ein schwingungsfähiges Messsystem nach einer Anregung frei schwingt; nahe ihr werden Signale verstärkt.',
  },
  {
    term: 'Dämpfungskoeffizient',
    aliases: ['Damping coefficient'],
    chapter: CHAPTER,
    section: 'resonanz-und-dämpfung',
    short: 'Maß dafür, wie schnell eine Schwingung abklingt; optimal ist bei der Druckmessung etwa 0,64.',
  },
  {
    term: 'Schnellspültest',
    aliases: ['Fast flush test', 'Rechteckimpuls-Test'],
    chapter: CHAPTER,
    section: 'resonanz-und-dämpfung',
    short: 'Kurzes Öffnen des Spülventils; Abstand und Amplitude der Nachschwinger ergeben Eigenfrequenz und Dämpfung.',
  },
  {
    term: 'Oszillometrie',
    aliases: ['oszillometrische Blutdruckmessung'],
    chapter: CHAPTER,
    section: 'nichtinvasive-blutdruckmessung',
    short: 'Nichtinvasive Blutdruckmessung über pulssynchrone Schwankungen des Manschettendrucks; das Maximum entspricht dem Mitteldruck.',
  },
  {
    term: 'Pulsoxymetrie',
    aliases: ['SpO₂'],
    chapter: CHAPTER,
    section: 'pulsoxymetrie',
    short: 'Nichtinvasive Messung der arteriellen Sättigung aus der pulsatilen Absorption von rotem und infrarotem Licht.',
  },
  {
    term: 'Lambert-Beer-Gesetz',
    aliases: ['Beer-Lambert-Gesetz'],
    chapter: CHAPTER,
    section: 'pulsoxymetrie',
    short: 'Die Lichtabsorption ist der Konzentration der absorbierenden Substanz und der Schichtdicke proportional.',
  },
  {
    term: 'Isosbestischer Punkt',
    chapter: CHAPTER,
    section: 'pulsoxymetrie',
    short: 'Wellenlänge, bei der Oxy- und Desoxyhämoglobin gleich stark absorbieren (etwa 805 nm).',
  },
  {
    term: 'CO-Oxymetrie',
    aliases: ['Mehrwellenlängen-Oxymetrie'],
    chapter: CHAPTER,
    section: 'pulsoxymetrie',
    short: 'Spektrometrische Blutanalyse mit mehreren Wellenlängen, die Oxy-, Desoxy-, Carboxy- und Methämoglobin getrennt bestimmt.',
  },
  {
    term: 'Kapnographie',
    aliases: ['Kapnogramm', 'Kapnometrie'],
    chapter: CHAPTER,
    section: 'kapnometrie-und-kapnographie',
    short: 'Messung und Darstellung des CO₂-Partialdrucks im Atemgas über die Zeit, meist per Infrarotabsorption.',
  },
  {
    term: 'Nebenstrommessung',
    aliases: ['Sidestream'],
    chapter: CHAPTER,
    section: 'kapnometrie-und-kapnographie',
    short: 'Gasanalyse, bei der kontinuierlich Atemgas zum Gerät abgesaugt wird; verzögert, aber für mehrere Gase geeignet.',
  },
  {
    term: 'Paramagnetische Sauerstoffmessung',
    aliases: ['Paramagnetismus'],
    chapter: CHAPTER,
    section: 'gasanalyse',
    short: 'Schnelle Sauerstoffmessung, die die Anziehung des Sauerstoffs durch ein Magnetfeld nutzt.',
  },
  {
    term: 'Brennstoffzelle',
    aliases: ['galvanische Zelle'],
    chapter: CHAPTER,
    section: 'gasanalyse',
    short:
      'Sauerstoffsensor, der durch Reduktion von Sauerstoff einen dem Partialdruck proportionalen Strom erzeugt; träge und verbrauchend.',
  },
  {
    term: 'Thermistor',
    aliases: ['NTC-Thermistor'],
    chapter: CHAPTER,
    section: 'temperaturmessung',
    short: 'Halbleiter-Temperaturfühler, dessen Widerstand bei der NTC-Variante mit steigender Temperatur nichtlinear fällt.',
  },
  {
    term: 'Thermoelement',
    aliases: ['Seebeck-Effekt'],
    chapter: CHAPTER,
    section: 'temperaturmessung',
    short: 'Temperaturfühler aus zwei Metallen, der nach dem Seebeck-Effekt eine temperaturabhängige Spannung erzeugt.',
  },
  {
    term: 'Pneumotachograph',
    chapter: CHAPTER,
    section: 'fluss--und-volumenmessung',
    short: 'Flussmesser, der den Druckabfall über einem Widerstand mit laminarer Strömung misst.',
  },
  {
    term: 'Hitzdraht-Anemometer',
    aliases: ['Hot-wire anemometer'],
    chapter: CHAPTER,
    section: 'fluss--und-volumenmessung',
    short: 'Flussmesser, der die Kühlung eines beheizten Drahtes durch den Gasstrom misst.',
  },
]
