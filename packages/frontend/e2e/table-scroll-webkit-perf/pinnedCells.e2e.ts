import { expect, type Locator, type Page, test } from 'playwright/test'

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

/**
 * The summary page has the common table, the flows page lays out its own cells.
 * The other tests use the flows page, as it loads faster and each needs a load
 * of its own.
 */
const FLOWS_PAGE = '/privacy/bn254-flows'

for (const path of ['/layer2s/summary', FLOWS_PAGE]) {
  test(`${path} scrolls without sticky cells`, async ({ page }) => {
    await actAsIphone(page)
    const table = await openTable(page, path)
    const atRest = await table.read()
    expect(atRest.sticky, 'sticky before the first scroll').toBeGreaterThan(0)

    await table.scrollPageUntilHeld(atRest.left)

    await table.scrollSideways()
    expect(await table.read()).toEqual(atRest)

    await page.waitForTimeout(SETTLE_MS)
    await table.scrollPageUntilHeld(atRest.left)

    await page.emulateMedia({ media: 'print' })
    expect((await table.read()).sticky, 'sticky in print').toBeGreaterThan(0)
  })
}

test('cells stay sticky where the animation may trail a swipe', async ({
  page,
}) => {
  const table = await openTable(page, FLOWS_PAGE)
  const atRest = await table.read()
  await table.scrollPage()
  expect(await table.read()).toEqual(atRest)
})

/**
 * A later Safari may change what the animation relies on. That must cost speed
 * and not looks, so break the animation, scroll, and expect sticky cells in
 * their place, also once the animation works again. One case per check in
 * `holdPinnedCells`: at the start of the table only the timeline gives a broken
 * animation away, and further in the cells' place does.
 */
for (const { name, css, sidewaysPx } of [
  {
    name: 'has no timeline',
    css: '.table-scroller { scroll-timeline: none !important }',
    sidewaysPx: 0,
  },
  {
    name: 'moves too little',
    css: '.sticky-table-scroller { --sticky-table-max-scroll: 1px !important }',
    sidewaysPx: SIDEWAYS_PX,
  },
]) {
  test(`cells go back to sticky when the animation ${name}`, async ({
    page,
  }) => {
    await actAsIphone(page)
    const table = await openTable(page, FLOWS_PAGE)
    if (sidewaysPx > 0) await table.scrollSideways()
    await page.waitForTimeout(SETTLE_MS)
    const atRest = await table.read()

    const style = await page.addStyleTag({ content: css })
    await table.scrollPage()
    expect(await table.read()).toEqual(atRest)

    await style.evaluate((element) => element.parentNode?.removeChild(element))
    await table.scrollPage()
    expect(await table.read()).toEqual(atRest)
  })
}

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
  await scroll(root, 'page', (element) => element.scrollIntoView())
  await page.waitForTimeout(SETTLE_MS)
  // A new layout puts the cells back to sticky, as when the page opens
  await page.setViewportSize({ width: 391, height: 844 })
  await expect(root).not.toHaveAttribute('data-sticky-table-held')

  const scrollPage = () => scroll(root, 'page', () => window.scrollBy(0, 40))
  const read = () =>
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
    })

  return {
    read,
    scrollPage,
    /** A page still loading may lay the table out anew, until the next scroll. */
    scrollPageUntilHeld: (left: number[]) =>
      expect(async () => {
        await scrollPage()
        expect(await read()).toEqual({ sticky: 0, left })
      }).toPass({ timeout: 5_000 }),
    scrollSideways: () =>
      scroll(root, 'table', (element, px) =>
        element.querySelector('.sticky-table-scroller')?.scrollBy(px, 0),
      ),
  }
}

/**
 * Scrolls and waits for the scroll event, which a busy machine delivers some
 * frames late, and then for its styles.
 */
async function scroll(
  root: Locator,
  what: 'page' | 'table',
  by: (root: Element, sidewaysPx: number) => void,
) {
  const hasScrolled = await root.evaluateHandle((element, what) => {
    const target =
      what === 'page'
        ? document
        : element.querySelector('.sticky-table-scroller')
    const scrolled = new Promise<void>((resolve) =>
      target?.addEventListener(
        'scroll',
        () =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        { once: true },
      ),
    )
    return { scrolled }
  }, what)
  await root.evaluate(by, SIDEWAYS_PX)
  await hasScrolled.evaluate(({ scrolled }) => scrolled)
}
