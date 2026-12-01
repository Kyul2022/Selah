import { OR } from '../constants'
import { addDays } from '../dates'
import { couleurScore } from '../styles'
import type { ScorePoint } from '../types'

type Props = {
  points: ScorePoint[]
  nbJours: number
  dateDebut: Date
}

export function Courbe({ points, nbJours, dateDebut }: Props) {
  const W = 680
  const H = 180
  const P = 28
  const denom = Math.max(1, nbJours - 1)
  const x = (j: number) => P + ((j - 1) / denom) * (W - 2 * P)
  const y = (s: number) => H - P - (s / 100) * (H - 2 * P)
  const actifs = points.filter((p) => p.score !== null)
  const path = actifs
    .map(
      (p, i) =>
        `${i === 0 ? 'M' : 'L'} ${x(p.j)} ${y(p.score as number)}`,
    )
    .join(' ')

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: '100%', height: 'auto' }}
      role="img"
      aria-label="Courbe des scores"
    >
      {[0, 50, 100].map((g) => (
        <g key={g}>
          <line
            x1={P}
            x2={W - P}
            y1={y(g)}
            y2={y(g)}
            stroke="#EFE1CE"
            strokeWidth="1"
            strokeDasharray={g === 50 ? '4 4' : undefined}
          />
          <text
            x={P - 6}
            y={y(g) + 4}
            textAnchor="end"
            fontSize="10"
            fill="#B8A388"
            fontFamily="Jost, sans-serif"
          >
            {g}
          </text>
        </g>
      ))}
      {actifs.length > 1 && (
        <path
          d={path}
          fill="none"
          stroke={OR}
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
      {actifs.map((p) => (
        <circle
          key={p.j}
          cx={x(p.j)}
          cy={y(p.score as number)}
          r="4.5"
          fill={couleurScore(p.score as number)}
          stroke="#FFF"
          strokeWidth="1.5"
        />
      ))}
      {points.map((p) => {
        if (p.j % 7 !== 1) return null
        const d = addDays(dateDebut, p.j - 1)
        return (
          <text
            key={p.j}
            x={x(p.j)}
            y={H - 8}
            textAnchor="middle"
            fontSize="9"
            fill="#D2C0A0"
            fontFamily="Jost, sans-serif"
          >
            {String(d.getDate()).padStart(2, '0')}/
            {String(d.getMonth() + 1).padStart(2, '0')}
          </text>
        )
      })}
    </svg>
  )
}
