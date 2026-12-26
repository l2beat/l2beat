import { type Browser, expect, type Page, test } from 'playwright/test'

/**
 * Opening or closing a dialog must not restyle the page behind it. Radix sets
 * two inherited values on body for that (`pointer-events` and a scroll bar
 * variable), and each used to reach every element: about 28,000 restyles on
 * this page, half a second of freeze on a slow phone.
 *
 * The trace counts restyled elements, the same on every machine. The limit is
 * a share of the page's own elements, so it holds as the table grows: either
 * value alone reaches all of them, and without them it is about a twentieth.
 */
const PAGE = '/layer2s/archived'
const MAX_SHARE = 0.25

for (const [name, trigger] of [
  ['dialog', 'button:has-text("Filters")'],
  ['drawer', '[aria-haspopup=dialog]:has-text("Columns")'],
] as const) {
  test(`a ${name} opens and closes without restyling the page`, async ({
    browser,
  }) => {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    })
    await page.goto(PAGE, { waitUntil: 'networkidle' })
    const button = page.locator(trigger).filter({ visible: true }).first()
    const limit =
      MAX_SHARE *
      (await page.evaluate(() => document.querySelectorAll('*').length))

    const modal = page.locator('[role=dialog][data-state]')
    const opening = await countRestyled(browser, page, async () => {
      await button.click()
      await expect(modal).toBeVisible()
    })
    const closing = await countRestyled(browser, page, async () => {
      await page.keyboard.press('Escape')
      await expect(modal).toHaveCount(0)
    })
    await page.close()

    console.log(name, JSON.stringify({ opening, closing, limit }))
    expect(opening, 'elements restyled on opening').toBeLessThan(limit)
    expect(closing, 'elements restyled on closing').toBeLessThan(limit)
  })
}

async function countRestyled(
  browser: Browser,
  page: Page,
  act: () => Promise<void>,
) {
  await browser.startTracing(page, { categories: ['devtools.timeline'] })
  await act()
  // The scroll lock goes when the closing animation ends
  await page.waitForTimeout(700)
  const trace = JSON.parse((await browser.stopTracing()).toString())
  return (trace.traceEvents as TraceEvent[])
    .filter((event) => event.name === 'UpdateLayoutTree')
    .reduce((sum, event) => sum + (event.args?.elementCount ?? 0), 0)
}

interface TraceEvent {
  name: string
  args?: { elementCount?: number }
}
