import { expect, type Page, test } from 'playwright/test'

/**
 * The flows graph moves hundreds of particles for as long as the page is open.
 * Browsers animate them off screen too, which keeps the main thread of the home
 * page busy before anyone scrolls to the graph.
 *
 * On a phone, where the graph starts far below the fold. The tests ask the
 * <svg> whether its animations are paused, as that does not depend on the
 * machine, and time or CPU use would.
 */
test.use({ viewport: { width: 390, height: 844 } })

test('particles move only while the graph is on screen', async ({ page }) => {
  await page.goto('/')
  await expect.poll(() => isPaused(page)).toBe(true)

  // Paused at load, it still has to fill, or it would scroll into view empty
  await expect
    .poll(() => travellingShare(page), { timeout: 10_000 })
    .toBeGreaterThan(0.5)

  await graph(page).evaluate((svg) => svg.scrollIntoView())
  await expect.poll(() => isPaused(page)).toBe(false)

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
  return page.locator('#flows-graph > svg:has(animateMotion)')
}

function isPaused(page: Page) {
  return graph(page).evaluate((svg: SVGSVGElement) => svg.animationsPaused())
}

/** Share of particles that have left their source, where each one starts. */
function travellingShare(page: Page) {
  return graph(page).evaluate((svg) => {
    const particles = [...svg.querySelectorAll('circle:has(animateMotion)')]
    const travelling = particles.filter((particle) => {
      const { e, f } = (particle as SVGCircleElement).getCTM()!
      const source = (
        particle.parentElement as unknown as SVGGElement
      ).getCTM()!
      return Math.hypot(e - source.e, f - source.f) > 1
    })
    return travelling.length / particles.length
  })
}
