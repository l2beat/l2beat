import type { NextFunction, Request, Response } from 'express'

/**
 * The Cloudflare cache rule for ethbeat.org caches HTML only when the origin
 * sends Cache-Control. The edge is purged by a Coolify post-deployment command
 * on the production frontend app, so a new build is visible within seconds.
 *
 * Cloudflare itself obeys EDGE_CACHE_CONTROL; this is for browsers and any
 * other shared cache.
 *
 * - public: any cache may store the response.
 * - max-age=0: browsers revalidate on every use, so a deploy is visible
 *   immediately once the edge is purged.
 * - s-maxage=60: the TTL in shared caches. It also forbids them to serve an
 *   expired copy, which cancels the two stale-* directives.
 */
const PAGE_CACHE_CONTROL =
  'public, max-age=0, s-maxage=60, stale-while-revalidate=300, stale-if-error=3600'

/**
 * Pages read for what happens right now, and their .md versions. They go
 * without EDGE_CACHE_CONTROL, as the edge would open a quiet page on figures
 * from minutes ago.
 */
export const LIVE_PAGES = [
  '/blobs',
  '/gas-fees',
  '/gas-fees/overpay',
  '/layer2s/activity',
  '/layer2s/liveness',
  '/privacy/bn254-flows',
]
const LIVE_PAGE_CACHE_CONTROL =
  'public, max-age=0, s-maxage=60, stale-if-error=3600'

/** Only Cloudflare reads this header, instead of Cache-Control, and strips it from the response. */
const EDGE_CACHE_CONTROL_HEADER = 'Cloudflare-CDN-Cache-Control'

/**
 * max-age and not s-maxage, because s-maxage disables serving stale copies:
 * https://developers.cloudflare.com/cache/concepts/cache-control/
 *
 * - max-age=60: the edge TTL.
 * - stale-while-revalidate=120: the edge keeps serving the expired copy for
 *   up to 2 min while a single request refreshes it from the origin. So a
 *   page can be 3 min old at the edge, plus its age in FrontendInMemoryCache.
 *   Most repeat requests come within that time.
 * - stale-if-error=120: the same limit while the origin returns 5xx. Most
 *   pages do not say how old they are, so a longer outage must show as an error.
 */
const EDGE_CACHE_CONTROL =
  'public, max-age=60, stale-while-revalidate=120, stale-if-error=120'

/**
 * Makes GET and HEAD responses cacheable as pages. Routes that must not be
 * edge-cached override Cache-Control later in the chain. Pair with
 * ClearPageCacheMiddleware after the page routes so requests that fall through
 * (e.g. /api/*) leave without the header.
 */
export function PageCacheMiddleware() {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.method === 'GET' || req.method === 'HEAD') {
      setPageCacheHeaders(res)
    }
    next()
  }
}

/**
 * The edge header outranks Cache-Control: left on a response that must not be
 * cached, it would get it cached. So we add it only as the response is sent,
 * when the final Cache-Control and status are known.
 */
export function setPageCacheHeaders(res: Response) {
  const cacheControl = isLivePage(res.req.path)
    ? LIVE_PAGE_CACHE_CONTROL
    : PAGE_CACHE_CONTROL
  res.set('Cache-Control', cacheControl)

  const send = res.send.bind(res)
  res.send = (body) => {
    // SafeSendHandler ignores a second send; setting a header then would throw.
    if (!res.headersSent) settlePageCacheHeaders(res, cacheControl)
    return send(body)
  }
}

function settlePageCacheHeaders(res: Response, cacheControl: string) {
  if (res.getHeader('Cache-Control') !== cacheControl) return

  if (res.statusCode >= 400) {
    // Stored, an error would replace the good copy the edge could still serve.
    res.removeHeader('Cache-Control')
  } else if (cacheControl === PAGE_CACHE_CONTROL) {
    res.set(EDGE_CACHE_CONTROL_HEADER, EDGE_CACHE_CONTROL)
  }
}

function isLivePage(path: string) {
  // Express matches routes in any letter case.
  return LIVE_PAGES.includes(path.toLowerCase().replace(/\.md$/, ''))
}

/** Removes the page cache header from requests no page route handled. */
export function ClearPageCacheMiddleware() {
  return (_: Request, res: Response, next: NextFunction) => {
    res.removeHeader('Cache-Control')
    next()
  }
}
