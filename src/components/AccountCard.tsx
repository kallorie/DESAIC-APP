import { useState, type FormEvent } from 'react'
import { syncAvailable } from '../sync/config'
import { deleteAccount, login, logout, syncNow, useSyncStatus } from '../sync/sync'

/** Konto und Synchronisation in den Einstellungen. Ohne Konto bleibt alles wie bisher auf dem Gerät. */
export default function AccountCard() {
  const status = useSyncStatus()
  // Den Zugangscode der Seite (Eingabemaske vor der App) als Vorschlag übernehmen.
  const [code, setCode] = useState(() => {
    try {
      return localStorage.getItem('edaic-zugangscode') ?? ''
    } catch {
      return ''
    }
  })
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!syncAvailable()) return null
  const account = status.account

  async function submit(create: boolean, e?: FormEvent) {
    e?.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(code.trim(), name, create)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function remove() {
    if (!window.confirm('Konto und den dort gespeicherten Lernstand endgültig löschen? Der Lernstand auf diesem Gerät bleibt erhalten.')) return
    try {
      await deleteAccount()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <section className="card">
      <h2>Konto und Synchronisation</h2>
      {account ? (
        <>
          <p>
            Angemeldet als <strong>{account.username}</strong>. Der Lernstand wird mit allen Geräten abgeglichen, auf denen du mit diesem Namen
            angemeldet bist.
          </p>
          <p className="muted small" role="status">
            {status.state === 'syncing'
              ? 'Wird abgeglichen …'
              : status.state === 'offline'
                ? 'Offline. Der Abgleich folgt, sobald wieder eine Verbindung besteht.'
                : status.state === 'error'
                  ? `Abgleich fehlgeschlagen: ${status.message}`
                  : account.lastSyncAt
                    ? `Zuletzt abgeglichen ${new Date(account.lastSyncAt).toLocaleString('de-DE')}`
                    : 'Noch nicht abgeglichen.'}
          </p>
          <div className="row">
            <button className="btn" onClick={() => void syncNow()} disabled={status.state === 'syncing'}>
              Jetzt abgleichen
            </button>
            <button className="btn secondary" onClick={logout}>
              Abmelden
            </button>
          </div>
        </>
      ) : (
        <form className="account-form" onSubmit={(e) => void submit(false, e)}>
          <p className="muted">
            Optional: Mit einem Konto wird dein Lese- und Lernfortschritt zwischen deinen Geräten abgeglichen. Den Zugangscode bekommst du von
            der Person, die dich eingeladen hat. Ein Passwort gibt es nicht; dein bisheriger Lernstand auf diesem Gerät wird übernommen.
          </p>
          {status.message && <p className="account-error">{status.message}</p>}
          <label>
            Zugangscode
            <input type="password" autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} required />
          </label>
          <label>
            Benutzername
            <input
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength={3}
              maxLength={32}
              required
            />
          </label>
          <div className="row">
            <button className="btn" type="submit" disabled={busy}>
              Anmelden
            </button>
            <button
              className="btn secondary"
              type="button"
              disabled={busy}
              onClick={(e) => {
                const form = e.currentTarget.form
                if (form?.reportValidity()) void submit(true)
              }}
            >
              Neu registrieren
            </button>
          </div>
        </form>
      )}
      {error && (
        <p className="account-error" role="alert">
          {error}
        </p>
      )}
      <details className="muted small">
        <summary>Datenschutz</summary>
        <p>
          Gespeichert werden nur dein Benutzername und dein Lernstand (gelesene Abschnitte, Antworten auf Fragen, Karteikarten-Wiederholungen,
          Einstellungen der App), keine E-Mail-Adresse und kein Klarname. Die Daten liegen bei Supabase auf einem Server in der EU und dienen
          allein dem Abgleich zwischen deinen Geräten. Wer deinen Benutzernamen und den Zugangscode kennt, kann deinen Lernstand einsehen und
          ändern; wähle deshalb keinen Namen, der dich für Fremde erkennbar macht. Du kannst dein Konto samt Daten hier jederzeit löschen.
        </p>
        {account && (
          <button className="btn danger small" onClick={() => void remove()}>
            Konto und gespeicherten Lernstand löschen
          </button>
        )}
      </details>
    </section>
  )
}
