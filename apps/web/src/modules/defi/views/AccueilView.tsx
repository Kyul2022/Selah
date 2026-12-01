import { BRUN, BLUSH } from '../constants'
import { RadialProgress } from '../components/RadialProgress'
import { S } from '../styles'
import type { DefiData } from '../types'

type Props = {
  jourAuj: number
  scoreDuJour: (j: number) => number | null
  itemsDuJour: (j: number) => string[]
  data: DefiData
  streakActuel: number
  meilleureSerie: number
  encouragement: string
  onAllerSuivi: () => void
  onAllerCalendrier: () => void
  onAllerRecompenses: () => void
}

export function AccueilView({
  jourAuj,
  scoreDuJour,
  itemsDuJour,
  data,
  streakActuel,
  meilleureSerie,
  encouragement,
  onAllerSuivi,
  onAllerCalendrier,
  onAllerRecompenses,
}: Props) {
  const ids = itemsDuJour(jourAuj)
  const dayData = data.days[jourAuj] || {}
  const faits = ids.filter((id) => dayData[id] === 3).length
  const score = scoreDuJour(jourAuj)

  return (
    <>
      <div style={S.kpiRangee}>
        <div style={S.kpiCarte}>
          <div style={{ ...S.kpiValeur, color: BRUN }}>{ids.length}</div>
          <div style={S.kpiLabel}>Objectifs du jour</div>
        </div>
        <div style={S.kpiCarte}>
          <div style={{ ...S.kpiValeur, color: BLUSH }}>{faits}</div>
          <div style={S.kpiLabel}>Déjà faits</div>
        </div>
        <div
          style={{
            ...S.kpiCarte,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <RadialProgress valeur={score || 0} />
          <div style={S.kpiLabel}>Progression</div>
        </div>
      </div>

      <section style={S.citationCarte}>
        <div style={S.citationEtiquette}>Citation du jour</div>
        <p style={S.citationTexte}>« {encouragement} »</p>
      </section>

      <div style={S.serieRangee}>
        <div style={S.serieBloc}>
          <div style={S.serieVal}>{streakActuel}</div>
          <div style={S.serieLabel}>
            jour{streakActuel > 1 ? 's' : ''} d&apos;affilée
          </div>
        </div>
        <div style={S.serieSep} />
        <div style={S.serieBloc}>
          <div style={S.serieVal}>{meilleureSerie}</div>
          <div style={S.serieLabel}>record personnel</div>
        </div>
      </div>

      <div style={S.raccourcis}>
        <button type="button" onClick={onAllerSuivi} style={S.raccourciBtn}>
          <span>Faire mon suivi du jour</span>
          <span>→</span>
        </button>
        <button type="button" onClick={onAllerCalendrier} style={S.raccourciBtn}>
          <span>Voir mon calendrier</span>
          <span>→</span>
        </button>
        <button
          type="button"
          onClick={onAllerRecompenses}
          style={S.raccourciBtn}
        >
          <span>Mes récompenses</span>
          <span>→</span>
        </button>
      </div>
    </>
  )
}
