import type { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import { env } from '~/env'
import type { RenderFunction } from '~/ssr/types'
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

  router.get(GAS_FEES_PATH, async (req, res) => {
    // One entry whatever the query string: the data doesn't depend on it
    const data = await cache.get(
      { key: ['gas-fees'], ttl: 5 * 60, staleWhileRevalidate: 25 * 60 },
      () => getGasFeesData(manifest, GAS_FEES_PATH),
    )
    res.status(200).send(await render(data, req.originalUrl))
  })

  router.get(OVERPAY_PATH, async (req, res) => {
    // The address is read in the browser, so ?address= changes nothing here
    const data = await cache.get(
      { key: ['gas-fees-overpay'], ttl: 5 * 60, staleWhileRevalidate: 25 * 60 },
      () => getOverpayPageData(manifest, OVERPAY_PATH),
    )
    res.status(200).send(await render(data, req.originalUrl))
  })

  return router
}
