import { expect } from 'playwright/test'
import { test } from '../webkit'

/**
 * A project page must not scroll by itself while a section's contents are laid
 * out anew. Safari does that whenever it needs a new scroll anchor then, and
 * moves the page by the height of the section's query containers (see `hold`
 * in LazyHydrate). Scrolling makes it need one, so both tests scroll by script
 * at exactly that moment and fail every time without the fix: the page moves
 * by 615 px in the first and by 454 px in the second. Chromium does not have
 * the bug.
 */
test.use({ viewport: { width: 440, height: 760 } })

const PAGE = '/projects/ethereum'
// The page rightly follows sections above the reader that change height by a
// few pixels as they mount.
const TOLERANCE_PX = 50

test('page stays in place when skipped sections are laid out again', async ({
  page,
}) => {
  await page.goto(PAGE, { waitUntil: 'networkidle' })
  // More than a viewport below the section, where it is skipped
  await page.evaluate(() => {
    const section = document.getElementById('interop-flows')!
    const { bottom } = section.getBoundingClientRect()
    scrollTo({ top: scrollY + bottom + 900, behavior: 'instant' })
  })
  await page.waitForTimeout(1500)

  const { jump, ...scenario } = await page.evaluate(async () => {
    const wrapper = document.getElementById('interop-flows')!.parentElement!
    const isSkipped = () => wrapper.className.includes('content-visibility')
    const skippedBefore = isSkipped()
    let laidOutAgain = false
    new MutationObserver(() => {
      if (!isSkipped()) laidOutAgain = true
    }).observe(wrapper, { attributeFilter: ['class'] })

    // Scroll right before anything the page does in response to the resize
    let expected = scrollY
    const { setTimeout } = window
    window.setTimeout = ((callback: () => void, ms?: number) =>
      setTimeout(() => {
        expected -= 1
        scrollBy({ top: -1, behavior: 'instant' })
        callback()
      }, ms)) as typeof setTimeout
    dispatchEvent(new Event('resize'))
    window.setTimeout = setTimeout

    await new Promise((resolve) => setTimeout(resolve, 1000))
    return { skippedBefore, laidOutAgain, jump: scrollY - expected }
  })

  expect(scenario).toEqual({ skippedBefore: true, laidOutAgain: true })
  expect(Math.abs(jump)).toBeLessThan(TOLERANCE_PX)
})

test('page stays in place when a section mounts around the reader', async ({
  page,
}) => {
  await page.goto(PAGE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)

  const { jump, ...scenario } = await page.evaluate(async () => {
    const wrapper = document.getElementById('economics')!.parentElement!
    let mounted = false
    new MutationObserver(() => {
      mounted = true
    }).observe(wrapper, { childList: true })

    // Sections mount from the first frame after scrolling settles
    const mounting = new Promise((resolve) => {
      const root = document.documentElement
      new MutationObserver(() => {
        if (root.hasAttribute('data-scrolling')) return
        requestAnimationFrame(() => setTimeout(resolve))
      }).observe(root, { attributeFilter: ['data-scrolling'] })
    })
    const { top } = wrapper.getBoundingClientRect()
    scrollTo({ top: scrollY + top + 200, behavior: 'instant' })
    const start = scrollY
    await mounting

    // That takes React a few tasks, so scroll on until it is done
    let steps = 0
    while (!mounted && steps < 1000) {
      steps += 1
      scrollBy({ top: 1, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 1))
    }

    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      mountedWhileScrolling: mounted && steps > 0,
      jump: scrollY - start - steps,
    }
  })

  expect(scenario).toEqual({ mountedWhileScrolling: true })
  expect(Math.abs(jump)).toBeLessThan(TOLERANCE_PX)
})
