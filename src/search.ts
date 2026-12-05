import MiniSearch from 'minisearch'
import { chapterById, loadCards, loadQuestions } from './content/registry'

export interface SearchHit {
  id: string
  kind: 'section' | 'question' | 'card'
  chapterId: string
  title: string
  text: string
  sectionId?: string
  score: number
}

interface Doc {
  id: string
  kind: SearchHit['kind']
  chapterId: string
  title: string
  text: string
  sectionId?: string
}

/** Lower-case and fold umlauts/ß so "Lungenoedem", "lungenödem" and "Lungenödem" all match. */
export function normalize(term: string) {
  return term
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

let indexPromise: Promise<MiniSearch<Doc>> | null = null

export function buildIndex(docs: Doc[]) {
  const ms = new MiniSearch<Doc>({
    fields: ['title', 'text'],
    storeFields: ['kind', 'chapterId', 'title', 'text', 'sectionId'],
    tokenize: (s) => s.split(/[\s\-–—/.,;:!?()[\]"'„“”+=<>≈≥≤→]+/u).filter(Boolean),
    processTerm: (t) => (t.length < 2 ? null : normalize(t)),
    searchOptions: { prefix: true, fuzzy: 0.15, boost: { title: 3 }, combineWith: 'AND' },
  })
  ms.addAll(docs)
  return ms
}

function getIndex() {
  indexPromise ??= (async () => {
    const [{ docs: sectionDocs }, questions, cards] = await Promise.all([
      import('virtual:search-docs'),
      loadQuestions(),
      loadCards(),
    ])
    const docs: Doc[] = [
      ...sectionDocs.map((d) => ({
        id: 's:' + d.id,
        kind: 'section' as const,
        chapterId: d.chapterId,
        title: d.sectionTitle,
        text: d.text,
        sectionId: d.sectionId,
      })),
      ...questions.map((q) => ({
        id: 'q:' + q.uid,
        kind: 'question' as const,
        chapterId: q.chapterId,
        title: q.stem,
        text: q.type === 'mtf' ? q.items.map((i) => `${i.text} ${i.explanation}`).join(' ') : `${q.options.join(' ')} ${q.explanation}`,
      })),
      ...cards.map((c) => ({
        id: 'c:' + c.uid,
        kind: 'card' as const,
        chapterId: c.chapterId,
        title: c.front,
        text: c.back,
      })),
    ]
    // Chapter titles are searchable through their first section too.
    for (const d of docs) if (d.kind === 'section') d.text = `${chapterById.get(d.chapterId)?.title ?? ''} ${d.text}`
    return buildIndex(docs)
  })()
  return indexPromise
}

export async function search(query: string, limit = 50): Promise<SearchHit[]> {
  if (query.trim().length < 2) return []
  const index = await getIndex()
  return index.search(query).slice(0, limit).map((r) => ({
    id: r.id,
    kind: r.kind,
    chapterId: r.chapterId,
    title: r.title,
    text: r.text,
    sectionId: r.sectionId,
    score: r.score,
  }))
}

/** Short excerpt around the first query term. */
export function excerpt(text: string, query: string, len = 180) {
  const terms = query.trim().split(/\s+/).map(normalize).filter((t) => t.length > 1)
  const folded = normalize(text)
  let pos = -1
  for (const t of terms) {
    pos = folded.indexOf(t)
    if (pos >= 0) break
  }
  // normalize() can change length (ä→ae); positions are approximate, which is fine for an excerpt.
  const start = Math.max(0, pos - 60)
  const s = text.slice(start, start + len)
  return (start > 0 ? '… ' : '') + s + (start + len < text.length ? ' …' : '')
}
