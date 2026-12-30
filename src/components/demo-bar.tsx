'use client'

import { leaveDemo } from '@/lib/demo'
import { useProgress } from '@/lib/progress-store'

/** Always visible while simulating, so demo progress is never mistaken for a visit. */
export function DemoBar() {
  const { mode } = useProgress()
  if (mode !== 'demo') return null
  return (
    <aside
      aria-label="Simulated walk"
      data-demo-notice
      className="hatch border-ink top-header sticky z-20 flex h-notice items-center justify-between gap-3 border-b pl-4 lg:pl-6"
    >
      <p className="py-1.5 text-sm leading-snug font-semibold">
        Simulated walk
        <span className="hidden font-normal lg:inline">
          . No GPS is used, and this progress is kept apart from real visits.
        </span>
      </p>
      <button
        type="button"
        onClick={() => {
          leaveDemo()
          document.getElementById('content')?.focus({ preventScroll: true })
        }}
        className="border-ink hover:bg-mist active:bg-rule shrink-0 self-stretch border-l bg-white px-4 text-sm font-semibold transition-colors duration-(--motion-state)"
      >
        End simulation
      </button>
    </aside>
  )
}
