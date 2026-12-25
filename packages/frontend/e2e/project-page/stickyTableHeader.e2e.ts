import { expect, test } from 'playwright/test'

/**
 * Why: each page layout marks its content as being below the section bar, and
 * CSS places sticky table headers by that mark. A layout that misses it would
 * stick its headers under the bar, where readers can't see or sort them.
 * How: on one page per layout, compare the offset the content hands to its
 * headers with where the bar really ends. The bar goes away on wide screens.
 * Chain pages are missing here, as the test server doesn't serve any.
 */
const PAGES = [
  '/layer2s/projects/arbitrum',
  '/privacy/projects/railgun',
  '/zk-catalog/sp1hypercube',
  '/defi/projects/lido',
  '/projects/ethereum',
  '/interop/protocols/layerzero',
]

for (const path of PAGES) {
  test(`table headers stick right below the section bar on ${path}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path, { waitUntil: 'load' })
    await page.evaluate(() =>
      scrollTo({ top: document.body.scrollHeight / 2, behavior: 'instant' }),
    )

    const bar = page.locator('.section-nav-tabs-under-strip')
    const headerTop = () =>
      bar.evaluate((element) => {
        // Set in place of a real header, as not every page has a table.
        const header = document.createElement('div')
        header.className = 'sticky-table-header'
        element.nextElementSibling?.append(header)
        const top = Number.parseFloat(getComputedStyle(header).top)
        header.remove()
        return top
      })
    const barBottom = () =>
      bar.evaluate((element) => element.getBoundingClientRect().bottom)

    await expect.poll(barBottom).toBeGreaterThan(0)
    await expect
      .poll(async () => (await headerTop()) - (await barBottom()))
      .toBe(0)

    await page.setViewportSize({ width: 1400, height: 900 })
    await expect(bar).toBeHidden()
    await expect.poll(headerTop).toBe(0)
  })
}
