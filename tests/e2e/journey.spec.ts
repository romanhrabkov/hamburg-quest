import { expect, test, type Page } from '@playwright/test'
import { quests } from '@/lib/quests'
import { solve } from './helpers'

const [brick, harbour] = quests as [(typeof quests)[number], (typeof quests)[number]]
const first = brick.stops[0]!
const markVisited = (page: Page) => page.getByRole('button', { name: 'I’m here, mark as visited' })
const check = (page: Page) => page.getByRole('button', { name: 'Check answer' })
const stored = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem('hamburg-quest:progress') ?? 'null'))

const at = (time: string, solved = false, via = 'self') => ({
  via,
  arrivedAt: `2026-12-28T${time}:00.000Z`,
  wrongAnswers: 0,
  ...(solved && { solvedAt: `2026-12-28T${time}:30.000Z` }),
})

async function startWith(page: Page, visits: { real?: object; demo?: object }, mode = 'real') {
  await page.goto('/about')
  await page.evaluate(
    (state) => localStorage.setItem('hamburg-quest:progress', JSON.stringify(state)),
    { version: 1, mode, visits: { real: {}, demo: {}, ...visits } },
  )
}

test('a visit marked by mistake can be undone without touching others', async ({ page }) => {
  await startWith(page, { real: { elbphilharmonie: at('09:00', true) } })
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await markVisited(page).click()
  await page.getByRole('button', { name: /^Undo/ }).press('Enter')
  await expect(markVisited(page)).toBeVisible()
  await expect(page.getByRole('region', { name: 'Arrival' })).toBeFocused()
  await expect(page.getByText('Opens when you reach this stop.')).toBeVisible()
  expect(Object.keys((await stored(page)).visits.real)).toEqual(['elbphilharmonie'])

  await markVisited(page).click()
  await solve(page, first)
  await expect(page.getByRole('button', { name: /^Undo/ })).toHaveCount(0)
})

test('repeating a wrong answer costs one try', async ({ page }) => {
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await markVisited(page).click()
  await check(page).click()
  await expect(page.getByText('Choose an answer first.')).toBeVisible()
  const wrong = page.getByRole('radio', { name: 'A gate between two turrets' })
  await wrong.check()
  await check(page).click()
  await expect(page.getByText(/^Not that one/)).toBeVisible()
  await expect(wrong).toBeChecked()
  await check(page).dblclick()
  await expect(page.getByText(/already tried that one/)).toBeVisible()
  expect((await stored(page)).visits.real.rathaus.wrongAnswers).toBe(1)
  await solve(page, first)
  await expect(page.getByText('Solved after 2 tries.')).toBeVisible()
})

test('home resumes the latest open challenge, in the current mode', async ({ page }) => {
  await startWith(page, {
    real: {
      rathaus: at('08:00', true),
      elbphilharmonie: at('09:00', true),
      michel: at('10:00'),
    },
    demo: { davidwache: at('12:00', false, 'simulated') },
  })
  await page.goto('/')
  await expect(page.getByText('Your challenge at St. Michaelis is still open.')).toBeVisible()
  await page.getByRole('link', { name: 'Resume Harbour marks' }).click()
  await expect(page).toHaveURL(/harbour-marks\/michel#challenge$/)
  await expect(page.getByRole('heading', { name: 'Challenge' })).toBeInViewport()
  await page.goto('/logbook')
  await page.getByRole('button', { name: 'Return to the simulation' }).click()
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Resume St. Pauli remix' })).toBeVisible()
})

test('both ways to arrive are on the first screen', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phones only')
  const visible = async (path: string) => {
    await page.goto(path)
    const bottom = page.viewportSize()!.height - 61 // the tab bar
    for (const button of [
      page.getByRole('button', { name: 'Use my location' }),
      markVisited(page),
    ]) {
      const box = (await button.boundingBox())!
      expect(box.y + box.height, path).toBeLessThanOrEqual(bottom)
    }
  }
  for (const quest of quests) {
    for (const stop of quest.stops) await visible(`/quests/${quest.id}/${stop.id}`)
  }
  await page.setViewportSize({ width: 320, height: 640 })
  await visible(`/quests/${brick.id}/${first.id}`)
})

test('solving moves focus to the result and offers one way on', async ({ page }) => {
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await markVisited(page).click()
  await page.getByRole('radio', { name: 'The roof of a long building' }).check()
  await check(page).press('Enter')
  await expect(page.locator('[data-focus-home]')).toBeFocused()
  await expect(page.locator('.stamp:visible')).not.toHaveCount(0)
  await expect(page.getByText('1 of 6 solved')).toBeVisible()
  await expect(page.getByRole('link', { name: /St\. Nikolai/ })).toHaveCount(1)
  await page.reload()
  await expect(page.getByText('Solved on the first try.')).toBeVisible()
  // The reward belongs to the moment. A solved stop opens without replaying it.
  await expect(page.getByRole('region', { name: /Challenge/ }).locator('.stamp')).toHaveCount(0)
})

test('an unfinished stop is named as such, and progress says what it counts', async ({ page }) => {
  await startWith(page, { real: { rathaus: at('08:00', true), 'st-nikolai': at('09:00') } })
  await page.goto(`/quests/${brick.id}`)
  const stops = page.getByRole('listitem')
  await expect(stops.filter({ hasText: 'St. Nikolai' })).toContainText('Challenge open')
  await expect(stops.filter({ hasText: 'Rathaus' })).toContainText('Solved')
  await expect(page.getByText('Here now')).toHaveCount(0)
  await expect(page.getByText('1 of 6 solved')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Continue at St. Nikolai Memorial' })).toBeVisible()
})

test('the way on skips stops that are already solved', async ({ page }) => {
  await startWith(page, { real: { michel: at('08:00', true) } })
  await page.goto(`/quests/${harbour.id}/elbphilharmonie`)
  await markVisited(page).click()
  await solve(page, harbour.stops[0]!)
  await expect(page.getByRole('link', { name: 'Continue to Rickmer Rickmers' })).toBeVisible()
})

test('a rough or distant position explains itself', async ({ page, context }) => {
  await context.grantPermissions(['geolocation'])
  await context.setGeolocation({ latitude: 53.5553, longitude: 9.9925, accuracy: 400 })
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await page.getByRole('button', { name: 'Use my location' }).click()
  await expect(page.getByText(/only accurate to about 400 m/)).toBeVisible()
  await context.setGeolocation({ latitude: 52.52, longitude: 13.4, accuracy: 10 })
  await expect(page.getByText(/outside central Hamburg\. You can still/)).toBeVisible()
  await expect(markVisited(page)).toBeVisible()
})

test('reduced motion shows final states at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await markVisited(page).click()
  await solve(page, first)
  const moving = await page.evaluate(
    () =>
      document
        .getAnimations()
        .filter((animation) => animation instanceof CSSAnimation)
        .map((animation) => (animation as CSSAnimation).animationName).length,
  )
  expect(moving).toBe(0)
  await page.goto('/logbook')
  await page.getByRole('button', { name: 'Clear my progress' }).click()
  await expect(page.getByRole('dialog')).toHaveCSS('opacity', '1')
})

test('text at twice the size does not scroll sideways', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phones only')
  for (const path of [
    '/',
    '/explore',
    `/quests/${brick.id}`,
    `/quests/${brick.id}/wasserschloss`,
  ]) {
    await page.goto(path)
    await page.addStyleTag({ content: 'html { font-size: 200% }' })
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, path).toBeLessThanOrEqual(0)
  }
})
