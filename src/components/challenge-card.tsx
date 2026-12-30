'use client'

import clsx from 'clsx'
import { ArrowDown, ArrowUp, Check, Lock } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { answerKey, isCorrect, moveItem, scrambled, type Answer } from '@/lib/challenge'
import { solvedFirstTry } from '@/lib/progress'
import type {
  Challenge,
  ChoiceChallenge,
  EstimateChallenge,
  OrderChallenge,
  Visit,
} from '@/lib/types'
import { Medallion } from './art/medallion'
import { useKeepFocus } from './use-keep-focus'
import { Button } from './ui'

interface Props {
  observation?: string
  medallion: boolean
  challenge: Challenge
  visit: Visit | undefined
  onReplay: () => void
  onAnswer: (correct: boolean, key: string) => void
}

export function ChallengeCard({
  observation,
  medallion,
  challenge,
  visit,
  onReplay,
  onAnswer,
}: Props) {
  const section = useKeepFocus<HTMLElement>()
  return (
    <section
      ref={section}
      tabIndex={-1}
      aria-labelledby="challenge"
      className="border-ink bg-water-pale border-y-2 outline-none px-5 py-6 lg:px-7"
    >
      <h2 id="challenge" tabIndex={-1} className="scroll-mt-12 text-xl">
        Challenge
      </h2>
      {!visit ? (
        <p className="mt-2 flex items-center gap-2.5">
          <Lock aria-hidden="true" className="size-5 shrink-0" />
          Opens when you reach this stop.
        </p>
      ) : visit.skipped ? (
        <Button className="mt-4 w-full" onClick={onReplay}>
          Play this skipped stop
        </Button>
      ) : visit.solvedAt ? (
        <Solved challenge={challenge} visit={visit} />
      ) : (
        <>
          {observation && (
            <div className="my-4 border-ink border-y py-3">
              {medallion && <Medallion description={observation} />}
              <details>
                <summary className="cursor-pointer font-semibold min-h-11 py-2 underline">
                  {medallion ? 'Describe the detail' : 'Explore this detail'}
                </summary>
                <p>{observation}</p>
              </details>
            </div>
          )}
          <ChallengeForm
            tried={visit.tried}
            challenge={challenge}
            onAnswer={onAnswer}
            autoHint={!observation}
          />
        </>
      )}
    </section>
  )
}

function solutionText(challenge: Challenge): string {
  switch (challenge.kind) {
    case 'entry':
      return challenge.answers[0]
    case 'choice':
      return challenge.options[challenge.answer]!
    case 'estimate':
      return `${challenge.answer} ${challenge.unit}`
    case 'order':
      return challenge.items.join(' → ')
  }
}

function Solved({ challenge, visit }: { challenge: Challenge; visit: Visit }) {
  return (
    <div data-focus-home tabIndex={-1} className="outline-none">
      <p className="mt-2">{challenge.prompt}</p>
      <p className="mt-3 flex items-start gap-2.5 text-lg font-bold">
        <span className="stamp bg-copper mt-0.5 grid size-6 shrink-0 place-items-center text-white">
          <Check aria-hidden="true" className="size-4" strokeWidth={3} />
        </span>
        {solutionText(challenge)}
      </p>
      <p className="mt-2">{challenge.explanation}</p>
      <p className="text-slate mt-3 text-sm">
        {solvedFirstTry(visit)
          ? 'Solved on the first try.'
          : `Solved after ${visit.wrongAnswers + 1} tries.`}
      </p>
    </div>
  )
}

function initialAnswer(challenge: Challenge): Answer | null {
  switch (challenge.kind) {
    case 'entry':
      return ''
    case 'choice':
      return null
    case 'estimate':
      return challenge.min
    case 'order':
      return scrambled(challenge.items)
  }
}

function wrongText(challenge: Challenge, answer: Answer): string {
  if (challenge.kind === 'estimate') {
    return (answer as number) < challenge.answer ? 'Too low. Go higher.' : 'Too high. Go lower.'
  }
  if (challenge.kind === 'order') {
    const right = challenge.items.filter((item, i) => (answer as string[])[i] === item).length
    return right === 0
      ? 'None of them is in the right place yet.'
      : `Not yet. ${right} of ${challenge.items.length} in the right place.`
  }
  return 'Not that one. Have another go.'
}

