import { expect, type Page, test } from 'playwright/test'

/**
 * A worker draws the flows graph's particles on a canvas, and the SVG ones
 * stand in wherever it can't. Nobody should be able to tell which is showing,
 * so these tests compare the two pictures and check who draws when.
 */
test.describe.configure({ mode: 'parallel' })

test('the canvas shows what the SVG particles would', async ({ page }) => {
  await openGraph(page)
  await expectOnCanvas(page)
  // Past the first 6 s, when every particle has left its source
  await freezeAt(page, 20)

  const canvas = await screenshot(page)
  await page.evaluate(() => dispatchEvent(new Event('beforeprint')))
  await expectOnSvg(page)
  const svg = await screenshot(page)
  await page.evaluate(() => dispatchEvent(new Event('afterprint')))
  await expectOnCanvas(page)
  await graphBox(page)
    .locator('canvas')
    .evaluate((element) => {
      element.style.opacity = '0'
    })
  const empty = await screenshot(page)

  // Only the smooth edges of the dots may differ, by a few shades. The count
  // of what the particles change at all shows that the comparison sees them.
  const particles = await countChangedPixels(page, svg, empty)
  expect(particles).toBeGreaterThan(50)
  expect(await countChangedPixels(page, svg, canvas)).toBeLessThan(
    particles / 10,
  )
})

test('the canvas moves only while the graph is on screen', async ({ page }) => {
  await openGraph(page)
  await expectOnCanvas(page)
  expect(await isMoving(page)).toBe(true)

  // Paused as the <svg> is off screen, see pauseOffscreen.e2e.ts
  await freezeAt(page, 20)
  expect(await isMoving(page)).toBe(false)
})

test('the SVG particles stay if the worker does not load', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  let blocked = false
  await page.route('**/particles.worker*', async (route) => {
    await route.abort()
    blocked = true
  })
  await openGraph(page)

  await expect.poll(() => blocked).toBe(true)
  await expect(graphBox(page).locator('canvas')).toHaveCount(0)
  await expectOnSvg(page)
  expect(page.workers()).toHaveLength(0)
  expect(errors).toEqual([])
})

test('the SVG particles come back if the worker breaks', async ({ page }) => {
  // Lets the first frames through, then has the worker throw
  await page.route('**/particles.worker*', async (route) => {
    const response = await route.fetch()
    const body = await response.text()
    await route.fulfill({
      response,
      body: `${body};setTimeout(() => { throw new Error('broken') }, 1500)`,
    })
  })
  await openGraph(page)
  await expectOnCanvas(page)

  await expectOnSvg(page)
  await expect(graphBox(page).locator('canvas')).toHaveCount(0)
  expect(page.workers()).toHaveLength(0)
})

// A worker the browser ends sends no error, so the page has to notice
test('the SVG particles come back if the worker just stops', async ({
  page,
}) => {
  await page.route('**/particles.worker*', async (route) => {
    const response = await route.fetch()
    const body = await response.text()
    await route.fulfill({
      response,
      body: `${body};setTimeout(() => self.close(), 1500)`,
    })
  })
  await openGraph(page)
  await expectOnCanvas(page)

  await expect(graphBox(page).locator('canvas')).toHaveCount(0, {
    timeout: 15_000,
  })
  await expectOnSvg(page)
})

// A canvas scaled up by a pinch is blurry and SVG is not
test('the SVG particles show while the page is pinch-zoomed', async ({
  page,
}) => {
  await openGraph(page)
  await expectOnCanvas(page)
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
  await expectOnSvg(page)
  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
  await expectOnCanvas(page)
})

// Holds the worker back until after the pinch, so its first frame comes late
test('a canvas that starts while the page is pinch-zoomed stays hidden', async ({
  page,
}) => {
  let release = () => {}
  const released = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/particles.worker*', async (route) => {
    await released
    await route.continue()
  })
  await openGraph(page)
  await expect(graphBox(page).locator('canvas')).toBeAttached()
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
  release()
  await expect.poll(() => page.workers().length).toBe(1)
  // Long enough for a first frame, which no one can wait for from outside
  await page.waitForTimeout(500)
  await expectOnSvg(page)

  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
  await expectOnCanvas(page)
})

// Each resize step redraws the graph, and hiding it unmounts it
test('there is one worker per graph, however often it changes', async ({
  page,
}) => {
  await openGraph(page)
  await expectOnCanvas(page)
  for (const width of [900, 500, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    await expect
      .poll(() =>
        graphBox(page).evaluate((box) => {
          const canvas = box.querySelector('canvas')
          const svg = box.querySelector('svg')
          return canvas && canvas.width === svg?.width.baseVal.value
        }),
      )
      .toBe(true)
    expect(page.workers()).toHaveLength(1)
  }

  await page.setViewportSize({ width: 390, height: 844 })
  await page
    .getByRole('button', { name: /chains/i })
    .first()
    .click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /deselect all/i })
    .click()
  await expect(graphBox(page).locator('canvas')).toHaveCount(0)
  await expect.poll(() => page.workers().length).toBe(0)
})

async function openGraph(page: Page) {
  await page.goto('/interop/summary')
}

function graphBox(page: Page) {
  return page.locator('#flows-graph')
}

async function expectOnCanvas(page: Page) {
  await expect(graphBox(page).locator('canvas')).toBeVisible()
  // The worker has to load first, which takes a while on a busy machine
  await expect(graphBox(page).locator('animateMotion')).toHaveCount(0, {
    timeout: 15_000,
  })
}

async function expectOnSvg(page: Page) {
  await expect(graphBox(page).locator('canvas:visible')).toHaveCount(0)
  await expect(graphBox(page).locator('animateMotion')).not.toHaveCount(0)
}

/** Stops the <svg>'s time, which the worker rereads as tabs show and hide. */
async function freezeAt(page: Page, seconds: number) {
  await graphBox(page)
    .locator('svg')
    .first()
    .evaluate((svg: SVGSVGElement, seconds) => {
      svg.pauseAnimations()
      svg.setCurrentTime(seconds)
      document.dispatchEvent(new Event('visibilitychange'))
    }, seconds)
  // The worker answers with a frame, not a message
  await page.waitForTimeout(300)
}

async function isMoving(page: Page) {
  const before = await screenshot(page)
  await page.waitForTimeout(300)
  return !before.equals(await screenshot(page))
}

function screenshot(page: Page) {
  return graphBox(page).screenshot()
}

/** Pixels that differ by more than a smooth edge can. */
function countChangedPixels(page: Page, a: Buffer, b: Buffer) {
  return page.evaluate(
    async (images) => {
      const [first, second] = await Promise.all(
        images.map(async (image) => {
          const response = await fetch(`data:image/png;base64,${image}`)
          const bitmap = await createImageBitmap(await response.blob())
          const { width, height } = bitmap
          const context = new OffscreenCanvas(width, height).getContext('2d')!
          context.drawImage(bitmap, 0, 0)
          return context.getImageData(0, 0, width, height).data
        }),
      )
      let changed = 0
      for (let i = 0; i < first!.length; i += 4) {
        const differs = [0, 1, 2].some(
          (channel) =>
            Math.abs(first![i + channel]! - second![i + channel]!) > 64,
        )
        if (differs) changed++
      }
      return changed
    },
    [a.toString('base64'), b.toString('base64')],
  )
}
