import type { Challenge } from './types'

export type Answer = number | string | string[]

export function isCorrect(challenge: Challenge, answer: Answer): boolean {
  switch (challenge.kind) {
    case 'entry':
      return (
        typeof answer === 'string' &&
        challenge.answers.some((value) => value.toLowerCase() === answer.trim().toLowerCase())
      )
    case 'choice':
      return answer === challenge.answer
    case 'estimate':
      return (
        typeof answer === 'number' && Math.abs(answer - challenge.answer) <= challenge.tolerance
      )
    case 'order':
      return (
        Array.isArray(answer) &&
        answer.length === challenge.items.length &&
        challenge.items.every((item, i) => item === answer[i])
      )
  }
}

/** Two answers with the same key are the same attempt, whatever their case or spacing. */
export function answerKey(answer: Answer): string {
  if (typeof answer !== 'string') return JSON.stringify(answer)
  // Store a small comparison key instead of the visitor's free-form text.
  let value = 0
  for (const char of answer.trim().toLowerCase()) {
    value = (Math.imul(value, 16777619) ^ char.codePointAt(0)!) >>> 0
  }
  return value.toString(36)
}

/** A stable starting order that is never the solution. */
export function scrambled(items: string[]): string[] {
  const rotated = [...items.slice(2), ...items.slice(0, 2)]
  return rotated.every((item, i) => item === items[i]) ? [...items].reverse() : rotated
}

export function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length) return items
  const next = [...items]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item!)
  return next
}
