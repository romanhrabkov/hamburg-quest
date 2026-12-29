import { expect, test } from '@playwright/test'
import { quests } from '@/lib/quests'
import { mapReady, simulateQuest, solve, solveRiddle } from './helpers'

const [brick, harbour] = quests as [(typeof quests)[number], (typeof quests)[number]]
const first = brick.stops[0]!

test('landing page leads to the map without a registration', async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Walk Hamburg by its landmarks')
  await page.getByRole('link', { name: 'Open the map' }).click()
  await expect(page).toHaveURL('/explore')
  await mapReady(page)
  expect(problems).toEqual([])
})

test('a quest can be chosen and a map marker opens its stop', async ({ page }) => {
  await page.goto('/explore')
  await page.getByRole('link', { name: new RegExp(harbour.title) }).click()
  await expect(page.getByRole('heading', { level: 1, name: harbour.title })).toBeVisible()
  await mapReady(page)
  const map = page.getByRole('region', { name: 'Map', exact: true })
  await expect(map.getByRole('button', { name: /Harbour marks/ })).toHaveCount(harbour.stops.length)
  await page.waitForTimeout(1200) // let the camera settle
  await map.getByRole('button', { name: /^6 Fischauktionshalle/ }).click()
  await expect(page).toHaveURL('/quests/harbour-marks/fischauktionshalle')
  await expect(page.getByRole('heading', { level: 1, name: 'Fischauktionshalle' })).toBeVisible()
})

test('map controls zoom, and enlarge the map on small screens', async ({ page, isMobile }) => {
  await page.goto('/explore')
  await mapReady(page)
  const map = page.getByRole('region', { name: 'Map', exact: true })
  const scale = map.locator('.maplibregl-ctrl-scale')
  const before = await scale.innerText()
  await map.getByRole('button', { name: 'Zoom in' }).click()
  await expect(scale).not.toHaveText(before)
  if (isMobile) {
    const height = (await map.boundingBox())!.height
    await map.getByRole('button', { name: 'Enlarge map' }).click()
    await expect.poll(async () => (await map.boundingBox())!.height).toBeGreaterThan(height * 1.5)
  }
})

test('blocked location is explained and does not block the quest', async ({ page }) => {
  // No permission is granted, so the browser refuses the request.
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await expect(page.getByText('Opens when you reach this stop.')).toBeVisible()
  await page.getByRole('button', { name: 'Use my location' }).click()
  await expect(page.getByText(/Your browser is blocking location/)).toBeVisible()
  await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
  await expect(page.getByText('You marked this stop as visited')).toBeVisible()
  await solve(page, first)
  await expect(page.getByRole('link', { name: /^Continue to/ })).toBeVisible()
})

test('GPS check-in opens only near the stop and stores no position', async ({ page, context }) => {
  await context.grantPermissions(['geolocation'])
  await context.setGeolocation({ latitude: 53.5553, longitude: 9.9925, accuracy: 10 })
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await page.getByRole('button', { name: 'Use my location' }).click()
  await expect(page.getByText(/^\d+ m away$/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Check in' })).toBeHidden()

  await context.setGeolocation({ latitude: 53.5505, longitude: 9.9926, accuracy: 10 })
  await page.getByRole('button', { name: 'Check in' }).click()
  await expect(page.getByText('You were here, confirmed by GPS')).toBeVisible()
  const stored = await page.evaluate(() => JSON.stringify(localStorage))
  expect(stored).toContain('gps')
  expect(stored).not.toMatch(/53\.5|9\.99/)
})

test('entering a simulation stops GPS and leaving it requires a fresh opt-in', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['geolocation'])
  await context.setGeolocation({ latitude: 53.5505, longitude: 9.9926, accuracy: 10 })
  await page.goto(`/quests/${brick.id}`)
  const show = page.getByRole('button', { name: 'Show my location' })
  const stop = page.getByRole('button', { name: 'Stop showing my location' })
  await show.click()
  await expect(stop).toBeVisible()
  await page.getByRole('button', { name: /Simulate the walk/ }).click()
  await expect(page.getByText('Reached in a simulated walk')).toBeVisible()
  await expect(show).toHaveCount(0)
  await expect(stop).toHaveCount(0)
  await context.setGeolocation({ latitude: 52.52, longitude: 13.4, accuracy: 10 })
  await page.getByRole('button', { name: 'End simulation' }).click()
  await expect(show).toBeVisible()
  await expect(page.getByText(/You are outside central Hamburg/)).toBeHidden()
  await show.click()
  await expect(page.getByText(/You are outside central Hamburg/)).toBeVisible()
})

