import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel physik-narkosegeraet erklärt.
 * chapter ist stets 'physik-narkosegeraet', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'physik-narkosegeraet'
const SL = 'niedrigflussnarkose-gasbilanz-und-rückatmung'
const SB = 'beatmungsgeräte-antrieb-kompression-und-modi'

export const entries: GlossaryEntry[] = [
  {
    term: 'Druckminderer',
    aliases: ['Druckregler', 'pressure regulator'],
    chapter: CHAPTER,
    section: 'gasversorgung-und-druckminderung',
    short: 'Reduziert den mit dem Verbrauch fallenden Flaschendruck auf einen konstanten Arbeitsdruck von einigen bar.',
  },
  {
    term: 'Zentrale Gasversorgung',
    aliases: ['Pipeline'],
    chapter: CHAPTER,
    section: 'gasversorgung-und-druckminderung',
    short:
      'Krankenhausweite Versorgung mit Sauerstoff, Druckluft und gegebenenfalls Lachgas bei etwa 5 bar über gasartspezifische Wandanschlüsse.',
  },
  {
    term: 'Pin-Index-System',
    aliases: ['Pin-Index'],
    chapter: CHAPTER,
    section: 'gasversorgung-und-druckminderung',
    short:
      'Gasartspezifische Anordnung von Stiften und Bohrungen am Flaschenventil, die den Anschluss einer falschen Flasche mechanisch verhindert.',
  },
  {
    term: 'Rotameter',
    aliases: ['Schwebekörper-Durchflussmesser'],
    chapter: CHAPTER,
    section: 'flussmessung-mit-dem-rotameter',
    short:
      'Flowmeter mit variabler Öffnung und konstanter Druckdifferenz: Ein Schwimmer steigt im konischen Rohr, bis der Ringspalt den Fluss passieren lässt.',
  },
  {
    term: 'Bypass-Verdampfer',
    aliases: ['Plenum vaporizer', 'variable bypass vaporizer'],
    chapter: CHAPTER,
    section: 'verdampfer',
    short:
      'Verdampfer, der das Frischgas teilt: Ein kleiner Anteil sättigt sich in der Kammer mit Dampf, der Rest strömt vorbei; das Teilungsverhältnis bestimmt die Konzentration.',
  },
  {
    term: 'Teilungsverhältnis',
    aliases: ['Splitting ratio'],
    chapter: CHAPTER,
    section: 'verdampfer',
    short: 'Verhältnis von Kammer- zu Bypassstrom im Bypass-Verdampfer; hängt von Zielkonzentration und Sättigungsdampfdruck ab.',
  },
  {
    term: 'Temperaturkompensation',
    chapter: CHAPTER,
    section: 'verdampfer',
    short:
      'Bimetall- oder Dehnstoffregelung, die bei Abkühlung durch Verdunstung den Kammeranteil vergrößert und so die abgegebene Konzentration konstant hält.',
  },
  {
    term: 'Mapleson-Klassifikation',
    aliases: ['Mapleson-System', 'Mapleson-Systeme'],
    chapter: CHAPTER,
    section: 'halboffene-atemsysteme-nach-mapleson',
    short: 'Einteilung der halboffenen Atemsysteme A bis F nach Lage von Frischgaseinlass, Überdruckventil und Reservoirbeutel.',
  },
  {
    term: 'Bain-System',
    chapter: CHAPTER,
    section: 'halboffene-atemsysteme-nach-mapleson',
    short: 'Koaxiale Variante des Mapleson-D-Systems mit Frischgaszufuhr im inneren Schlauch; effizient bei kontrollierter Beatmung.',
  },
  {
    term: 'Jackson-Rees-System',
    aliases: ['Mapleson F'],
    chapter: CHAPTER,
    section: 'halboffene-atemsysteme-nach-mapleson',
    short: 'T-Stück mit offenem Reservoirbeutel (Mapleson F) für die Kinderanästhesie, mit sehr geringem Atemwegswiderstand.',
  },
  {
    term: 'APL-Ventil',
    aliases: ['Überdruckventil', 'adjustable pressure limiting valve'],
    chapter: CHAPTER,
    section: 'halboffene-atemsysteme-nach-mapleson',
    short: 'Einstellbares Überdruckventil im Atemsystem, über das überschüssiges Gas entweicht und das den Druck im System begrenzt.',
  },
  {
    term: 'Kreissystem',
    aliases: ['Rückatemsystem'],
    chapter: CHAPTER,
    section: 'kreissystem-und-co-absorption',
    short: 'Atemsystem mit zwei Richtungsventilen und CO₂-Absorber, in dem das Exspirationsgas aufbereitet und erneut eingeatmet wird.',
  },
  {
    term: 'Atemkalk',
    aliases: ['Soda lime', 'CO₂-Absorber'],
    chapter: CHAPTER,
    section: 'kreissystem-und-co-absorption',
    short: 'Granulat aus überwiegend Calciumhydroxid mit Wasser, das CO₂ in einer exothermen Neutralisation als Calciumcarbonat bindet.',
  },
  {
    term: 'Spitzendruck',
    aliases: ['Peak pressure', 'Beatmungsspitzendruck'],
    chapter: CHAPTER,
    section: 'druck-flow-und-widerstand-am-respirator',
    short: 'Höchster Atemwegsdruck während der Inspiration; Summe aus PEEP, elastischem (Vt / C) und resistivem Anteil (R · Flow).',
  },
  {
    term: 'Plateaudruck',
    aliases: ['Plateau pressure'],
    chapter: CHAPTER,
    section: 'druck-flow-und-widerstand-am-respirator',
    short: 'Atemwegsdruck während einer endinspiratorischen Pause ohne Flow; enthält nur PEEP und den elastischen Anteil.',
  },
  {
    term: 'Zeitkonstante',
    aliases: ['Time constant'],
    chapter: CHAPTER,
    section: 'zeitkonstante-und-exspiration',
    short: 'Produkt aus Resistance und Compliance (τ = R · C); nach drei Zeitkonstanten sind 95 % des Volumens passiv ausgeatmet.',
  },
  {
    term: 'Sauerstoffmangelsignal',
    aliases: ['Oxygen failure alarm'],
    chapter: CHAPTER,
    section: 'sicherheitseinrichtungen-und-gerätecheck',
    short: 'Akustischer Alarm des Narkosegeräts bei fallendem Sauerstoffversorgungsdruck, gespeist vom Sauerstoffdruck selbst.',
  },
  {
    term: 'Lachgassperre',
    chapter: CHAPTER,
    section: 'sicherheitseinrichtungen-und-gerätecheck',
    short: 'Unterbricht den Lachgasfluss, sobald der Sauerstoffversorgungsdruck nicht mehr ausreicht.',
  },
  {
    term: 'Hypoxieschutz',
    aliases: ['Hypoxic guard', 'Link-25'],
    chapter: CHAPTER,
    section: 'sicherheitseinrichtungen-und-gerätecheck',
    short:
      'Mechanische oder pneumatische Kopplung von Lachgas- und Sauerstofffluss, die im Frischgas einen Sauerstoffanteil von mindestens 25 % sichert.',
  },
  {
    term: 'Brody-Formel',
    aliases: ['Brody-Gleichung'],
    chapter: CHAPTER,
    section: SL,
    short: 'Sauerstoffaufnahme in ml/min als 10 · kg^0,75; beim Erwachsenen rund 250 ml/min und damit die untere Grenze des Frischgasflusses.',
  },
  {
    term: 'Rückatmungsanteil',
    aliases: ['Rückatmung'],
    chapter: CHAPTER,
    section: SL,
    short: 'Anteil des eingeatmeten Volumens, der aus dem Kreissystem stammt; bei 1 l/min Frischgas und 6 l/min Minutenvolumen fünf Sechstel.',
  },
  {
    term: 'Minimal-Flow-Anästhesie',
    aliases: ['Minimal Flow', 'Metabolic Flow'],
    chapter: CHAPTER,
    section: SL,
    short: 'Frischgasfluss um 0,5 l/min; Zeitkonstante des Systems über 20 min, Sauerstoffanteil im Frischgas etwa 70 %.',
  },
  {
    term: 'Kompressionsvolumen',
    aliases: ['Kompressionsverlust'],
    chapter: CHAPTER,
    section: SB,
    short: 'Anteil des Hubvolumens, der Schläuche dehnt und im System komprimiert wird: etwa 2–4 ml je cmH₂O Beatmungsdruck.',
  },
  {
    term: 'Frischgasentkopplung',
    aliases: ['fresh gas decoupling'],
    chapter: CHAPTER,
    section: SB,
    short: 'Konstruktion, die verhindert, dass eine Änderung des Frischgasflusses das Atemzugvolumen verändert.',
  },
  {
    term: 'Aufsteigender Blasebalg',
    aliases: ['ascending bellows'],
    chapter: CHAPTER,
    section: SB,
    short: 'Bauform, die sich in der Exspiration vom Patientengas füllt und bei Leckage sichtbar zusammenfällt.',
  },
]
