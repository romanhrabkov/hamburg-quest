import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { mapReady, simulateQuest } from './helpers'
import { quests } from '@/lib/quests'

const pages = [
  '/',
  '/explore',
  '/quests/harbour-marks',
  '/quests/brick-and-fire/deichstrasse',
  '/logbook',
  '/about',
]

const audit = async (page: Parameters<typeof mapReady>[0]) => {
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([])
}

for (const path of pages) {
  test(`${path} has no detectable accessibility problems`, async ({ page }) => {
    await page.goto(path)
    if (/explore|quests/.test(path)) await mapReady(page)
    await audit(page)
  })
}

test.describe('with progress', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })
  test('completed and simulated states stay accessible', async ({ page }) => {
    await simulateQuest(page, quests[2]!)
    await expect(page.getByText('Simulated route complete')).toBeVisible()
    await audit(page)
    await page.goto('/quests/st-pauli-remix/planten-un-blomen')
    await audit(page)
    await page.goto('/logbook')
    await audit(page)
  })
})

test('no page scrolls sideways at any supported width', async ({ page }) => {
  for (const width of [320, 375, 390, 768, 960, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of pages) {
      await page.goto(path)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0)
    }
  }
})

test('controls are large enough to touch', async ({ page }) => {
  for (const path of ['/explore', '/quests/brick-and-fire/rathaus']) {
    await page.goto(path)
    await mapReady(page)
    for (const button of await page.getByRole('button').all()) {
      const box = await button.boundingBox()
      if (!box) continue
      const size = Math.round(Math.min(box.width, box.height) * 10) / 10 // layout can give 43.99999
      expect(size, await button.innerText()).toBeGreaterThanOrEqual(44)
    }
  }
})

test('a stop can be solved with the keyboard alone', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard use is checked on desktop')
  await page.goto('/quests/brick-and-fire/st-nikolai')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')

  const tabTo = async (name: string | RegExp, role: 'button' | 'radio' | 'link') => {
    const target = page.getByRole(role, { name })
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab')
      if (await target.evaluate((element) => element === document.activeElement)) return
    }
    throw new Error(`Could not reach ${name} with Tab`)
  }
  await tabTo('I’m here, mark as visited', 'button')
  await page.keyboard.press('Enter')
  await expect(page.getByText('You marked this stop as visited')).toBeVisible()
  await tabTo('Between two rows', 'radio')
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('radio', { name: 'Below the bells' })).toBeChecked()
  await tabTo('Check answer', 'button')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Solved on the first try.')).toBeVisible()
  await tabTo('Continue to Deichstraße', 'link')
})

test('reduced motion skips the walking animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/quests/brick-and-fire/chilehaus')
  await page.goto('/quests/brick-and-fire')
  await page.getByRole('button', { name: /Simulate the walk/ }).click()
  await expect(page.getByText('Reached in a simulated walk')).toBeVisible({ timeout: 2000 })
})

test('focus stays in place when a pressed button disappears', async ({ page }) => {
  await page.goto('/quests/brick-and-fire/rathaus')
  await page.getByRole('button', { name: 'I’m here, mark as visited' }).press('Enter')
  await expect(page.getByRole('region', { name: 'Arrival' })).toBeFocused()

  await page.goto('/logbook')
  await page.getByRole('button', { name: 'Clear my progress' }).press('Enter')
  await expect(page.getByRole('button', { name: 'Keep it' })).toBeFocused()
  await page.getByRole('button', { name: 'Clear progress', exact: true }).press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: 'Logbook' })).toBeFocused()
})

test('the harbour intro respects reduced motion and never blocks the map', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const ship = page.locator('.harbour-ship')
  await expect(page.locator('.harbour-sun')).toHaveCount(1)
  await expect(ship).toHaveCSS('animation-name', 'dock')
  await expect(ship).toHaveCSS('animation-iteration-count', '1')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(
    page
      .locator('.harbour-sun, .harbour-ship, .harbour-gulls, .harbour-wake, .harbour-ripples')
      .evaluateAll((nodes) =>
        nodes.every((node) => getComputedStyle(node).animationName === 'none'),
      ),
  ).resolves.toBe(true)
  await expect(page.locator('.harbour-wake')).toHaveCSS('opacity', '0')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.getByRole('link', { name: 'Open the map' }).press('Enter')
  await expect(page).toHaveURL('/explore')
})
