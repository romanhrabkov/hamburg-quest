'use client'

import clsx from 'clsx'
import { Check, Lock } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { isCorrect, type Answer } from '@/lib/challenge'
import { solvedFirstTry } from '@/lib/progress'
import type { Challenge, ChoiceChallenge, ReadChallenge, Visit } from '@/lib/types'
import { Picture } from './art/pictures'
import { useKeepFocus } from './use-keep-focus'
import { Button, TextAnswer } from './ui'

interface Props {
  challenge: Challenge
  visit: Visit | undefined
  onAnswer: (correct: boolean) => void
}

export function ChallengeCard({ challenge, visit, onAnswer }: Props) {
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
        <ChallengeForm challenge={challenge} onAnswer={onAnswer} />
      )}
    </section>
  )
}

function Solved({ challenge, visit }: { challenge: Challenge; visit: Visit }) {
  const solution = challenge.kind === 'choice' ? challenge.options[challenge.answer] : undefined
  return (
    <div data-focus-home tabIndex={-1} className="outline-none">
      <p className="mt-2">{challenge.prompt}</p>
      <p className="mt-3 flex items-center gap-2.5 text-lg font-bold">
        {solution && (
          <Picture id={solution.picture} className="border-ink h-15 w-20 border-2 bg-white" />
        )}
        <span className="stamp bg-copper grid size-6 shrink-0 place-items-center text-white">
          <Check aria-hidden="true" className="size-4" strokeWidth={3} />
        </span>
        {challenge.kind === 'choice' ? solution?.label : challenge.accepted[0]}
      </p>
      <p className="mt-2">{challenge.explanation}</p>
      <p className="text-slate mt-3 text-sm">
        {visit.skipped
          ? 'Skipped in the simulated walk.'
          : solvedFirstTry(visit)
            ? 'Solved on the first try.'
            : `Solved after ${visit.wrongAnswers + 1} tries.`}
      </p>
    </div>
  )
}

function ChallengeForm({
  challenge,
  onAnswer,
}: {
  challenge: Challenge
  onAnswer: (correct: boolean) => void
}) {
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [feedback, setFeedback] = useState('')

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
    if (!correct) {
      const nudge =
        challenge.kind === 'choice' ? challenge.options[answer as number]?.nudge : challenge.nudge
      setFeedback(nudge ?? 'Not that one. Have another look.')
    }
    onAnswer(correct)
  }

  return (
    <form onSubmit={submit} className="mt-2">
      {challenge.kind === 'choice' ? (
        <Choice challenge={challenge} value={answer as number | null} onChange={change} />
      ) : (
        <Read challenge={challenge} value={(answer as string | null) ?? ''} onChange={change} />
      )}
      <p role="status" className={clsx('text-brick font-semibold', feedback && 'mt-4')}>
        {feedback}
      </p>
      <Button type="submit" variant="ink" className="mt-4 w-full">
        Check answer
      </Button>
    </form>
  )
}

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
