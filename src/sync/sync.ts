import { useSyncExternalStore } from 'react'
import { db, TABLES } from '../db/db'
import { SUPABASE_KEY, SUPABASE_URL, syncAvailable } from './config'

/**
 * Optionales Konto mit Synchronisation des Lernstands über Supabase.
 *
 * Ablauf eines Abgleichs:
 * 1. Holen: alle Datensätze, die der Server seit dem letzten Abgleich (Merker `lastSeq`) neu
 *    bekommen hat. Pro Datensatz gewinnt der neuere `updatedAt`.
 * 2. Senden: alle lokalen Datensätze, die seit dem letzten Senden (Merker `pushedAt`) geändert
 *    wurden. Beim ersten Anmelden ist der Merker 0, so wandert der bisherige lokale Lernstand
 *    vollständig ins Konto.
 */

type Table = (typeof TABLES)[number]
interface Row {
  id: string
  updatedAt: number
}
interface RemoteRow {
  tbl: string
  rec_id: string
  data: Row
  updated_at: number
  seq: number
}

export interface Account {
  username: string
  code: string
  lastSeq: number
  pushedAt: number
  lastSyncAt?: number
}

export interface SyncStatus {
  account: Account | null
  state: 'idle' | 'syncing' | 'error' | 'offline'
  message?: string
}

const KEY = 'edaic-konto'
const BATCH = 1000

// ---------- Zustand ----------

function loadAccount(): Account | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Account) : null
  } catch {
    return null
  }
}

let status: SyncStatus = { account: typeof localStorage === 'undefined' ? null : loadAccount(), state: 'idle' }
const listeners = new Set<() => void>()

function setStatus(next: Partial<SyncStatus>) {
  status = { ...status, ...next }
  if (next.account !== undefined) {
    if (next.account) localStorage.setItem(KEY, JSON.stringify(next.account))
    else localStorage.removeItem(KEY)
  }
  listeners.forEach((l) => l())
}

export function getSyncStatus() {
  return status
}

export function useSyncStatus() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => status,
  )
}

// ---------- Server ----------

export class SyncError extends Error {
  /** true, wenn Zugangscode oder Benutzername nicht (mehr) gelten. */
  auth: boolean
  constructor(message: string, auth = false) {
    super(message)
    this.auth = auth
  }
}

async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', apikey: SUPABASE_KEY }
  // Alte "anon"-Schlüssel sind JWTs und gehören zusätzlich in den Authorization-Header.
  if (SUPABASE_KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE_KEY}`
  let res: Response
  try {
    res = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/rpc/${fn}`, { method: 'POST', headers, body: JSON.stringify(args) })
  } catch {
    throw new SyncError('Keine Verbindung zum Server')
  }
  if (res.ok) return (await res.json()) as T
  let body: { message?: string; code?: string } = {}
  try {
    body = await res.json()
  } catch {
    /* leer */
  }
  const auth = body.code === '28000' || body.message === 'Benutzername unbekannt'
  throw new SyncError(body.message || `Serverfehler ${res.status}`, auth)
}

export function normalizeUsername(name: string) {
  return name.trim().toLowerCase()
}

// ---------- Anmelden, Abmelden ----------

export async function login(code: string, username: string, create: boolean) {
  if (!syncAvailable()) throw new SyncError('Synchronisation ist nicht eingerichtet')
  const name = await rpc<string>('edaic_login', { p_code: code, p_username: normalizeUsername(username), p_create: create })
  setStatus({ account: { username: name, code, lastSeq: 0, pushedAt: 0 }, state: 'idle', message: undefined })
  await syncNow()
}

export function logout() {
  setStatus({ account: null, state: 'idle', message: undefined })
}

export async function deleteAccount() {
  const a = status.account
  if (!a) return
  await rpc<boolean>('edaic_delete_account', { p_code: a.code, p_username: a.username })
  logout()
}

/** Nach dem Löschen des lokalen Lernstands: beim nächsten Abgleich alles neu vom Konto holen. */
export function resetSyncMarkers() {
  if (status.account) setStatus({ account: { ...status.account, lastSeq: 0, pushedAt: Date.now() } })
}

// ---------- Abgleich ----------

/** Während des Einspielens vom Server lösen Änderungen keinen neuen Abgleich aus. */
let applyingRemote = false
let running: Promise<void> | null = null
let again = false

