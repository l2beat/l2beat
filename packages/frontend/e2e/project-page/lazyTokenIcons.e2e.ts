import { expect, type Page, test } from 'playwright/test'

/**
 * Why: a TVS breakdown can list hundreds of tokens, each with an icon from
 * another site. Loaded up front, they took most of a slow phone's bandwidth
 * from the page's own styles and scripts (5.6 MB on Base).
 * How: count the icons requested before anyone scrolls. Browsers fetch a lazy
 * image a few screens early, so some are expected; the ceiling leaves room for
 * the browser to change that distance, and the total proves the page still has
 * enough icons for the ceiling to mean something.
 */
const PAGE = '/layer2s/projects/arbitrum/tvs-breakdown'
const ICONS = '#tvs-breakdown-token-table td img'
const MAX_ICONS_BEFORE_SCROLL = 100

const ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" width="250" height="250"/>'

test('a long token table loads its icons only as the reader gets near', async ({
  page,
}) => {
  const requested = await serveTokenIcons(page)
  await page.goto(PAGE, { waitUntil: 'networkidle' })

  expect(await page.locator(ICONS).count()).toBeGreaterThan(300)
  expect(requested.size).toBeLessThan(MAX_ICONS_BEFORE_SCROLL)

  const last = page.locator(ICONS).last()
  await last.scrollIntoViewIfNeeded()
  await expect.poll(() => isLoaded(last)).toBe(true)
})

/**
 * Why: the retry after a dropped connection must not undo a sort, which can
 * give the same image element to another token.
 * How: fail an icon while offline, point the element at another one, and
 * reconnect.
 */
test('reconnecting does not bring back an icon that was replaced', async ({
  page,
  context,
}) => {
  await serveTokenIcons(page)
  await page.goto(PAGE, { waitUntil: 'networkidle' })
  const icon = page.locator(ICONS).last()

  await page.unroute(isTokenIcon)
  await context.setOffline(true)
  const failed = page.waitForEvent('requestfailed', (request) =>
    isTokenIcon(new URL(request.url())),
  )
  await icon.scrollIntoViewIfNeeded()
  await failed
  await expect
    .poll(() => icon.evaluate((image: HTMLImageElement) => image.complete))
    .toBe(true)
  const replacement = `data:image/svg+xml,${encodeURIComponent(ICON)}`
  await icon.evaluate((image: HTMLImageElement, src) => {
    image.src = src
  }, replacement)

  await context.setOffline(false)
  await page.waitForTimeout(300)
  expect(await icon.getAttribute('src')).toEqual(replacement)
})

async function serveTokenIcons(page: Page) {
  const requested = new Set<string>()
  await page.route(isTokenIcon, (route) => {
    requested.add(route.request().url())
    return route.fulfill({ contentType: 'image/svg+xml', body: ICON })
  })
  return requested
}

function isTokenIcon(url: URL) {
  return url.hostname.endsWith('coingecko.com')
}

function isLoaded(icon: ReturnType<Page['locator']>) {
  return icon.evaluate((image: HTMLImageElement) => image.naturalWidth > 0)
}
