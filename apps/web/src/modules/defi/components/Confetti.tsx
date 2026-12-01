import { useMemo } from 'react'
import { BLUSH, OR, SEUIL_REUSSITE } from '../constants'
import { S } from '../styles'
import type { Milestone } from '../types'

type Props = {
  milestone: Milestone
  onClose: () => void
}

export function Confetti({ milestone, onClose }: Props) {
  const couleurs = [OR, '#5E8C61', '#D9A441', '#9C7A45', BLUSH]
  const pieces = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: (i * 37) % 100,
        delay: (i % 7) * 0.08,
        duree: 1.8 + (i % 5) * 0.25,
        couleur: couleurs[i % couleurs.length],
        taille: 6 + (i % 6),
      })),
    // couleurs is module-stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [milestone.n],
  )

  return (
    <div style={S.confettiOverlay} onClick={onClose} role="presentation">
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            top: 0,
            left: `${p.left}%`,
            width: p.taille,
            height: p.taille * 0.4,
            background: p.couleur,
            borderRadius: 2,
            animation: `defiTomber ${p.duree}s ease-in ${p.delay}s forwards`,
          }}
        />
      ))}
      <div style={S.confettiCarte}>
        <div style={{ fontSize: 30, marginBottom: 6 }}>{milestone.icone}</div>
        <div style={S.confettiTitre}>Palier atteint : {milestone.label}</div>
        <div style={S.confettiSous}>
          {milestone.n} jours d&apos;affilée au-dessus de {SEUIL_REUSSITE}/100
        </div>
      </div>
    </div>
  )
}
