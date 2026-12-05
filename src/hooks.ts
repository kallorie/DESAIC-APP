import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { chapters } from './content/registry'
import { db } from './db/db'

/** Read sections per chapter: Map chapterId -> Set(sectionId). */
export function useReadSections() {
  return useLiveQuery(async () => {
    const rows = await db.sections.toArray()
    const map = new Map<string, Set<string>>()
    for (const r of rows) {
      if (!r.read) continue
      if (!map.has(r.chapterId)) map.set(r.chapterId, new Set())
      map.get(r.chapterId)!.add(r.sectionId)
    }
    return map
  }, [])
}

export function chapterProgress(read: Map<string, Set<string>> | undefined, chapterId: string) {
  const ch = chapters.find((c) => c.id === chapterId)
  if (!ch || ch.sections.length === 0) return 0
  const done = read?.get(chapterId)
  return ch.sections.filter((s) => done?.has(s.id)).length / ch.sections.length
}

/** Load async data once (content modules are static, so no refetch is needed). */
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [state, setState] = useState<{ data?: T; error?: Error }>({})
  useEffect(() => {
    let alive = true
    fn().then(
      (data) => alive && setState({ data }),
      (error: Error) => alive && setState({ error }),
    )
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return state
}
