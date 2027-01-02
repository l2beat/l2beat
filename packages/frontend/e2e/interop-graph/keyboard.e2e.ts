import { expect, test } from 'playwright/test'

/**
 * The bubbles of the interop graph are SVG groups, which get no keyboard
 * support from the browser, unlike a <button>.
 */
test('a chain can be selected on the graph with the keyboard', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1400, height: 900 })
  await page.goto('/interop/summary', { waitUntil: 'networkidle' })

  const bubbles = page.locator('#flows-graph').getByRole('button')
  const first = bubbles.first()
  await expect(first).toHaveAttribute('aria-pressed', 'false')
  await expect(first).toHaveAccessibleName(/, net flow /)

  await first.focus()
  await page.keyboard.press('Enter')
  await expect(first).toHaveAttribute('aria-pressed', 'true')
  await expect(first).toBeFocused()

  await page.keyboard.press('Tab')
  await expect(bubbles.nth(1)).toBeFocused()

  await page.keyboard.press('Shift+Tab')
  const scrollY = await page.evaluate(() => window.scrollY)
  await page.keyboard.press('Space')
  await expect(first).toHaveAttribute('aria-pressed', 'false')
  expect(await page.evaluate(() => window.scrollY)).toEqual(scrollY)
})
