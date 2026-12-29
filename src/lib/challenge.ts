import type { Challenge } from './types'

/** Forgiving about case, spaces and punctuation, because people type on the move. */
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

export const matches = (accepted: string[], typed: string): boolean =>
  accepted.some((answer) => plain(answer) === plain(typed))

/** The index of an option, or the text that was typed. */
export type Answer = number | string

export function isCorrect(challenge: Challenge, answer: Answer): boolean {
  return challenge.kind === 'choice'
    ? answer === challenge.answer
    : typeof answer === 'string' && matches(challenge.accepted, answer)
}

/** How many items already sit where they belong. */
export const inPlace = (items: string[], order: string[]): number =>
  items.filter((item, i) => item === order[i]).length

export function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length) return items
  const next = [...items]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item!)
  return next
}

/** The drawing a solved stop adds to the album. */
export const sketchOf = (challenge: Challenge) =>
  challenge.kind === 'choice' ? challenge.options[challenge.answer]!.picture : challenge.sketch
