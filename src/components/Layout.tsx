import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { chapters } from '../content/registry'
import { chapterProgress, useReadSections } from '../hooks'
import { IconBook, IconCards, IconHome, IconQuiz, IconSearch, IconSettings } from './Icons'
import ProgressBar from './ProgressBar'
import TermPopover from './TermPopover'

const NAV = [
  { to: '/', label: 'Start', icon: IconHome, end: true },
  { to: '/inhalt', label: 'Inhalt', icon: IconBook },
  { to: '/fragen', label: 'Fragen', icon: IconQuiz },
  { to: '/karten', label: 'Karten', icon: IconCards },
  { to: '/suche', label: 'Suche', icon: IconSearch },
]

export default function Layout() {
  const { pathname } = useLocation()
  const read = useReadSections()
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    // Stündlich nach einer neuen Fassung sehen, auch wenn die App offen bleibt.
    onRegisteredSW(_url, registration) {
      if (registration) setInterval(() => void registration.update(), 60 * 60 * 1000)
    },
  })

  // Neue Fassung sofort übernehmen; der Hinweis erscheint nur für den Moment des Neuladens.
  useEffect(() => {
    if (needRefresh) void updateServiceWorker(true)
  }, [needRefresh, updateServiceWorker])

  useEffect(() => {
    if (!pathname.startsWith('/kapitel')) window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Startseite">
          <span className="brand-mark" aria-hidden>
            ED
          </span>
          <span className="brand-text">
            <strong>EDAIC</strong>
            <span>Anästhesie &amp; Intensivmedizin</span>
          </span>
        </NavLink>
        <nav className="topnav" aria-label="Hauptbereiche">
          {NAV.slice(1).map(({ to, label }) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/einstellungen" className="iconbtn" aria-label="Einstellungen">
          <IconSettings />
        </NavLink>
      </header>

      {needRefresh && (
        <div className="update-banner" role="status">
          <span>Neue Fassung wird geladen …</span>
          <button className="btn small" onClick={() => updateServiceWorker(true)}>
            Jetzt neu laden
          </button>
        </div>
      )}

      <div className="body">
        <aside className="sidebar" aria-label="Navigation">
          <nav className="side-nav">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end}>
                <Icon />
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="side-section">
            <h2>Kapitel</h2>
            <ul>
              {chapters.map((c) => (
                <li key={c.id}>
                  <NavLink to={`/kapitel/${c.id}`}>{c.title}</NavLink>
                  <ProgressBar value={chapterProgress(read, c.id)} />
                </li>
              ))}
            </ul>
          </div>
          <NavLink to="/begriffe" className="side-link">
            Fachbegriffe
          </NavLink>
        </aside>

        <main className="main">
          <Outlet />
        </main>
      </div>

      <nav className="tabbar" aria-label="Hauptbereiche">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}>
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <TermPopover />
    </div>
  )
}
