import path from 'node:path'
import type { Element, Parent, Root, RootContent, Text } from 'hast'
import { GLOSSARY, type GlossaryEntry } from '../content/glossary.ts'
import { GLOSSARY_SONNET } from '../content/glossary-sonnet.ts'

/** Vergleichsversion eines Kapitels: eigenes Verzeichnis, damit Links in der Version bleiben. */
const SONNET_CHAPTER = 'kreislauf-herzfunktion-sonnet'

/**
 * Verlinkt Fachbegriffe im Kapiteltext automatisch auf den Abschnitt, der sie erklärt.
 *
 * Läuft als rehype-Plugin nach rehype-slug, damit die Überschriften schon ihre Ids haben.
 * Pro Abschnitt wird jeder Begriff höchstens einmal verlinkt, und nie in dem Abschnitt,
 * der ihn selbst erklärt. Überschriften, Code und vorhandene Links bleiben unberührt.
 */

const SKIP_TAGS = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'script', 'style'])

interface Match {
  entry: GlossaryEntry
  /** Schreibweise, die im Text steht. */
  surface: string
}

/** Zeichen, die als Teil eines Begriffs gelten: ein Treffer darf nicht mitten im Wort liegen. */
const WORD = /[\p{L}\p{N}₀-₉]/u

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export function buildMatcher(entries: GlossaryEntry[] = GLOSSARY) {
  const bySurface = new Map<string, GlossaryEntry>()
  for (const entry of entries) {
    for (const surface of [entry.term, ...(entry.aliases ?? [])]) {
      const key = surface.toLowerCase()
      if (!bySurface.has(key)) bySurface.set(key, entry)
    }
  }
  const surfaces = [...bySurface.keys()].sort((a, b) => b.length - a.length)
  const regex = surfaces.length ? new RegExp(surfaces.map(escape).join('|'), 'giu') : null
  return {
    /** Alle Treffer in `text`, ohne Überlappungen, längster Begriff zuerst. */
    find(text: string): { start: number; end: number; match: Match }[] {
      if (!regex) return []
      regex.lastIndex = 0
      const out: { start: number; end: number; match: Match }[] = []
      let m: RegExpExecArray | null
      while ((m = regex.exec(text))) {
        const start = m.index
        const end = start + m[0].length
        const before = text[start - 1]
        const after = text[end]
        if ((before && WORD.test(before)) || (after && WORD.test(after))) continue
        const entry = bySurface.get(m[0].toLowerCase())
        if (entry) out.push({ start, end, match: { entry, surface: m[0] } })
      }
      return out
    },
  }
}

export const hrefFor = (entry: GlossaryEntry) => `#/kapitel/${entry.chapter}?s=${entry.section}`

function linkNode(entry: GlossaryEntry, surface: string): Element {
  return {
    type: 'element',
    tagName: 'a',
    properties: {
      href: hrefFor(entry),
      className: ['term-link'],
      'data-term': entry.term,
      'data-short': entry.short,
    },
    children: [{ type: 'text', value: surface }],
  }
}

export default function rehypeGlossary() {
  const matcher = buildMatcher()
  const sonnetMatcher = buildMatcher(GLOSSARY_SONNET)

  return (tree: Root, file: { path?: string; history?: string[] }) => {
    const filePath = file.path ?? file.history?.[0] ?? ''
    const chapterId = path.basename(path.dirname(filePath))
    const matcher_ = chapterId === SONNET_CHAPTER ? sonnetMatcher : matcher
    let section = ''
    /** Schon verlinkte Begriffe im aktuellen Abschnitt. */
    let linked = new Set<string>()

    const visit = (node: Parent) => {
      const children = node.children as RootContent[]
      for (let i = 0; i < children.length; i++) {
        const child = children[i]

        const kind = (child as { type: string }).type
        if (kind === 'element' || kind === 'mdxJsxFlowElement' || kind === 'mdxJsxTextElement') {
          const el = child as Element
          if (el.type === 'element' && /^h[1-6]$/.test(el.tagName)) {
            if (el.tagName === 'h2') {
              section = String(el.properties?.id ?? '')
              linked = new Set()
            }
            continue // Überschriften selbst nie verlinken
          }
          if (el.type === 'element' && SKIP_TAGS.has(el.tagName)) continue
          const classes = el.properties?.className
          if (Array.isArray(classes) && classes.some((c) => String(c).startsWith('katex'))) continue
          if ('children' in el && Array.isArray(el.children)) visit(el as unknown as Parent)
          continue
        }

        if (child.type !== 'text') continue
        const text = (child as Text).value
        const hits = matcher_.find(text).filter(({ match }) => {
          if (linked.has(match.entry.term)) return false
          if (match.entry.chapter === chapterId && match.entry.section === section) return false
          return true
        })
        if (hits.length === 0) continue

        const replacement: RootContent[] = []
        let cursor = 0
        for (const { start, end, match } of hits) {
          if (start < cursor) continue
          if (linked.has(match.entry.term)) continue
          if (start > cursor) replacement.push({ type: 'text', value: text.slice(cursor, start) })
          replacement.push(linkNode(match.entry, match.surface))
          linked.add(match.entry.term)
          cursor = end
        }
        if (cursor < text.length) replacement.push({ type: 'text', value: text.slice(cursor) })
        children.splice(i, 1, ...replacement)
        i += replacement.length - 1
      }
    }

    visit(tree)
  }
}
