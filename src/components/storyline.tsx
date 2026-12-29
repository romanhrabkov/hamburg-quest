import clsx from 'clsx'
import { collectedLetters } from '@/lib/progress'
import type { Quest, Stop, Visits } from '@/lib/types'

/** The route's word, with a blank for every stop that is not solved. */
export function WordSlots({ quest, visits }: { quest: Quest; visits: Visits }) {
  const letters = collectedLetters(quest, visits)
  const found = letters.filter(Boolean).length
  return (
    <div>
      <div aria-hidden="true" className="flex gap-1.5">
        {letters.map((letter, i) => (
          <span
            key={quest.stops[i]!.id}
            className={clsx(
              'grid h-11 w-9 place-items-center border-2 text-xl font-extrabold',
              letter ? 'border-ink bg-ink text-white' : 'border-slate border-dashed bg-white',
            )}
          >
            {letter}
          </span>
        ))}
      </div>
      <p className="sr-only">
        {found} of {letters.length} letters found:{' '}
        {letters.map((letter) => letter ?? 'blank').join(', ')}
      </p>
    </div>
  )
}

export function StorylineIntro({ quest, visits }: { quest: Quest; visits: Visits }) {
  const { title, premise } = quest.storyline
  return (
    <section aria-labelledby="storyline" className="border-ink bg-land-pale mt-6 border-2 p-5">
      <h2 id="storyline" className="text-xl">
        {title}
      </h2>
      <div className="story mt-2 space-y-3">
        {premise.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-4">
        <WordSlots quest={quest} visits={visits} />
      </div>
      <p className="text-slate mt-4 text-sm">
        The frame story is invented. What you read at the stops is not, and each lists its sources.
      </p>
    </section>
  )
}

/** What a solved stop adds to the story, and why to walk on. */
export function StoryClue({ quest, stop, visits }: { quest: Quest; stop: Stop; visits: Visits }) {
  const { letter, title, entry, bridge } = stop.clue
  return (
    <section
      aria-labelledby="clue"
      className="border-ink bg-land-pale rise border-b-2 px-5 py-6 lg:px-7"
    >
      <p className="text-slate text-sm font-semibold">{quest.storyline.title}</p>
      <h2 id="clue" className="mt-1 text-xl">
        {letter} for “{title}”
      </h2>
      <p className="story mt-2">{entry}</p>
      <div className="mt-4">
        <WordSlots quest={quest} visits={visits} />
      </div>
      {bridge && <p className="story mt-4">{bridge}</p>}
    </section>
  )
}

export function StoryFinale({ quest, visits }: { quest: Quest; visits: Visits }) {
  const { title, finale, word } = quest.storyline
  const solved = collectedLetters(quest, visits).every(Boolean)
  return (
    <section aria-labelledby="finale" className="border-ink bg-land-pale mt-4 border-2 p-5">
      <p className="text-slate text-sm font-semibold">{title}</p>
      <h2 id="finale" className="mt-1 text-xl">
        {solved ? finale.title : 'Some letters are missing'}
      </h2>
      <div className="mt-4">
        <WordSlots quest={quest} visits={visits} />
      </div>
      {solved ? (
        <div className="story mt-4 space-y-3">
          <p>
            Your six letters spell <strong>{word.toLowerCase()}</strong>.
          </p>
          {finale.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : (
        <p className="mt-4">
          Skipped stops give no letter, so the ending stays closed. To read it, clear the simulated
          progress in the logbook and solve all {quest.stops.length} stops.
        </p>
      )}
    </section>
  )
}
