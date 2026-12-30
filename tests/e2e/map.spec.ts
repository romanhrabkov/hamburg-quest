import { expect, test, type Page } from '@playwright/test'
import { allStops, quests } from '@/lib/quests'
import { mapReady } from './helpers'

const [brick, harbour] = quests as [(typeof quests)[number], (typeof quests)[number]]
const map = (page: Page) => page.getByRole('region', { name: 'Map', exact: true })
const routeLabels = (page: Page) => map(page).getByRole('button', { name: /starts at/ })
const cluster = (page: Page) => map(page).getByRole('button', { name: /Show these stops$/ })

test.use({ contextOptions: { reducedMotion: 'reduce' } })

/** Everything on the map that can be pressed or read, as boxes measured by the browser. */
async function targets(page: Page) {
  return map(page).evaluate((section) => {
    const bounds = section.querySelector('.maplibregl-map')!.getBoundingClientRect()
    const box = (element: Element, kind: string) => {
      const { left, top, right, bottom, width, height } = element.getBoundingClientRect()
      const name = element.getAttribute('aria-label') ?? element.textContent ?? kind
      return { kind, name, left, top, right, bottom, width, height }
    }
    const all = (selector: string, kind: string) =>
      [...section.querySelectorAll(selector)]
        .filter((element) => element.checkVisibility())
        .map((element) => box(element, kind))
    return {
      bounds: { left: bounds.left, top: bounds.top, right: bounds.right, bottom: bounds.bottom },
      boxes: [
        ...all('.marker, .cluster, .route-label', 'mark'),
        ...all('[data-map-controls] button, [data-map-hint]', 'control'),
        ...all('.maplibregl-ctrl-attrib', 'attribution'),
      ],
    }
  })
}

/** Runs until the marks have settled, then reports every overlap, small target or cut-off mark. */
async function expectClear(page: Page, where: string, { framed = true } = {}) {
  await expect
    .poll(
      async () => {
        const { bounds, boxes } = await targets(page)
        const problems: string[] = []
        const slack = 0.5 // boxes land between pixels
        // An empty map has no overlaps either. After free panning that is fine.
        if (framed && !boxes.some(({ kind }) => kind === 'mark')) problems.push('no marks yet')
        for (const [i, a] of boxes.entries()) {
          if (a.kind !== 'attribution' && Math.min(a.width, a.height) < 44 - slack) {
            problems.push(`${a.name} is only ${a.width} by ${a.height}`)
          }
          if (
            a.kind === 'mark' &&
            (a.left < bounds.left - slack ||
              a.top < bounds.top - slack ||
              a.right > bounds.right + slack ||
              a.bottom > bounds.bottom + slack)
          ) {
            problems.push(`${a.name} is cut off`)
          }
          for (const b of boxes.slice(i + 1)) {
            const x = Math.min(a.right, b.right) - Math.max(a.left, b.left)
            const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
            if (x > slack && y > slack) problems.push(`${a.name} overlaps ${b.name}`)
          }
        }
        return problems
      },
      { message: where },
    )
    .toEqual([])
}

const sizes = [
  [320, 640],
  [375, 812],
  [390, 844],
  [430, 932],
  [844, 390],
  [768, 1024],
  [960, 700],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
] as const

for (const [width, height] of sizes) {
  test(`no map targets overlap at ${width} by ${height}`, async ({ page, isMobile }) => {
    test.skip(isMobile !== width < 960, 'each size runs in the matching project')
    await page.setViewportSize({ width, height })
    await page.goto('/explore')
    await mapReady(page)
    await expect(routeLabels(page)).toHaveCount(quests.length)
    await expectClear(page, 'overview')

    await page.getByRole('button', { name: 'All 18 places' }).click()
    await expect(routeLabels(page)).toHaveCount(0)
    await expectClear(page, 'all places')
    await map(page).getByRole('button', { name: 'Zoom in' }).click()
    await expectClear(page, 'all places, closer')

    for (const quest of quests) {
      await page.goto(`/quests/${quest.id}`)
      await mapReady(page)
      await expectClear(page, quest.title)
      // Every stop is either on the map or named by a cluster.
      const names = (await targets(page)).boxes
        .filter(({ kind }) => kind === 'mark')
        .map(({ name }) => name)
        .join()
      for (const stop of quest.stops) expect(names, quest.title).toContain(stop.name)
    }
    await page.goto(`/quests/${brick.id}/rathaus`)
    await mapReady(page)
    await expect(map(page).getByRole('button', { name: /^1 Rathaus/ })).toBeVisible()
    await expectClear(page, 'stop')
  })
}

