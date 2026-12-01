/** Capture early `beforeinstallprompt` so the hub can offer install. */

export type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export type PwaInstallSnapshot = {
  canPrompt: boolean
  installed: boolean
  /** iOS / iPadOS Safari: no beforeinstallprompt — guide Add to Home Screen */
  iosHint: boolean
}

type Listener = () => void

let deferred: BeforeInstallPromptEvent | null = null
let installed = false
let initialized = false
const listeners = new Set<Listener>()

/** Stable snapshot for useSyncExternalStore (new object only when values change). */
let snapshot: PwaInstallSnapshot = {
  canPrompt: false,
  installed: false,
  iosHint: false,
}

function isStandaloneDisplay(): boolean {
  if (window.matchMedia('(display-mode: standalone)').matches) return true
  if (window.matchMedia('(display-mode: fullscreen)').matches) return true
  const nav = navigator as Navigator & { standalone?: boolean }
  return nav.standalone === true
}

function isIosLike(): boolean {
  const ua = navigator.userAgent
  if (/iPhone|iPad|iPod/i.test(ua)) return true
  // iPadOS 13+ desktop UA
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
}

function recomputeSnapshot(): boolean {
  const standalone = installed || isStandaloneDisplay()
  const next: PwaInstallSnapshot = {
    canPrompt: Boolean(deferred) && !standalone,
    installed: standalone,
    iosHint: !standalone && !deferred && isIosLike(),
  }
  if (
    next.canPrompt === snapshot.canPrompt &&
    next.installed === snapshot.installed &&
    next.iosHint === snapshot.iosHint
  ) {
    return false
  }
  snapshot = next
  return true
}

function emit(): void {
  if (!recomputeSnapshot()) return
  for (const listener of listeners) listener()
}

export function getPwaInstallSnapshot(): PwaInstallSnapshot {
  return snapshot
}

export function subscribePwaInstall(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export async function promptPwaInstall(): Promise<
  'accepted' | 'dismissed' | 'unavailable'
> {
  if (!deferred) return 'unavailable'
  const event = deferred
  deferred = null
  emit()
  await event.prompt()
  const { outcome } = await event.userChoice
  if (outcome === 'accepted') {
    installed = true
  }
  emit()
  return outcome
}

export type PwaInstallBridge = {
  getDeferred: () => BeforeInstallPromptEvent | null
  prompt: typeof promptPwaInstall
  subscribe: typeof subscribePwaInstall
  getSnapshot: typeof getPwaInstallSnapshot
}

declare global {
  interface Window {
    __pwaInstall?: PwaInstallBridge
  }
}

/** Call once at app bootstrap, before React mounts. */
export function initPwaInstall(): void {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  installed = isStandaloneDisplay()
  recomputeSnapshot()

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferred = event as BeforeInstallPromptEvent
    emit()
  })

  window.addEventListener('appinstalled', () => {
    deferred = null
    installed = true
    emit()
  })

  window.__pwaInstall = {
    getDeferred: () => deferred,
    prompt: promptPwaInstall,
    subscribe: subscribePwaInstall,
    getSnapshot: getPwaInstallSnapshot,
  }
}