test('a visitor outside Hamburg is told why they are not on the map', async ({ page, context }) => {
  await context.grantPermissions(['geolocation'])
  await context.setGeolocation({ latitude: 52.52, longitude: 13.4, accuracy: 10 })
  await page.goto('/explore')
  await mapReady(page)
  await page.getByRole('button', { name: 'Show my location' }).click()
  await expect(page.getByText(/You are outside central Hamburg/)).toBeVisible()
})

test('a wrong answer opens the hint, and a solved stop leads on', async ({ page }) => {
  await page.goto(`/quests/${brick.id}`)
  await expect(page.getByRole('heading', { name: brick.storyline.title })).toBeVisible()
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByText('Choose a picture first.')).toBeVisible()
  await page.getByRole('radio', { name: 'A rock in the middle of the sea' }).check()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByText(first.challenge.hint)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Show a hint' })).toHaveCount(0)
  await expect(page.getByText(first.clue.page)).toBeHidden()
  await solve(page, first)
  await expect(page.getByText('Solved after 2 tries.')).toBeVisible()
  await expect(page.getByText(first.clue.page)).toBeVisible()
  await expect(page.getByText(first.clue.next!)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Continue to the next stop' })).toBeVisible()
})

test('a typed stop has a hint on request and a description for closed places', async ({ page }) => {
  const stop = brick.stops[2]!
  await page.goto(`/quests/${brick.id}/${stop.id}`)
  await expect(page.getByText('Opens when you reach this stop.')).toBeVisible()
  await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
  await expect(page.getByText(stop.challenge.hint)).toBeHidden()
  await page.getByRole('button', { name: 'Show a hint' }).click()
  await expect(page.getByText(stop.challenge.hint)).toBeVisible()
  await expect(page.getByText(stop.view)).toBeHidden()
  await page.getByText('Closed, covered or hard to see?').click()
  await expect(page.getByText(stop.view)).toBeVisible()
  await page.getByRole('textbox').fill('25')
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByText(/^Not that one/)).toBeVisible()
  await solve(page, stop)
})

test('a closed stop can be skipped without ending the route', async ({ page }) => {
  for (const [i, stop] of brick.stops.entries()) {
    await page.goto(`/quests/${brick.id}/${stop.id}`)
    await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
    if (i !== 1) {
      await solve(page, stop)
      continue
    }
    await page.getByText('Closed, covered or hard to see?').click()
    await page.getByRole('button', { name: 'Skip this question' }).click()
    await expect(page.getByText(/^Skipped\. The diary page/)).toBeVisible()
    await expect(page.getByText(stop.clue.page)).toBeVisible()
  }
  await page.getByRole('link', { name: 'Solve the final riddle' }).click()
  await expect(page.getByText('5 solved and 1 skipped.')).toBeVisible()
  await solveRiddle(page, brick)
  await expect(page.getByText(brick.storyline.finale.text[0]!)).toBeVisible()
})

