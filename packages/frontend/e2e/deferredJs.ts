import { expect, type Page, type Route } from 'playwright/test'

/**
 * JS files the server lists in a page's HTML, which are those it needs to
 * hydrate. Every other JS file is deferred until then (`deferModule`).
 */
export function listHydrationJs(html: string): Set<string> {
  const files = html.matchAll(
    /<(?:script|link)\b[^>]*(?:src|href)="(\/static\/assets\/[^"]+\.js)"/g,
  )
  return new Set([...files].map(([, file = '']) => file))
}

/** Opens a page, passing each request for deferred JS to `onDeferred`. */
export async function gotoWithDeferredJs(
  page: Page,
  path: string,
  onDeferred: (route: Route) => Promise<void> | void,
) {
  let hydrationJs = new Set<string>()
  await page.route('**/static/assets/*.js', (route) => {
    const file = new URL(route.request().url()).pathname
    return hydrationJs.has(file) ? route.continue() : onDeferred(route)
  })
  await page.route(
    (url) => url.pathname === path,
    async (route) => {
      const response = await route.fetch()
      hydrationJs = listHydrationJs(await response.text())
      await route.fulfill({ response })
    },
  )
  const response = await page.goto(path, { waitUntil: 'load' })
  expect(response?.ok(), `navigation to ${path}`).toBe(true)
  expect(hydrationJs.size).toBeGreaterThan(0)
  return hydrationJs
}

/** Resolves once React has committed its first render over the markup. */
export async function waitUntilHydrated(page: Page) {
  await page.waitForFunction(() => {
    const root = document.getElementById('root')
    const key = Object.keys(root ?? {}).find((k) =>
      k.startsWith('__reactContainer$'),
    )
    // biome-ignore lint/suspicious/noExplicitAny: React's internal fiber
    const fiber = key && (root as any)[key].stateNode?.current
    return !!fiber?.child && fiber.memoizedState?.isDehydrated === false
  })
}
