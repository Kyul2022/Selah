import { useMemo, useState } from 'react'
import { BRUN, JOURS_FR, MOIS_FR_LONG } from '../constants'
import { addDays } from '../dates'
import { couleurScore, S } from '../styles'
import type { Semaine } from '../types'

type Props = {
  semaines: Semaine[]
  dateDebut: Date
  nbJours: number
  jourActif: number
  scoreDuJour: (j: number) => number | null
  onSelectJour: (j: number) => void
}

export function CalendrierView({
  semaines,
  dateDebut,
  nbJours,
  jourActif,
  scoreDuJour,
  onSelectJour,
}: Props) {
  const [sousVue, setSousVue] = useState<'semaine' | 'mois'>('semaine')
  const [moisAffiche, setMoisAffiche] = useState(
    () => new Date(dateDebut.getFullYear(), dateDebut.getMonth(), 1),
  )

  const jourIndexPourDate = (d: Date) =>
    Math.round((d.getTime() - dateDebut.getTime()) / 86400000) + 1

  const grilleMois = useMemo(() => {
    const premier = new Date(moisAffiche.getFullYear(), moisAffiche.getMonth(), 1)
    const decalage = (premier.getDay() + 6) % 7
    const debutGrille = addDays(premier, -decalage)
    return Array.from({ length: 42 }, (_, i) => addDays(debutGrille, i))
  }, [moisAffiche])

  return (
    <>
      <div style={S.sousTabs}>
        <button
          type="button"
          onClick={() => setSousVue('semaine')}
          style={{
            ...S.sousTabBtn,
            ...(sousVue === 'semaine' ? S.sousTabActif : {}),
          }}
        >
          Semaine
        </button>
        <button
          type="button"
          onClick={() => setSousVue('mois')}
          style={{
            ...S.sousTabBtn,
            ...(sousVue === 'mois' ? S.sousTabActif : {}),
          }}
        >
          Mois
        </button>
      </div>

      {sousVue === 'semaine' ? (
        semaines.map((sem) => (
          <section key={sem.id} style={S.calSemaine}>
            <div style={S.calSemaineTitre}>{sem.label}</div>
            <div style={S.calGrille}>
              {Array.from({ length: 7 }, (_, i) => sem.jDebut + i).map((j) => {
                const d = addDays(dateDebut, j - 1)
                const s = scoreDuJour(j)
                const actif = j === jourActif
                return (
                  <button
                    key={j}
                    type="button"
                    onClick={() => onSelectJour(j)}
                    style={{
                      ...S.calCase,
                      background:
                        s !== null ? couleurScore(s) + '26' : '#FFFFFF',
                      border: actif
                        ? `2px solid ${BRUN}`
                        : '1px solid #EEDFCB',
                    }}
                  >
                    <span style={S.calJourLabel}>{JOURS_FR[d.getDay()]}</span>
                    <span style={S.calDateNum}>{d.getDate()}</span>
                    <span
                      style={{
                        ...S.calScore,
                        color: s !== null ? couleurScore(s) : '#D2C0A0',
                      }}
                    >
                      {s !== null ? s : '—'}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))
      ) : (
        <section>
          <div style={S.moisNav}>
            <button
              type="button"
              style={S.moisNavBtn}
              onClick={() =>
                setMoisAffiche(
                  new Date(
                    moisAffiche.getFullYear(),
                    moisAffiche.getMonth() - 1,
                    1,
                  ),
                )
              }
            >
              ‹
            </button>
            <div style={S.moisNavLabel}>
              {MOIS_FR_LONG[moisAffiche.getMonth()]}{' '}
              {moisAffiche.getFullYear()}
            </div>
            <button
              type="button"
              style={S.moisNavBtn}
              onClick={() =>
                setMoisAffiche(
                  new Date(
                    moisAffiche.getFullYear(),
                    moisAffiche.getMonth() + 1,
                    1,
                  ),
                )
              }
            >
              ›
            </button>
          </div>
          <div style={S.moisEntetes}>
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((j) => (
              <div key={j} style={S.moisEntete}>
                {j}
              </div>
            ))}
          </div>
          <div style={S.calGrille}>
            {grilleMois.map((d, i) => {
              const dansLeMois = d.getMonth() === moisAffiche.getMonth()
              const jIndex = jourIndexPourDate(d)
              const dansChallenge = jIndex >= 1 && jIndex <= nbJours
              const s = dansChallenge ? scoreDuJour(jIndex) : null
              const actif = dansChallenge && jIndex === jourActif
              return (
                <button
                  key={i}
                  type="button"
                  disabled={!dansChallenge}
                  onClick={() => dansChallenge && onSelectJour(jIndex)}
                  style={{
                    ...S.calCase,
                    opacity: dansLeMois ? 1 : 0.3,
                    cursor: dansChallenge ? 'pointer' : 'default',
                    background:
                      s !== null ? couleurScore(s) + '26' : '#FFFFFF',
                    border: actif
                      ? `2px solid ${BRUN}`
                      : '1px solid #EEDFCB',
                  }}
                >
                  <span style={S.calDateNum}>{d.getDate()}</span>
                  <span
                    style={{
                      ...S.calScore,
                      color: s !== null ? couleurScore(s) : '#D2C0A0',
                    }}
                  >
                    {s !== null ? s : dansChallenge ? '—' : ''}
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      )}
    </>
  )
}
