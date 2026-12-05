import { createEmptyCard, fsrs, generatorParameters, type Card, type Grade } from 'ts-fsrs'
import { db, TABLES, uuid, type CardState } from './db'

// ---------- Reading ----------

export async function setSectionRead(chapterId: string, sectionId: string, read: boolean) {
  await db.sections.put({ id: `${chapterId}#${sectionId}`, chapterId, sectionId, read, updatedAt: Date.now() })
}

export async function recordVisit(chapterId: string, lastSectionId?: string) {
  const now = Date.now()
  const prev = await db.visits.get(chapterId)
  await db.visits.put({ id: chapterId, lastSectionId: lastSectionId ?? prev?.lastSectionId, visitedAt: now, updatedAt: now })
}

// ---------- Questions ----------

export async function recordAttempt(questionUid: string, chapterId: string, score: number) {
  const now = Date.now()
  await db.attempts.add({ id: uuid(), questionUid, chapterId, score, answeredAt: now, updatedAt: now })
}

/** Latest attempt per question uid. */
export async function latestAttempts() {
  const all = await db.attempts.orderBy('answeredAt').toArray()
  const map = new Map<string, (typeof all)[number]>()
  for (const a of all) map.set(a.questionUid, a)
  return map
}

// ---------- Flashcards (FSRS) ----------

export const scheduler = fsrs(generatorParameters({ enable_fuzz: true, request_retention: 0.9 }))

export function toFsrs(s: CardState | undefined, now = new Date()): Card {
  if (!s) return createEmptyCard(now)
  return {
    due: new Date(s.due),
    stability: s.stability,
    difficulty: s.difficulty,
    elapsed_days: s.elapsed_days,
    scheduled_days: s.scheduled_days,
    learning_steps: s.learning_steps,
    reps: s.reps,
    lapses: s.lapses,
    state: s.state,
    last_review: s.last_review ? new Date(s.last_review) : undefined,
  }
}

export async function reviewCard(cardUid: string, chapterId: string, grade: Grade, now = new Date()) {
  const prev = await db.cards.get(cardUid)
  const { card } = scheduler.next(toFsrs(prev, now), now, grade)
  const t = now.getTime()
  await db.transaction('rw', db.cards, db.reviews, async () => {
    await db.cards.put({
      id: cardUid,
      chapterId,
      due: card.due.getTime(),
      stability: card.stability,
      difficulty: card.difficulty,
      elapsed_days: card.elapsed_days,
      scheduled_days: card.scheduled_days,
      learning_steps: card.learning_steps,
      reps: card.reps,
      lapses: card.lapses,
      state: card.state,
      last_review: card.last_review?.getTime(),
      updatedAt: t,
    })
    await db.reviews.add({ id: uuid(), cardUid, rating: grade, reviewedAt: t, updatedAt: t })
  })
  return card
}

/** Preview of the next interval per grade, for the rating buttons. */
export function previewIntervals(state: CardState | undefined, now = new Date()) {
  const preview = scheduler.repeat(toFsrs(state, now), now)
  const out: Record<number, number> = {}
  for (const item of preview) out[item.log.rating] = item.card.due.getTime() - now.getTime()
  return out
}

// ---------- Settings ----------

export async function getSetting<T>(id: string, fallback: T): Promise<T> {
  const s = await db.settings.get(id)
  return (s?.value as T) ?? fallback
}

export async function setSetting(id: string, value: unknown) {
  await db.settings.put({ id, value, updatedAt: Date.now() })
}

// ---------- Backup ----------

export interface Backup {
  app: 'edaic-lernapp'
  version: 1
  exportedAt: string
  tables: Record<string, unknown[]>
}

export async function exportBackup(): Promise<Backup> {
  const tables: Record<string, unknown[]> = {}
  for (const t of TABLES) tables[t] = await db.table(t).toArray()
  return { app: 'edaic-lernapp', version: 1, exportedAt: new Date().toISOString(), tables }
}

/** Merge a backup into the local store: per record, the newer `updatedAt` wins. */
export async function importBackup(backup: Backup) {
  if (backup?.app !== 'edaic-lernapp') throw new Error('Keine Sicherungsdatei dieser App')
  let written = 0
  await db.transaction('rw', TABLES.map((t) => db.table(t)), async () => {
    for (const t of TABLES) {
      const rows = (backup.tables[t] ?? []) as { id: string; updatedAt: number }[]
      for (const row of rows) {
        const local = (await db.table(t).get(row.id)) as { updatedAt: number } | undefined
        if (!local || local.updatedAt < row.updatedAt) {
          await db.table(t).put(row)
          written++
        }
      }
    }
  })
  return written
}

export function formatInterval(ms: number) {
  const min = Math.round(ms / 60000)
  if (min < 60) return `${Math.max(1, min)} min`
  const h = Math.round(min / 60)
  if (h < 24) return `${h} h`
  const d = Math.round(h / 24)
  if (d < 31) return `${d} d`
  const mo = Math.round(d / 30)
  if (mo < 12) return `${mo} Mon.`
  return `${(d / 365).toFixed(1).replace('.', ',')} J.`
}
