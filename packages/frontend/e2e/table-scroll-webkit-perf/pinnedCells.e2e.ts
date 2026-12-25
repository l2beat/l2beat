import { expect, type Page, test } from 'playwright/test'

/**
 * Ratchet for Safari scrolling a page with a table. While any table cell on it
 * is `position: sticky`, WebKit goes through the page's layers and repaints on
 * every frame, 12-40 of them a second in the iOS Simulator. `holdPinnedCells`
 * lets an animation hold the cells while the page scrolls.
 *
 * Method: count the sticky body cells after the page scrolled, where even one
 * brings most of the cost back, and read where the pinned cells sit, as they
 * must not move however they are held. Counts, as times vary by runner.
 */
test.use({
  browserName: 'webkit',
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
})

const SIDEWAYS_PX = 120
/** Longer than the pause `holdPinnedCells` leaves after a sideways scroll. */
const SETTLE_MS = 300

for (const path of [
  '/layer2s/summary',
  '/layer2s/activity',
  '/privacy/bn254-flows',
]) {
  test(`${path} scrolls without sticky cells`, async ({ page }) => {
    await actAsIphone(page)
    const table = await openTable(page, path)
    const atRest = await table.read()
    expect(atRest.sticky, 'sticky before the first scroll').toBeGreaterThan(0)

    await table.scrollPage()
    expect(await table.read()).toEqual({ sticky: 0, left: atRest.left })

    await table.scrollSideways()
    expect(await table.read()).toEqual(atRest)

    await page.waitForTimeout(SETTLE_MS)
    await table.scrollPage()
    expect(await table.read()).toEqual({ sticky: 0, left: atRest.left })
  })
}

test('cells stay sticky where the animation may trail a swipe', async ({
  page,
}) => {
  const table = await openTable(page, '/layer2s/summary')
  const atRest = await table.read()
  await table.scrollPage()
  expect(await table.read()).toEqual(atRest)
})

/**
 * A later Safari may change what the animation relies on. That must cost speed
 * and not looks, so break the animation, scroll, and expect sticky cells that
 * never left their place, also once the animation works again.
 */
const BROKEN_ANIMATIONS = {
  'has no timeline': '.table-scroller { scroll-timeline: none !important }',
  'runs on the clock':
    'td[data-pinned] { animation-timeline: auto !important }',
  'follows another scroller':
    'td[data-pinned] { animation-timeline: scroll(root) !important }',
  'moves too little':
    '.sticky-table-scroller { --sticky-table-max-scroll: 1px !important }',
}
for (const [name, css] of Object.entries(BROKEN_ANIMATIONS)) {
  for (const sidewaysPx of [0, SIDEWAYS_PX]) {
    // At the start, an animation that moves too little is still in place
    if (name === 'moves too little' && sidewaysPx === 0) continue
    test(`cells go back to sticky when the animation ${name}, ${sidewaysPx}px in`, async ({
      page,
    }) => {
      await actAsIphone(page)
      const table = await openTable(page, '/layer2s/summary')
      await table.scrollSideways(sidewaysPx)
      await page.waitForTimeout(SETTLE_MS)
      const atRest = await table.read()

      const style = await page.addStyleTag({ content: css })
      await table.scrollPage()
      expect(await table.read()).toEqual(atRest)

      await style.evaluate((element) =>
        element.parentNode?.removeChild(element),
      )
      await table.scrollPage()
      expect(await table.read()).toEqual(atRest)
    })
  }
}

test('cells are sticky in print', async ({ page }) => {
  await actAsIphone(page)
  const table = await openTable(page, '/layer2s/summary')
  await table.scrollPage()
  expect((await table.read()).sticky).toEqual(0)
  await page.emulateMedia({ media: 'print' })
  expect((await table.read()).sticky).toBeGreaterThan(0)
})

/** Desktop WebKit lacks the property that tells Safari on iOS apart. */
async function actAsIphone(page: Page) {
  await page.addInitScript(() => {
    const supports = CSS.supports.bind(CSS) as (...args: string[]) => boolean
    CSS.supports = (...args: string[]) =>
      args[0] === '-webkit-touch-callout' || supports(...args)
  })
}

async function openTable(page: Page, path: string) {
  await page.goto(path, { waitUntil: 'load' })
  const root = page.locator('.sticky-table[data-sticky-table-ready]').first()
  await root.waitFor()
  await root.evaluate((element) => element.scrollIntoView())
  await page.waitForTimeout(SETTLE_MS)
  // A new layout puts the cells back to sticky, as when the page opens
  await page.setViewportSize({ width: 391, height: 844 })
  await expect(root).not.toHaveAttribute('data-sticky-table-held')

  return {
    scrollPage: () => scroll(page, () => window.scrollBy(0, 40)),
    scrollSideways: (px = SIDEWAYS_PX) =>
      scroll(
        page,
        (left) => {
          const scroller = document.querySelector('.sticky-table-scroller')
          scroller?.scrollBy(left, 0)
        },
        px,
      ),
    read: () =>
      root.evaluate((element) => {
        const cells = [...element.querySelectorAll('tbody td')]
        const firstCells = element.querySelectorAll('tbody td:first-child')
        return {
          sticky: cells.filter(
            (cell) => getComputedStyle(cell).position === 'sticky',
          ).length,
          left: [...firstCells].map((cell) =>
            Math.round(cell.getBoundingClientRect().left),
          ),
        }
      }),
  }
}

/** Scrolls and waits two frames: for the scroll event, then its styles. */
async function scroll(page: Page, by: (px: number) => void, px = 0) {
  await page.evaluate(by, px)
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  )
}
