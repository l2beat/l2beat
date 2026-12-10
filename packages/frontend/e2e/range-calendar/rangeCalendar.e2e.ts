import { expect, type Page, test } from 'playwright/test'

/**
 * The custom range picker shares one pending state between its paths: two
 * clicks on days, and a click on FROM or TO that keeps the other end. Each
 * test works in last month, whose days can all be picked.
 */
test.describe('chart range calendar', () => {
  test('two days in either order apply the range', async ({ page }) => {
    const { calendar, day, month, open } = await openLastMonth(page)

    await day('16').click()
    await day('5').click()

    await expect(calendar).toBeHidden()
    await open()
    await expect(field(page, 'From')).toContainText(`5 ${month}`)
    await expect(field(page, 'To')).toContainText(`16 ${month}`)
    // Screen readers hear the range: the 5th to the 16th, both included
    await expect(calendar.locator('td[aria-selected="true"]')).toHaveCount(12)
    await expect(calendar.getByRole('grid')).toHaveAttribute(
      'aria-multiselectable',
      'true',
    )
  })

  test('FROM or TO changes one end and keeps the other', async ({ page }) => {
    const { calendar, caption, day, lastMonth, month, open } =
      await openLastMonth(page)
    await day('5').click()
    await day('16').click()

    await open()
    await field(page, 'To').click()
    // Each field opens on the month of the end it changes
    await expect(caption).toHaveText(lastMonth)
    await day('20').click()
    await expect(calendar).toBeHidden()

    await open()
    await expect(field(page, 'From')).toContainText(`5 ${month}`)
    await expect(field(page, 'To')).toContainText(`20 ${month}`)

    await field(page, 'From').click()
    // A start past the end would move the end too
    await expect(day('25')).toBeDisabled()
    await day('10').click()

    await open()
    await expect(field(page, 'From')).toContainText(`10 ${month}`)
    await expect(field(page, 'To')).toContainText(`20 ${month}`)
  })

  test('a pick left halfway changes nothing', async ({ page }) => {
    const { calendar, day, month, open } = await openLastMonth(page)
    await day('5').click()
    await day('16').click()
    await open()

    // The same day again cancels the first click
    await day('8').click()
    await day('8').click()
    await expect(calendar).toBeVisible()
    await expect(field(page, 'From')).toContainText(`5 ${month}`)
    await expect(field(page, 'To')).toContainText(`16 ${month}`)

    // So does clicking the end being changed again
    await field(page, 'To').click()
    await field(page, 'To').click()
    await day('20').click()
    await day('22').click()
    await open()
    await expect(field(page, 'From')).toContainText(`20 ${month}`)
    await expect(field(page, 'To')).toContainText(`22 ${month}`)
  })
})

test('the latest month keeps its six weeks', async ({ page }) => {
  await page.goto('/layer2s/activity', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Custom date range' }).first().click()
  const calendar = page.locator('[data-slot="calendar"]')
  // Next month's days fill the grid, so it keeps its size between months
  await expect(calendar.locator('td button')).toHaveCount(42)
})

test('the year arrows only step to another year', async ({ page }) => {
  const { calendar, caption } = await openLastMonth(page)
  await caption.click()
  const years = calendar.getByRole('button', { name: /back to days/ })
  const nextYear = calendar.getByRole('button', { name: 'Next year' })
  // Last month is in the year before in January, so step to the latest year
  while (await nextYear.isEnabled()) await nextYear.click()
  const year = (await years.innerText()).trim()
  await calendar.getByRole('button', { name: `January ${year}` }).click()
  await caption.click()

  // A year on from January would pass the last month, and stop short of it
  await expect(years).toHaveText(year)
  await expect(nextYear).toBeDisabled()
})

async function openLastMonth(page: Page) {
  await page.goto('/layer2s/activity', { waitUntil: 'networkidle' })
  const trigger = page.getByRole('button', { name: 'Custom date range' })
  const calendar = page.locator('[data-slot="calendar"]')
  const caption = calendar.getByRole('button', {
    name: /choose month and year/,
  })

  const open = async () => {
    await trigger.first().click()
    await expect(calendar).toBeVisible()
  }
  await open()
  // The calendar opens on the month the chart's range ends in, this month
  await calendar.getByRole('button', { name: 'Previous month' }).click()
  const lastMonth = (await caption.innerText()).trim()
  // "November 2026" reads "Nov 2026" in the readout
  const month = `${lastMonth.slice(0, 3)} ${lastMonth.split(' ')[1]}`

  return {
    calendar,
    caption,
    lastMonth,
    month,
    open,
    day: (text: string) =>
      calendar
        .locator('td:not([data-outside]) button')
        .getByText(text, { exact: true }),
  }
}

function field(page: Page, label: 'From' | 'To') {
  return page
    .locator('[data-slot="calendar"]')
    .getByRole('button', { name: new RegExp(`^${label}\\s`) })
}
