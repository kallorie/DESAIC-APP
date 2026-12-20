import type { GlossaryEntry } from '../../glossary.ts'

const CHAPTER = 'befundinterpretation'

const entries: GlossaryEntry[] = [
  {
    term: 'Fluss-Volumen-Kurve',
    aliases: ['flow-volume loop', 'Fluss-Volumen-Schleife'],
    chapter: CHAPTER,
    section: 'spirometrie-und-fluss-volumen-kurve',
    short: 'Darstellung des Atemflusses gegen das Volumen bei forcierter Atmung; ihre Form zeigt Obstruktion, Restriktion und Stenosen der großen Atemwege.',
  },
  {
    term: 'Untere Normgrenze',
    aliases: ['lower limit of normal', 'LLN'],
    chapter: CHAPTER,
    section: 'spirometrie-und-fluss-volumen-kurve',
    short: 'Fünfte Perzentile eines Lungenfunktionswerts in der Referenzpopulation (z-Score −1,645), alters- und geschlechtsbezogen.',
  },
  {
    term: 'Diffusionskapazität',
    aliases: ['DLCO', 'TLCO', 'diffusing capacity'],
    chapter: CHAPTER,
    section: 'bodyplethysmographie-diffusionskapazität-und-belastungstests',
    short: 'Aufnahme von Kohlenmonoxid pro Zeit und Druckdifferenz; Maß für Fläche und Dicke der alveolokapillären Membran und das kapilläre Blutvolumen.',
  },
  {
    term: 'Vorhergesagte postoperative FEV₁',
    aliases: ['ppoFEV₁'],
    chapter: CHAPTER,
    section: 'bodyplethysmographie-diffusionskapazität-und-belastungstests',
    short: 'Ausgangs-FEV₁ multipliziert mit dem Anteil der nach Lungenresektion verbleibenden funktionellen Segmente.',
  },
  {
    term: 'Silhouettenzeichen',
    aliases: ['silhouette sign'],
    chapter: CHAPTER,
    section: 'thoraxröntgenbild',
    short: 'Verlust der Grenze zwischen zwei Strukturen gleicher Dichte im Kontakt; lokalisiert Verschattungen im Röntgenbild.',
  },
  {
    term: 'Deep-Sulcus-Zeichen',
    aliases: ['deep sulcus sign'],
    chapter: CHAPTER,
    section: 'thoraxröntgenbild',
    short: 'Vertiefter, transparenter lateraler kostophrenischer Winkel als Zeichen eines Pneumothorax in Rückenlage.',
  },
  {
    term: 'Kerley-B-Linien',
    aliases: ['Kerley B lines'],
    chapter: CHAPTER,
    section: 'thoraxröntgenbild',
    short: 'Kurze horizontale Linien in der Lungenperipherie durch verdickte interlobuläre Septen beim interstitiellen Ödem.',
  },
  {
    term: 'Lagetyp',
    aliases: ['elektrische Herzachse', 'electrical axis'],
    chapter: CHAPTER,
    section: 'elektrokardiogramm',
    short: 'Hauptrichtung der Kammererregung in der Frontalebene, bestimmt aus den Extremitätenableitungen.',
  },
  {
    term: 'Fridericia-Formel',
    aliases: ['Fridericia', 'Bazett-Formel', 'Bazett'],
    chapter: CHAPTER,
    section: 'elektrokardiogramm',
    short: 'Frequenzkorrekturen der QT-Zeit: Bazett teilt durch die Quadratwurzel, Fridericia durch die Kubikwurzel des RR-Intervalls.',
  },
  {
    term: 'TAPSE',
    aliases: ['tricuspid annular plane systolic excursion'],
    chapter: CHAPTER,
    section: 'echokardiographie-und-herzkatheterbefund',
    short: 'Systolische Längsbewegung des Trikuspidalrings im M-Mode; unter 17 mm eingeschränkte rechtsventrikuläre Funktion.',
  },
  {
    term: 'E/e′',
    aliases: ['E/e-Quotient', 'E/e′ ratio'],
    chapter: CHAPTER,
    section: 'echokardiographie-und-herzkatheterbefund',
    short: 'Verhältnis von frühdiastolischem Mitraleinstrom zur Gewebegeschwindigkeit des Mitralrings; über 14 erhöhter Füllungsdruck.',
  },
  {
    term: 'Lupusantikoagulans',
    aliases: ['lupus anticoagulant'],
    chapter: CHAPTER,
    section: 'laborbefunde',
    short: 'Antiphospholipid-Antikörper, die die aPTT in vitro verlängern und in vivo Thrombosen begünstigen.',
  },
  {
    term: 'Gemischte Säure-Basen-Störung',
    aliases: ['mixed acid-base disorder'],
    chapter: CHAPTER,
    section: 'blutgasanalyse-strukturiert-befunden',
    short: 'Zwei gleichzeitige Störungen; erkennbar an einer Kompensation, die zu klein oder zu groß ausfällt.',
  },
  {
    term: 'Albuminkorrigierte Anionenlücke',
    aliases: ['albumin-corrected anion gap'],
    chapter: CHAPTER,
    section: 'blutgasanalyse-strukturiert-befunden',
    short: 'Anionenlücke plus 2,5 mmol/l je 10 g/l fehlendem Albumin; ohne Korrektur werden Lücken übersehen.',
  },
  {
    term: 'Plasmatauschversuch',
    aliases: ['mixing study', 'Mischversuch'],
    chapter: CHAPTER,
    section: 'gerinnungsbefunde-zusammen-lesen',
    short: 'Mischung von Patienten- und Normalplasma: Normalisierung spricht für Faktorenmangel, Persistenz für einen Hemmkörper.',
  },
  {
    term: 'Kalibrierte Anti-Xa-Aktivität',
    aliases: ['calibrated anti-Xa activity'],
    chapter: CHAPTER,
    section: 'gerinnungsbefunde-zusammen-lesen',
    short: 'Messgröße für Faktor-Xa-Hemmer und niedermolekulares Heparin, wenn Globaltests nicht aussagen.',
  },
]

export default entries
