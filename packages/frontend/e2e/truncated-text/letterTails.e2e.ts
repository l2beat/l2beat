import { expect, test } from 'playwright/test'

/**
 * `truncate` cuts text off at its side only. Tailwind's own hides what hangs
 * below as well, and names on a line as tall as their font size lost the tails
 * of their g, p and y. globals.css corrects it with rules that rely on where
 * Tailwind puts them, so an upgrade could undo it unnoticed.
 *
 * On a phone, as a wide ranking makes room for its longest name.
 */
const PHONE = { width: 390, height: 844 }

test('a name too long for its row loses its end, not its tails', async ({
  page,
}) => {
  await page.setViewportSize(PHONE)
  await page.goto('/')
  const name = page.locator('ol li .truncate').first()
  await expect(name).toHaveCSS('overflow-y', 'visible')

  const result = await name.evaluate((element) => {
    element.textContent = 'gjpqy '.repeat(100)
    const row = element.closest('li')!
    return {
      isCut: element.scrollWidth > element.clientWidth,
      staysInRow:
        element.getBoundingClientRect().right <=
        row.getBoundingClientRect().right,
    }
  })
  expect(result).toEqual({ isCut: true, staysInRow: true })
})
