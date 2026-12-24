import { type CDPSession, expect, type Page, test } from 'playwright/test'

/**
 * A finger reading values off a chart must not scroll the page as it drifts
 * up or down, yet a quick swipe over a chart must, as charts are as wide as a
 * phone. Drags a finger through Chromium's own gesture recognition, which
 * scripted touch events skip, and reads how far the page scrolled. The events
 * carry their own times, so a slow machine does not turn a swipe into a rest.
 */
const PAGE = '/scaling/summary'
const PHONE = { width: 390, height: 844 }
const CHART = '[data-chart-hover]'
const TOOLTIP = '[data-chart-tooltip]'
/** Longer than the rest after which a finger counts as reading. */
const REST_MS = 300
const STEP = 10
const MOVE_MS = 10

test.use({ viewport: PHONE, hasTouch: true, isMobile: true })

test('a sideways drag holds the page as it turns vertical', async ({
  page,
}) => {
  const finger = await touchChart(page)
  await finger.drag({ x: STEP, y: 0 })
  await finger.drag({ x: 0, y: -STEP })
  expect(await finger.scrolled()).toBe(0)
  await expect(page.locator(CHART).first().locator(TOOLTIP)).toBeVisible()
})

test('a finger that rested holds the page', async ({ page }) => {
  const finger = await touchChart(page)
  finger.rest()
  await finger.drag({ x: 0, y: -STEP })
  expect(await finger.scrolled()).toBe(0)
  await expect(page.locator(CHART).first().locator(TOOLTIP)).toBeVisible()
})

test('a quick vertical swipe scrolls the page', async ({ page }) => {
  const finger = await touchChart(page)
  await finger.drag({ x: 0, y: -STEP })
  expect(await finger.scrolled()).toBeGreaterThan(0)
})

/** Puts a finger on the middle of the page's first chart. */
async function touchChart(page: Page) {
  await page.goto(PAGE, { waitUntil: 'networkidle' })
  const chart = page.locator(CHART).first()
  await chart.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  const box = await chart.boundingBox()
  if (!box) throw new Error('The chart has no box')
  const cdp = await page.context().newCDPSession(page)
  const before = await page.evaluate(() => window.scrollY)
  const at = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  let time = Date.now()
  await touch(cdp, 'touchStart', at, time)
  return {
    rest: () => {
      time += REST_MS
    },
    async drag(step: { x: number; y: number }) {
      for (let i = 0; i < 8; i++) {
        at.x += step.x
        at.y += step.y
        time += MOVE_MS
        await touch(cdp, 'touchMove', at, time)
      }
    },
    scrolled: async () =>
      Math.abs((await page.evaluate(() => window.scrollY)) - before),
  }
}

async function touch(
  cdp: CDPSession,
  type: 'touchStart' | 'touchMove',
  at: { x: number; y: number },
  time: number,
) {
  await cdp.send('Input.dispatchTouchEvent', {
    type,
    touchPoints: [at],
    timestamp: time / 1000,
  })
}
