import { MOIS_FR } from './constants'

export function addDays(date: Date, n: number): Date {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}

export function parseISO(s: string): Date {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function toISO(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function formatCourt(d: Date): string {
  return `${d.getDate()} ${MOIS_FR[d.getMonth()]}`
}

export function formatDateFR(d: Date): string {
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`
}

export function prochainLundi(): string {
  const t = new Date()
  const j = t.getDay()
  const decalage = j === 1 ? 0 : (8 - j) % 7 || 7
  return toISO(addDays(t, decalage))
}

export function makeId(prefix?: string): string {
  return `${prefix || 'id'}_${Math.random().toString(36).slice(2, 9)}`
}
