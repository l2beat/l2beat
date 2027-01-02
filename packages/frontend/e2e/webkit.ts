import { type Browser, test as base } from 'playwright/test'

/**
 * `test` for WebKit. Playwright closes a browser by asking it to quit and
 * killing it 30 s later if it hasn't. On GitHub's runners about one WebKit in
 * 40 never quits, and in a fifth of CI runs the next test waited out those
 * 30 s. No test needs WebKit to quit in good order, so it is killed outright,
 * which only a browser launched as a server allows.
 */
export const test = base.extend<object, { browser: Browser }>({
  browserName: 'webkit',
  browser: [
    async ({ playwright }, use) => {
      const server = await playwright.webkit.launchServer()
      await use(
        await playwright.webkit.connect(server.wsEndpoint(), {
          timeout: 30_000,
        }),
      )
      await server.kill()
    },
    { scope: 'worker', timeout: 0 },
  ],
})
