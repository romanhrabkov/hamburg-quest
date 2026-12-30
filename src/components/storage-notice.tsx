'use client'

import { useState } from 'react'
import { progressActions, useStorageFailed } from '@/lib/progress-store'

export function StorageNotice() {
  const failed = useStorageFailed()
  const [retried, setRetried] = useState(false)
  if (!failed) return null
  return (
    <aside
      aria-label="Progress storage"
      className="bg-land-pale border-ink border-b px-5 py-3 text-center text-sm"
    >
      <span role="alert">
        <strong>{retried ? 'Still unable to save.' : 'Progress is temporary.'}</strong> Allow site
        storage or free up space. Reloading may lose your progress.
      </span>{' '}
      <button
        type="button"
        className="font-semibold underline min-h-11 px-2"
        onClick={() => {
          setRetried(true)
          progressActions.retrySave()
        }}
      >
        Retry saving
      </button>
    </aside>
  )
}
