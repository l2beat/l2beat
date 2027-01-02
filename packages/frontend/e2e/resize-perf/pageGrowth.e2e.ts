import { expect, test } from 'playwright/test'
import { countRestyledElements, traceEvents } from '../blobs-perf/blobsPage'

/**
 * Why: a project page's height changes several times while it loads, as charts
 * and sections mount, and code that follows the height runs each time. A
 * value it writes to the root is inherited by every element, so each write
 * restyles the whole page, which on a slow phone blocks taps.
 * How: grow a settled page once and count the elements the browser restyles.
 * It was 1,434 with the write on the root and is 293 without, on every run.
 */
const PAGE = '/layer2s/projects/arbitrum'
const MAX_RESTYLED = 500

test('a project page that changes height does not restyle as a whole', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  })
  const page = await context.newPage()
  await page.goto(PAGE, { waitUntil: 'networkidle' })
  // Else the count would pass on a page that no longer follows its height.
  await expect(page.locator('.section-nav-top-fill')).toBeAttached()
  await page.waitForTimeout(1500)

  await browser.startTracing(page, {
    categories: ['disabled-by-default-devtools.timeline', 'devtools.timeline'],
  })
  await page.evaluate(() => {
    const block = document.createElement('div')
    block.style.height = '100px'
    document.body.append(block)
  })
  await page.waitForTimeout(500)
  const restyled = countRestyledElements(
    traceEvents(await browser.stopTracing()),
  )
  await context.close()

  console.log(PAGE, JSON.stringify({ restyled }))
  expect(restyled).toBeLessThanOrEqual(MAX_RESTYLED)
})
