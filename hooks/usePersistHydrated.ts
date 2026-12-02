import { useSyncExternalStore } from "react"

type PersistedStore = {
  persist: {
    hasHydrated: () => boolean
    onFinishHydration: (fn: () => void) => () => void
  }
}

/**
 * False on the server and during hydration, true once a zustand `persist`
 * store has been read from localStorage. Render persisted data only after
 * this is true to avoid hydration mismatches.
 */
export default function usePersistHydrated(store: PersistedStore) {
  return useSyncExternalStore(
    (onChange) => store.persist.onFinishHydration(onChange),
    () => store.persist.hasHydrated(),
    () => false,
  )
}
