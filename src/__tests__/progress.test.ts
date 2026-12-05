import 'fake-indexeddb/auto'
import { Rating } from 'ts-fsrs'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../db/db'
import { exportBackup, importBackup, latestAttempts, previewIntervals, recordAttempt, reviewCard, setSectionRead } from '../db/progress'

beforeEach(async () => {
  await Promise.all(db.tables.map((t) => t.clear()))
})

describe('Lesefortschritt', () => {
  it('speichert und widerruft gelesene Abschnitte', async () => {
    await setSectionRead('kap', 'abschnitt', true)
    expect((await db.sections.get('kap#abschnitt'))?.read).toBe(true)
    await setSectionRead('kap', 'abschnitt', false)
    expect((await db.sections.get('kap#abschnitt'))?.read).toBe(false)
    expect(await db.sections.count()).toBe(1)
  })
})

describe('Fragenstatistik', () => {
  it('behält pro Frage den letzten Versuch', async () => {
    await recordAttempt('kap/q1', 'kap', 0.4)
    await new Promise((r) => setTimeout(r, 2))
    await recordAttempt('kap/q1', 'kap', 1)
    const latest = await latestAttempts()
    expect(latest.get('kap/q1')?.score).toBe(1)
    expect(await db.attempts.count()).toBe(2)
  })
})

describe('Karteikarten mit FSRS', () => {
  it('legt bei "Gut" ein späteres Fälligkeitsdatum als bei "Nochmal" fest', async () => {
    const now = new Date('2026-01-01T08:00:00Z')
    const good = await reviewCard('kap/c1', 'kap', Rating.Good, now)
    const again = await reviewCard('kap/c2', 'kap', Rating.Again, now)
    expect(good.due.getTime()).toBeGreaterThan(again.due.getTime())
    expect(await db.reviews.count()).toBe(2)
  })

  it('verlängert das Intervall bei wiederholtem Erfolg', async () => {
    let now = new Date('2026-01-01T08:00:00Z')
    const first = await reviewCard('kap/c1', 'kap', Rating.Good, now)
    now = new Date(first.due.getTime())
    const second = await reviewCard('kap/c1', 'kap', Rating.Good, now)
    expect(second.due.getTime() - now.getTime()).toBeGreaterThan(first.due.getTime() - new Date('2026-01-01T08:00:00Z').getTime())
    expect(second.reps).toBe(2)
  })

  it('liefert für jede Bewertung ein Vorschauintervall', () => {
    const preview = previewIntervals(undefined, new Date('2026-01-01T08:00:00Z'))
    for (const grade of [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy]) expect(preview[grade]).toBeGreaterThan(0)
    expect(preview[Rating.Easy]).toBeGreaterThan(preview[Rating.Again])
  })
})

describe('Sicherung', () => {
  it('führt beim Import den neueren Stand zusammen', async () => {
    await setSectionRead('kap', 'a', true)
    const backup = await exportBackup()

    // Local record is newer: the import must not overwrite it.
    await db.sections.put({ id: 'kap#a', chapterId: 'kap', sectionId: 'a', read: false, updatedAt: Date.now() + 10_000 })
    await importBackup(backup)
    expect((await db.sections.get('kap#a'))?.read).toBe(false)

    // Local record is older: the backup wins.
    await db.sections.put({ id: 'kap#a', chapterId: 'kap', sectionId: 'a', read: false, updatedAt: 1 })
    const written = await importBackup(backup)
    expect(written).toBe(1)
    expect((await db.sections.get('kap#a'))?.read).toBe(true)
  })

  it('lehnt fremde Dateien ab', async () => {
    await expect(importBackup({ app: 'etwas-anderes' } as never)).rejects.toThrow()
  })
})
