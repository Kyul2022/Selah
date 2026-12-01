import { Link } from 'react-router-dom'

/** Stub Compte — auth Supabase dans une PR suivante. */
export function Compte() {
  return (
    <section className="page">
      <p className="eyebrow">Identité</p>
      <h1>Compte</h1>
      <p className="lede">
        Connexion et sync cloud arriveront ici. Pas de config technique
        (URL / clés) exposée aux utilisateurs.
      </p>
      <div className="placeholder-panel">
        <p>
          Stub — auth Supabase + sync dans une PR dédiée. Préférences app :
          voir{' '}
          <Link to="/reglages" className="inline-link">
            Réglages
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
