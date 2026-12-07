import type { GlossaryEntry } from '../glossary.ts'

/**
 * Fachbegriffe, die das Kapitel pharm-weitere erklärt.
 * chapter ist stets 'pharm-weitere', section die Id der erklärenden ##-Überschrift.
 */

const CHAPTER = 'pharm-weitere'

export const entries: GlossaryEntry[] = [
  {
    term: 'Brechzentrum',
    aliases: ['Vomiting Center'],
    chapter: CHAPTER,
    section: 'der-brechreflex-und-seine-rezeptoren',
    short: 'Integrationszentrum des Brechreflexes in der Medulla oblongata; trägt NK₁-, H₁- und muskarinische Rezeptoren.',
  },
  {
    term: 'Chemorezeptortriggerzone',
    aliases: ['CTZ'],
    chapter: CHAPTER,
    section: 'der-brechreflex-und-seine-rezeptoren',
    short: 'Zone in der Area postrema außerhalb der Blut-Hirn-Schranke; erkennt zirkulierende Emetika über 5-HT₃-, D₂- und NK₁-Rezeptoren.',
  },
  {
    term: 'PONV',
    aliases: ['Postoperative Übelkeit und Erbrechen'],
    chapter: CHAPTER,
    section: 'ponv-risiko-und-der-apfel-score',
    short: 'Postoperative Übelkeit und Erbrechen; häufige Komplikation, deren Prophylaxe sich am individuellen Risiko ausrichtet.',
  },
  {
    term: 'Apfel-Score',
    aliases: ['Apfel-Risikoscore'],
    chapter: CHAPTER,
    section: 'ponv-risiko-und-der-apfel-score',
    short: 'Schätzt das PONV-Risiko aus vier gleich gewichteten Faktoren: weiblich, Nichtraucher, PONV-/Reisekrankheitsanamnese, postoperative Opioide.',
  },
  {
    term: 'Antiemetikum',
    aliases: ['Antiemetika'],
    chapter: CHAPTER,
    section: 'antiemetika-nach-rezeptor',
    short: 'Wirkstoff gegen Übelkeit und Erbrechen; wirksam ist die Kombination verschiedener Rezeptorangriffspunkte.',
  },
  {
    term: '5-HT₃-Antagonist',
    aliases: ['Setrone', 'Ondansetron'],
    chapter: CHAPTER,
    section: 'antiemetika-nach-rezeptor',
    short: 'Serotoninrezeptorblocker (z. B. Ondansetron); Standard der PONV-Prophylaxe, Gabe am Operationsende, Vorsicht QT-Verlängerung.',
  },
  {
    term: 'Dexamethason',
    aliases: ['Antiemetisches Glukokortikoid'],
    chapter: CHAPTER,
    section: 'antiemetika-nach-rezeptor',
    short: 'Langwirksames Antiemetikum, einmalig früh nach Einleitung gegeben; blutzuckersteigernd, Mechanismus zentral und unvollständig verstanden.',
  },
  {
    term: 'Droperidol',
    aliases: ['Butyrophenon-Antiemetikum'],
    chapter: CHAPTER,
    section: 'antiemetika-nach-rezeptor',
    short: 'Niedrig dosierter D₂-Antagonist zur PONV-Prophylaxe; Nebenwirkungen QT-Verlängerung und Sedierung.',
  },
  {
    term: 'Metoclopramid',
    aliases: ['MCP'],
    chapter: CHAPTER,
    section: 'antiemetika-nach-rezeptor',
    short: 'D₂-Antagonist und Prokinetikum; schwache antiemetische Wirkung, extrapyramidale Nebenwirkungen.',
  },
  {
    term: 'NK₁-Antagonist',
    aliases: ['Aprepitant'],
    chapter: CHAPTER,
    section: 'antiemetika-nach-rezeptor',
    short: 'Blocker des Substanz-P-Rezeptors im Brechzentrum (Aprepitant); lange Wirkdauer, Einsatz im Hochrisiko.',
  },
  {
    term: 'Aspirationsprophylaxe',
    aliases: ['medikamentöse Aspirationsprophylaxe'],
    chapter: CHAPTER,
    section: 'aspirationsprophylaxe',
    short: 'Maßnahmen zur Senkung von Volumen und Azidität des Mageninhalts; wichtigste Maßnahme bleiben die Nüchternheitsgrenzen.',
  },
  {
    term: 'Mendelson-Syndrom',
    aliases: ['Aspirationspneumonitis'],
    chapter: CHAPTER,
    section: 'aspirationsprophylaxe',
    short: 'Chemische Pneumonitis durch Aspiration sauren Mageninhalts; Risiko steigt mit Volumen und Azidität.',
  },
  {
    term: 'Protonenpumpeninhibitor',
    aliases: ['PPI', 'Omeprazol'],
    chapter: CHAPTER,
    section: 'aspirationsprophylaxe',
    short: 'Hemmt die Säureproduktion und senkt Azidität und Volumen des Mageninhalts; benötigt Vorlaufzeit.',
  },
  {
    term: 'H₂-Antagonist',
    aliases: ['H2-Rezeptorantagonist', 'Famotidin'],
    chapter: CHAPTER,
    section: 'aspirationsprophylaxe',
    short: 'Senkt Säureproduktion und Magenvolumen über die Blockade von Histamin-H₂-Rezeptoren der Belegzellen.',
  },
  {
    term: 'Natriumcitrat',
    aliases: ['nicht partikuläres Antazidum'],
    chapter: CHAPTER,
    section: 'aspirationsprophylaxe',
    short: 'Nicht partikuläres Antazidum, das vorhandene Magensäure sofort neutralisiert; Gabe unmittelbar vor Einleitung.',
  },
  {
    term: 'Prokinetikum',
    aliases: ['Prokinetika'],
    chapter: CHAPTER,
    section: 'aspirationsprophylaxe',
    short: 'Beschleunigt die Magenentleerung und erhöht den Tonus des unteren Ösophagussphinkters (z. B. Metoclopramid).',
  },
  {
    term: 'Perioperative Antibiotikaprophylaxe',
    aliases: ['Antibiotikaprophylaxe'],
    chapter: CHAPTER,
    section: 'perioperative-antibiotikaprophylaxe-grundsätze-und-zeitpunkt',
    short: 'Senkt die Rate postoperativer Wundinfektionen; Grundsätze: Zeitpunkt, Substanz, Nachdosierung, begrenzte Dauer.',
  },
  {
    term: 'Wundinfektion',
    aliases: ['Surgical Site Infection', 'postoperative Wundinfektion'],
    chapter: CHAPTER,
    section: 'perioperative-antibiotikaprophylaxe-grundsätze-und-zeitpunkt',
    short: 'Postoperative Infektion des Operationsgebiets; Zielgröße der perioperativen Antibiotikaprophylaxe.',
  },
  {
    term: 'Cefazolin',
    aliases: ['Cephalosporin 1. Generation'],
    chapter: CHAPTER,
    section: 'antibiotikaauswahl-und-nachdosierung',
    short: 'Standard-Prophylaxe-Antibiotikum gegen die Hautflora (Staphylokokken, Streptokokken); Nachdosierung etwa alle 4 Stunden.',
  },
  {
    term: 'Vancomycin',
    aliases: ['Glykopeptid-Antibiotikum'],
    chapter: CHAPTER,
    section: 'antibiotikaauswahl-und-nachdosierung',
    short: 'Reserveantibiotikum bei Penicillinallergie oder MRSA-Risiko; langsame Infusion, Beginn bis 120 Minuten vor Schnitt.',
  },
  {
    term: 'Antibiotika-Nachdosierung',
    aliases: ['intraoperative Nachdosierung'],
    chapter: CHAPTER,
    section: 'antibiotikaauswahl-und-nachdosierung',
    short: 'Erneute Gabe nach etwa zwei Halbwertszeiten oder bei großem Blutverlust, um den Gewebespiegel zu halten.',
  },
]
