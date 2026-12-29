import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main id="content" className="bg-land grid flex-1 place-items-center px-5 py-16 text-center">
      <div>
        <h1 className="text-4xl">Off the chart</h1>
        <p className="mt-3 text-lg">There is no page at this address.</p>
        <ButtonLink href="/explore" className="mt-6">
          Back to the map
        </ButtonLink>
      </div>
    </main>
  )
}
