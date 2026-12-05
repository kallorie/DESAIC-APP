import { sections } from 'virtual:content-index'
import type { ComponentType } from 'react'
import { SYLLABUS } from '../../content/syllabus'
import type { Chapter, ChapterMeta, Flashcard, Question, SyllabusNode } from './types'

const metaModules = import.meta.glob<{ default: ChapterMeta }>('../../content/chapters/*/meta.ts', { eager: true })
const contentModules = import.meta.glob<{ default: ComponentType }>('../../content/chapters/*/content.mdx')
const questionModules = import.meta.glob<{ default: Question[] }>('../../content/chapters/*/questions.ts')
const cardModules = import.meta.glob<{ default: Flashcard[] }>('../../content/chapters/*/cards.ts')

const folderOf = (p: string) => p.split('/').at(-2)!

export const chapters: Chapter[] = Object.entries(metaModules)
  .map(([p, m]) => {
    if (m.default.id !== folderOf(p)) throw new Error(`Kapitel-ID ${m.default.id} passt nicht zum Ordner ${p}`)
    return { ...m.default, sections: sections[m.default.id] ?? [] }
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'de'))

export const chapterById = new Map(chapters.map((c) => [c.id, c]))

export function loadChapterContent(id: string) {
  const entry = Object.entries(contentModules).find(([p]) => folderOf(p) === id)
  return entry ? entry[1]().then((m) => m.default) : Promise.reject(new Error('Kapitel nicht gefunden'))
}

/** chapterId: owning chapter. uid: globally unique key `chapterId/id`, used for progress. */
export type WithChapter<T> = T & { chapterId: string; uid: string }

async function loadAll<T extends { id: string }>(
  modules: Record<string, () => Promise<{ default: T[] }>>,
  only?: string[],
): Promise<WithChapter<T>[]> {
  const entries = Object.entries(modules).filter(([p]) => !only || only.includes(folderOf(p)))
  const loaded = await Promise.all(
    entries.map(async ([p, load]) => (await load()).default.map((x) => ({ ...x, chapterId: folderOf(p), uid: `${folderOf(p)}/${x.id}` }))),
  )
  return loaded.flat()
}

export const loadQuestions = (only?: string[]) => loadAll<Question>(questionModules, only)
export const loadCards = (only?: string[]) => loadAll<Flashcard>(cardModules, only)

export { SYLLABUS }

export function chaptersForSyllabus(nodeId: string) {
  return chapters.filter((c) => c.syllabus.some((s) => s === nodeId || s.startsWith(nodeId + '.')))
}

export function flattenSyllabus(nodes: SyllabusNode[] = SYLLABUS): SyllabusNode[] {
  return nodes.flatMap((n) => [n, ...flattenSyllabus(n.children ?? [])])
}
