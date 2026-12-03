'use client'

import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** True only in the browser after hydration. Use it to delay UI that depends on localStorage or the current time. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
}
