import { expect, test } from 'playwright/test'

/**
 * As SVG, the flows graph's particles made the browser lay the page out on
 * every frame, for as long as the graph was on screen. A worker draws them on
 * a canvas now, which costs the page no layout at all.
 *
 * The test counts layouts per frame, as a slow machine draws fewer frames a
 * second. Other things on the page cause some too, most of them right after it
 * loads, so it counts until few enough are left. With SVG it never gets there.
 */
const FRAMES = 60
// As SVG it was one per frame. Without a graph the page has up to one in six
const MAX_LAYOUTS = FRAMES / 2

for (const path of ['/', '/interop/summary']) {
  test(`the graph on ${path} causes no layout per frame`, async ({ page }) => {
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Performance.enable')
    await page.goto(path)
    const graph = page.locator('#flows-graph')
    await graph.evaluate((element) =>
      element.scrollIntoView({ block: 'center', behavior: 'instant' }),
    )
    await expect(graph.locator('canvas')).toBeVisible()
    await expect(graph.locator('animateMotion')).toHaveCount(0)

    async function countLayouts() {
      const before = await getLayoutCount()
      await page.evaluate(async (frames) => {
        for (let i = 0; i < frames; i++)
          await new Promise(requestAnimationFrame)
      }, FRAMES)
      return (await getLayoutCount()) - before
    }

    async function getLayoutCount() {
      const { metrics } = await cdp.send('Performance.getMetrics')
      return metrics.find(({ name }) => name === 'LayoutCount')!.value
    }

    await expect
      .poll(countLayouts, { timeout: 20_000 })
      .toBeLessThan(MAX_LAYOUTS)
  })
}
