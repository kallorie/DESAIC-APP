import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel physik-gase-fluss erklärt.
 * chapter ist stets 'physik-gase-fluss', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'physik-gase-fluss'

export const entries: GlossaryEntry[] = [
  {
    term: 'Boyle-Mariotte-Gesetz',
    aliases: ['Gesetz von Boyle-Mariotte'],
    chapter: CHAPTER,
    section: 'die-gasgesetze',
    short: 'Bei konstanter Temperatur ist das Produkt aus Druck und Volumen eines idealen Gases konstant (p · V = konstant).',
  },
  {
    term: 'Allgemeine Gasgleichung',
    aliases: ['ideale Gasgleichung', 'Zustandsgleichung idealer Gase'],
    chapter: CHAPTER,
    section: 'die-gasgesetze',
    short: 'p · V = n · R · T; verbindet Druck, Volumen, Stoffmenge und absolute Temperatur eines idealen Gases.',
  },
  {
    term: 'Avogadro-Prinzip',
    aliases: ['Satz von Avogadro'],
    chapter: CHAPTER,
    section: 'die-gasgesetze',
    short:
      'Gleiche Gasvolumina enthalten bei gleichem Druck und gleicher Temperatur gleich viele Teilchen; 1 mol ≈ 22,4 L bei Normbedingungen.',
  },
  {
    term: 'Kritische Temperatur',
    aliases: ['kritische Temperatur eines Gases'],
    chapter: CHAPTER,
    section: 'kritische-temperatur-und-dampfdruck',
    short: 'Temperatur, oberhalb derer sich ein Gas durch Druck allein nicht mehr verflüssigen lässt.',
  },
  {
    term: 'Sättigungsdampfdruck',
    chapter: CHAPTER,
    section: 'kritische-temperatur-und-dampfdruck',
    short: 'Druck des Dampfes im Gleichgewicht mit seiner Flüssigkeit; hängt nur von der Temperatur ab, nicht von der Menge.',
  },
  {
    term: 'Latente Verdampfungswärme',
    aliases: ['Verdampfungswärme'],
    chapter: CHAPTER,
    section: 'kritische-temperatur-und-dampfdruck',
    short: 'Energie, die zur Verdampfung einer Flüssigkeit nötig ist; ihr Entzug kühlt Zylinder und Verdampfer ab.',
  },
  {
    term: 'Füllungsverhältnis',
    aliases: ['Filling Ratio'],
    chapter: CHAPTER,
    section: 'gase-im-druckzylinder',
    short:
      'Eingefüllte Masse relativ zum Fassungsvermögen eines Zylinders (gemäßigt ~0,75); verhindert Druckanstieg durch Flüssigkeitsausdehnung.',
  },
  {
    term: 'Daltonsches Gesetz',
    aliases: ['Gesetz von Dalton', 'Partialdruckgesetz'],
    chapter: CHAPTER,
    section: 'partialdrücke-und-das-daltonsche-gesetz',
    short: 'Der Gesamtdruck eines Gasgemischs ist die Summe der Partialdrücke seiner Bestandteile.',
  },
  {
    term: 'Partialdruck',
    aliases: ['Partialdrücke'],
    chapter: CHAPTER,
    section: 'partialdrücke-und-das-daltonsche-gesetz',
    short: 'Druck, den ein einzelner Bestandteil eines Gasgemischs allein im Gesamtvolumen ausüben würde; treibt Diffusion und Aufnahme.',
  },
  {
    term: 'Laminare Strömung',
    aliases: ['laminarer Fluss'],
    chapter: CHAPTER,
    section: 'laminare-und-turbulente-strömung',
    short: 'Geordnete Schichtenströmung mit parabolischem Profil; der Fluss ist der Druckdifferenz proportional.',
  },
  {
    term: 'Turbulente Strömung',
    aliases: ['turbulenter Fluss', 'Turbulenz'],
    chapter: CHAPTER,
    section: 'laminare-und-turbulente-strömung',
    short: 'Ungeordnete Strömung mit flachem Profil und höherem Widerstand; der Fluss steigt nur mit der Wurzel der Druckdifferenz.',
  },
  {
    term: 'Hagen-Poiseuille-Gesetz',
    aliases: ['Gesetz von Hagen-Poiseuille'],
    chapter: CHAPTER,
    section: 'laminare-und-turbulente-strömung',
    short: 'Beschreibt den laminaren Fluss: Q = π·Δp·r⁴/(8·η·L); der Fluss ist der vierten Potenz des Radius proportional.',
  },
  {
    term: 'Reynolds-Zahl',
    aliases: ['Reynoldszahl'],
    chapter: CHAPTER,
    section: 'die-reynolds-zahl',
    short: 'Dimensionslose Zahl Re = ρ·v·d/η; unter ~2000 laminar, über ~4000 turbulent.',
  },
  {
    term: 'Heliox',
    aliases: ['Helium-Sauerstoff-Gemisch'],
    chapter: CHAPTER,
    section: 'die-reynolds-zahl',
    short: 'Gemisch aus Helium und Sauerstoff; seine geringe Dichte senkt die Reynolds-Zahl und hält die Strömung laminar.',
  },
  {
    term: 'Bernoulli-Prinzip',
    aliases: ['Satz von Bernoulli'],
    chapter: CHAPTER,
    section: 'bernoulli-prinzip-und-venturi-effekt',
    short:
      'Die Summe aus statischem und dynamischem Druck (½ρv²) bleibt entlang der Strömung konstant; steigt die Geschwindigkeit, fällt der statische Druck.',
  },
  {
    term: 'Venturi-Effekt',
    aliases: ['Venturi-Prinzip'],
    chapter: CHAPTER,
    section: 'bernoulli-prinzip-und-venturi-effekt',
    short:
      'In einer Engstelle beschleunigt das Fluid, der statische Druck fällt und saugt ein zweites Fluid an; Grundlage der Venturi-Maske.',
  },
  {
    term: 'Coandă-Effekt',
    aliases: ['Coanda-Effekt'],
    chapter: CHAPTER,
    section: 'bernoulli-prinzip-und-venturi-effekt',
    short: 'Anlagerung einer Strömung an eine benachbarte Wand; erklärt ungleiche Verteilung an Verzweigungen und fluidische Ventile.',
  },
  {
    term: 'Graham-Gesetz',
    aliases: ['Grahamsches Gesetz'],
    chapter: CHAPTER,
    section: 'diffusion-und-löslichkeit',
    short: 'Die Diffusionsrate eines Gases ist umgekehrt proportional zur Wurzel seiner Molekülmasse; leichte Gase diffundieren schneller.',
  },
  {
    term: 'Ficksches Diffusionsgesetz',
    aliases: ['Fick-Diffusion', 'erstes Ficksches Gesetz'],
    chapter: CHAPTER,
    section: 'diffusion-und-löslichkeit',
    short: 'Der Diffusionsfluss ist proportional zu Fläche und Partialdruckgradient und umgekehrt proportional zur Membrandicke.',
  },
  {
    term: 'Henry-Gesetz',
    aliases: ['Henrysches Gesetz'],
    chapter: CHAPTER,
    section: 'diffusion-und-löslichkeit',
    short: 'Die in einer Flüssigkeit gelöste Gasmenge ist proportional zum Partialdruck des Gases über der Flüssigkeit.',
  },
]
