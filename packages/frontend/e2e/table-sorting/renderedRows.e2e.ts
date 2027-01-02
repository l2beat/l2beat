import { expect, type Page, test } from 'playwright/test'

/**
 * Why: a table that renders every row when one expands or the order changes
 * freezes phones for a quarter of a second or more on the long ones. BasicTable
 * skips unchanged rows, but one value a page creates anew on each render, such
 * as an inline `columnPinning`, silently turns that off for its table.
 * How: React reports each commit to the DevTools hook, in production builds
 * too. A row was rendered if its `tr` got new props, so the test counts those.
 * It counts work and not time, which differs between runners (../README.md).
 */
for (const path of [
  '/layer2s/summary',
  '/layer2s/projects/arbitrum/tvs-breakdown',
  '/zk-catalog',
  // These control their column pinning or visibility.
  '/privacy/summary',
  '/ossification',
  '/defi/liquid-staking',
  '/projects/ethereum',
]) {
  test(`sorting ${path} renders no row again`, async ({ page }) => {
    await countRenderedRows(page)
    await page.goto(path, { waitUntil: 'networkidle' })

    const table = page.locator('.sticky-table').first()
    await table.scrollIntoViewIfNeeded()
    // Set once the table has mounted, which a section below the fold only does
    // when it is scrolled to.
    await expect(table).toHaveAttribute('data-sticky-table-ready')
    const sortedHeader = table.locator(
      '.sticky-table-scroller th[aria-sort$="cending"]',
    )
    const sortButton = table
      .locator('.sticky-table-header th[aria-sort="none"] button')
      .filter({ visible: true })
      .first()
    const previouslySorted = await sortedHeader.innerText()

    await resetRenderedRows(page)
    await sortButton.click()
    await expect(sortedHeader).not.toHaveText(previouslySorted)
    expect(await getRenderedRows(page)).toEqual(0)
  })
}

test('expanding a row renders only that row', async ({ page }) => {
  await countRenderedRows(page)
  await page.goto('/layer2s/projects/arbitrum/tvs-breakdown', {
    waitUntil: 'networkidle',
  })
  await resetRenderedRows(page)
  await page.getByRole('button', { name: 'Show details' }).nth(1).click()
  await expect(page.getByRole('button', { name: 'Hide details' })).toHaveCount(
    1,
  )
  expect(await getRenderedRows(page)).toEqual(1)
})

type CountingWindow = Window & { renderedRows: number }

type Fiber = {
  type: unknown
  memoizedProps: { className?: unknown } | null
  alternate: Fiber | null
  child: Fiber | null
  sibling: Fiber | null
}

function resetRenderedRows(page: Page) {
  return page.evaluate(() => {
    ;(window as unknown as CountingWindow).renderedRows = 0
  })
}

function getRenderedRows(page: Page) {
  return page.evaluate(() => (window as unknown as CountingWindow).renderedRows)
}

function countRenderedRows(page: Page) {
  return page.addInitScript(() => {
    const counting = window as unknown as CountingWindow
    counting.renderedRows = 0

    const isTableRow = ({ type, memoizedProps }: Fiber) =>
      type === 'tr' && String(memoizedProps?.className).includes('group/row')

    const visit = (first: Fiber | null) => {
      for (let fiber = first; fiber; fiber = fiber.sibling) {
        const previous = fiber.alternate
        if (
          isTableRow(fiber) &&
          previous?.memoizedProps !== fiber.memoizedProps
        ) {
          counting.renderedRows++
        }
        // React keeps the same children for what it skipped.
        if (previous?.child !== fiber.child) visit(fiber.child)
      }
    }

    Object.assign(window, {
      __REACT_DEVTOOLS_GLOBAL_HOOK__: {
        supportsFiber: true,
        inject: () => 1,
        onCommitFiberUnmount: () => {},
        onPostCommitFiberRoot: () => {},
        onCommitFiberRoot: (_: number, root: { current: Fiber }) =>
          visit(root.current.child),
      },
    })
  })
}
