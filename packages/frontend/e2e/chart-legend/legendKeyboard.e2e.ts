import { expect, type Locator, test } from 'playwright/test'

/**
 * Interactive legend items are toggle buttons: reachable with Tab, toggled
 * with Enter or Space like a click, and announcing whether their series is
 * shown.
 */
const PAGE = '/layer2s/projects/arbitrum'
const LEGEND = '#tvs .chart-legend'
/** A series' area; hiding the series removes it. */
const SERIES = '[data-ts-key$="-fill"]'
/** More than the controls between the top of a chart and its legend. */
const MAX_TABS = 30
/** Charts render once their data arrives, a few seconds on a cold server. */
const DATA_TIMEOUT = 30_000

test('legend items toggle with Enter and Space', async ({ page }) => {
  await page.goto(PAGE)
  const item = page.locator(`${LEGEND} button[aria-pressed]`).first()
  await expect(item).toHaveAttribute('aria-pressed', 'true', {
    timeout: DATA_TIMEOUT,
  })
  const chart = await chartOf(item)
  const shown = await chart.locator(SERIES).count()

  // the focus ring is the pill's, which is what the eye follows
  const pill = item.locator('[data-chart-legend-pill]')
  await tabTo(chart, item)
  await expect(pill).toHaveCSS('outline-style', 'solid')

  await page.keyboard.press('Enter')
  await expect(item).toHaveAttribute('aria-pressed', 'false')
  // a hidden series dims its swatch and label, not the focus outline
  await expect(pill).toHaveCSS('opacity', '1')
  await expect(chart.locator(SERIES)).toHaveCount(shown - 1)

  await page.keyboard.press('Space')
  await expect(item).toHaveAttribute('aria-pressed', 'true')
  await expect(chart.locator(SERIES)).toHaveCount(shown)
})

/**
 * Tabs from the top of `start`: tabbing from the top of a project page
 * takes hundreds of presses.
 */
async function tabTo(start: Locator, target: Locator) {
  await start.evaluate((e: HTMLElement) => {
    e.tabIndex = -1
    e.focus()
  })
  for (let i = 0; i < MAX_TABS; i++) {
    await start.page().keyboard.press('Tab')
    if (await target.evaluate((e) => e === document.activeElement)) return
  }
  throw new Error('Tab never reached the legend item')
}

/** The legend's chart: the legend's parent, once its series are drawn. */
async function chartOf(item: Locator) {
  await item.evaluate((e) =>
    e
      .closest('.chart-legend')
      ?.parentElement?.setAttribute('data-legend-chart', ''),
  )
  const chart = item.page().locator('[data-legend-chart]')
  await expect(chart.locator(SERIES).first()).toBeAttached()
  return chart
}
