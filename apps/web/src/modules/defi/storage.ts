import { CONFIG_KEY, DATA_KEY } from './constants'
import type { DefiConfig, DefiData } from './types'

export function loadLocal<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch (e) {
    console.error('Lecture stockage impossible', e)
    return null
  }
}

export function saveLocal(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (e) {
    console.error('Sauvegarde stockage impossible', e)
    return false
  }
}

export function loadConfig(): DefiConfig | null {
  return loadLocal<DefiConfig>(CONFIG_KEY)
}

export function saveConfig(config: DefiConfig): boolean {
  return saveLocal(CONFIG_KEY, config)
}

export function emptyData(): DefiData {
  return { days: {}, weeks: {}, milestonesVus: [], milestonesDates: {} }
}

export function loadData(): DefiData {
  return loadLocal<DefiData>(DATA_KEY) || emptyData()
}

export function saveData(data: DefiData): boolean {
  return saveLocal(DATA_KEY, data)
}

/**
 * Préréglage via ?preset=<JSON base64> (lien partagé).
 * Utilisé uniquement tant qu'aucune config locale n'existe.
 */
export function lireLienPreset(): Partial<DefiConfig> | null {
  try {
    const params = new URLSearchParams(window.location.search)
    const raw = params.get('preset')
    if (!raw) return null
    const bytes = Uint8Array.from(window.atob(raw), (c) => c.charCodeAt(0))
    const json = new TextDecoder().decode(bytes)
    return JSON.parse(json) as Partial<DefiConfig>
  } catch (e) {
    console.error('Préréglage illisible', e)
    return null
  }
}
