import Link from 'next/link'
import { Skyline, LandfallView } from '@/components/art/landfall'
import { HeroActions } from '@/components/hero-actions'
import { QuestFacts } from '@/components/quest-facts'
import { SeamarkIcon } from '@/components/seamark'
import { SiteFooter } from '@/components/site-footer'
import { questHref, quests } from '@/lib/quests'

const steps = [
  {
    title: 'Walk to a stop',
    text: 'Follow the magenta line on the map. Check in with GPS, or mark the stop yourself if you would rather not share your location.',
  },
  {
    title: 'Read, then look up',
    text: 'Each place has a short story and one detail to find while you are standing in front of it.',
  },
  {
    title: 'Solve the challenge',
    text: 'Look for a detail nearby, then choose an answer or type a name or number. Open Hint if you get stuck.',
  },
]

export default function HomePage() {
  return (
    <main id="content" tabIndex={-1} className="flex-1 outline-none">
      <section className="bg-land flex min-h-[calc(100svh-var(--spacing-header)-var(--spacing-tabs))] flex-col overflow-hidden lg:min-h-[min(52rem,calc(100svh-var(--spacing-header)))]">
        <div className="mx-auto w-full max-w-7xl flex-1 px-5 pt-10 pb-8 lg:px-10 lg:pt-20">
          <h1 className="max-w-4xl text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl">
            Walk Hamburg by its landmarks
          </h1>
          <p className="mt-5 max-w-xl text-lg lg:text-xl">
            Three self-guided routes past 18 places, with a story and a small challenge at each one.
            No account needed.
          </p>
          <HeroActions />
        </div>
        <Skyline className="block h-[32svh] min-h-56 w-full lg:h-[clamp(14rem,100svh-30rem,46svh)]" />
      </section>

      <section aria-labelledby="routes" className="mx-auto max-w-7xl px-5 py-14 lg:px-10 lg:py-20">
        <h2 id="routes" className="text-3xl lg:text-4xl">
          Three routes, one city
        </h2>
        <ul className="mt-8 lg:mt-10">
          {quests.map((quest) => (
            <li key={quest.id} className="border-rule border-t last:border-b">
              <Link
                href={questHref(quest.id)}
                className="group hover:bg-mist grid gap-x-10 transition-colors lg:grid-cols-2 lg:py-6"
              >
                <div className="order-2 pt-4 pb-7 lg:order-1 lg:py-4 lg:pl-1">
                  <h3 className="flex items-center gap-3 text-2xl lg:text-3xl">
                    <SeamarkIcon mark={quest.seamark} className="text-magenta size-6 shrink-0" />
                    <span className="decoration-magenta decoration-3 underline-offset-6 group-hover:underline">
                      {quest.title}
                    </span>
                  </h3>
                  <p className="mt-3 max-w-lg text-lg text-pretty">{quest.summary}</p>
                  <div className="mt-5">
                    <QuestFacts quest={quest} />
                  </div>
                </div>
                <div className="rounded-panel order-1 grid grid-cols-3 overflow-hidden max-lg:mt-6 lg:order-2">
                  {[quest.stops[0]!, quest.stops[3]!, quest.stops[5]!].map((stop) => (
                    <LandfallView
                      crop
                      key={stop.id}
                      stopId={stop.id}
                      className="h-36 w-full lg:h-full lg:min-h-60"
                    />
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how" className="border-ink bg-water-pale border-t-2">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-10 lg:py-20">
          <h2 id="how" className="text-3xl lg:text-4xl">
            How a quest works
          </h2>
          <ol className="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-12">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="border-ink border-t-2 pt-4">
                <h3 className="text-xl">
                  {i + 1}. {title}
                </h3>
                <p className="mt-2 text-lg">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-2xl text-lg">
            <strong>Your location stays with you.</strong> The app asks for it only when you press a
            button, compares it with the next stop on your device, and never saves or sends it.
          </p>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
