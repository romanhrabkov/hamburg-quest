import type { Metadata } from 'next'
import { SiteFooter } from '@/components/site-footer'
import { TextLink } from '@/components/ui'
import { quests } from '@/lib/quests'

export const metadata: Metadata = {
  title: 'About',
  description: 'Where the stories and maps come from, how your data is handled, and what to check.',
}

const link = { target: '_blank', rel: 'noreferrer' } as const

export default function AboutPage() {
  return (
    <>
      <main
        id="content"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 outline-none lg:py-12"
      >
        <h1 className="text-4xl lg:text-5xl">About Hamburg Quest</h1>
        <div className="story mt-6 space-y-4 [&_h2]:mt-10 [&_h2]:font-sans [&_h2]:text-2xl">
          <p>
            Hamburg Quest is a free guide to three walks through central Hamburg. Its map takes
            inspiration from the sea charts that once guided ships into the harbour.
          </p>

          <h2>Your data</h2>
          <p>
            There are no accounts, cookies, analytics or third-party map servers. Your progress is
            saved in this browser. If saving fails, keep the page open and use Retry saving. You can
            clear progress in the logbook. Your position is requested only after you press a
            location button, is used on your device to measure the distance to a stop, and is
            forgotten when you leave the map or start a simulation.
          </p>

          <h2>Simulated walks</h2>
          <p>
            A simulated walk moves a yellow marker along the same routes, without GPS. Its progress
            is stored separately and is labelled as simulated wherever it appears.
          </p>

          <h2>Before you walk</h2>
          <p>
            The routes were calculated from map data and have not been walked or checked for
            accessibility, lighting or closures. Times and distances are estimates. Opening hours
            are left out on purpose because they change, so check with each place.
          </p>

          <h2>Using it offline</h2>
          <p>
            After the first complete visit your browser keeps a copy of the pages and of the map of
            central Hamburg, so both open without a connection. Browsers may clear that copy when
            storage runs low.
          </p>

          <h2>Map and artwork</h2>
          <p>
            Map data is ©{' '}
            <TextLink href="https://www.openstreetmap.org/copyright" {...link}>
              OpenStreetMap contributors
            </TextLink>
            , available under the Open Database Licence, and was taken from{' '}
            <TextLink href="https://overturemaps.org" {...link}>
              Overture Maps
            </TextLink>
            . The map is drawn with{' '}
            <TextLink href="https://maplibre.org" {...link}>
              MapLibre
            </TextLink>
            . The landmark drawings were made for this project. They are simplified and not to
            scale.
          </p>

          <h2>Sources</h2>
          <p>
            The stories were written from the pages below. If you find a mistake, trust the source
            over the app.
          </p>
        </div>
        {quests.map((quest) => (
          <section key={quest.id} className="mt-6">
            <h3 className="text-lg">{quest.title}</h3>
            <ul className="mt-1">
              {[
                ...new Map(quest.stops.flatMap((s) => s.sources).map((s) => [s.url, s])).values(),
              ].map((source) => (
                <li key={source.url}>
                  <TextLink href={source.url} {...link} className="inline-block py-1">
                    {source.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  )
}
