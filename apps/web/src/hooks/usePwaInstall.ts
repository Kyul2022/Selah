import { useSyncExternalStore } from 'react'
import {
  getPwaInstallSnapshot,
  promptPwaInstall,
  subscribePwaInstall,
  type PwaInstallSnapshot,
} from '../lib/pwaInstall'

export function usePwaInstall(): PwaInstallSnapshot & {
  promptInstall: typeof promptPwaInstall
} {
  const snapshot = useSyncExternalStore(
    subscribePwaInstall,
    getPwaInstallSnapshot,
    getPwaInstallSnapshot,
  )

  return { ...snapshot, promptInstall: promptPwaInstall }
}
