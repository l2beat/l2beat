import { expect, test } from 'playwright/test'

/**
 * Opens each page with the browser's clock an hour ahead of the server's, as
 * when the page was built before the preset chart ranges moved on (a quarter
 * past each hour) and opened after. The page must start on the range its
 * embedded charts were fetched for, not work out one from its own clock.
 */
const PAGES = [
  '/layer2s/summary',
  '/layer2s/tvs',
  '/layer2s/activity',
  '/layer2s/costs',
]

for (const path of PAGES) {
  test(`${path} hydrates after the chart ranges moved on`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.clock.install({ time: Date.now() + 60 * 60 * 1000 })

    await page.goto(path)
    await expect(page.locator('.ts-chart-host').first()).toBeVisible()

    expect(errors).toEqual([])
  })
}
