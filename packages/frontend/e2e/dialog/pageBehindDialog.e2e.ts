import { expect, type Page, test } from 'playwright/test'

/**
 * The page behind an open modal must not react to presses. Radix turns off
 * pointer events on body for that; our overlays cover the page and turn them
 * back on for it, to save restyling every element (see
 * `useShieldPageFromBodyStyles`). So nothing in the page may come out on top
 * of an overlay, and a select, which has no overlay, must leave them off.
 *
 * Each test asks the browser what a press would hit across the whole screen.
 */
test.use({ viewport: { width: 390, height: 844 } })

for (const { modal, path, trigger } of [
  {
    modal: 'dialog',
    path: '/layer2s/summary',
    trigger: 'button:has-text("Filters")',
  },
  // On a project page, whose section navigation sticks to the top
  {
    modal: 'drawer',
    path: '/layer2s/projects/arbitrum',
    trigger: '[aria-haspopup=dialog]:has-text("1Y")',
  },
]) {
  test(`a ${modal} covers the whole page until it closes`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' })
    await page.locator(trigger).filter({ visible: true }).first().click()
    const overlay = page.locator('[role=dialog][data-state]')
    await expect(overlay).toBeVisible()
    expect(await pageElementsOnTop(page)).toEqual(0)

    await page.keyboard.press('Escape')
    await expect(overlay).toHaveCount(0)
    // The overlay fades out on its own clock
    await expect.poll(() => pageElementsOnTop(page)).toBeGreaterThan(0)
    // Left on, it would let presses through the next select
    expect(await rootPointerEvents(page)).toEqual('')
  })
}

test('closing a dialog opened over another keeps the page covered', async ({
  page,
}) => {
  await page.goto('/gas-fees', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'How we estimate' }).click()
  const overlays = page.locator('[role=dialog][data-state]')
  await expect(overlays).toHaveCount(1)
  // By script, as a real press cannot reach the page
  await page
    .getByRole('button', { name: 'Search', includeHidden: true })
    .first()
    .evaluate((button: HTMLButtonElement) => button.click())
  await expect(overlays).toHaveCount(2)

  await page.keyboard.press('Escape')
  await expect(overlays).toHaveCount(1)
  expect(await pageElementsOnTop(page)).toEqual(0)
  expect(await rootPointerEvents(page)).toEqual('auto')

  await page.keyboard.press('Escape')
  await expect(overlays).toHaveCount(0)
  await expect.poll(() => rootPointerEvents(page)).toEqual('')
})

test('a press outside a select closes it and does nothing else', async ({
  page,
}) => {
  await page.goto('/gas-fees', { waitUntil: 'networkidle' })
  await page.locator('button[role=combobox]').first().click()
  await expect(page.getByRole('listbox')).toBeVisible()
  expect(await rootPointerEvents(page)).toEqual('')

  await page.evaluate(() => {
    document
      .getElementById('root')!
      .addEventListener('click', () => document.body.setAttribute('hit', ''), {
        capture: true,
      })
  })
  await page.mouse.click(5, 5)
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await expect(page.locator('body')).not.toHaveAttribute('hit')
})

function rootPointerEvents(page: Page) {
  return page.evaluate(
    () => document.getElementById('root')!.style.pointerEvents,
  )
}

function pageElementsOnTop(page: Page) {
  return page.evaluate(() => {
    const root = document.getElementById('root')!
    let count = 0
    for (let x = 2; x < innerWidth; x += 12) {
      for (let y = 2; y < innerHeight; y += 12) {
        if (root.contains(document.elementFromPoint(x, y))) count++
      }
    }
    return count
  })
}
