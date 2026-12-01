import { NOTES, BRUN, JOURS_FR } from '../constants'
import { Courbe } from '../components/Courbe'
import { Ligne } from '../components/Ligne'
import { formatDateFR } from '../dates'
import { couleurScore, S } from '../styles'
import type {
  DefiData,
  DefiHebdo,
  DefiVolet,
  NoteVal,
  ScorePoint,
  Semaine,
} from '../types'

type Props = {
  jour: number
  setJour: (j: number) => void
  nbJours: number
  dateDuJour: (j: number) => Date
  scoreDuJour: (j: number) => number | null
  data: DefiData
  semainePourJour: (j: number) => Semaine
  semaines: Semaine[]
  jeuneActif: (j: number) => boolean
  volets: DefiVolet[]
  hebdo: DefiHebdo[]
  onNoterJour: (id: string, val: NoteVal) => void
  onNoterSemaine: (semId: string, itemId: string, val: NoteVal) => void
  onPartager: () => void
  courbe: ScorePoint[]
  saving: boolean
  streakActuel: number
  meilleureSerie: number
  encouragement: string
}

export function SuiviView({
  jour,
  setJour,
  nbJours,
  dateDuJour,
  scoreDuJour,
  data,
  semainePourJour,
  semaines,
  jeuneActif,
  volets,
  hebdo,
  onNoterJour,
  onNoterSemaine,
  onPartager,
  courbe,
  saving,
  streakActuel,
  meilleureSerie,
  encouragement,
}: Props) {
  const score = scoreDuJour(jour)
  const dayData = data.days[jour] || {}
  const sem = semainePourJour(jour)
  const semData = data.weeks[sem.id] || {}
  const date = dateDuJour(jour)

  return (
    <>
      <div style={S.serieRangeeCompact}>
        <span>
          {streakActuel} jour{streakActuel > 1 ? 's' : ''} d&apos;affilée
        </span>
        <span style={{ color: '#EEDFCB' }}>·</span>
        <span>record {meilleureSerie}</span>
      </div>

      <div style={S.jours}>
        {Array.from({ length: nbJours }, (_, i) => i + 1).map((j) => {
          const s = scoreDuJour(j)
          const actif = j === jour
          const d = dateDuJour(j)
          return (
            <button
              key={j}
              type="button"
              onClick={() => setJour(j)}
              title={`${JOURS_FR[d.getDay()]} ${formatDateFR(d)}`}
              style={{
                ...S.jourBtn,
                background:
                  actif ? BRUN : s !== null ? couleurScore(s) + '33' : '#FFFFFF',
                color: actif ? '#FFF' : BRUN,
                border: actif
                  ? `1px solid ${BRUN}`
                  : '1px solid #EEDFCB',
                fontWeight: actif ? 600 : 400,
              }}
            >
              {d.getDate()}
            </button>
          )
        })}
      </div>

      <div style={S.scoreCard}>
        <div>
          <div style={S.scoreLabel}>
            Jour {jour} · {JOURS_FR[date.getDay()]} {formatDateFR(date)}
          </div>
          <div style={S.scoreVal}>
            {score === null ? '—' : score}
            <span style={{ fontSize: 16, color: '#B8A388', fontWeight: 400 }}>
              {' '}
              / 100
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {NOTES.map((n) => (
            <div
              key={n.val}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11,
                color: '#6B5E4B',
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: n.color,
                  display: 'inline-block',
                }}
              />
              {n.label} ({n.val} pt{n.val > 1 ? 's' : ''})
            </div>
          ))}
        </div>
      </div>

      <p style={S.encouragement}>{encouragement}</p>

      {volets.length === 0 ? (
        <p style={S.vide}>
          Aucun objectif configuré pour le moment. Ouvre les Réglages pour
          créer tes trackers.
        </p>
      ) : (
        <>
          <div style={S.blocTitre}>Objectifs quotidiens</div>
          {volets.map((v, vi) => {
            const items = v.items.filter(
              (i) => !i.jeuneSeulement || jeuneActif(jour),
            )
            const faits = items.filter((i) => dayData[i.id] === 3).length
            return (
              <section key={v.id} style={S.volet}>
                <div style={S.voletHead}>
                  <span style={{ ...S.voletNum, color: v.accent }}>
                    {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][vi] ||
                      vi + 1}
                  </span>
                  <h2 style={S.voletTitre}>{v.nom}</h2>
                  <span style={S.voletCompte}>
                    {faits}/{items.length}
                  </span>
                </div>
                <div style={{ borderTop: `2px solid ${v.accent}33` }}>
                  {items.map((it) => (
                    <Ligne
                      key={it.id}
                      label={it.label}
                      val={dayData[it.id]}
                      onNote={(val) => onNoterJour(it.id, val)}
                    />
                  ))}
                </div>
              </section>
            )
          })}
        </>
      )}

      {hebdo.length > 0 && (
        <>
          <div style={S.blocTitre}>Objectifs hebdomadaires — {sem.label}</div>
          <section style={{ ...S.volet, border: '1px solid #EEDFCB' }}>
            <div style={S.voletHead}>
              <span style={{ ...S.voletNum, color: '#B8935A' }}>·</span>
              <h2 style={S.voletTitre}>Cotation de la semaine</h2>
              <span style={S.voletCompte}>
                {hebdo.filter((h) => semData[h.id] === 3).length}/{hebdo.length}
              </span>
            </div>
            <div style={{ borderTop: '2px solid #B8935A33' }}>
              {hebdo.map((h) => (
                <Ligne
                  key={h.id}
                  label={h.label}
                  val={semData[h.id]}
                  onNote={(val) => onNoterSemaine(sem.id, h.id, val)}
                />
              ))}
            </div>
            <div style={S.recapSemaines}>
              {semaines.map((s) => {
                const w = data.weeks[s.id] || {}
                const note = hebdo.reduce((acc, h) => acc + (w[h.id] ?? 0), 0)
                const rempli = hebdo.some((h) => w[h.id] !== undefined)
                return (
                  <div
                    key={s.id}
                    style={{
                      ...S.pucesSem,
                      background: rempli
                        ? couleurScore((note / (hebdo.length * 3)) * 100) + '26'
                        : '#FBF6F3',
                    }}
                  >
                    <span style={{ fontWeight: 500 }}>{s.id}</span>
                    <span style={{ color: '#9C8A6E' }}>
                      {rempli ? `${note}/${hebdo.length * 3} pts` : '—'}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>
        </>
      )}

      <button type="button" onClick={onPartager} style={S.partager}>
        Envoyer mon bilan du jour (WhatsApp)
      </button>

      <section style={{ ...S.volet, padding: '18px 18px 10px' }}>
        <div style={{ ...S.voletHead, padding: 0, marginBottom: 6 }}>
          <h2 style={S.voletTitre}>Mon évolution</h2>
        </div>
        <Courbe points={courbe} nbJours={nbJours} dateDebut={dateDuJour(1)} />
        <p style={S.syncHint}>
          {saving
            ? 'Enregistrement…'
            : 'Progression enregistrée sur cet appareil.'}
        </p>
      </section>
    </>
  )
}
