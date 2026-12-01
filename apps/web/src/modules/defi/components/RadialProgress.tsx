import { BRUN } from '../constants'
import { couleurScore } from '../styles'

type Props = { valeur: number }

export function RadialProgress({ valeur }: Props) {
  const R = 30
  const C = 2 * Math.PI * R
  const offset = C - (Math.min(100, Math.max(0, valeur)) / 100) * C
  const couleur = couleurScore(valeur)
  return (
    <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true">
      <circle cx="38" cy="38" r={R} fill="none" stroke="#F3E7D3" strokeWidth="7" />
      <circle
        cx="38"
        cy="38"
        r={R}
        fill="none"
        stroke={couleur}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={C}
        strokeDashoffset={offset}
        transform="rotate(-90 38 38)"
        style={{ transition: 'stroke-dashoffset .4s ease' }}
      />
      <text
        x="38"
        y="43"
        textAnchor="middle"
        fontSize="16"
        fontWeight="600"
        fontFamily="'Cormorant Garamond', serif"
        fill={BRUN}
      >
        {valeur}%
      </text>
    </svg>
  )
}
