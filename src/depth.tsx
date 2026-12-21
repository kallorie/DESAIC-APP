import { createContext, useContext, type ReactNode } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from './db/db'

/**
 * Lerntiefe: Wie ausführlich ein Kapitel angezeigt wird.
 *
 * `kurz` zeigt je Abschnitt nur die Kernaussagen, die Merksätze und die
 * Abbildung, `standard` den vollen Text, `ausfuehrlich` zusätzlich
 * Herleitungen, Zahlenbeispiele und Prüfungsfallen auf EDAIC-Niveau.
 *
 * Die Einstellung wird pro Kapitel gespeichert; ohne eigene Einstellung gilt
 * die Voreinstellung aus den Einstellungen.
 */

export const DEPTHS = ['kurz', 'standard', 'ausfuehrlich'] as const
export type Depth = (typeof DEPTHS)[number]

export const DEPTH_LABEL: Record<Depth, string> = {
  kurz: 'Kurz',
  standard: 'Standard',
  ausfuehrlich: 'Ausführlich',
}

export const DEPTH_HINT: Record<Depth, string> = {
  kurz: 'Kernaussagen, Merksätze und Abbildung',
  standard: 'vollständiger Kapiteltext',
  ausfuehrlich: 'zusätzlich Herleitungen und Prüfungsfallen, farbig abgesetzt',
}

export const rank = (d: Depth) => DEPTHS.indexOf(d)

const DEFAULT_KEY = 'depth.default'
const chapterKey = (chapterId: string) => `depth.chapter.${chapterId}`

const isDepth = (v: unknown): v is Depth => typeof v === 'string' && (DEPTHS as readonly string[]).includes(v)

export async function setDefaultDepth(depth: Depth) {
  await db.settings.put({ id: DEFAULT_KEY, value: depth, updatedAt: Date.now() })
}

/** `undefined` löscht die Kapiteleinstellung, das Kapitel folgt dann wieder der Voreinstellung. */
export async function setChapterDepth(chapterId: string, depth: Depth | undefined) {
  if (depth === undefined) await db.settings.delete(chapterKey(chapterId))
  else await db.settings.put({ id: chapterKey(chapterId), value: depth, updatedAt: Date.now() })
}

export function useDefaultDepth(): Depth {
  const row = useLiveQuery(() => db.settings.get(DEFAULT_KEY), [])
  return isDepth(row?.value) ? row.value : 'standard'
}

/** Wirksame Tiefe eines Kapitels und ob sie eigens gesetzt wurde. */
export function useChapterDepth(chapterId: string): { depth: Depth; own: boolean } {
  const fallback = useDefaultDepth()
  const row = useLiveQuery(() => db.settings.get(chapterKey(chapterId)), [chapterId])
  return isDepth(row?.value) ? { depth: row.value, own: true } : { depth: fallback, own: false }
}

export const DepthContext = createContext<Depth>('standard')

export const useDepth = () => useContext(DepthContext)

/** Zeigt die Kinder nur ab der angegebenen Stufe. */
export function AtLeast({ depth, children }: { depth: Depth; children: ReactNode }) {
  return rank(useDepth()) >= rank(depth) ? <>{children}</> : null
}

/** Zeigt die Kinder nur genau auf der angegebenen Stufe. */
export function Only({ depth, children }: { depth: Depth; children: ReactNode }) {
  return useDepth() === depth ? <>{children}</> : null
}
