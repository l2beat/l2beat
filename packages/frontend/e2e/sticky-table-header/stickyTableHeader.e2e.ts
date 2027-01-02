import { expect, type Page, test } from 'playwright/test'

/**
 * A table's column header sticks right below the tabs above it. On a short
 * screen the tabs scroll away instead, without changing size, so turning or
 * opening a phone must still move the header, or the tabs cover it.
 *
 * Safari changes the width first and the height after, so the last step
 * changes only the height: a new width alone would have the tabs measured.
 */
const SIDEWAYS = { width: 594, height: 368 }
const HALF_TURNED = { width: 382, height: 368 }
const UPRIGHT = { width: 382, height: 580 }

test.use({ hasTouch: true, isMobile: true })

test('the column header follows the tabs as a phone is turned', async ({
  page,
}) => {
  await page.setViewportSize(UPRIGHT)
  await page.goto('/layer2s/summary', { waitUntil: 'networkidle' })
  const pinned = await headerTop(page)
  expect(pinned).toBeGreaterThan(0)

  await page.setViewportSize(SIDEWAYS)
  await expect.poll(() => headerTop(page)).toEqual(0)
  await page.setViewportSize(HALF_TURNED)
  await page.waitForTimeout(500)
  await page.setViewportSize(UPRIGHT)
  await expect.poll(() => headerTop(page)).toEqual(pinned)
})

test('the column header sticks only once the table is near the top', async ({
  page,
}) => {
  await page.setViewportSize(UPRIGHT)
  await page.goto('/layer2s/summary', { waitUntil: 'networkidle' })
  const header = page.locator('.sticky-table-header').first()
  await expect(header).toHaveCSS('position', 'relative')

  await header.evaluate((element) => {
    const { top } = element.getBoundingClientRect()
    scrollBy({ top: top + 300, behavior: 'instant' })
  })
  await expect(header).toHaveCSS('position', 'sticky')
  const pinned = await headerTop(page)
  const { y } = (await header.boundingBox())!
  expect(Math.round(y)).toEqual(pinned)
})

function headerTop(page: Page) {
  return page.evaluate(() => {
    const aboveTable = document.querySelector<HTMLElement>(
      '[style*="--sticky-table-header-top"]',
    )!
    return Number.parseFloat(
      aboveTable.style.getPropertyValue('--sticky-table-header-top'),
    )
  })
}
