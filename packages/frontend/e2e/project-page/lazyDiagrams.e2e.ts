import { expect, test } from 'playwright/test'

/**
 * Diagrams load as the reader scrolls near, so they can meet a dropped
 * connection. Browsers never retry a failed image, and shrink it to its
 * caption, which moves the text around it. This scrolls to a diagram while
 * offline and checks that its space stays and that it loads once back online.
 */
const PAGE = '/layer2s/projects/arbitrum'
const DIAGRAM = '#state-validation figure img'

test('a diagram that failed offline keeps its space and loads once back online', async ({
  page,
  context,
}) => {
  const diagramRequests: string[] = []
  page.on('request', (request) => {
    if (request.url().includes('/images/state-validation/'))
      diagramRequests.push(request.url())
  })
  await page.goto(PAGE, { waitUntil: 'networkidle' })
  expect(diagramRequests).toEqual([])

  const diagram = page.locator(DIAGRAM)
  const reservedHeight = (await diagram.boundingBox())?.height
  await context.setOffline(true)
  const failed = page.waitForEvent('requestfailed', (request) =>
    request.url().includes('/images/state-validation/'),
  )
  await diagram.scrollIntoViewIfNeeded()
  await failed
  await page.waitForTimeout(500)
  expect((await diagram.boundingBox())?.height).toEqual(reservedHeight)

  await context.setOffline(false)
  await expect
    .poll(() =>
      diagram.evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0)
  expect((await diagram.boundingBox())?.height).toEqual(reservedHeight)
})
