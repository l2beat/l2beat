import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { expect, test } from 'playwright/test'
import { gotoWithDeferredJs, waitUntilHydrated } from '../deferredJs'

/**
 * Ratchet for the JavaScript a page needs before it answers a click: every
 * kind of page gets a ceiling on its gzipped size, and the ceiling only moves
 * down.
 *
 * On a slow phone this download is most of the wait. The usual regression is
 * an import that pulls a big library into code every page hydrates, e.g. a
 * chart or the markdown parser; import it with `deferModule` instead.
 *
 * Counted are the files the server lists in the page's HTML. All other JS is
 * held back, so the page can hydrate only if the list is complete.
 *
 * Lower a ceiling by running with UPDATE_CEILINGS=1, which rewrites
 * bytesCeilings.json from the current run plus the margin below.
 */
const CEILINGS_FILE = join(__dirname, 'bytesCeilings.json')
// The size is the same on every machine. The margin is room for small
// features, so they don't each have to touch the ceiling.
const MARGIN_KB = 5

type Ceilings = Record<string, { gzippedKb: number }>

const ceilings: Ceilings = JSON.parse(readFileSync(CEILINGS_FILE, 'utf8'))
const measured: Ceilings = {}

for (const path of Object.keys(ceilings)) {
  test(`JS to hydrate ${path} stays under its ceiling`, async ({ page }) => {
    const files = await gotoWithDeferredJs(page, path, () => {})
    await waitUntilHydrated(page)

    const sizes = await Promise.all(
      [...files].map(async (file) => {
        const response = await page.request.get(file)
        expect(response.ok(), file).toBe(true)
        return gzipSync(await response.body()).length
      }),
    )
    const gzippedKb = Math.ceil(sizes.reduce((a, b) => a + b, 0) / 1024)
    measured[path] = { gzippedKb }
    console.log(path, JSON.stringify({ gzippedKb, files: files.size }))

    if (process.env.UPDATE_CEILINGS) return
    expect(gzippedKb, `kB of JS on ${path}`).toBeLessThanOrEqual(
      ceilings[path]!.gzippedKb,
    )
  })
}

test.afterAll(() => {
  if (!process.env.UPDATE_CEILINGS) return
  const next: Ceilings = { ...ceilings }
  for (const [path, { gzippedKb }] of Object.entries(measured)) {
    next[path] = {
      gzippedKb: Math.min(
        ceilings[path]?.gzippedKb ?? Number.POSITIVE_INFINITY,
        gzippedKb + MARGIN_KB,
      ),
    }
  }
  writeFileSync(CEILINGS_FILE, `${JSON.stringify(next, null, 2)}\n`)
})
