import type { GlossaryEntry } from '../glossary.ts'
import { entries as elektrizitaet } from './physik-elektrizitaet.ts'
import { entries as gaseFluss } from './physik-gase-fluss.ts'
import { entries as monitoring } from './physik-monitoring.ts'
import { entries as narkosegeraet } from './physik-narkosegeraet.ts'
import { entries as statistik } from './physik-statistik.ts'

/**
 * Fachbegriffe der Kapitel zu Physik, Messtechnik und Statistik (Paper A).
 * Jedes Kapitel führt seine Begriffe in einer eigenen Datei, hier nur gesammelt.
 */
export const PHYSIK_GLOSSARY: GlossaryEntry[] = [...gaseFluss, ...narkosegeraet, ...monitoring, ...elektrizitaet, ...statistik]
