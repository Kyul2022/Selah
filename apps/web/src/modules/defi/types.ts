/** Types du module Défi (Selah Infinity Challenge). */

export type NoteVal = 0 | 1 | 3

export type DefiItem = {
  id: string
  label: string
  jeuneSeulement?: boolean
}

export type DefiVolet = {
  id: string
  nom: string
  accent: string
  items: DefiItem[]
}

export type DefiHebdo = {
  id: string
  label: string
}

export type DefiConfig = {
  prenom: string
  nomDefi: string
  dateDebut: string
  nbSemaines: number
  jeuneDebut: number | null
  jeuneFin: number | null
  volets: DefiVolet[]
  hebdo: DefiHebdo[]
}

export type DayNotes = Record<string, NoteVal>
export type WeekNotes = Record<string, NoteVal>

export type DefiData = {
  days: Record<string, DayNotes>
  weeks: Record<string, WeekNotes>
  milestonesVus: number[]
  milestonesDates: Record<string, number>
}

export type Milestone = {
  n: number
  label: string
  icone: string
}

export type Semaine = {
  id: string
  label: string
  jDebut: number
  jFin: number
}

export type ScorePoint = {
  j: number
  score: number | null
}
