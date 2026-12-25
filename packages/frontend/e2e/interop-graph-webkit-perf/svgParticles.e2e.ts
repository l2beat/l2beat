import { expect, test } from 'playwright/test'

/**
 * Safari can't tell the size of a canvas in physical pixels, so one there
 * would blur at some zoom levels, and the flows graph keeps its SVG particles.
 * This is the browser where the fallback matters most, so check that they
 * still move and that trying the canvas leaves nothing behind.
 */
test.use({ browserName: 'webkit' })

test('particles move as SVG in Safari', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/interop/summary')
  const graph = page.locator('#flows-graph')
  await expect(graph.locator('animateMotion')).not.toHaveCount(0)

  const before = await graph.screenshot()
  await page.waitForTimeout(500)
  expect(before.equals(await graph.screenshot())).toBe(false)

  await expect(graph.locator('canvas')).toHaveCount(0)
  expect(page.workers()).toHaveLength(0)
  expect(errors).toEqual([])
})
