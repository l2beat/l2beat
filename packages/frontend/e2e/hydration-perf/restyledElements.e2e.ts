import { type Browser, expect, test } from 'playwright/test'
import { countRestyledElements, traceEvents } from '../blobs-perf/blobsPage'

/**
 * Why: a page with thousands of elements gets slow to answer the first tap
 * when small changes during its load restyle all of them. Two causes hide
 * well: a variable that a script sets on a wrapper, which everything inside
 * inherits, and `group-last:` or a sibling selector in any stylesheet rule,
 * even one the page never uses.
 * How: load a project page on a phone-sized screen and count the elements the
 * browser restyles, summed over the load. It is 8,500 now, and 14,000 with one
 * whole-page restyle too many. The median load counts: some loads miss such a
 * restyle by luck, as the parser's work falls into frames differently.
 */
const PAGE = '/layer2s/projects/arbitrum'
const LOADS = 3
const MAX_RESTYLED = 11_500

test('loading a project page does not keep restyling all of it', async ({
  browser,
}) => {
  const counts: number[] = []
  for (let load = 0; load < LOADS; load++) {
    counts.push(await countWhileLoading(browser))
  }

  console.log(PAGE, JSON.stringify({ restyled: counts }))
  const [, median] = counts.toSorted((a, b) => a - b)
  expect(median).toBeLessThanOrEqual(MAX_RESTYLED)
})

async function countWhileLoading(browser: Browser) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  })
  const page = await context.newPage()
  await browser.startTracing(page, {
    categories: ['disabled-by-default-devtools.timeline', 'devtools.timeline'],
  })
  const response = await page.goto(PAGE, { waitUntil: 'networkidle' })
  // An error page is short enough to pass the limit.
  expect(response?.ok()).toBe(true)
  await page.waitForTimeout(1000)
  const events = traceEvents(await browser.stopTracing())
  await context.close()
  return countRestyledElements(events)
}
