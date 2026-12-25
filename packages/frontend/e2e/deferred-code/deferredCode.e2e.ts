import { expect, type Page, type Route, test } from 'playwright/test'
import { gotoWithDeferredJs, waitUntilHydrated } from '../deferredJs'

/**
 * Pages hydrate without the code that draws charts, renders markdown, builds
 * the phone menu and mounts project sections, and load it right after. These
 * tests make that code slow, fail or disappear, as a dropped connection or a
 * deploy during a visit would, and check that the page stays up: what the
 * server rendered stays readable, the rest works, and the code gets another
 * chance.
 */
const SUMMARY = '/layer2s/summary'
const PROJECT = '/layer2s/projects/arbitrum'
// The ones below the header, inside `LazyHydrate`
const DEFERRED_SECTIONS = '.flow-root section'

const chart = (page: Page) =>
  page.locator('[data-chart-container] .ts-chart__marks path').first()
const firstContainer = (page: Page) =>
  page.locator('[data-chart-container]').first()
const loader = (page: Page) =>
  firstContainer(page).locator('[data-role="chart-loader"]')

// An error thrown while rendering takes the whole page down.
let pageErrors: Error[] = []
test.beforeEach(({ page }) => {
  pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error))
})
test.afterEach(() => expect(pageErrors).toEqual([]))

test('charts show their loader until the drawing code is in', async ({
  page,
}) => {
  const deferred = holdRequests()
  await gotoWithDeferredJs(page, SUMMARY, deferred.hold)
  await waitUntilHydrated(page)
  await expect(loader(page)).toBeVisible()
  await expect(page.getByText('No data')).toHaveCount(0)

  deferred.release()
  await expect(chart(page)).toBeVisible()
  await expect(loader(page)).toHaveCount(0)
})

test('search opens and takes typing before any deferred code is in', async ({
  page,
}) => {
  await gotoWithDeferredJs(page, SUMMARY, holdRequests().hold)
  await waitUntilHydrated(page)
  await page.keyboard.press('/')
  await page.keyboard.type('arbitrum')
  await expect(page.getByRole('combobox')).toHaveValue('arbitrum')
  await expect(page.getByRole('option').first()).toContainText(/arbitrum/i)
})

test('a dropped request for deferred code is retried', async ({ page }) => {
  const dropped = new Set<string>()
  await gotoWithDeferredJs(page, SUMMARY, (route) => {
    const url = route.request().url()
    if (dropped.has(url)) return route.continue()
    dropped.add(url)
    return route.abort('connectionreset')
  })
  await expect(chart(page)).toBeVisible()
  expect(dropped.size).toBeGreaterThan(0)
})

test('a chart whose code is gone says so, and the page keeps working', async ({
  page,
}) => {
  await gotoWithDeferredJs(page, SUMMARY, (route) =>
    route.fulfill({ status: 404 }),
  )
  const message = firstContainer(page).getByText("Couldn't load the chart.")
  await expect(message).toBeVisible({ timeout: 20_000 })
  await expect(loader(page)).toHaveCount(0)

  await page.keyboard.press('/')
  await expect(page.getByRole('combobox')).toBeFocused()
  await page.keyboard.press('Escape')

  await page.unrouteAll()
  await page.getByRole('button', { name: 'Reload the page' }).first().click()
  await expect(chart(page)).toBeVisible()
})

test('project sections keep the server markup until their code is in', async ({
  page,
}) => {
  const deferred = holdRequests()
  await gotoWithDeferredJs(page, PROJECT, deferred.hold)
  await waitUntilHydrated(page)
  const section = page.locator(DEFERRED_SECTIONS).first()
  await expect(section).toHaveText(/\w/)
  expect(await isMounted(page)).toBe(false)

  deferred.release()
  // In the page, as mounting replaces the element Playwright would scroll to
  await page.evaluate(
    (selector) => document.querySelector(selector)?.scrollIntoView(),
    DEFERRED_SECTIONS,
  )
  await expect.poll(() => isMounted(page)).toBe(true)
  await expect(section).toBeVisible()
})

test('project sections stay readable when their code is gone', async ({
  page,
}) => {
  await gotoWithDeferredJs(page, PROJECT, (route) =>
    route.fulfill({ status: 404 }),
  )
  await waitUntilHydrated(page)
  const headings = page.locator(`${DEFERRED_SECTIONS} h2`)
  const count = await headings.count()
  expect(count).toBeGreaterThan(3)
  await headings.last().scrollIntoViewIfNeeded()
  await expect(headings.last()).toBeVisible()
  expect(await headings.count()).toEqual(count)
  expect(await isMounted(page)).toBe(false)
})

test('hydration leaves the markdown the server rendered alone', async ({
  page,
}) => {
  await gotoWithDeferredJs(page, '/faq', holdRequests().hold)
  // Marks an element React would drop if it rendered the markdown anew.
  await page.evaluate(() => {
    document.querySelector('.mdc p')?.setAttribute('data-from-server', '')
  })
  await waitUntilHydrated(page)
  await expect(page.locator('[data-from-server]')).toHaveCount(1)
  await expect(page.locator('.mdc.invisible')).toHaveCount(0)
})

test('the phone menu opens once its code is in if tapped before', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  })
  const page = await context.newPage()
  const deferred = holdRequests()
  await gotoWithDeferredJs(page, SUMMARY, deferred.hold)
  await waitUntilHydrated(page)
  const open = page.getByRole('button', { name: 'Open menu' })
  await open.tap()
  await expect(open).toHaveAttribute('aria-expanded', 'true')

  deferred.release()
  const menu = page.getByRole('dialog', { name: 'Menu' })
  await expect(menu).toBeVisible()
  await expect(menu).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
  await expect(open).toHaveAttribute('aria-expanded', 'false')
  await context.close()
})

/** Whether React has taken over any project section from the server. */
function isMounted(page: Page) {
  return page.evaluate(
    (selector) =>
      [...document.querySelectorAll(selector)].some((section) =>
        Object.keys(section).some((key) => key.startsWith('__reactFiber$')),
      ),
    DEFERRED_SECTIONS,
  )
}

function holdRequests() {
  let release = () => {}
  const released = new Promise<void>((resolve) => {
    release = resolve
  })
  return {
    release: () => release(),
    hold: async (route: Route) => {
      await released
      // The page may be gone by then
      await route.continue().catch(() => {})
    },
  }
}
