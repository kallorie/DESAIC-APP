import { GLOSSARY_KLINIK } from './glossary-klinik.ts'
import { PHARM_GLOSSARY } from './glossary-pharm/index.ts'
import { PHYSIO_GLOSSARY } from './glossary-physio/index.ts'
import { PHYSIK_GLOSSARY } from './glossary-physik/index.ts'

/**
 * Glossar: Fachbegriffe und der Abschnitt, der sie erklärt.
 *
 * Jeder Begriff wird beim Build im Kapiteltext automatisch verlinkt (siehe
 * plugins/glossary.ts), und zwar einmal pro Abschnitt und nie in dem Abschnitt,
 * der ihn selbst erklärt. `chapter` ist eine Kapitel-Id (Ordnername unter
 * content/chapters), `section` die Id der erklärenden `##`-Überschrift.
 *
 * Begriffe ohne Ziel gehören nicht hierher: Was noch kein Kapitel hat, wird
 * einfach noch nicht verlinkt.
 */
export interface GlossaryEntry {
  /** Hauptschreibweise, erscheint im Tooltip. */
  term: string
  /** Weitere Schreibweisen, Abkürzungen, englische Entsprechungen, Beugungsformen. */
  aliases?: string[]
  chapter: string
  section: string
  /** Kurzerklärung für den Tooltip, ein Satz. */
  short: string
}

export const GLOSSARY: GlossaryEntry[] = [
  ...PHYSIO_GLOSSARY,
  ...GLOSSARY_KLINIK,
  ...PHARM_GLOSSARY,
  ...PHYSIK_GLOSSARY,
]
