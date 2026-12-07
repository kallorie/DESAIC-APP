import type { GlossaryEntry } from '../glossary.ts'
import { entries as atmung } from './atmung-sauerstofftransport.ts'
import { entries as blut } from './blut-gerinnung.ts'
import { entries as leber } from './leber-gastrointestinal.ts'
import { entries as endo } from './endokrinium-stoffwechsel.ts'
import { entries as thermo } from './thermoregulation.ts'
import { entries as lebensphasen } from './physio-lebensphasen.ts'
import { entries as kreislauf } from './kreislauf-herzfunktion.ts'
import { entries as neuro } from './neuro-erregung-endplatte.ts'
import { entries as niere } from './niere-wasser-elektrolyte.ts'
import { entries as saeureBasen } from './saeure-basen-haushalt.ts'

/**
 * Glossar der Physiologie- und Physikkapitel.
 *
 * Jedes Kapitel pflegt seine Begriffe in einer eigenen Datei
 * `content/glossary-physio/<kapitel-id>.ts` und hängt sie hier an. Ein Kapitel
 * ohne Begriffe exportiert eine leere Liste. Siehe CONTRIBUTING-Kapitel.md.
 */
export const PHYSIO_GLOSSARY: GlossaryEntry[] = [...atmung, ...blut, ...kreislauf, ...neuro, ...niere, ...saeureBasen, ...leber, ...endo, ...thermo, ...lebensphasen]
