import { expect, test } from 'playwright/test'

// Safari does not ask again for a file that once failed to download, not even
// after a reload, so a single dropped request would cost a chart for good.
// Dropping one file, and counting what the page asks for, shows it recovers.
// In a `webkit-perf` folder because only that runner in CI has WebKit.
test.use({ browserName: 'webkit' })

const CHART_CODE = '**/static/assets/TimeSeriesChartDrawing-*.js'

test('a dropped request for chart code is retried in Safari', async ({
  page,
}) => {
  let requests = 0
  await page.route(CHART_CODE, (route) =>
    requests++ === 0 ? route.abort('connectionreset') : route.continue(),
  )
  await page.goto('/layer2s/summary')
  await expect(
    page.locator('[data-chart-container] .ts-chart__marks path').first(),
  ).toBeVisible()
  expect(requests).toBeGreaterThan(1)
})

test('the reload button gets the chart back in Safari', async ({ page }) => {
  await page.route(CHART_CODE, (route) => route.abort('connectionreset'))
  await page.goto('/layer2s/summary')
  const reload = page.getByRole('button', { name: 'Reload the page' }).first()
  await expect(reload).toBeVisible({ timeout: 20_000 })

  await page.unrouteAll()
  await reload.click()
  await expect(
    page.locator('[data-chart-container] .ts-chart__marks path').first(),
  ).toBeVisible()
})
