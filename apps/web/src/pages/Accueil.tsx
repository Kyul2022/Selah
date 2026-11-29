import { Link } from 'react-router-dom'
import { InstallApp } from '../components/InstallApp'

type HubTile = {
  to?: string
  title: string
  blurb: string
  tone: 'planner' | 'defi' | 'soon'
  disabled?: boolean
}

const tiles: HubTile[] = [
  {
    to: '/planner',
    title: 'Planner',
    blurb: 'Parcours ∞, mois, semaine, jour et vision board.',
    tone: 'planner',
  },
  {
    to: '/defi',
    title: 'Défi',
    blurb: 'Suivi Selah, séries et jalons au quotidien.',
    tone: 'defi',
  },
  {
    title: 'Journal',
    blurb: 'Bientôt — notes et réflexion du jour.',
    tone: 'soon',
    disabled: true,
  },
  {
    title: 'Focus',
    blurb: 'Bientôt — sessions de concentration.',
    tone: 'soon',
    disabled: true,
  },
]

export function Accueil() {
  return (
    <section className="page page--home">
      {/* Bloc figé en tête : brand + accroche + install — avant la grille */}
      <div className="home-hero">
        <p className="eyebrow">Hub</p>
        <h1 className="home-brand">Productivité</h1>
        <p className="lede">Tes outils pour avancer chaque jour.</p>
        <InstallApp variant="hub" />
      </div>

      <ul className="hub-grid">
        {tiles.map((tile) => {
          const body = (
            <>
              <span className={`hub-tile-mark hub-tile-mark--${tile.tone}`} aria-hidden="true" />
              <span className="hub-tile-body">
                <strong className="hub-tile-title">{tile.title}</strong>
                <span className="hub-tile-blurb">{tile.blurb}</span>
                {tile.disabled ? (
                  <span className="hub-tile-badge">Bientôt</span>
                ) : null}
              </span>
            </>
          )

          return (
            <li key={tile.title}>
              {tile.to && !tile.disabled ? (
                <Link
                  to={tile.to}
                  className={`hub-tile hub-tile--${tile.tone}`}
                  state={{ fromHub: true }}
                >
                  {body}
                </Link>
              ) : (
                <div
                  className={`hub-tile hub-tile--${tile.tone} is-disabled`}
                  aria-disabled="true"
                >
                  {body}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
