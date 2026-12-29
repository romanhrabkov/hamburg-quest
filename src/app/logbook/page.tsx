import type { Metadata } from 'next'
import { Logbook } from '@/components/logbook'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Logbook',
  description: 'The stops you have solved and the achievements you have earned.',
}

export default function LogbookPage() {
  return (
    <>
      <main
        id="content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 outline-none lg:px-10 lg:py-12"
      >
        <Logbook />
      </main>
      <SiteFooter />
    </>
  )
}
