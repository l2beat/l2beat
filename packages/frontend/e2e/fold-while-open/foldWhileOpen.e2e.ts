import { expect, test } from 'playwright/test'

/**
 * Below `md` these pickers open in a drawer, above it in a popover. A phone
 * that opens or closes must keep the picker open, with what was picked so far.
 */
const CLOSED = { width: 382, height: 580 }
const OPEN = { width: 669, height: 867 }

test.use({ viewport: CLOSED, hasTouch: true, isMobile: true })

test('a half-picked chart range survives opening the phone', async ({
  page,
}) => {
  await page.goto('/layer2s/tvs', { waitUntil: 'networkidle' })
  await page
    .locator('button[aria-haspopup="dialog"]', { hasText: /^1y$/i })
    .first()
    .click()
  const calendar = page.locator('[data-slot="calendar"]')
  await calendar.getByRole('button', { name: 'Previous month' }).click()
  const caption = calendar.getByRole('button', { name: /choose month/ })
  const month = await caption.textContent()
  await calendar
    .locator('td:not([data-outside]) button', { hasText: /^16$/ })
    .click()

  for (const viewport of [OPEN, CLOSED]) {
    await page.setViewportSize(viewport)
    // The form being replaced takes a moment to leave
    await page.waitForTimeout(700)
    await expect(calendar).toHaveCount(1)
    await expect(calendar).toBeVisible()
    await expect(caption).toHaveText(month!)
  }
  await calendar
    .locator('td:not([data-outside]) button', { hasText: /^5$/ })
    .click()
  await expect(calendar).toBeHidden()
})

test('the table columns menu stays open as the phone opens and closes', async ({
  page,
}) => {
  await page.goto('/layer2s/summary', { waitUntil: 'networkidle' })
  await page
    .getByText('Columns', { exact: true })
    .filter({ visible: true })
    .first()
    .click()
  const menu = page.getByRole('dialog')
  await expect(menu).toBeVisible()
  for (const viewport of [OPEN, CLOSED]) {
    await page.setViewportSize(viewport)
    await page.waitForTimeout(700)
    await expect(menu).toHaveCount(1)
    await expect(menu).toBeInViewport()
  }
})
