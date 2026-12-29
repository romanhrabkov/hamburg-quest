import { expect, test } from '@playwright/test'
import { mapReady } from './helpers'

test.describe('map download', () => {
  // On a slow machine the service worker can take over first and serve the map
  // from its cache, so the failure this test sets up would never happen.
  test.use({ serviceWorkers: 'block' })

  test('a failed map keeps the routes usable and can be retried', async ({ page }) => {
    await page.route('**/map/water.geojson', (route) => route.abort())
    await page.goto('/quests/harbour-marks')
    await expect(page.getByText('The map could not load')).toBeVisible()
    await expect(page.getByRole('link', { name: /Start at Elbphilharmonie/ })).toBeVisible()
    await page.unroute('**/map/water.geojson')
    await page.getByRole('button', { name: 'Try again' }).click()
    await mapReady(page)
    await expect(page.getByText('The map could not load')).toBeHidden()
  })
})

test('without WebGL the app falls back to the lists', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string) {
      // eslint-disable-next-line prefer-rest-params
      return type.startsWith('webgl') ? null : Reflect.apply(original, this, arguments)
    } as typeof original
  })
  await page.goto('/quests/harbour-marks/michel')
  await expect(page.getByText('The map could not load')).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'St. Michaelis' })).toBeVisible()
})

test('works with storage blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError')
      },
    })
  })
  await page.goto('/quests/brick-and-fire/rathaus')
  await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
  await expect(page.getByText('You marked this stop as visited')).toBeVisible()
})

test('contacts no other server', async ({ page, baseURL }) => {
  const foreign: string[] = []
  page.on('request', (request) => {
    const url = request.url()
    if (/^https?:/.test(url) && !url.startsWith(baseURL!)) foreign.push(url)
  })
  await page.goto('/')
  await page.goto('/quests/st-pauli-remix/star-club')
  await mapReady(page)
  await page.goto('/logbook')
  expect(foreign).toEqual([])
})

test('opens pages and the map offline after the first visit', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await context.setOffline(true)
  await page.goto('/quests/st-pauli-remix/park-fiction') // never opened before
  await expect(page.getByRole('heading', { level: 1, name: 'Park Fiction' })).toBeVisible()
  await mapReady(page)
  await expect(page.getByText('The map could not load')).toBeHidden()
  await page.getByRole('link', { name: 'St. Pauli remix' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'St. Pauli remix' })).toBeVisible()
})

test('a failed write can be retried without losing the current visit', async ({ page }) => {
  await page.goto('/quests/brick-and-fire/rathaus')
  await page.evaluate(() => {
    const write = Storage.prototype.setItem
    Storage.prototype.setItem = function (key, value) {
      if (key === 'hamburg-quest:progress') {
        Storage.prototype.setItem = write
        throw new DOMException('Full', 'QuotaExceededError')
      }
      write.call(this, key, value)
    }
  })
  await page.getByRole('button', { name: 'I’m here, mark as visited' }).click()
  await expect(page.getByText('Progress is temporary.')).toBeVisible()
  await page.getByRole('button', { name: 'Retry saving' }).click()
  await expect(page.getByText('Progress is temporary.')).toBeHidden()
  await page.reload()
  await expect(page.getByText('You marked this stop as visited')).toBeVisible()
  await expect(page.getByText('Describe the detail')).toHaveCount(0)
})