function ChallengeForm({
  tried,
  autoHint,
  challenge,
  onAnswer,
}: {
  tried: string[] | undefined
  autoHint: boolean
  challenge: Challenge
  onAnswer: (correct: boolean, key: string) => void
}) {
  const [answer, setAnswer] = useState(() => initialAnswer(challenge))
  const [showClue, setShowClue] = useState(false)
  const [feedback, setFeedback] = useState('')

  const change = (next: Answer) => {
    setAnswer(next)
    setFeedback('')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (typeof answer === 'string' && !answer.trim()) {
      setFeedback('Enter an answer first.')
      return
    }
    if (answer === null) {
      setFeedback('Choose an answer first.')
      return
    }
    const correct = isCorrect(challenge, answer)
    const key = answerKey(answer)
    if (!correct && tried?.includes(key)) {
      setFeedback('You already tried that one. Change your answer first.')
      return
    }
    if (!correct) {
      if (autoHint) setShowClue(true)
      setFeedback(
        challenge.kind === 'entry' ? 'Not quite. Try again.' : wrongText(challenge, answer),
      )
    }
    onAnswer(correct, key)
  }

  return (
    <form onSubmit={submit} className="mt-2">
      {challenge.kind === 'entry' && (
        <label className="block">
          {challenge.prompt}
          <input
            type="text"
            inputMode={challenge.inputMode}
            autoComplete="off"
            maxLength={60}
            value={answer as string}
            onChange={(event) => change(event.target.value)}
            className="rounded-control border-ink focus-visible:outline-magenta mt-3 block min-h-12 w-full border-2 bg-white px-3 text-lg focus-visible:outline-3 focus-visible:outline-offset-2"
          />
        </label>
      )}
      {challenge.kind === 'choice' && (
        <Choice challenge={challenge} value={answer as number | null} onChange={change} />
      )}
      {challenge.kind === 'estimate' && (
        <Estimate challenge={challenge} value={answer as number} onChange={change} />
      )}
      {challenge.kind === 'order' && (
        <Order challenge={challenge} value={answer as string[]} onChange={change} />
      )}
      <p role="status" className={clsx('text-brick font-semibold', feedback && 'mt-4')}>
        {feedback}
      </p>
      {challenge.clue && (
        <details
          className="mt-3"
          open={showClue}
          onToggle={(event) => setShowClue(event.currentTarget.open)}
        >
          <summary className="cursor-pointer py-2 font-semibold underline">Hint</summary>
          <p>{challenge.clue}</p>
        </details>
      )}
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
      <legend>{challenge.prompt}</legend>
      <div className="mt-4 flex flex-col gap-2">
        {challenge.options.map((option, i) => (
          <label
            key={option}
            className="rounded-control border-ink has-checked:bg-ink has-focus-visible:outline-magenta flex min-h-12 cursor-pointer items-center gap-3 border-2 bg-white px-4 py-2 font-semibold has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
          >
            <input
              type="radio"
              name={name}
              checked={value === i}
              onChange={() => onChange(i)}
              className="accent-magenta size-4 shrink-0 outline-none"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Estimate({
  challenge,
  value,
  onChange,
}: {
  challenge: EstimateChallenge
  value: number
  onChange: (value: number) => void
}) {
  const id = useId()
  const { min, max, step, unit } = challenge
  return (
    <div>
      <label htmlFor={id}>{challenge.prompt}</label>
      <output htmlFor={id} className="mt-3 block text-3xl font-extrabold tabular-nums">
        {value} <span className="text-lg font-semibold">{unit}</span>
      </output>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={`${value} ${unit}`}
        onChange={(event) => onChange(Number(event.target.value))}
        className="accent-magenta mt-2 h-11 w-full cursor-pointer"
      />
      <div className="flex justify-between text-sm tabular-nums" aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}

function Order({
  challenge,
  value,
  onChange,
}: {
  challenge: OrderChallenge
  value: string[]
  onChange: (value: string[]) => void
}) {
  const [announcement, setAnnouncement] = useState('')
  const move = (from: number, to: number) => {
    onChange(moveItem(value, from, to))
    setAnnouncement(`${value[from]} is now number ${to + 1}`)
  }
  return (
    <fieldset>
      <legend>
        {challenge.prompt} <span className="text-slate">{challenge.hint}.</span>
      </legend>
      <ol className="mt-4 flex flex-col gap-2">
        {value.map((item, i) => (
          <li
            key={item}
            className="rounded-control overflow-hidden border-ink flex items-stretch border-2 bg-white"
          >
            <span className="flex flex-1 items-center gap-3 px-3 py-2 font-semibold">
              <span aria-hidden="true" className="text-slate tabular-nums">
                {i + 1}
              </span>
              {item}
            </span>
            {([-1, 1] as const).map((step) => {
              const Icon = step === -1 ? ArrowUp : ArrowDown
              const blocked = i + step < 0 || i + step >= value.length
              return (
                <button
                  key={step}
                  type="button"
                  aria-label={`Move ${item} ${step === -1 ? 'up' : 'down'}`}
                  aria-disabled={blocked}
                  onClick={() => !blocked && move(i, i + step)}
                  className="border-rule hover:bg-mist aria-disabled:text-rule grid min-h-12 w-11 place-items-center border-l aria-disabled:hover:bg-white"
                >
                  <Icon aria-hidden="true" className="size-5" />
                </button>
              )
            })}
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </fieldset>
  )
}
