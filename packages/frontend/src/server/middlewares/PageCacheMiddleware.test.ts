import { Logger } from '@l2beat/backend-tools'
import { expect } from 'earl'
import express from 'express'
import { fetchFromRouter } from '~/test/fetchFromRouter'
import { ErrorHandler } from './ErrorHandler'
import {
  ClearPageCacheMiddleware,
  LIVE_PAGES,
  PageCacheMiddleware,
} from './PageCacheMiddleware'
import { SafeSendHandler } from './SafeSendHandler'

const PAGE_CACHE_CONTROL =
  'public, max-age=0, s-maxage=60, stale-while-revalidate=300, stale-if-error=3600'
const EDGE_CACHE_CONTROL =
  'public, max-age=60, stale-while-revalidate=120, stale-if-error=120'

// Why: Cloudflare obeys its own header over Cache-Control, so a response that
// must not be cached but still carries it would be served to every visitor.
// Method: mount the middlewares around one route per way a response can leave
// the page router, make real HTTP requests and read both headers.
describe(PageCacheMiddleware.name, () => {
  const cached = { browser: PAGE_CACHE_CONTROL, edge: EDGE_CACHE_CONTROL }
  const uncached = { browser: null, edge: null }

  it('lets the edge serve a page stale on GET and HEAD', async () => {
    expect(await fetchCacheHeaders('/page')).toEqual(cached)
    expect(await fetchCacheHeaders('/page', { method: 'HEAD' })).toEqual(cached)
  })

  it('repeats the headers on 304, which renews the copy at the edge', async () => {
    const page = await fetchFromRouter(createRouter(), '/page')
    const etag = page.headers.get('etag') ?? ''
    // Without a Cache-Control of its own, fetch adds no-cache, which rules out a 304.
    const init = {
      headers: { 'If-None-Match': etag, 'Cache-Control': 'max-age=0' },
    }
    const response = await fetchFromRouter(createRouter(), '/page', init)

    expect(response.status).toEqual(304)
    expect(getCacheHeaders(response)).toEqual(cached)
  })

  it('does not set the headers on other methods', async () => {
    expect(await fetchCacheHeaders('/page', { method: 'POST' })).toEqual(
      uncached,
    )
  })

  it('keeps live pages and their markdown out of stale serving', async () => {
    const live = {
      browser: 'public, max-age=0, s-maxage=60, stale-if-error=3600',
      edge: null,
    }
    for (const page of LIVE_PAGES) {
      expect(await fetchCacheHeaders(page)).toEqual(live)
      expect(await fetchCacheHeaders(`${page}.md`)).toEqual(live)
      expect(await fetchCacheHeaders(page.toUpperCase())).toEqual(live)
      expect(await fetchCacheHeaders(`${page}?error`)).toEqual(uncached)
    }
  })

  it('drops the edge header when a route overrides Cache-Control', async () => {
    expect(await fetchCacheHeaders('/no-cache')).toEqual({
      browser: 'no-cache',
      edge: null,
    })
  })

  it('keeps redirects out of stale serving', async () => {
    expect(
      await fetchCacheHeaders('/redirect', { redirect: 'manual' }),
    ).toEqual({ browser: PAGE_CACHE_CONTROL, edge: null })
  })

  it('keeps every error out of the cache', async () => {
    for (const path of ['/missing', '/invalid', '/throws']) {
      expect(await fetchCacheHeaders(path)).toEqual(uncached)
    }
  })

  it('clears the headers for requests no page route handled', async () => {
    expect(await fetchCacheHeaders('/api/not-a-page')).toEqual(uncached)
  })

  // Why: SafeSendHandler makes a second send harmless, but setting a header
  // after the first one throws. Method: send twice and catch what is thrown.
  it('leaves a second send to SafeSendHandler', async () => {
    let secondSendError: unknown
    const router = express.Router()
    router.use(SafeSendHandler)
    router.use(PageCacheMiddleware())
    router.get('/twice', (_, res) => {
      res.send('page')
      try {
        res.send('page again')
      } catch (error) {
        secondSendError = error
      }
    })

    const response = await fetchFromRouter(router, '/twice')

    expect(await response.text()).toEqual('page')
    expect(secondSendError).toEqual(undefined)
  })
})

async function fetchCacheHeaders(path: string, init?: RequestInit) {
  return getCacheHeaders(await fetchFromRouter(createRouter(), path, init))
}

function getCacheHeaders({ headers }: Response) {
  return {
    browser: headers.get('cache-control'),
    edge: headers.get('cloudflare-cdn-cache-control'),
  }
}

function createRouter() {
  const router = express.Router()
  router.use(PageCacheMiddleware())
  router.all('/page', (_, res) => {
    res.status(200).send('ok')
  })
  router.get(
    LIVE_PAGES.flatMap((page) => [page, `${page}.md`]),
    (req, res) => {
      res.status('error' in req.query ? 500 : 200).send('live')
    },
  )
  router.get('/no-cache', (_, res) => {
    res.set('Cache-Control', 'no-cache').send('ok')
  })
  router.get('/redirect', (_, res) => {
    res.redirect(301, '/page')
  })
  router.get('/missing', (_, res) => {
    res.status(404).send('not found')
  })
  router.get('/invalid', (_, res) => {
    res.status(400).json({ error: 'invalid' })
  })
  router.get('/throws', () => {
    throw new Error('Database is down')
  })
  router.use(ClearPageCacheMiddleware())
  router.get('/api/not-a-page', (_, res) => {
    res.status(200).send('ok')
  })
  router.use(ErrorHandler(Logger.SILENT))
  return router
}
