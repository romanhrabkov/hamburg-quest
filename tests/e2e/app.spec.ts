import { expect, test } from '@playwright/test'
import { quests } from '@/lib/quests'
import { mapReady, simulateQuest, solve } from './helpers'

const [brick, harbour] = quests as [(typeof quests)[number], (typeof quests)[number]]
const first = brick.stops[0]!

test('landing page leads to the map without a registration', async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Walk Hamburg by its landmarks')
  await expect(page.getByText(/choose an answer or type a name or number/)).toBeVisible()
  await page.getByRole('link', { name: 'Open the map' }).click()
  await expect(page).toHaveURL('/explore')
  await mapReady(page)
  expect(problems).toEqual([])
})

test('a quest can be chosen and a map marker opens its stop', async ({ page }) => {
  await page.goto('/explore')
  await page
    .getByRole('navigation', { name: 'Map key' })
    .getByRole('link', { name: new RegExp(harbour.title) })
    .click()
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

test('wrong answers give a hint and can be corrected', async ({ page }) => {
  await page.goto(`/quests/${brick.id}/${first.id}`)
  await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
  await page.getByRole('radio', { name: 'A gate between two turrets' }).check()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByText(first.challenge.clue!)).toBeVisible()
  await solve(page, first)
  await expect(page.getByText('Solved after 2 tries.')).toBeVisible()
})

test.describe('simulated walk', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('completes a quest, survives a refresh, and can be reset', async ({ page }) => {
    await simulateQuest(page, brick)
    await expect(page.getByText('Simulated route complete')).toBeVisible()
    await page.reload()
    await expect(page.getByText('Simulated route complete')).toBeVisible()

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
    await page.getByRole('link', { name: 'Open your logbook' }).click()
    await expect(
      page.getByText(/1 of 18 stops solved, 5 skipped, 1 of 8 achievements/),
    ).toBeVisible()
    await page.goto(`/quests/${harbour.id}/${harbour.stops[0]!.id}`)
    await page.getByRole('button', { name: 'Play this skipped stop' }).click()
    await solve(page, harbour.stops[0]!)
    await page.goto('/logbook')
    await expect(page.getByText(/2 of 18 stops solved, 4 skipped/)).toBeVisible()
  })

  test('restarting from home preserves other routes and real visits', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(
      ([ids, other]) => {
        const now = new Date().toISOString()
        const solved = { via: 'simulated', arrivedAt: now, solvedAt: now, wrongAnswers: 0 }
        const demo = Object.fromEntries(ids.map((id) => [id, { ...solved, skipped: true }]))
        const visits = {
          real: { rathaus: { ...solved, via: 'self' } },
          demo: { ...demo, ...Object.fromEntries(other.map((id) => [id, solved])) },
        }
        localStorage.setItem(
          'hamburg-quest:progress',
          JSON.stringify({ version: 1, mode: 'demo', visits }),
        )
      },
      [brick.stops.map((stop) => stop.id), harbour.stops.map((stop) => stop.id)] as const,
    )
    await page.reload()
    const restart = page.getByRole('button', { name: 'Restart Brick and fire simulation' })
    await restart.click()
    await page.getByRole('button', { name: 'Keep progress' }).click()
    await restart.click()
    await page.getByRole('button', { name: 'Restart simulation' }).click()
    await expect(page.getByText('Reached in a simulated walk')).toBeVisible()
    await expect(page.getByRole('radio').first()).toBeVisible()
    await page.goto('/logbook')
    await expect(page.getByText(/6 of 18 stops solved/)).toBeVisible()
    await page.getByRole('button', { name: 'End simulation' }).click()
    await expect(page.getByText(/1 of 18 stops solved/)).toBeVisible()
  })

  test('answer selection and hints stay in their own mode', async ({ page }) => {
    await page.goto(`/quests/${brick.id}/${first.id}`)
    await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
    await page.goto(`/quests/${brick.id}`)
    await page.getByRole('button', { name: /Simulate the walk/ }).click()
    const wrong = page.getByRole('radio', { name: 'A gate between two turrets' })
    await wrong.check()
    await page.getByRole('button', { name: 'Check answer' }).click()
    await expect(page.getByText(first.challenge.clue!)).toBeHidden()
    await page.getByText('Hint', { exact: true }).click()
    await expect(page.getByText(first.challenge.clue!)).toBeVisible()
    await page.getByRole('button', { name: 'End simulation' }).click()
    await expect(page.getByText('You marked this stop as visited')).toBeVisible()
    await expect(wrong).not.toBeChecked()
    await expect(page.getByText(first.challenge.clue!)).toBeHidden()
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

test('clearing in another tab stops a pending walk', async ({ page, context }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Simulate a walk/ }).click()
  await expect(page.getByText('Reached in a simulated walk')).toBeVisible()
  const other = await context.newPage()
  await other.goto('/logbook')
  await other.getByRole('button', { name: 'Clear simulated progress' }).click()
  await page.goto(`/quests/${brick.id}/${brick.stops[1]!.id}`)
  const walk = page.getByRole('button', { name: 'Walk here' })
  await walk.click()
  await expect(page.getByText(/^Walking to/)).toBeVisible()
  await other.getByRole('button', { name: 'Clear progress', exact: true }).click()
  await expect(walk).toBeVisible()
  await page.reload()
  await expect(walk).toBeVisible()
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

test('typed answers ignore case and spaces and blank input costs no attempts', async ({ page }) => {
  await page.goto('/quests/harbour-marks/landungsbruecken')
  await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
  const field = page.getByRole('textbox')
  await field.fill('  ')
  await field.press('Enter')
  await expect(page.getByText('Enter an answer first.')).toBeVisible()
  await field.fill(' hAnS ')
  await field.press('Enter')
  await expect(page.getByText('Solved on the first try.')).toBeVisible()
})

test('Wasserschloss accepts the view from Poggenmühlenbrücke', async ({ page, context }) => {
  await context.grantPermissions(['geolocation'])
  await context.setGeolocation({ latitude: 53.546, longitude: 10.00205, accuracy: 5 })
  await page.goto('/quests/brick-and-fire/wasserschloss')
  await page.getByRole('button', { name: 'Use my location' }).click()
  await page.getByRole('button', { name: 'Check in' }).click()
  await expect(page.getByText('You were here, confirmed by GPS')).toBeVisible()
})

test('route facts precede a visible start and a pending demo resumes at its detail', async ({
  page,
  isMobile,
}) => {
  await page.goto('/quests/brick-and-fire')
  await expect(page.getByText('10 flights · unverified')).toBeVisible()
  const start = page.getByRole('link', { name: 'Start at Rathaus' })
  await expect(start).toBeInViewport({ ratio: 1 })
  if (isMobile) {
    const bounds = await start.boundingBox()
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(page.viewportSize()!.height - 62)
  }
  await page.getByRole('button', { name: /Simulate the walk/ }).click()
  await page.getByRole('button', { name: 'Enlarge medallion' }).press('Enter')
  await expect(page.getByRole('button', { name: 'Show full medallion' })).toBeVisible()
  await page.getByText('Describe the detail').click()
  await expect(page.getByText(first.demoObservation)).toBeVisible()
  await page.goto('/logbook')
  await page.getByRole('link', { name: /Rathaus.*Resume challenge/ }).click()
  await expect(page).toHaveURL(/rathaus#challenge$/)
  await expect(page.getByRole('heading', { name: 'Challenge' })).toBeInViewport()
  await solve(page, first)
  await expect(page.getByRole('link', { name: /St. Nikolai Memorial/ })).toHaveCount(0)
  await page.getByRole('button', { name: /Walk to St. Nikolai/ }).click()
  await page.getByText('Explore this detail').click()
  await expect(page.getByText(brick.stops[1]!.demoObservation)).toBeVisible()
})

test('leaving the map turns off the GPS watch', async ({ page, context }) => {
  await context.grantPermissions(['geolocation'])
  await context.setGeolocation({ latitude: 53.5505, longitude: 9.9926, accuracy: 10 })
  await page.goto('/explore')
  await page.getByRole('button', { name: 'Show my location' }).click()
  await expect(page.getByRole('button', { name: 'Stop showing my location' })).toBeVisible()
  await page.getByRole('link', { name: 'Logbook' }).first().click()
  await expect(page.getByRole('heading', { name: 'Logbook' })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('button', { name: 'Show my location' })).toBeVisible()
})