/** Führt Datensätze vom Server zusammen; pro Datensatz gewinnt der neuere Stand. */
export async function applyRemote(rows: RemoteRow[]) {
  let written = 0
  applyingRemote = true
  try {
    await db.transaction('rw', TABLES.map((t) => db.table(t)), async () => {
      for (const r of rows) {
        if (!(TABLES as readonly string[]).includes(r.tbl)) continue
        const table = db.table(r.tbl as Table)
        const local = (await table.get(r.rec_id)) as Row | undefined
        if (!local || local.updatedAt < r.updated_at) {
          await table.put({ ...r.data, id: r.rec_id, updatedAt: r.updated_at })
          written++
        }
      }
    })
  } finally {
    applyingRemote = false
  }
  return written
}

/** Lokale Datensätze, die seit `since` geändert wurden, im Format für edaic_push. */
export async function localChanges(since: number) {
  const out: { tbl: Table; id: string; data: Row; updatedAt: number }[] = []
  for (const t of TABLES) {
    const rows = (await db.table(t).where('updatedAt').above(since).toArray()) as Row[]
    for (const r of rows) out.push({ tbl: t, id: r.id, data: r, updatedAt: r.updatedAt })
  }
  return out
}

async function runSync() {
  let a = status.account
  if (!a) return
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    setStatus({ state: 'offline', message: undefined })
    return
  }
  setStatus({ state: 'syncing', message: undefined })
  try {
    // 1. Holen
    let lastSeq = a.lastSeq
    const pulled = new Map<string, number>()
    for (;;) {
      const rows = await rpc<RemoteRow[]>('edaic_pull', { p_code: a.code, p_username: a.username, p_since: lastSeq, p_limit: BATCH })
      if (!rows.length) break
      await applyRemote(rows)
      for (const r of rows) pulled.set(`${r.tbl}/${r.rec_id}`, r.updated_at)
      lastSeq = rows[rows.length - 1].seq
      if (rows.length < BATCH) break
    }
    // 2. Senden. Der Merker wird vor dem Lesen gesetzt, damit nichts verloren geht, was währenddessen entsteht.
    const mark = Date.now()
    // Gerade Geholtes nicht gleich wieder zurückschicken.
    const changes = (await localChanges(a.pushedAt)).filter((c) => pulled.get(`${c.tbl}/${c.id}`) !== c.updatedAt)
    for (let i = 0; i < changes.length; i += BATCH) {
      await rpc<number>('edaic_push', { p_code: a.code, p_username: a.username, p_rows: changes.slice(i, i + BATCH) })
    }
    // Das Konto könnte inzwischen abgemeldet worden sein.
    if (status.account?.username !== a.username) return
    a = { ...status.account, lastSeq: Math.max(lastSeq, status.account.lastSeq), pushedAt: Math.max(mark - 1, a.pushedAt), lastSyncAt: Date.now() }
    setStatus({ account: a, state: 'idle', message: undefined })
  } catch (e) {
    const err = e as SyncError
    setStatus({ state: 'error', message: err.auth ? `${err.message}. Bitte neu anmelden.` : err.message })
    if (err.auth) setStatus({ account: null })
  }
}

/** Startet einen Abgleich; läuft schon einer, folgt direkt danach ein weiterer. */
export function syncNow(): Promise<void> {
  if (running) {
    again = true
    return running
  }
  running = (async () => {
    try {
      do {
        again = false
        await runSync()
      } while (again)
    } finally {
      running = null
    }
  })()
  return running
}

// ---------- Automatik ----------

let timer: ReturnType<typeof setTimeout> | undefined
function scheduleSync(delay = 5000) {
  if (!status.account || applyingRemote) return
  clearTimeout(timer)
  timer = setTimeout(() => void syncNow(), delay)
}

/** Einmal beim Start aufrufen: gleicht beim Öffnen, nach Änderungen und beim Verlassen der App ab. */
export function startAutoSync() {
  if (!syncAvailable()) return
  for (const t of TABLES) {
    const table = db.table(t)
    table.hook('creating', () => scheduleSync())
    table.hook('updating', () => scheduleSync())
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      clearTimeout(timer)
      void syncNow()
    } else scheduleSync(300)
  })
  window.addEventListener('online', () => scheduleSync(300))
  // Regelmäßig nachsehen, ob ein anderes Gerät etwas Neues hat.
  setInterval(() => document.visibilityState === 'visible' && scheduleSync(0), 120_000)
  scheduleSync(500)
}
