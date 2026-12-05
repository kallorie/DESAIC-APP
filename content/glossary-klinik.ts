import type { GlossaryEntry } from './glossary.ts'

/**
 * Fachbegriffe der klinischen Kapitel (Paper B).
 *
 * Jedes klinische Kapitel führt seine Begriffe in einer eigenen Datei
 * `content/chapters/<kapitel-id>/glossary.ts` (Default-Export: GlossaryEntry[]).
 * Hier werden sie nur eingesammelt, damit parallel entstehende Kapitel nicht
 * dieselbe große Datei ändern.
 */
export const GLOSSARY_KLINIK: GlossaryEntry[] = []
