'use client'

import { Button } from '@/components/ui'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="content" className="bg-land grid flex-1 place-items-center px-5 py-16 text-center">
      <div role="alert">
        <h1 className="text-4xl">Something went wrong</h1>
        <p className="mt-3 text-lg">This page failed to load. Your progress is still saved.</p>
        <Button className="mt-6" onClick={reset}>
          Try again
        </Button>
      </div>
    </main>
  )
}
