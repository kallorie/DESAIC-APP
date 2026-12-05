import fs from 'node:fs'
import path from 'node:path'
import GithubSlugger from 'github-slugger'
import type { Plugin } from 'vite'

/**
 * Build-time content index.
 *
 * Reads every `content/chapters/<id>/content.mdx` and derives
 *  - `virtual:content-index`: section list per chapter (small, loaded eagerly)
 *  - `virtual:search-docs`: plain text per section for the full-text search
 *    (larger, loaded lazily when the search is first used)
 *
 * Section ids are computed with github-slugger, the same algorithm rehype-slug
 * uses at render time, so progress keys match the rendered heading ids.
 */

const CHAPTER_DIR = path.resolve(import.meta.dirname, '../content/chapters')
const INDEX_ID = 'virtual:content-index'
const SEARCH_ID = 'virtual:search-docs'

export interface SectionInfo {
  id: string
  title: string
}

export interface SearchDoc {
  id: string
  chapterId: string
  sectionId: string
  sectionTitle: string
  text: string
}

export function splitSections(chapterId: string, source: string) {
  const slugger = new GithubSlugger()
  const body = stripMdx(source)
  const sections: SectionInfo[] = []
  const docs: SearchDoc[] = []
  const lines = body.split('\n')
  let current: { id: string; title: string; text: string[] } | null = null
  const flush = () => {
    if (!current) return
    sections.push({ id: current.id, title: current.title })
    docs.push({
      id: `${chapterId}#${current.id}`,
      chapterId,
      sectionId: current.id,
      sectionTitle: current.title,
      text: current.text.join(' ').replace(/\s+/g, ' ').trim(),
    })
  }
  for (const line of lines) {
    const h2 = /^##\s+(.+?)\s*$/.exec(line)
    if (h2) {
      flush()
      const title = h2[1].replace(/[*_`]/g, '')
      current = { id: slugger.slug(title), title, text: [] }
      continue
    }
    const h = /^#{3,6}\s+(.+)$/.exec(line)
    if (h) slugger.slug(h[1].replace(/[*_`]/g, '')) // keep slug counter in sync with rehype-slug
    if (current) current.text.push(h ? h[1] : line)
  }
  flush()
  return { sections, docs }
}

/** Remove imports/exports, JSX tags and markdown syntax so only readable text remains. */
export function stripMdx(src: string) {
  return src
    .replace(/^(import|export)\s.*$/gm, '')
    .replace(/<[A-Za-z][^>]*?\/>/gs, '')
    .replace(/<\/?[A-Za-z][^>]*>/gs, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\$\$[\s\S]*?\$\$/g, '')
    .replace(/\$([^$\n]+)\$/g, '$1')
    .replace(/\\(text|mathrm|frac|cdot|times)\b/g, ' ')
    .replace(/[{}\\]/g, '')
    .replace(/^\s*[|>-]+\s*/gm, '')
    .replace(/\|/g, ' ')
    .replace(/[*_`]/g, '')
}

function readAll() {
  const result: { chapterId: string; source: string; file: string }[] = []
  if (!fs.existsSync(CHAPTER_DIR)) return result
  for (const dir of fs.readdirSync(CHAPTER_DIR).sort()) {
    const file = path.join(CHAPTER_DIR, dir, 'content.mdx')
    if (fs.existsSync(file)) result.push({ chapterId: dir, source: fs.readFileSync(file, 'utf8'), file })
  }
  return result
}

export function contentPlugin(): Plugin {
  return {
    name: 'edaic-content',
    resolveId(id) {
      if (id === INDEX_ID || id === SEARCH_ID) return '\0' + id
    },
    load(id) {
      if (id !== '\0' + INDEX_ID && id !== '\0' + SEARCH_ID) return
      const all = readAll()
      for (const c of all) this.addWatchFile(c.file)
      const parsed = all.map((c) => ({ chapterId: c.chapterId, ...splitSections(c.chapterId, c.source) }))
      if (id === '\0' + INDEX_ID) {
        const sections = Object.fromEntries(parsed.map((p) => [p.chapterId, p.sections]))
        return `export const sections = ${JSON.stringify(sections)};`
      }
      return `export const docs = ${JSON.stringify(parsed.flatMap((p) => p.docs))};`
    },
    handleHotUpdate(ctx) {
      if (ctx.file.startsWith(CHAPTER_DIR) && ctx.file.endsWith('.mdx')) {
        for (const id of [INDEX_ID, SEARCH_ID]) {
          const mod = ctx.server.moduleGraph.getModuleById('\0' + id)
          if (mod) ctx.server.moduleGraph.invalidateModule(mod)
        }
      }
    },
  }
}
