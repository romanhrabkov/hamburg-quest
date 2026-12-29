'use client'

import clsx from 'clsx'
import { BookOpen, Compass } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { inPlace, matches, sketchOf } from '@/lib/challenge'
import { pagesFound } from '@/lib/progress'
import { progressActions } from '@/lib/progress-store'
import type { Quest, Stop, Visits } from '@/lib/types'
import { Picture } from './art/pictures'
import { OrderList } from './order-list'
import { Button, TextAnswer } from './ui'
import { useKeepFocus } from './use-keep-focus'

/** One drawing and one letter for every solved stop. */
const Album = ({ quest, visits }: { quest: Quest; visits: Visits }) => (
  <div>
    <p className="font-semibold">
      {quest.storyline.album}
      <span className="text-slate text-sm">
        {' · '}
        {pagesFound(quest, visits)} of {quest.stops.length} diary pages found
      </span>
    </p>
    <ul aria-hidden="true" className="mt-2 grid grid-cols-6 gap-1.5">
      {quest.stops.map(({ id, challenge, clue }) => (
        <li
          key={id}
          className={clsx(
            'border-ink border-2 text-center font-bold',
            visits[id]?.solvedAt ? 'bg-white' : 'border-dashed',
          )}
        >
          {visits[id]?.solvedAt ? (
            <>
              <Picture id={sketchOf(challenge)} className="block aspect-4/3 w-full" />
              <span className="border-ink text-magenta block border-t-2">{clue.line[0]}</span>
            </>
          ) : (
            <span className="text-slate grid h-full min-h-14 place-items-center">?</span>
          )}
        </li>
      ))}
    </ul>
  </div>
)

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
        <Album quest={quest} visits={visits} />
      </div>
      <p className="text-slate mt-1 text-sm">
        The diary is invented. The places and details are real, and each stop lists its sources.
      </p>
    </section>
  )
}

/** A solved stop gives a diary page, then the way on. */
export function DiaryPage({ quest, stop, visits }: { quest: Quest; stop: Stop; visits: Visits }) {
  const { page, line, next } = stop.clue
  return (
    <div className="rise">
      <section
        aria-labelledby="diary"
        className="border-ink bg-land-pale border-b-2 px-5 py-6 lg:px-7"
      >
        <h2 id="diary" className="flex items-center gap-2.5 text-xl">
          <BookOpen aria-hidden="true" className="text-magenta size-6 shrink-0" />
          {quest.storyline.title}
        </h2>
        <p className="story mt-2 italic">{page}</p>
        <p className="border-ink mt-4 border-2 border-dashed bg-white px-4 py-3">
          <span className="text-slate block text-sm font-semibold">On the back of the page</span>
          <span className="story first-letter:text-magenta block font-semibold">{line}</span>
        </p>
        <div className="mt-4">
          <Album quest={quest} visits={visits} />
        </div>
      </section>
      {next && (
        <section aria-labelledby="next-hint" className="flex gap-4 px-5 pt-6 lg:px-7">
          <Compass aria-hidden="true" className="text-magenta mt-0.5 size-6 shrink-0" />
          <div>
            <h2 id="next-hint" className="text-xl">
              Where next?
            </h2>
            <p className="story mt-1.5">{next}</p>
          </div>
        </section>
      )}
    </div>
  )
}

/** The end of a route: put the lines in order, solve the riddle, read the last page. */
export function FinalRiddle({
  quest,
  visits,
  solved,
}: {
  quest: Quest
  visits: Visits
  solved: boolean
}) {
  const { title, finale, riddle } = quest.storyline
  const root = useKeepFocus<HTMLElement>()
  const complete = pagesFound(quest, visits) === quest.stops.length
  return (
    <section
      ref={root}
      tabIndex={-1}
      aria-labelledby="finale"
      className="border-ink bg-land-pale mt-4 border-2 p-5 outline-none"
    >
      <p className="text-slate text-sm font-semibold">{title}</p>
      <h2 id="finale" data-focus-home tabIndex={-1} className="mt-1 text-xl outline-none">
        {solved ? finale.title : complete ? 'The final riddle' : 'Some pages are missing'}
      </h2>
      {solved ? (
        <>
          <RiddleText lines={riddle.lines} />
          <p className="mt-3 text-lg font-bold">Answer: {riddle.accepted[0]}</p>
          <div className="story mt-4 space-y-3">
            {finale.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-5">
            <Album quest={quest} visits={visits} />
          </div>
        </>
      ) : complete ? (
        <RiddleForm quest={quest} />
      ) : (
        <p className="mt-2">
          Skipped stops give no diary page, and the riddle needs all {quest.stops.length}. To play
          it, clear the simulated progress in the logbook and solve every stop.
        </p>
      )}
    </section>
  )
}

const RiddleText = ({ lines, className }: { lines: string[]; className?: string }) => (
  <p className={clsx('story mt-3', className)}>
    {lines.map((line) => (
      <span key={line} className="first-letter:text-magenta block first-letter:font-bold">
        {line}
      </span>
    ))}
  </p>
)

function RiddleForm({ quest }: { quest: Quest }) {
  const { lines, question, accepted, nudge } = quest.storyline.riddle
  // The lines start in the order they were found, which is never the right one.
  const [order, setOrder] = useState(() => quest.stops.map((stop) => stop.clue.line))
  const [assembled, setAssembled] = useState(false)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!assembled) {
      const right = inPlace(lines, order)
      if (right === lines.length) {
        setAssembled(true)
        setFeedback('')
      } else {
        setFeedback(`Not yet. ${right} of ${lines.length} lines are in the right place.`)
      }
    } else if (matches(accepted, answer)) {
      progressActions.solveRiddle(quest.id)
    } else {
      setFeedback(answer.trim() ? nudge : 'Type an answer first.')
    }
  }

  return (
    <form onSubmit={submit} className="mt-2">
      {assembled ? (
        <>
          <RiddleText lines={lines} className="text-lg font-semibold" />
          <p className="mt-4">{question}</p>
          <TextAnswer
            label="Your answer"
            value={answer}
            onChange={(next) => {
              setAnswer(next)
              setFeedback('')
            }}
          />
        </>
      ) : (
        <OrderList
          prompt="You have all six lines, but the pages were loose. Put the riddle back together."
          hint="The rhymes help: the lines come in pairs."
          value={order}
          onChange={(next) => {
            setOrder(next)
            setFeedback('')
          }}
        />
      )}
      <p role="status" className={clsx('text-brick font-semibold', feedback && 'mt-4')}>
        {feedback}
      </p>
      <Button type="submit" variant="ink" className="mt-4 w-full">
        {assembled ? 'Solve the riddle' : 'Check the order'}
      </Button>
    </form>
  )
}
