'use client'

import { useEffect } from 'react'

export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return
    // The build id in the URL makes each release refresh its own cache.
    navigator.serviceWorker
      .register(`/sw.js?build=${process.env.NEXT_PUBLIC_BUILD_ID}`)
      .catch(() => {
        // Offline support is an extra. The app works without it.
      })
  }, [])
  return null
}
