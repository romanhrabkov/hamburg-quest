'use client'

import clsx from 'clsx'
import { Check, Lock } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { isCorrect, sketchOf, type Answer } from '@/lib/challenge'
import { solvedFirstTry } from '@/lib/progress'
import type { Challenge, ChoiceChallenge, ReadChallenge, Visit } from '@/lib/types'
import { Picture } from './art/pictures'
import { useKeepFocus } from './use-keep-focus'
import { Button, TextAnswer } from './ui'

interface Props {
  challenge: Challenge
  /** What there is to see here, for anyone who cannot see it. */
  view: string
  simulated: boolean
  visit: Visit | undefined
  onAnswer: (correct: boolean) => void
  onSkip: () => void
}

export function ChallengeCard({ challenge, view, simulated, visit, onAnswer, onSkip }: Props) {
  const section = useKeepFocus<HTMLElement>()
  return (
    <section
      ref={section}
      tabIndex={-1}
      aria-labelledby="challenge"
      className="border-ink bg-water-pale border-y-2 outline-none px-5 py-6 lg:px-7"
    >
      <h2 id="challenge" className="text-xl">
        The question
      </h2>
      {!visit ? (
        <p className="mt-2 flex items-center gap-2.5">
          <Lock aria-hidden="true" className="size-5 shrink-0" />
          Opens when you reach this stop.
        </p>
      ) : visit.solvedAt || visit.skipped ? (
        <Solved challenge={challenge} visit={visit} />
      ) : (
        <ChallengeForm
          challenge={challenge}
          view={view}
          simulated={simulated}
          hinted={visit.wrongAnswers > 0}
          onAnswer={onAnswer}
          onSkip={onSkip}
        />
      )}
    </section>
  )
}

function Solved({ challenge, visit }: { challenge: Challenge; visit: Visit }) {
  return (
    <div data-focus-home tabIndex={-1} className="outline-none">
      <p className="mt-2">{challenge.prompt}</p>
      <p className="mt-3 flex items-center gap-2.5 text-lg font-bold">
        <Picture id={sketchOf(challenge)} className="border-ink h-15 w-20 border-2 bg-white" />
        <span className="stamp bg-copper grid size-6 shrink-0 place-items-center text-white">
          <Check aria-hidden="true" className="size-4" strokeWidth={3} />
        </span>
        {challenge.kind === 'choice'
          ? challenge.options[challenge.answer]!.label
          : challenge.accepted[0]}
      </p>
      <p className="mt-2">{challenge.explanation}</p>
      <p className="text-slate mt-3 text-sm">
        {visit.skipped
          ? visit.via === 'simulated'
            ? 'Skipped in the simulated walk.'
            : 'Skipped. The diary page is yours all the same.'
          : solvedFirstTry(visit)
            ? 'Solved on the first try.'
            : `Solved after ${visit.wrongAnswers + 1} tries.`}
      </p>
    </div>
  )
}

function ChallengeForm({
  challenge,
  view,
  simulated,
  hinted,
  onAnswer,
  onSkip,
}: Omit<Props, 'visit'> & {
  /** After a wrong answer the hint opens by itself. */
  hinted: boolean
}) {
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [feedback, setFeedback] = useState('')
  const [asked, setAsked] = useState(false)

  const change = (next: Answer) => {
    setAnswer(next)
    setFeedback('')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (answer === null || answer === '') {
      setFeedback(challenge.kind === 'choice' ? 'Choose a picture first.' : 'Type an answer first.')
      return
    }
    const correct = isCorrect(challenge, answer)
    if (!correct) setFeedback('Not that one. The hint may help.')
    onAnswer(correct)
  }

  return (
    <form onSubmit={submit} className="mt-2">
      {challenge.kind === 'choice' ? (
        <Choice challenge={challenge} value={answer as number | null} onChange={change} />
      ) : (
        <Read challenge={challenge} value={(answer as string | null) ?? ''} onChange={change} />
      )}
      {simulated && <Note title="If you were standing there">{view}</Note>}
      {(asked || hinted) && <Note title="Hint">{challenge.hint}</Note>}
      <p role="status" className={clsx('text-brick font-semibold', feedback && 'mt-4')}>
        {feedback}
      </p>
      <Button type="submit" variant="ink" className="mt-4 w-full">
        Check answer
      </Button>
      {!asked && !hinted && (
        <Button
          type="button"
          variant="outline"
          className="mt-2 w-full"
          onClick={() => setAsked(true)}
        >
          Show a hint
        </Button>
      )}
      {!simulated && (
        <details className="mt-3">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4">
            Closed, covered or hard to see?
          </summary>
          <p className="story">{view}</p>
          <p className="mt-3">
            If that is not enough, skip the question. You still get the diary page, but the stop
            does not count as solved.
          </p>
          <Button variant="outline" className="mt-3 w-full" onClick={onSkip}>
            Skip this question
          </Button>
        </details>
      )}
    </form>
  )
}

const Note = ({ title, children }: { title: string; children: string }) => (
  <div className="border-ink mt-4 border-l-4 pl-4">
    <p className="font-semibold">{title}</p>
    <p className="story mt-1">{children}</p>
  </div>
)

function Choice({
  challenge,
  value,
  onChange,
}: {
  challenge: ChoiceChallenge
  value: number | null
  onChange: (value: number) => void
}) {
  const name = useId()
  return (
    <fieldset>
      <legend className="story">{challenge.prompt}</legend>
      <div className="mt-4 grid gap-2.5">
        {challenge.options.map((option, i) => (
          <label
            key={option.label}
            className="border-ink has-checked:bg-ink has-focus-visible:outline-magenta flex cursor-pointer items-stretch border-2 bg-white font-semibold has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
          >
            <span className="border-ink grid w-28 shrink-0 place-items-center border-r-2 bg-white p-2">
              <Picture id={option.picture} className="block h-18 w-full" />
            </span>
            <span className="flex min-h-12 flex-1 items-center gap-2.5 px-3 py-2 leading-tight">
              <input
                type="radio"
                name={name}
                checked={value === i}
                onChange={() => onChange(i)}
                className="accent-magenta size-4 shrink-0 outline-none"
              />
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Read({
  challenge,
  value,
  onChange,
}: {
  challenge: ReadChallenge
  value: string
  onChange: (value: string) => void
}) {
  return (
    <>
      <p className="story">{challenge.prompt}</p>
      <TextAnswer
        label={challenge.label}
        numeric={challenge.numeric}
        value={value}
        onChange={onChange}
      />
    </>
  )
}
