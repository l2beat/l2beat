import { expect, type Page, test } from 'playwright/test'

/**
 * Opening or closing a folding phone must leave the reader at the text they
 * were reading. The page is long and every section above the reader reflows,
 * so without `keepReadingPlace` the text ends up several screens away.
 */
const CLOSED = { width: 382, height: 580 }
const OPEN_PORTRAIT = { width: 669, height: 867 }
const OPEN_LANDSCAPE = { width: 951, height: 585 }
// Text close to its place is let be, and the text's own section reflows too
const MAX_SHIFT_PX = 120

test.use({ viewport: CLOSED, hasTouch: true, isMobile: true })

for (const depth of [0.2, 0.35, 0.5, 0.8]) {
  test(`a reader ${depth * 100}% down the page keeps their place as the phone opens and closes`, async ({
    page,
  }) => {
    await page.goto('/projects/arbitrum', { waitUntil: 'networkidle' })
    await page.evaluate((depth) => {
      const { scrollHeight } = document.documentElement
      scrollTo({ top: scrollHeight * depth, behavior: 'instant' })
    }, depth)
    await page.waitForTimeout(1500)
    await markCentre(page)
    const before = await marked(page)

    for (const viewport of [OPEN_LANDSCAPE, CLOSED, OPEN_PORTRAIT, CLOSED]) {
      await page.setViewportSize(viewport)
      await page.waitForTimeout(1500)
      const { top, bottom } = await marked(page)
      expect(bottom, `above the screen at ${viewport.width}`).toBeGreaterThan(0)
      expect(top, `below the screen at ${viewport.width}`).toBeLessThan(
        viewport.height,
      )
      expect(
        Math.abs(top - before.top),
        `moved at ${viewport.width}`,
      ).toBeLessThan(MAX_SHIFT_PX)
    }
  })
}

test('a reader back at the top just before the phone opens stays there', async ({
  page,
}) => {
  await page.goto('/projects/arbitrum', { waitUntil: 'networkidle' })
  await page.evaluate(() => scrollTo({ top: 5000, behavior: 'instant' }))
  await page.waitForTimeout(1500)
  await page.evaluate(async () => {
    scrollTo({ top: 0, behavior: 'instant' })
    await new Promise(requestAnimationFrame)
  })
  await page.setViewportSize(OPEN_PORTRAIT)
  await page.waitForTimeout(1500)
  expect(await page.evaluate(() => scrollY)).toEqual(0)
})

// The text closest to the centre of the screen that both layouts show
function markCentre(page: Page) {
  return page.evaluate(() => {
    const middle = innerHeight / 2
    const distance = (element: Element) => {
      const { top, bottom } = element.getBoundingClientRect()
      return Math.abs((top + bottom) / 2 - middle)
    }
    const [closest] = [
      ...document.querySelectorAll(
        '[data-role="nav-section"] :is(p, li, h2, h3)',
      ),
    ]
      .filter((element) => element.getClientRects().length > 0)
      .sort((a, b) => distance(a) - distance(b))
    if (distance(closest!) > middle) throw new Error('No text on screen')
    closest!.setAttribute('data-reading', '')
  })
}

function marked(page: Page) {
  return page.evaluate(() => {
    const { top, bottom } = document
      .querySelector('[data-reading]')!
      .getBoundingClientRect()
    return { top, bottom }
  })
}
