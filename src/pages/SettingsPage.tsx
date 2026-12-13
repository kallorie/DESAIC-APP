import { useEffect, useState } from 'react'
import { db } from '../db/db'
import { exportBackup, importBackup, type Backup } from '../db/progress'
import { readTheme, storeTheme, type Theme } from '../theme'
import DepthControl from '../components/DepthControl'
import { setDefaultDepth, useDefaultDepth } from '../depth'
import { chapters } from '../content/registry'
import AccountCard from '../components/AccountCard'
import { getSyncStatus, resetSyncMarkers } from '../sync/sync'

export default function SettingsPage() {
  const defaultDepth = useDefaultDepth()
  const [msg, setMsg] = useState('')
  const [theme, setTheme] = useState<Theme>(() => readTheme())
  const [persisted, setPersisted] = useState<boolean | null>(null)

  useEffect(() => {
    navigator.storage?.persisted?.().then(setPersisted)
  }, [])

  async function doExport() {
    const data = await exportBackup()
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `edaic-lernstand-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    setMsg('Lernstand exportiert.')
  }

  async function doImport(file: File) {
    try {
      const n = await importBackup(JSON.parse(await file.text()) as Backup)
      setMsg(`${n} Einträge übernommen (neuere Stände gewinnen).`)
    } catch (e) {
      setMsg(`Import fehlgeschlagen: ${(e as Error).message}`)
    }
  }

  async function reset() {
    const account = getSyncStatus().account
    const question = account
      ? 'Wirklich den gesamten Lernstand auf diesem Gerät löschen? Der Lernstand in deinem Konto bleibt erhalten und wird beim nächsten Abgleich wieder geholt.'
      : 'Wirklich den gesamten Lernstand auf diesem Gerät löschen?'
    if (!window.confirm(question)) return
    await Promise.all(db.tables.map((t) => t.clear()))
    resetSyncMarkers()
    setMsg('Lernstand gelöscht.')
  }

  return (
    <div className="page">
      <h1>Einstellungen</h1>

      <section className="card">
        <h2>Lerntiefe</h2>
        <p className="muted">
          Voreinstellung für alle Kapitel. In jedem Kapitel lässt sich die Stufe abweichend einstellen; diese Wahl bleibt dort
          gespeichert.
        </p>
        <DepthControl value={defaultDepth} onChange={(d) => void setDefaultDepth(d)} label="Voreinstellung" />
      </section>

      <section className="card">
        <h2>Darstellung</h2>
        <p className="muted">
          Standardmäßig folgt die App dem Erscheinungsbild des Geräts. Hier lässt sich hell oder dunkel fest einstellen, unabhängig vom
          Gerät.
        </p>
        <fieldset className="segmented">
          <legend className="sr-only">Farbschema</legend>
          {(
            [
              ['system', 'Wie das Gerät'],
              ['light', 'Hell'],
              ['dark', 'Dunkel'],
            ] as [Theme, string][]
          ).map(([value, label]) => (
            <label key={value} className={theme === value ? 'on' : ''}>
              <input
                type="radio"
                name="theme"
                checked={theme === value}
                onChange={() => {
                  setTheme(value)
                  storeTheme(value)
                }}
              />
              {label}
            </label>
          ))}
        </fieldset>
      </section>

      <AccountCard />

      <section className="card">
        <h2>Lernstand sichern</h2>
        <p className="muted">
          Ohne Konto liegt der Lernstand nur auf diesem Gerät. Du kannst ihn als Datei exportieren und auf einem anderen Gerät importieren. Beim Import werden die Stände zusammengeführt, pro Eintrag gewinnt der neuere.
        </p>
        <div className="row">
          <button className="btn" onClick={doExport}>Exportieren</button>
          <label className="btn secondary">
            Importieren
            <input type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])} />
          </label>
        </div>
        {msg && <p role="status">{msg}</p>}
        <p className="muted small">
          Dauerhafter Speicher: {persisted === null ? 'unbekannt' : persisted ? 'aktiv' : 'nicht bestätigt (Tipp: App zum Home-Bildschirm hinzufügen)'}
        </p>
      </section>

      <section className="card">
        <h2>Installation</h2>
        <p className="muted">
          iPhone und iPad: in Safari auf „Teilen“ und dann „Zum Home-Bildschirm“. Mac: in Safari „Ablage“ → „Zum Dock hinzufügen“, in Chrome über das
          Installieren-Symbol in der Adressleiste. Danach funktioniert die App auch offline.
        </p>
      </section>

      <section className="card">
        <h2>Fassung</h2>
        <p className="muted small">
          Stand {new Date(__BUILD_TIME__).toLocaleString('de-DE')} · Commit {__BUILD_COMMIT__} · {chapters.length} Kapitel
        </p>
        <p className="muted small">
          Stimmt die Angabe nicht mit der neuesten Fassung überein, lädt die App noch aus dem Zwischenspeicher: einmal mit
          Umschalt-Neuladen aktualisieren oder die App schließen und neu öffnen.
        </p>
      </section>

      <section className="card danger-zone">
        <h2>Zurücksetzen</h2>
        <button className="btn danger" onClick={reset}>Lernstand auf diesem Gerät löschen</button>
      </section>
    </div>
  )
}
