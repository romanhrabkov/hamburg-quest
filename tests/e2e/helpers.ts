import { expect, type Page } from '@playwright/test'
import type { Quest, Stop } from '@/lib/types'

/** Answer the challenge of the open stop correctly, using the visible controls. */
export async function solve(page: Page, stop: Stop) {
  const { challenge } = stop
  if (challenge.kind === 'choice') {
    const { label } = challenge.options[challenge.answer]!
    await page.getByRole('radio', { name: label, exact: true }).check()
  } else {
    await page.getByRole('textbox', { name: challenge.label }).fill(challenge.accepted[0]!)
  }
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByText(challenge.explanation)).toBeVisible()
}

export async function simulateQuest(page: Page, quest: Quest) {
  await page.goto(`/quests/${quest.id}`)
  await page.getByRole('button', { name: /Simulate the walk|Start simulated walk/ }).click()
  for (const [i, stop] of quest.stops.entries()) {
    await expect(page.getByRole('heading', { level: 1, name: stop.name })).toBeVisible()
    await expect(page.getByText('Reached in a simulated walk')).toBeVisible()
    await solve(page, stop)
    await expect(page.getByText(stop.clue.page)).toBeVisible()
    const next = quest.stops[i + 1]
    if (next) await page.getByRole('button', { name: 'Walk to the next stop' }).click()
  }
  await page.getByRole('link', { name: 'Solve the final riddle' }).click()
}

/** Put the six lines in order, then type the answer. */
export async function solveRiddle(page: Page, quest: Quest) {
  const { lines, accepted } = quest.storyline.riddle
  const order = quest.stops.map((stop) => stop.clue.line)
  for (const [target, line] of lines.entries()) {
    for (let at = order.indexOf(line); at > target; at--) {
      await page.getByRole('button', { name: `Move ${line} up` }).click()
      order.splice(at - 1, 0, ...order.splice(at, 1))
    }
  }
  await page.getByRole('button', { name: 'Check the order' }).click()
  await page.getByRole('textbox', { name: 'Your answer' }).fill(accepted[0]!)
  await page.getByRole('button', { name: 'Solve the riddle' }).click()
}

export const mapReady = (page: Page) =>
  expect(page.getByText('Unrolling the chart…')).toBeHidden({ timeout: 25_000 })
