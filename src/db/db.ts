import Dexie, { type EntityTable } from 'dexie'

/**
 * Local progress store (IndexedDB).
 *
 * Every record carries `updatedAt` (ms) so a later sync backend can merge by
 * "last write wins" per record. Ids are stable strings, never auto-increment,
 * so records from several devices never collide.
 */

export interface SectionRead {
  id: string // `${chapterId}#${sectionId}`
  chapterId: string
  sectionId: string
  read: boolean
  updatedAt: number
}

export interface ChapterVisit {
  id: string // chapterId
  lastSectionId?: string
  visitedAt: number
  updatedAt: number
}

export interface QuestionAttempt {
  id: string // random uuid
  questionUid: string
  chapterId: string
  /** Share of correct answers, 0..1 (MTF: per statement, SBA: 0 or 1). */
  score: number
  answeredAt: number
  updatedAt: number
}

export interface CardState {
  id: string // card uid
  chapterId: string
  due: number
  stability: number
  difficulty: number
  elapsed_days: number
  scheduled_days: number
  learning_steps: number
  reps: number
  lapses: number
  state: number
  last_review?: number
  updatedAt: number
}

export interface CardReview {
  id: string // random uuid
  cardUid: string
  rating: number
  reviewedAt: number
  updatedAt: number
}

export interface Setting {
  id: string
  value: unknown
  updatedAt: number
}

export const db = new Dexie('edaic') as Dexie & {
  sections: EntityTable<SectionRead, 'id'>
  visits: EntityTable<ChapterVisit, 'id'>
  attempts: EntityTable<QuestionAttempt, 'id'>
  cards: EntityTable<CardState, 'id'>
  reviews: EntityTable<CardReview, 'id'>
  settings: EntityTable<Setting, 'id'>
}

db.version(1).stores({
  sections: 'id, chapterId, updatedAt',
  visits: 'id, visitedAt, updatedAt',
  attempts: 'id, questionUid, chapterId, answeredAt, updatedAt',
  cards: 'id, chapterId, due, updatedAt',
  reviews: 'id, cardUid, reviewedAt, updatedAt',
  settings: 'id, updatedAt',
})

export const TABLES = ['sections', 'visits', 'attempts', 'cards', 'reviews', 'settings'] as const

export const uuid = () => crypto.randomUUID()