test('targets stay clear after panning, zooming and turning the phone', async ({ page }) => {
  await page.goto(`/quests/${harbour.id}`)
  await mapReady(page)
  await expectClear(page, 'route')
  const canvas = map(page).getByRole('region', { name: 'Map of central Hamburg' })
  await canvas.focus()
  for (const key of ['ArrowRight', 'ArrowUp', '-', 'ArrowLeft', '+', '+']) {
    await page.keyboard.press(key)
    await expectClear(page, `after ${key}`, { framed: false })
  }
  const { width, height } = page.viewportSize()!
  await page.setViewportSize({ width: height, height: width })
  await expectClear(page, 'turned')
})

test('the overview starts with three named routes and leads into one', async ({ page }) => {
  await page.goto('/explore')
  await mapReady(page)
  await expect(routeLabels(page)).toHaveCount(3)
  await expect(map(page).locator('.marker:visible')).toHaveCount(0)
  await routeLabels(page).filter({ hasText: brick.title }).click()
  await expect(page).toHaveURL(`/quests/${brick.id}`)
  await expect(routeLabels(page)).toHaveCount(0)
  await expect(map(page).getByRole('button', { name: /^1 Rathaus/ })).toBeVisible()
  await page.getByRole('link', { name: 'All routes' }).click()
  await expect(routeLabels(page)).toHaveCount(3)
})

test('every place can be opened without choosing a route', async ({ page }) => {
  await page.goto('/explore')
  await page.getByRole('button', { name: 'All 18 places' }).click()
  await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(allStops.length)
  await page.getByRole('main').getByRole('link', { name: 'Davidwache' }).click()
  await expect(page).toHaveURL('/quests/st-pauli-remix/davidwache')
  await page.goBack()
  await expect(page.getByRole('button', { name: 'All 18 places' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('stops that share a spot are merged, and separate from the keyboard', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'the whole route fits on a desktop map')
  await page.goto(`/quests/${harbour.id}`)
  await mapReady(page)
  const merged = cluster(page)
  await expect(merged).toHaveAccessibleName(/Rickmer Rickmers.*Landungsbrücken/)
  await merged.press('Enter')
  const member = map(page).getByRole('button', { name: /^\d (Rickmer|Landungs|Old Elbe|St\.)/ })
  await expect(member.first()).toBeVisible()
  await expect(map(page).locator('.marker:focus, .cluster:focus')).toHaveCount(1)
  await expectClear(page, 'separated')
  await map(page).getByRole('button', { name: 'Show all 6 stops' }).click()
  await expect(merged).toBeVisible()
  await expect(map(page).getByRole('button', { name: 'Show all 6 stops' })).toHaveCount(0)
})

test('the landmark keeps its place and the viewpoint is marked separately', async ({ page }) => {
  await page.goto(`/quests/${brick.id}/rathaus`)
  await mapReady(page)
  const sign = map(page).getByText('Stand here')
  await expect(sign).toBeVisible()
  await expect(map(page).getByText('Rathausmarkt', { exact: true })).toBeVisible()
  const landmark = (await map(page)
    .getByRole('button', { name: /^1 Rathaus/ })
    .boundingBox())!
  const place = (await sign.boundingBox())!
  expect(place.x).toBeGreaterThan(landmark.x + landmark.width / 2) // Rathausmarkt is to the east
  await page.goto(`/quests/${brick.id}/deichstrasse`)
  await mapReady(page)
  await expect(sign).toHaveCount(0)
})

test('marks wait until the map has loaded', async ({ page }) => {
  let release = () => {}
  const held = new Promise<void>((resolve) => (release = resolve))
  await page.route('**/map/water.geojson', async (route) => {
    await held
    await route.continue()
  })
  await page.goto(`/quests/${harbour.id}`)
  await expect(page.getByText('Unrolling the chart…')).toBeVisible()
  await expect(map(page).locator('.maplibregl-canvas')).toBeAttached()
  await expect(map(page).getByRole('button')).toHaveCount(0)
  release()
  await mapReady(page)
  await expect(map(page).getByRole('button', { name: /Elbphilharmonie/ })).toBeVisible()
})
