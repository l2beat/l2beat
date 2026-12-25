import { expect, type Page, test } from 'playwright/test'

/**
 * The flows graph moves hundreds of particles for as long as the page is open.
 * Browsers animate them off screen too, which keeps the main thread of the home
 * page busy before anyone scrolls to the graph.
 *
 * On a phone, where the graph starts far below the fold. The tests ask the
 * <svg> whether its animations are paused, as that does not depend on the
 * machine, and time or CPU use would.
 *
 * Workers are off here, so that the particles stay SVG and the tests can read
 * where each one is. The canvas that otherwise shows them follows the <svg>'s
 * time, which particleCanvas.e2e.ts checks.
 */
test.use({ viewport: { width: 390, height: 844 } })

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.deleteProperty(window, 'Worker')
  })
})

test('particles move only while the graph is on screen', async ({ page }) => {
  await page.goto('/')
  await expect.poll(() => isPaused(page)).toBe(true)

  // It starts empty, so without skipping the pause it would come back empty
  const paused = await timeline(page)
  await page.waitForTimeout(2_000)
  expect((await timeline(page)).graph).toBe(paused.graph)

  await graph(page).evaluate((svg) => svg.scrollIntoView())
  await expect.poll(() => isPaused(page)).toBe(false)
  const resumed = await timeline(page)
  // Half a second of slack, as the graph's clock only moves with each frame
  expect(resumed.graph - paused.graph).toBeGreaterThan(
    resumed.page - paused.page - 0.5,
  )

  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(() => isPaused(page)).toBe(true)
})

test('a graph that mounts off screen after a refetch is paused', async ({
  page,
}) => {
  await page.goto('/interop/summary')
  await expect.poll(() => isPaused(page)).toBe(false)

  // Hold the refetch until the graph's place is off screen
  let release = () => {}
  const released = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/interop.flows**', async (route) => {
    await released
    await route.continue()
  })
  await page
    .getByRole('button', { name: /chains/i })
    .first()
    .click()
  const selector = page.getByRole('dialog')
  await selector.getByRole('button', { name: 'Arbitrum One' }).click()
  await page.keyboard.press('Escape')
  await expect(selector).toHaveCount(0)
  await expect(graph(page)).toHaveCount(0)
  await page.evaluate(() => scrollTo({ top: 1e6, behavior: 'instant' }))
  release()

  await expect(graph(page)).toHaveCount(1)
  await expect.poll(() => isPaused(page)).toBe(true)
})

function graph(page: Page) {
  return page.locator('#flows-graph svg:has(animateMotion)')
}

function isPaused(page: Page) {
  return graph(page).evaluate((svg: SVGSVGElement) => svg.animationsPaused())
}

/** Seconds on the graph's own clock and on the page's. */
function timeline(page: Page) {
  return graph(page).evaluate((svg: SVGSVGElement) => ({
    graph: svg.getCurrentTime(),
    page: performance.now() / 1000,
  }))
}
