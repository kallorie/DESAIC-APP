import type { GlossaryEntry } from '../../glossary.ts'

const C = 'narkosetiefe-eeg'

const S1 = 'was-narkosetiefe-bedeutet'
const S2 = 'vom-neuron-zum-spektrogramm'
const S3 = 'eeg-signaturen-der-anästhetika'
const S4 = 'burst-suppression-und-elektrische-stille'
const S5 = 'prozessierte-indices-und-ihre-grenzen'
const S6 = 'alter-hirnreserve-und-das-eeg-als-organmonitor'
const S7 = 'awareness-häufigkeit-und-vermeidung'

const entries: GlossaryEntry[] = [
  {
    term: 'Narkosetiefe',
    aliases: ['depth of anaesthesia'],
    chapter: C,
    section: S1,
    short: 'Gleichgewicht aus Reizstärke und Wirkung des Anästhetikums am Wirkort; keine einzelne messbare Größe.',
  },
  {
    term: 'Guedel-Stadien',
    aliases: ['Guedel-Schema'],
    chapter: C,
    section: S1,
    short: 'Vier Stadien der Äthermononarkose nach Atmung, Pupillen und Reflexen; durch Relaxanzien und Opioide unbrauchbar geworden.',
  },
  {
    term: 'Elektroenzephalogramm',
    aliases: ['EEG'],
    chapter: C,
    section: S2,
    short: 'Summe der postsynaptischen Potentiale kortikaler Pyramidenzellen, am Skalp mit 5 bis 100 µV messbar.',
  },
  {
    term: 'Spektrogramm',
    aliases: ['density spectral array', 'Dichtespektrum'],
    chapter: C,
    section: S2,
    short: 'Fortlaufende Spektren über die Zeit, Leistung als Farbe kodiert; Mittel der Wahl, um Verläufe zu erkennen.',
  },
  {
    term: 'Spektrale Eckfrequenz',
    aliases: ['SEF95', 'SEF 95'],
    chapter: C,
    section: S2,
    short: 'Frequenz, unter der 95 % der EEG-Leistung liegen; fällt mit zunehmender Narkosetiefe.',
  },
  {
    term: 'Medianfrequenz',
    chapter: C,
    section: S2,
    short: 'Frequenz, unter der die Hälfte der EEG-Leistung liegt.',
  },
  {
    term: 'Frontales Alpha',
    aliases: ['frontale Alpha-Oszillationen', 'frontalen Alpha'],
    chapter: C,
    section: S3,
    short: 'Kohärente Oszillation bei 8 bis 12 Hz über der Stirn, zusammen mit Slow-Delta die Signatur der GABAergen Narkose.',
  },
  {
    term: 'Anteriorisierung',
    chapter: C,
    section: S3,
    short: 'Verschiebung der Alpha- und Beta-Leistung von okzipital nach frontal mit dem Bewusstseinsverlust.',
  },
  {
    term: 'Slow-Delta-Oszillationen',
    aliases: ['Slow-Delta'],
    chapter: C,
    section: S3,
    short: 'Hochamplitudige Wellen unter 4 Hz mit abwechselnden Auf- und Abwärtsphasen des Kortex; verlässlichster Marker der Bewusstlosigkeit.',
  },
  {
    term: 'EEG-Spindeln',
    aliases: ['Spindeln'],
    chapter: C,
    section: S3,
    short: 'Schübe von 9 bis 15 Hz über ein bis zwei Sekunden; typisch für Dexmedetomidin und NREM-Schlafstadium II.',
  },
  {
    term: 'Paradoxe Exzitation',
    chapter: C,
    section: S3,
    short: 'Euphorie oder Dysphorie mit Bewegungen unter sedierender Propofoldosis, im EEG mit Beta-Oszillation.',
  },
  {
    term: 'Alpha dropout',
    chapter: C,
    section: S3,
    short: 'Plötzlicher Verlust des frontalen Alpha bei unveränderter Dosis; Hinweis auf starke Nozizeption bei zu geringer Antinozizeption.',
  },
  {
    term: 'Burst Suppression',
    chapter: C,
    section: S4,
    short: 'Wechsel von Phasen elektrischer Aktivität mit Phasen der Stille unter 5 bis 10 µV.',
  },
  {
    term: 'Suppression Ratio',
    aliases: ['Suppressionsanteil'],
    chapter: C,
    section: S4,
    short: 'Zeitanteil eines Intervalls, in dem das EEG unterdrückt ist; ein Zeitmaß, keine Amplitude.',
  },
  {
    term: 'Burst-Suppression-Wahrscheinlichkeit',
    aliases: ['burst suppression probability'],
    chapter: C,
    section: S4,
    short: 'Augenblickliche Wahrscheinlichkeit einer Suppression, echtzeitfähig und für Regelkreise im medikamentösen Koma geeignet.',
  },
  {
    term: 'Isoelektrisches EEG',
    aliases: ['Nulllinien-EEG'],
    chapter: C,
    section: S4,
    short: 'Vollständiger Verlust messbarer Aktivität, Amplitude 2 µV oder weniger; Endpunkt der weiteren Dosissteigerung.',
  },
  {
    term: 'Triple low',
    chapter: C,
    section: S4,
    short: 'Kombination aus niedrigem EEG-Index, niedriger Anästhetikumkonzentration und niedrigem Blutdruck; mit erhöhter Sterblichkeit assoziiert.',
  },
  {
    term: 'Bispektraler Index',
    aliases: ['BIS'],
    chapter: C,
    section: S5,
    short: 'Aus mehreren EEG-Merkmalen per Regression gebildeter Wert von 0 bis 100, Zielbereich 40 bis 60 für die Allgemeinanästhesie.',
  },
  {
    term: 'Entropie-Monitoring',
    aliases: ['State Entropy', 'Response Entropy', 'E-Entropy'],
    chapter: C,
    section: S5,
    short: 'Maß für die Unordnung des EEG; State Entropy 0,8 bis 32 Hz, Response Entropy bis 47 Hz, die Differenz zeigt frontale Muskelaktivität.',
  },
  {
    term: 'Narcotrend',
    chapter: C,
    section: S5,
    short: 'Monitor mit automatischer Stadieneinteilung A bis F und zusätzlicher Indexzahl.',
  },
  {
    term: 'Patient State Index',
    aliases: ['PSI'],
    chapter: C,
    section: S5,
    short: 'Index einer Mehrkanalableitung, die Rohkurve und Spektrogramm beider Hemisphären zeigt.',
  },
  {
    term: 'Zerebrales Sauerstoffangebot',
    aliases: ['CDO₂', 'CDO2'],
    chapter: C,
    section: S6,
    short: 'Produkt aus zerebralem Blutfluss und arteriellem Sauerstoffgehalt; seine Bilanz mit dem Verbrauch bestimmt das EEG.',
  },
  {
    term: 'Zerebraler Sauerstoffverbrauch',
    aliases: ['CMRO₂', 'CMRO2'],
    chapter: C,
    section: S6,
    short: 'Energiebedarf aus Aktionspotentialen, synaptischer Übertragung und Grundumsatz; etwa 20 % des Gesamtverbrauchs bei 2 % der Körpermasse.',
  },
  {
    term: 'Zerebraler Perfusionsdruck',
    aliases: ['zerebralen Perfusionsdruck'],
    chapter: C,
    section: S6,
    short: 'Mittlerer arterieller Druck minus dem größeren Wert von Hirndruck oder zentralem Venendruck.',
  },
  {
    term: 'Akzidentelle Awareness',
    aliases: ['Awareness', 'AAGA', 'accidental awareness'],
    chapter: C,
    section: S7,
    short: 'Bewusstsein unter Allgemeinanästhesie mit späterer Erinnerung; gemeldet in etwa 1 : 19 600 Narkosen.',
  },
  {
    term: 'Connected consciousness',
    chapter: C,
    section: S7,
    short: 'Reaktion auf die Umgebung während der Narkose ohne späteres Erinnern; nach Intubation bei etwa 4,6 % nachweisbar.',
  },
  {
    term: 'Technik des isolierten Arms',
    aliases: ['isolated forearm technique', 'IFT'],
    chapter: C,
    section: S7,
    short: 'Blutdruckmanschette vor der Relaxansgabe aufgeblasen, damit die Hand beweglich bleibt und auf Aufforderung drücken kann.',
  },
  {
    term: 'Brice-Interview',
    chapter: C,
    section: S7,
    short: 'Strukturiertes Nachfragen nach der letzten Erinnerung vor und ersten nach der Narkose; findet deutlich mehr Episoden als Spontanmeldungen.',
  },
  {
    term: 'Pupillometrie',
    aliases: ['Pupillendilatationsreflex', 'pupillometry'],
    chapter: C,
    section: 'messung-der-nozizeption',
    short: 'Misst die Erweiterung der Pupille auf einen standardisierten Reiz als Maß der verbleibenden Nozizeption.',
  },
  {
    term: 'Analgesia Nociception Index',
    aliases: ['ANI'],
    chapter: C,
    section: 'messung-der-nozizeption',
    short: 'Leitet aus der respiratorischen Herzfrequenzschwankung den Parasympathikotonus ab; unbrauchbar bei Vorhofflimmern und unter Atropin.',
  },
  {
    term: 'Surgical Pleth Index',
    aliases: ['SPI', 'Surgical Stress Index'],
    chapter: C,
    section: 'messung-der-nozizeption',
    short: 'Aus Pulswellenamplitude und Herzfrequenz; reagiert auf alles, was die periphere Durchblutung ändert.',
  },
  {
    term: 'Nociception Level Index',
    aliases: ['NOL-Index', 'NOL'],
    chapter: C,
    section: 'messung-der-nozizeption',
    short: 'Fasst Pulswelle, Hautleitwert, Temperatur und Bewegung zusammen; robuster gegen den Ausfall einzelner Größen.',
  },
]

export default entries
