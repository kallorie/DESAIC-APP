import type { GlossaryEntry } from '../glossary.ts'
import { entries as beatmung } from './icu-beatmung-ards.ts'

/**
 * Glossar der Kapitel aus Intensiv-, Notfall- und Schmerzmedizin.
 *
 * Jedes Kapitel pflegt seine Begriffe in `content/glossary-intensiv/<kapitel-id>.ts`
 * und wird hier angehängt. Nur dieser Bereich ändert diese Datei.
 */
export const INTENSIV_GLOSSARY: GlossaryEntry[] = [...beatmung]
