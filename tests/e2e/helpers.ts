import { expect, type Page } from '@playwright/test'
import { scrambled } from '@/lib/challenge'
import type { Quest, Stop } from '@/lib/types'

/** Answer the challenge of the open stop correctly, using the visible controls. */
export async function solve(page: Page, stop: Stop) {
  const { challenge } = stop
  if (challenge.kind === 'choice') {
    await page.getByRole('radio', { name: challenge.options[challenge.answer]! }).check()
  } else if (challenge.kind === 'entry') {
    await page.getByRole('textbox').fill(challenge.answers[0])
  } else if (challenge.kind === 'estimate') {
    await page.getByRole('slider').fill(String(challenge.answer))
  } else {
    const order = scrambled(challenge.items)
    for (const [target, item] of challenge.items.entries()) {
      for (let at = order.indexOf(item); at > target; at--) {
        await page.getByRole('button', { name: `Move ${item} up` }).click()
        order.splice(at - 1, 0, ...order.splice(at, 1))
      }
    }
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
    const next = quest.stops[i + 1]
    if (next) await page.getByRole('button', { name: `Walk to ${next.name}` }).click()
  }
  await page.getByRole('link', { name: 'See your finished route' }).click()
}

export const mapReady = (page: Page) =>
  expect(page.getByText('Unrolling the chart…')).toBeHidden({ timeout: 25_000 })
