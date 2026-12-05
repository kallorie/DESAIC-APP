import type { GlossaryEntry } from './glossary.ts'

/**
 * Glossar der Vergleichsversion „Herzfunktion (Sonnet-Version)“.
 *
 * Die Begriffe der Hauptversion verweisen auf deren Abschnitte. Damit die
 * Vergleichsversion in sich geschlossen bleibt, hat sie ein eigenes Verzeichnis,
 * dessen Links nur auf die eigenen Abschnitte zeigen.
 */
const C = 'kreislauf-herzfunktion-sonnet'

export const GLOSSARY_SONNET: GlossaryEntry[] = [
  { term: 'Herzzyklus', aliases: ['cardiac cycle'], chapter: C, section: 'herzzyklus', short: 'Abfolge aus isovolumetrischer Kontraktion, Austreibung, isovolumetrischer Relaxation und Füllung.' },
  { term: 'Herzzeitvolumen', aliases: ['HZV', 'cardiac output', 'Herzminutenvolumen'], chapter: C, section: 'herzzeitvolumen-und-seine-determinanten', short: 'Pro Minute geförderte Blutmenge: Schlagvolumen mal Herzfrequenz, etwa 5 l/min.' },
  { term: 'Herzindex', aliases: ['cardiac index'], chapter: C, section: 'herzzeitvolumen-und-seine-determinanten', short: 'HZV bezogen auf die Körperoberfläche, normal 2,5 bis 4,2 l/min/m².' },
  { term: 'Auswurffraktion', aliases: ['Ejektionsfraktion', 'ejection fraction'], chapter: C, section: 'herzzeitvolumen-und-seine-determinanten', short: 'Anteil des enddiastolischen Volumens, der ausgeworfen wird; normal 0,67 ± 0,08.' },
  { term: 'Vorlast', aliases: ['preload'], chapter: C, section: 'vorlast-und-ventrikelcompliance', short: 'Enddiastolische Faservorspannung, klinisch vertreten durch das enddiastolische Volumen.' },
  { term: 'Frank-Starling-Mechanismus', aliases: ['Frank-Starling', 'Starling-Mechanismus'], chapter: C, section: 'vorlast-und-ventrikelcompliance', short: 'Das Schlagvolumen steigt mit der enddiastolischen Füllung bis zu einem Plateau.' },
  { term: 'Compliance', aliases: ['Ventrikelcompliance'], chapter: C, section: 'vorlast-und-ventrikelcompliance', short: 'Dehnbarkeit: Volumenänderung je Druckänderung; im steifen Ventrikel vermindert.' },
  { term: 'LVEDP', aliases: ['linksventrikulärer enddiastolischer Druck'], chapter: C, section: 'vorlast-und-ventrikelcompliance', short: 'Enddiastolischer Druck des linken Ventrikels; bildet die Vorlast nur bei konstanter Compliance ab.' },
  { term: 'Nachlast', aliases: ['afterload'], chapter: C, section: 'nachlast', short: 'Wandspannung bzw. Widerstand, gegen den der Ventrikel in der Austreibung arbeitet.' },
  { term: 'Gesetz von Laplace', aliases: ['Laplace', 'Laplace-Gesetz'], chapter: C, section: 'nachlast', short: 'Wandspannung = Druck · Radius / (2 · Wanddicke).' },
  { term: 'Systemischer Gefäßwiderstand', aliases: ['SVR', 'SVRI'], chapter: C, section: 'nachlast', short: 'SVR = (MAP − ZVD) / HZV · 80, normal 900–1500 dyn·s·cm⁻⁵.' },
  { term: 'Pulmonaler Gefäßwiderstand', aliases: ['PVR'], chapter: C, section: 'nachlast', short: 'PVR = (mittlerer PAP − LAP) / HZV · 80, normal 50–150 dyn·s·cm⁻⁵.' },
  { term: 'Kontraktilität', aliases: ['Inotropie', 'contractility'], chapter: C, section: 'kontraktilität-und-druck-volumen-schleife', short: 'Last- und füllungsunabhängige Fähigkeit des Myokards, Kraft zu entwickeln.' },
  { term: 'Druck-Volumen-Schleife', aliases: ['PV-Schleife', 'pressure–volume loop'], chapter: C, section: 'kontraktilität-und-druck-volumen-schleife', short: 'Auftragung von Ventrikeldruck gegen Ventrikelvolumen über einen Herzzyklus.' },
  { term: 'ESPVR', aliases: ['endsystolische Druck-Volumen-Beziehung', 'Emax', 'Ees'], chapter: C, section: 'kontraktilität-und-druck-volumen-schleife', short: 'Gerade durch die endsystolischen Punkte; ihre Steigung ist ein lastunabhängiges Maß der Kontraktilität.' },
  { term: 'Koronarperfusionsdruck', aliases: ['koronarer Perfusionsdruck', 'Perfusionsdruck'], chapter: C, section: 'koronarperfusion', short: 'Links: diastolischer Aortendruck minus LVEDP.' },
  { term: 'Koronarreserve', aliases: ['coronary reserve'], chapter: C, section: 'koronarperfusion', short: 'Differenz zwischen maximal verfügbarer und benötigter O₂-Menge; beim Gesunden das 5- bis 6-Fache.' },
  { term: 'Myokardiale Sauerstoffbilanz', aliases: ['O₂-Bilanz des Myokards'], chapter: C, section: 'myokardiale-sauerstoffbilanz', short: 'Verhältnis von koronarem O₂-Angebot zu myokardialem O₂-Bedarf.' },
]
