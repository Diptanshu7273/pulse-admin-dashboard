import { useEffect, useState } from 'react'
import Icon from './components/Icon.jsx'
import Overview from './pages/Overview.jsx'
import Orders from './pages/Orders.jsx'
import Customers from './pages/Customers.jsx'
import Settings from './pages/Settings.jsx'

const NAV = [
  { path: '/', label: 'Overview', icon: 'grid' },
  { path: '/orders', label: 'Orders', icon: 'cart' },
  { path: '/customers', label: 'Customers', icon: 'users' },
  { path: '/settings', label: 'Settings', icon: 'settings' },
]

// Tiny hash router: no dependency, works on static hosting such as GitHub Pages.
function useHashRoute() {
  const read = () => window.location.hash.replace(/^#/, '') || '/'
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'dark',
  )
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return [theme, setTheme]
}

export default function App() {
  const route = useHashRoute()
  const [theme, setTheme] = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  // Spotlight: cards glow where the cursor is (CSS reads --mx / --my).
  const onPointerMove = (e) => {
    const card = e.target.closest?.('.card')
    if (!card) return
    const r = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${e.clientX - r.left}px`)
    card.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const page = {
    '/': <Overview />,
    '/orders': <Orders />,
    '/customers': <Customers />,
    '/settings': <Settings theme={theme} setTheme={setTheme} />,
  }[route] ?? (
    <div className="card empty">
      <h2>404</h2>
      <p className="muted">That page doesn’t exist. <a className="link" href="#/">Go home</a></p>
    </div>
  )

  return (
    <div className="layout" onPointerMove={onPointerMove}>
      <div className="aurora" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="noise" aria-hidden="true" />
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><Icon name="logo" size={18} /></span>
          <span className="gradient-text">Pulse</span>
          <button className="icon-btn close-menu" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <Icon name="close" />
          </button>
        </div>
        <nav>
          {NAV.map((n) => (
            <a key={n.path} href={`#${n.path}`} className={`nav-link ${route === n.path ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
              <Icon name={n.icon} size={18} />
              {n.label}
            </a>
          ))}
        </nav>
        <div className="upgrade">
          <span className="upgrade-badge">✦ PRO</span>
          <b>Unlock everything</b>
          <p className="small">Unlock advanced reports and unlimited seats.</p>
          <button className="btn btn-glow btn-block">Upgrade now</button>
        </div>
      </aside>
      {menuOpen && <div className="backdrop" onClick={() => setMenuOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button className="icon-btn open-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Icon name="menu" />
          </button>
          <label className="search topbar-search">
            <Icon name="search" size={16} />
            <input placeholder="Search…" />
          </label>
          <div className="topbar-actions">
            <button
              className="icon-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle dark mode"
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <button className="icon-btn has-dot" aria-label="Notifications">
              <Icon name="bell" />
            </button>
            <div className="profile">
              <span className="avatar sm">AM</span>
              <div className="profile-text">
                <b>Alex Morgan</b>
                <span className="muted small">Admin</span>
              </div>
            </div>
          </div>
        </header>
        <main className="content" key={route}>{page}</main>
      </div>
    </div>
  )
}
