import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

const hubNav: { to: string; label: string; end?: boolean }[] = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/compte', label: 'Compte' },
  { to: '/reglages', label: 'Réglages' },
]

const MODULES: Record<string, string> = {
  '/planner': 'Planner',
  '/defi': 'Défi',
}

function moduleMeta(pathname: string): { path: string; title: string } | null {
  const hit = Object.entries(MODULES).find(
    ([path]) => pathname === path || pathname.startsWith(`${path}/`),
  )
  return hit ? { path: hit[0], title: hit[1] } : null
}

/** Chrome minimal — module plein écran, retour hub sans barre shell imbriquée. */
function ModuleChrome({ title }: { title: string }) {
  const navigate = useNavigate()
  const location = useLocation()

  const goHub = () => {
    const state = location.state as { fromHub?: boolean } | null
    if (state?.fromHub && window.history.length > 1) {
      navigate(-1)
      return
    }
    navigate('/', { replace: true })
  }

  return (
    <header className="module-chrome" role="banner">
      <button type="button" className="module-back" onClick={goHub}>
        <span className="module-back-icon" aria-hidden="true">
          ←
        </span>
        <span>Accueil</span>
      </button>
      <p className="module-chrome-title">{title}</p>
    </header>
  )
}

export function AppShell() {
  const location = useLocation()
  const module = moduleMeta(location.pathname)
  const isModule = Boolean(module)

  return (
    <div className={isModule ? 'shell shell--module' : 'shell shell--hub'}>
      {isModule && module ? (
        <ModuleChrome title={module.title} />
      ) : (
        <header className="shell-header">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-name">Productivité</span>
          </div>
          <NavLink to="/compte" className="shell-account is-guest">
            Compte
          </NavLink>
        </header>
      )}

      <main className={isModule ? 'shell-main shell-main--module' : 'shell-main'}>
        <Outlet />
      </main>

      {!isModule && (
        <nav className="shell-nav" aria-label="Navigation principale">
          {hubNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'nav-link is-active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  )
}
