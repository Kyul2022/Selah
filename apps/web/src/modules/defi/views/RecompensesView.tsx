import { MILESTONES } from '../constants'
import { formatDateFR } from '../dates'
import { S } from '../styles'

type Props = {
  meilleureSerie: number
  streakActuel: number
  milestonesDates: Record<string, number>
  dateDuJour: (j: number) => Date
}

export function RecompensesView({
  meilleureSerie,
  streakActuel,
  milestonesDates,
  dateDuJour,
}: Props) {
  const acquis = MILESTONES.filter((m) => meilleureSerie >= m.n)
  const recents = [...acquis].reverse().slice(0, 3)

  return (
    <>
      <div style={S.blocTitre}>Mes réussites récentes</div>
      <section style={S.volet}>
        {recents.length === 0 ? (
          <p style={S.vide}>
            Ta première réussite arrive bientôt —{' '}
            {streakActuel > 0
              ? `tu es à ${streakActuel} jour${streakActuel > 1 ? 's' : ''} d'affilée.`
              : 'commence ton premier jour !'}
          </p>
        ) : (
          recents.map((m) => {
            const j = milestonesDates[m.n]
            return (
              <div key={m.n} style={S.reussiteLigne}>
                <span style={{ fontSize: 22 }}>{m.icone}</span>
                <div style={{ flex: 1 }}>
                  <div style={S.reussiteTitre}>
                    Palier « {m.label} » atteint
                  </div>
                  {j != null && (
                    <div style={S.reussiteDate}>
                      Jour {j} · {formatDateFR(dateDuJour(j))}
                    </div>
                  )}
                </div>
              </div>
            )
          })
        )}
      </section>

      <div style={S.blocTitre}>Mes récompenses</div>
      <div style={S.recompensesGrille}>
        {MILESTONES.map((m) => {
          const debloque = meilleureSerie >= m.n
          return (
            <div
              key={m.n}
              style={{ ...S.recompenseCarte, opacity: debloque ? 1 : 0.45 }}
            >
              <div style={{ fontSize: 30 }}>{debloque ? m.icone : '·'}</div>
              <div style={S.recompenseTitre}>{m.label}</div>
              <div style={S.recompenseSous}>{m.n} jours d&apos;affilée</div>
            </div>
          )
        })}
      </div>
    </>
  )
}
