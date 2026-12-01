import { useState } from 'react'
import {
  ACCENTS,
  APP_NAME,
  DEFAULT_HEBDO,
  DEFAULT_VOLETS,
} from '../constants'
import {
  formatDateFR,
  makeId,
  parseISO,
  prochainLundi,
  toISO,
} from '../dates'
import { S } from '../styles'
import type { DefiConfig, DefiHebdo, DefiVolet } from '../types'

type Props = {
  config: DefiConfig | null
  preset: Partial<DefiConfig> | null
  onSave: (next: DefiConfig) => void
  onCancel: (() => void) | null
}

function cloneDefaultVolets(): DefiVolet[] {
  return JSON.parse(JSON.stringify(DEFAULT_VOLETS)) as DefiVolet[]
}

function cloneDefaultHebdo(): DefiHebdo[] {
  return JSON.parse(JSON.stringify(DEFAULT_HEBDO)) as DefiHebdo[]
}

export function DefiReglages({ config, preset, onSave, onCancel }: Props) {
  const [etape, setEtape] = useState<'general' | 'trackers'>('general')
  const [prenom, setPrenom] = useState(
    config?.prenom || preset?.prenom || '',
  )
  const [nomDefi, setNomDefi] = useState(
    config?.nomDefi || preset?.nomDefi || 'Mon défi',
  )
  const initDate = config?.dateDebut
    ? parseISO(config.dateDebut)
    : parseISO(prochainLundi())
  const [jourD, setJourD] = useState(initDate.getDate())
  const [moisD, setMoisD] = useState(initDate.getMonth() + 1)
  const [anneeD, setAnneeD] = useState(initDate.getFullYear())
  const [nbSemaines, setNbSemaines] = useState(
    config?.nbSemaines || preset?.nbSemaines || 6,
  )
  const [jeune, setJeune] = useState(!!config?.jeuneDebut)
  const [jeuneDebutJ, setJeuneDebutJ] = useState(config?.jeuneDebut || 1)
  const [jeuneFinJ, setJeuneFinJ] = useState(config?.jeuneFin || 14)

  const [volets, setVolets] = useState<DefiVolet[]>(() => {
    if (config?.volets) return JSON.parse(JSON.stringify(config.volets))
    if (preset?.volets) return JSON.parse(JSON.stringify(preset.volets))
    return cloneDefaultVolets()
  })
  const [hebdo, setHebdo] = useState<DefiHebdo[]>(() => {
    if (config?.hebdo) return JSON.parse(JSON.stringify(config.hebdo))
    if (preset?.hebdo) return JSON.parse(JSON.stringify(preset.hebdo))
    return cloneDefaultHebdo()
  })

  const dateDebutApercu = new Date(anneeD, (moisD || 1) - 1, jourD || 1)
  const estPremiereConfig = !config

  const majVoletNom = (vi: number, val: string) =>
    setVolets(volets.map((v, i) => (i === vi ? { ...v, nom: val } : v)))
  const supprimerVolet = (vi: number) =>
    setVolets(volets.filter((_, i) => i !== vi))
  const ajouterVolet = () =>
    setVolets([
      ...volets,
      {
        id: makeId('v'),
        nom: 'Nouvelle catégorie',
        accent: ACCENTS[volets.length % ACCENTS.length],
        items: [],
      },
    ])

  const majItem = (vi: number, ii: number, val: string) =>
    setVolets(
      volets.map((v, i) =>
        i !== vi
          ? v
          : {
              ...v,
              items: v.items.map((it, j) =>
                j === ii ? { ...it, label: val } : it,
              ),
            },
      ),
    )
  const toggleJeuneItem = (vi: number, ii: number) =>
    setVolets(
      volets.map((v, i) =>
        i !== vi
          ? v
          : {
              ...v,
              items: v.items.map((it, j) =>
                j === ii ? { ...it, jeuneSeulement: !it.jeuneSeulement } : it,
              ),
            },
      ),
    )
  const supprimerItem = (vi: number, ii: number) =>
    setVolets(
      volets.map((v, i) =>
        i !== vi
          ? v
          : { ...v, items: v.items.filter((_, j) => j !== ii) },
      ),
    )
  const ajouterItem = (vi: number) =>
    setVolets(
      volets.map((v, i) =>
        i !== vi
          ? v
          : { ...v, items: [...v.items, { id: makeId('i'), label: '' }] },
      ),
    )

  const majHebdo = (ii: number, val: string) =>
    setHebdo(hebdo.map((h, i) => (i === ii ? { ...h, label: val } : h)))
  const supprimerHebdo = (ii: number) =>
    setHebdo(hebdo.filter((_, i) => i !== ii))
  const ajouterHebdo = () =>
    setHebdo([...hebdo, { id: makeId('h'), label: '' }])

  const valider = () => {
    const dateDebut = toISO(new Date(anneeD, (moisD || 1) - 1, jourD || 1))
    const voletsPropres = volets
      .map((v) => ({
        ...v,
        nom: v.nom.trim() || 'Sans titre',
        items: v.items
          .map((it) => ({ ...it, label: it.label.trim() }))
          .filter((it) => it.label),
      }))
      .filter((v) => v.items.length > 0 || volets.length === 1)
    const hebdoPropre = hebdo
      .map((h) => ({ ...h, label: h.label.trim() }))
      .filter((h) => h.label)
    onSave({
      prenom: prenom.trim(),
      nomDefi: nomDefi.trim() || 'Mon défi',
      dateDebut,
      nbSemaines: Number(nbSemaines) || 6,
      jeuneDebut: jeune ? Number(jeuneDebutJ) : null,
      jeuneFin: jeune ? Number(jeuneFinJ) : null,
      volets: voletsPropres,
      hebdo: hebdoPropre,
    })
  }

  return (
    <div style={S.page}>
      <div style={{ ...S.wrap, maxWidth: 520 }}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={S.eyebrow}>{APP_NAME}</div>
          <h1 style={S.h1}>
            {estPremiereConfig ? 'Configurer mon défi' : 'Réglages du défi'}
          </h1>
          {estPremiereConfig && (
            <p style={S.sousTitre}>
              {preset
                ? 'Tes objectifs ont été pré-remplis pour toi — vérifie-les et ajuste-les si besoin.'
                : "Cette configuration est propre à toi seul·e — personne d'autre ne la voit ni ne la modifie."}
            </p>
          )}
        </div>

        <div style={S.sousTabs}>
          <button
            type="button"
            onClick={() => setEtape('general')}
            style={{
              ...S.sousTabBtn,
              ...(etape === 'general' ? S.sousTabActif : {}),
            }}
          >
            Informations
          </button>
          <button
            type="button"
            onClick={() => setEtape('trackers')}
            style={{
              ...S.sousTabBtn,
              ...(etape === 'trackers' ? S.sousTabActif : {}),
            }}
          >
            Mes trackers
          </button>
        </div>

        {etape === 'general' && (
          <div style={S.formCard}>
            <label style={S.champLabel}>Prénom</label>
            <input
              style={S.input}
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              placeholder="Ton prénom"
            />

            <label style={S.champLabel}>Nom du défi</label>
            <input
              style={S.input}
              value={nomDefi}
              onChange={(e) => setNomDefi(e.target.value)}
            />

            <label style={S.champLabel}>
              Date de début (jour / mois / année)
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ flex: 1 }}>
                <label style={S.champLabelSmall}>Jour</label>
                <input
                  type="number"
                  min={1}
                  max={31}
                  style={S.input}
                  value={jourD}
                  onChange={(e) => setJourD(Number(e.target.value))}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={S.champLabelSmall}>Mois</label>
                <input
                  type="number"
                  min={1}
                  max={12}
                  style={S.input}
                  value={moisD}
                  onChange={(e) => setMoisD(Number(e.target.value))}
                />
              </div>
              <div style={{ flex: 1.3 }}>
                <label style={S.champLabelSmall}>Année</label>
                <input
                  type="number"
                  style={S.input}
                  value={anneeD}
                  onChange={(e) => setAnneeD(Number(e.target.value))}
                />
              </div>
            </div>
            <p style={S.previsualisation}>
              Début : {formatDateFR(dateDebutApercu)}
            </p>

            <label style={S.champLabel}>Durée (semaines)</label>
            <input
              type="number"
              min={1}
              max={12}
              style={S.input}
              value={nbSemaines}
              onChange={(e) => setNbSemaines(Number(e.target.value))}
            />

            <label
              style={{
                ...S.champLabel,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={jeune}
                onChange={(e) => setJeune(e.target.checked)}
              />
              Cette période inclut un jeûne
            </label>
            {jeune && (
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <label style={S.champLabelSmall}>Jour de début (n°)</label>
                  <input
                    type="number"
                    min={1}
                    style={S.input}
                    value={jeuneDebutJ}
                    onChange={(e) => setJeuneDebutJ(Number(e.target.value))}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={S.champLabelSmall}>Jour de fin (n°)</label>
                  <input
                    type="number"
                    min={1}
                    style={S.input}
                    value={jeuneFinJ}
                    onChange={(e) => setJeuneFinJ(Number(e.target.value))}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {etape === 'trackers' && (
          <div>
            <p style={{ ...S.previsualisation, margin: '0 4px 12px' }}>
              Choisis tes propres catégories et objectifs. Tu peux modifier,
              supprimer ou ajouter librement — ceci ne concerne que ton suivi à
              toi.
            </p>

            {volets.map((v, vi) => (
              <div
                key={v.id}
                style={{
                  ...S.formCard,
                  marginBottom: 12,
                  borderLeft: `4px solid ${v.accent}`,
                }}
              >
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input
                    style={{ ...S.input, fontWeight: 600, flex: 1 }}
                    value={v.nom}
                    onChange={(e) => majVoletNom(vi, e.target.value)}
                    placeholder="Nom de la catégorie"
                  />
                  <button
                    type="button"
                    onClick={() => supprimerVolet(vi)}
                    style={S.iconBtnSuppr}
                    aria-label="Supprimer la catégorie"
                  >
                    ✕
                  </button>
                </div>
                <div style={{ marginTop: 8 }}>
                  {v.items.map((it, ii) => (
                    <div
                      key={it.id}
                      style={{
                        display: 'flex',
                        gap: 8,
                        alignItems: 'center',
                        marginTop: 6,
                      }}
                    >
                      <input
                        style={{ ...S.input, flex: 1 }}
                        value={it.label}
                        onChange={(e) => majItem(vi, ii, e.target.value)}
                        placeholder="Objectif"
                      />
                      {jeune && (
                        <label style={S.checkboxJeune}>
                          <input
                            type="checkbox"
                            checked={!!it.jeuneSeulement}
                            onChange={() => toggleJeuneItem(vi, ii)}
                          />{' '}
                          jeûne
                        </label>
                      )}
                      <button
                        type="button"
                        onClick={() => supprimerItem(vi, ii)}
                        style={S.iconBtnSuppr}
                        aria-label="Supprimer l'objectif"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => ajouterItem(vi)}
                  style={S.ajouterBtn}
                >
                  + Ajouter un objectif
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={ajouterVolet}
              style={{ ...S.ajouterBtn, width: '100%', marginBottom: 20 }}
            >
              + Ajouter une catégorie
            </button>

            <div style={S.blocTitre}>Objectifs hebdomadaires (optionnel)</div>
            <div style={S.formCard}>
              {hebdo.map((h, ii) => (
                <div
                  key={h.id}
                  style={{
                    display: 'flex',
                    gap: 8,
                    alignItems: 'center',
                    marginTop: ii === 0 ? 0 : 6,
                  }}
                >
                  <input
                    style={{ ...S.input, flex: 1 }}
                    value={h.label}
                    onChange={(e) => majHebdo(ii, e.target.value)}
                    placeholder="Objectif hebdomadaire"
                  />
                  <button
                    type="button"
                    onClick={() => supprimerHebdo(ii)}
                    style={S.iconBtnSuppr}
                    aria-label="Supprimer"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button type="button" onClick={ajouterHebdo} style={S.ajouterBtn}>
                + Ajouter un objectif hebdomadaire
              </button>
            </div>
          </div>
        )}

        <button type="button" onClick={valider} style={S.partager}>
          {estPremiereConfig ? 'Démarrer mon défi' : 'Enregistrer'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} style={S.annuler}>
            Annuler
          </button>
        )}
      </div>
    </div>
  )
}
