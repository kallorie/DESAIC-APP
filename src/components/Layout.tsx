import { NavLink, Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { IconBook, IconCards, IconHome, IconQuiz, IconSearch, IconSettings } from './Icons'

const NAV = [
  { to: '/', label: 'Start', icon: IconHome, end: true },
  { to: '/inhalt', label: 'Inhalt', icon: IconBook },
  { to: '/fragen', label: 'Fragen', icon: IconQuiz },
  { to: '/karten', label: 'Karten', icon: IconCards },
  { to: '/suche', label: 'Suche', icon: IconSearch },
]

export default function Layout() {
  const { pathname } = useLocation()
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  useEffect(() => {
    if (!pathname.startsWith('/kapitel')) window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <img src="./favicon.svg" alt="" width={28} height={28} />
          <span>EDAIC</span>
        </NavLink>
        <nav className="topnav" aria-label="Hauptnavigation">
          {NAV.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}>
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
          Neue Inhalte verfügbar.
          <button className="btn small" onClick={() => updateServiceWorker(true)}>
            Aktualisieren
          </button>
        </div>
      )}

      <main className="main">
        <Outlet />
      </main>

      <nav className="tabbar" aria-label="Hauptnavigation">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}>
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
