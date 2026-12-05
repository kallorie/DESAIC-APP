import type { GlossaryEntry } from '../glossary.ts'
import { entries as pkpd } from './pharm-pk-pd.ts'
import { entries as iv } from './pharm-iv-anaesthetika.ts'
import { entries as inhal } from './pharm-inhalationsanaesthetika.ts'
import { entries as opioide } from './pharm-opioide-analgetika.ts'
import { entries as relax } from './pharm-relaxanzien.ts'
import { entries as la } from './pharm-lokalanaesthetika.ts'
import { entries as hkl } from './pharm-herz-kreislauf.ts'
import { entries as vegetativ } from './pharm-vegetativ.ts'
import { entries as gerinnung } from './pharm-gerinnung.ts'
import { entries as weitere } from './pharm-weitere.ts'

/**
 * Glossar der Pharmakologie-Kapitel.
 *
 * Jedes Kapitel pflegt seine Begriffe in einer eigenen Datei, damit parallel
 * entstehende Kapitel nicht dieselbe Datei ändern. Ein Kapitel ohne Begriffe
 * exportiert eine leere Liste.
 */
export const PHARM_GLOSSARY: GlossaryEntry[] = [...pkpd, ...iv, ...inhal, ...opioide, ...relax, ...la, ...hkl, ...vegetativ, ...gerinnung, ...weitere]
