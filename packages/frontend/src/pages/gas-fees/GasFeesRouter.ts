import type { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import { env } from '~/env'
import type { RenderData, RenderFunction } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { getGasFeesData } from './getGasFeesData'
import { getOverpayPageData } from './overpay/getOverpayPageData'
import { GAS_FEES_PATH, OVERPAY_PATH } from './paths'

export function createGasFeesRouter(
  manifest: Manifest,
  render: RenderFunction,
  cache: InMemoryCache,
) {
  if (!env.CLIENT_SIDE_GAS_FEES_PAGE) return null
  const router = express.Router()

  // One cache entry a page whatever the query string: the data doesn't depend
  // on it. The render does: the overpay form comes filled with its ?address=.
  function servePage(
    path: string,
    getData: (manifest: Manifest, url: string) => Promise<RenderData>,
  ) {
    router.get(path, async (req, res) => {
      const data = await cache.get(
        { key: [path], ttl: 5 * 60, staleWhileRevalidate: 25 * 60 },
        () => getData(manifest, path),
      )
      res.status(200).send(await render(data, req.originalUrl))
    })
  }
  servePage(GAS_FEES_PATH, getGasFeesData)
  servePage(OVERPAY_PATH, getOverpayPageData)

  return router
}
