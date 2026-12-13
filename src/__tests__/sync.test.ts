import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../sync/config', () => ({ SUPABASE_URL: 'https://example.test', SUPABASE_KEY: 'sb_publishable_test', syncAvailable: () => true }))

// Ein kleiner Nachbau der Supabase-Funktionen aus supabase/schema.sql.
interface ServerRow {
  tbl: string
  rec_id: string
  data: { id: string; updatedAt: number }
  updated_at: number
  seq: number
}
const server = { code: 'geheim', users: new Set<string>(), rows: new Map<string, ServerRow>(), seq: 0, pushes: [] as number[] }

function reply(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
}

globalThis.fetch = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
  const fn = String(url).split('/').pop()
  const a = JSON.parse(String(init?.body))
  if (a.p_code !== server.code) return reply(401, { code: '28000', message: 'Zugangscode ungültig' })
  const name = String(a.p_username).trim().toLowerCase()
  if (fn === 'edaic_login') {
    if (a.p_create) {
      if (server.users.has(name)) return reply(400, { code: 'P0001', message: 'Benutzername bereits vergeben' })
      server.users.add(name)
    } else if (!server.users.has(name)) return reply(400, { code: 'P0001', message: 'Benutzername unbekannt' })
    return reply(200, name)
  }
  if (!server.users.has(name)) return reply(400, { code: 'P0001', message: 'Benutzername unbekannt' })
  if (fn === 'edaic_pull') {
    const rows = [...server.rows.values()].filter((r) => r.seq > a.p_since).sort((x, y) => x.seq - y.seq)
    return reply(200, rows.slice(0, a.p_limit))
  }
  if (fn === 'edaic_push') {
    server.pushes.push(a.p_rows.length)
    let n = 0
    for (const r of a.p_rows) {
      const key = `${r.tbl}/${r.id}`
      const old = server.rows.get(key)
      if (!old || old.updated_at < r.updatedAt) {
        server.rows.set(key, { tbl: r.tbl, rec_id: r.id, data: r.data, updated_at: r.updatedAt, seq: ++server.seq })
        n++
      }
    }
    return reply(200, n)
  }
  return reply(404, {})
}) as typeof fetch

const store = new Map<string, string>()
globalThis.localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
} as Storage

const { db } = await import('../db/db')
const { setSectionRead } = await import('../db/progress')
const sync = await import('../sync/sync')

beforeEach(async () => {
  await Promise.all(db.tables.map((t) => t.clear()))
  sync.logout()
  server.users.clear()
  server.rows.clear()
  server.pushes.length = 0
})

describe('Konto und Synchronisation', () => {
  it('lehnt einen falschen Zugangscode ab', async () => {
    await expect(sync.login('falsch', 'anna', true)).rejects.toThrow('Zugangscode ungültig')
    expect(sync.getSyncStatus().account).toBeNull()
  })

  it('unterscheidet Anmelden und Registrieren', async () => {
    await expect(sync.login('geheim', 'anna', false)).rejects.toThrow('unbekannt')
    await sync.login('geheim', ' Anna ', true)
    expect(sync.getSyncStatus().account?.username).toBe('anna')
    sync.logout()
    await expect(sync.login('geheim', 'anna', true)).rejects.toThrow('vergeben')
  })

  it('übernimmt beim ersten Anmelden den lokalen Lernstand ins Konto', async () => {
    await setSectionRead('kap', 'a', true)
    await setSectionRead('kap', 'b', true)
    await sync.login('geheim', 'anna', true)
    expect(server.rows.size).toBe(2)
    expect(server.rows.get('sections/kap#a')?.data).toMatchObject({ read: true })
  })

  it('holt den Lernstand auf ein neues Gerät und schickt ihn nicht zurück', async () => {
    server.users.add('anna')
    server.rows.set('sections/kap#a', { tbl: 'sections', rec_id: 'kap#a', data: { id: 'kap#a', chapterId: 'kap', sectionId: 'a', read: true, updatedAt: 100 } as never, updated_at: 100, seq: ++server.seq })
    await sync.login('geheim', 'anna', false)
    expect((await db.sections.get('kap#a'))?.read).toBe(true)
    expect(server.pushes).toEqual([])
  })

  it('führt pro Eintrag den neueren Stand zusammen', async () => {
    await setSectionRead('kap', 'a', false) // lokal neu
    const localTime = (await db.sections.get('kap#a'))!.updatedAt
    await sync.applyRemote([
      { tbl: 'sections', rec_id: 'kap#a', data: { id: 'kap#a', read: true, updatedAt: localTime - 1000 } as never, updated_at: localTime - 1000, seq: 1 },
      { tbl: 'sections', rec_id: 'kap#b', data: { id: 'kap#b', read: true, updatedAt: 5 } as never, updated_at: 5, seq: 2 },
      { tbl: 'fremd', rec_id: 'x', data: { id: 'x', updatedAt: 5 }, updated_at: 5, seq: 3 },
    ])
    expect((await db.sections.get('kap#a'))?.read).toBe(false)
    expect((await db.sections.get('kap#b'))?.read).toBe(true)
  })

  it('sendet später nur Änderungen und holt nach lokalem Löschen alles zurück', async () => {
    await sync.login('geheim', 'anna', true)
    await new Promise((r) => setTimeout(r, 3))
    await setSectionRead('kap', 'a', true)
    await sync.syncNow()
    expect(server.pushes.at(-1)).toBe(1)
    await db.sections.clear()
    sync.resetSyncMarkers()
    await sync.syncNow()
    expect((await db.sections.get('kap#a'))?.read).toBe(true)
  })

  it('meldet ab, wenn der Zugangscode geändert wurde', async () => {
    await sync.login('geheim', 'anna', true)
    server.code = 'neu'
    await sync.syncNow()
    expect(sync.getSyncStatus().account).toBeNull()
    expect(sync.getSyncStatus().message).toContain('neu anmelden')
    server.code = 'geheim'
  })
})
