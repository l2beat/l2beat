import { UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import express from 'express'
import { OLD_PUBLIC_API_SUNSET_AT } from '~/consts/publicApi'
import { fetchFromRouter } from '~/test/fetchFromRouter'
import { createPublicApiRouter } from '.'

// Why: this router sits in front of every page, the tRPC API and the other
// /api routes, and after the sunset it answers 410 to whatever it catches.
// Only the old API may be caught, or the shutdown takes the website with it.
// Method: freeze the clock after the sunset, put a stub behind the real
// router and see which paths reach the stub.
describe(createPublicApiRouter.name, () => {
  let clock: InstalledClock

  beforeEach(() => {
    // Only Date, so the HTTP server's own timers keep running
    clock = install({
      now: UnixTime.toDate(OLD_PUBLIC_API_SUNSET_AT + UnixTime.DAY),
      toFake: ['Date'],
    })
  })

  afterEach(() => {
    clock.uninstall()
  })

  it('answers 410 on the old API paths', async () => {
    for (const path of [
      '/api/scaling',
      '/api/scaling/summary',
      '/api/scaling/tvs/arbitrum?range=max',
      '/api/scaling/activity/arbitrum',
      '/api/scaling/unknown',
    ]) {
      const response = await fetchPastRouter(path)

      expect([path, response.status]).toEqual([path, 410])
    }
  })

  it('lets everything else through, without the deprecation headers', async () => {
    for (const path of [
      '/',
      '/scaling/summary',
      '/scaling/projects/arbitrum',
      '/api-migration',
      '/api/trpc/tvs.table',
      '/api/search-index',
      '/api/scalingx',
      '/api/scaling-old',
    ]) {
      const response = await fetchPastRouter(path)

      expect([path, response.status]).toEqual([path, 200])
      expect([path, response.headers.get('deprecation')]).toEqual([path, null])
    }
  })
})

function fetchPastRouter(path: string) {
  const router = express.Router()
  router.use(createPublicApiRouter())
  router.use((_req, res) => {
    res.json({ reachedNextRouter: true })
  })
  return fetchFromRouter(router, path)
}
