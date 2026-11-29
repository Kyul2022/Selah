import { usePwaInstall } from '../hooks/usePwaInstall'

type Props = {
  /** Compact strip under hub lede vs settings section */
  variant?: 'hub' | 'settings'
}

export function InstallApp({ variant = 'hub' }: Props) {
  const { canPrompt, installed, iosHint, promptInstall } = usePwaInstall()
  const isHub = variant === 'hub'

  if (installed) {
    if (variant === 'settings') {
      return (
        <div className="install-app install-app--done">
          <p className="install-app-title">Application</p>
          <p className="install-app-text">
            Productivité est déjà installée sur cet appareil.
          </p>
        </div>
      )
    }
    // Hub: keep a discreet confirmation so the hero slot never collapses
    return (
      <div className="install-app install-app--hub install-app--done">
        <p className="install-app-text">Déjà installée sur cet appareil.</p>
      </div>
    )
  }

  if (canPrompt) {
    return (
      <div className={`install-app install-app--${variant}`}>
        {variant === 'settings' ? (
          <p className="install-app-title">Application</p>
        ) : null}
        {isHub ? (
          <p className="install-app-text">Ouvrir comme une app sur cet appareil.</p>
        ) : (
          <p className="install-app-text">
            Installez Productivité pour l’ouvrir comme une app, hors du navigateur.
          </p>
        )}
        <button
          type="button"
          className="install-app-btn"
          onClick={() => {
            void promptInstall()
          }}
        >
          {isHub ? 'Installer l’app' : 'Installer l’application'}
        </button>
      </div>
    )
  }

  if (iosHint) {
    return (
      <div className={`install-app install-app--${variant}`}>
        {variant === 'settings' ? (
          <p className="install-app-title">Application</p>
        ) : null}
        <p className="install-app-text">
          {isHub ? (
            <>
              iPhone / iPad : <strong>Partager</strong> →{' '}
              <strong>Sur l’écran d’accueil</strong>
            </>
          ) : (
            <>
              Sur iPhone ou iPad : touchez <strong>Partager</strong>, puis{' '}
              <strong>Sur l’écran d’accueil</strong>.
            </>
          )}
        </p>
      </div>
    )
  }

  if (variant === 'settings') {
    return (
      <div className="install-app install-app--settings">
        <p className="install-app-title">Application</p>
        <p className="install-app-text">
          Quand l’installation est disponible, un bouton apparaît ici et sur
          l’accueil. Sinon, utilisez le menu du navigateur (« Installer
          l’application » ou équivalent).
        </p>
      </div>
    )
  }

  // Hub: always reserve the above-the-fold slot
  return (
    <div className="install-app install-app--hub">
      <p className="install-app-text">
        Menu du navigateur → <strong>Installer l’app</strong> (ou équivalent).
      </p>
    </div>
  )
}
