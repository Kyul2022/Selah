import { Link } from 'react-router-dom'
import { InstallApp } from '../components/InstallApp'

export function Reglages() {
  return (
    <section className="page">
      <p className="eyebrow">Préférences</p>
      <h1>Réglages</h1>
      <p className="lede">
        Options de l’application. Connexion et sync se gèrent dans{' '}
        <Link to="/compte" className="inline-link">
          Compte
        </Link>
        .
      </p>

      <InstallApp variant="settings" />

      <dl className="settings-list">
        <div>
          <dt>Thème</dt>
          <dd>Shell forêt · clair à venir</dd>
        </div>

        <div>
          <dt>Langue</dt>
          <dd>Français</dd>
        </div>

        <div>
          <dt>Stockage</dt>
          <dd>
            Données sur cet appareil par défaut. Sync cloud depuis Compte
            (à venir).
          </dd>
        </div>
      </dl>
    </section>
  )
}