test.describe('simulated walk', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('completes a quest, survives a refresh, and can be reset', async ({ page }) => {
    await simulateQuest(page, brick)
    await expect(page.getByText('Simulated route complete')).toBeVisible()
    await page.getByRole('button', { name: 'Check the order' }).click()
    await expect(page.getByText(/^Not yet\. \d of 6 lines/)).toBeVisible()
    await expect(page.getByText(brick.storyline.finale.text[0]!)).toBeHidden()
    await solveRiddle(page, brick)
    await expect(page.getByRole('heading', { name: brick.storyline.finale.title })).toBeVisible()
    await page.reload()
    await expect(page.getByText('Simulated route complete')).toBeVisible()
    await expect(page.getByText(brick.storyline.finale.text[0]!)).toBeVisible()

    await page.getByRole('link', { name: 'Open your logbook' }).click()
    await expect(page.getByRole('heading', { name: 'Simulated logbook' })).toBeVisible()
    await expect(page.getByText(/6 of 18 stops solved, 3 of 8 achievements/)).toBeVisible()

    // Real progress is untouched by the simulation.
    await page.getByRole('button', { name: 'End simulation' }).click()
    await expect(page.getByText('Nothing logged yet.')).toBeVisible()
    await page.getByRole('button', { name: 'Return to the simulation' }).click()

    await page.getByRole('button', { name: 'Clear simulated progress' }).click()
    await page.getByRole('button', { name: 'Keep it' }).click()
    await expect(page.getByText(/6 of 18/)).toBeVisible()
    await page.getByRole('button', { name: 'Clear simulated progress' }).click()
    await page.getByRole('button', { name: 'Clear progress', exact: true }).click()
    await expect(page.getByText('Nothing logged yet.')).toBeVisible()
    await page.reload()
    await expect(page.getByText('Nothing logged yet.')).toBeVisible()
  })

  test('can skip to the last stop for a short demo', async ({ page }) => {
    await page.goto(`/quests/${harbour.id}`)
    await page.getByRole('button', { name: /Simulate the walk/ }).click()
    await expect(page.getByText('Reached in a simulated walk')).toBeVisible()
    await page.goBack()
    await page.getByRole('button', { name: 'Skip to the last stop' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Fischauktionshalle' })).toBeVisible()
    await expect(page.getByText('Reached in a simulated walk')).toBeVisible()
    await page.goto('/logbook')
    await expect(
      page.getByText(/0 of 18 stops solved, 5 skipped, 0 of 8 achievements/),
    ).toBeVisible()
    await page.goBack()
    await solve(page, harbour.stops.at(-1)!)
    await page.getByRole('link', { name: 'See your finished route' }).click()
    await expect(page.getByText('Simulated route complete')).toBeVisible()
    await expect(page.getByText(/1 solved and 5 skipped/)).toBeVisible()
    // Skipped stops give no page, so the ending stays closed.
    await expect(page.getByRole('heading', { name: 'Some pages are missing' })).toBeVisible()
    await expect(page.getByText(harbour.storyline.finale.text[0]!)).toBeHidden()
    await page.getByRole('link', { name: 'Open your logbook' }).click()
    await expect(
      page.getByText(/1 of 18 stops solved, 5 skipped, 1 of 8 achievements/),
    ).toBeVisible()
  })
})

test('clearing the simulation also stops a walk in progress', async ({ page }) => {
  await page.goto(`/quests/${brick.id}/${brick.stops[1]!.id}`)
  await page.evaluate(() => {
    const visit = { via: 'simulated', arrivedAt: new Date().toISOString(), wrongAnswers: 0 }
    const visits = { real: {}, demo: { rathaus: visit } }
    localStorage.setItem(
      'hamburg-quest:progress',
      JSON.stringify({ version: 1, mode: 'demo', visits }),
    )
  })
  await page.reload()
  await page.getByRole('button', { name: 'Walk here' }).click()
  await page.getByRole('link', { name: 'Logbook' }).first().click()
  await page.getByRole('button', { name: 'Clear simulated progress' }).click()
  await page.getByRole('button', { name: 'Clear progress', exact: true }).click()
  await page.waitForTimeout(3000) // longer than the walk
  await expect(page.getByText('Nothing logged yet.')).toBeVisible()
})

test('the animated walk ends in an arrival', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Simulate a walk/ }).click()
  await solve(page, first)
  await page.getByRole('button', { name: /^Walk to/ }).click()
  await expect(page.getByText(/^Walking to/)).toBeVisible()
  await expect(page.getByText('Reached in a simulated walk')).toBeVisible()
  // An unfinished quest is offered again on the landing page.
  await page.goto('/')
  await page.getByRole('link', { name: 'Resume Brick and fire' }).click()
  await expect(page).toHaveURL(/st-nikolai$/)
})

test('unknown addresses get a helpful page', async ({ page }) => {
  const response = await page.goto('/quests/brick-and-fire/atlantis')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Off the chart' })).toBeVisible()
})
