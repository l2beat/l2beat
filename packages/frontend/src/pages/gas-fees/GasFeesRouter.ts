import type { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import { env } from '~/env'
import type { RenderFunction } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { getGasFeesData } from './getGasFeesData'

const PATH = '/gas-fees'

export function createGasFeesRouter(
  manifest: Manifest,
  render: RenderFunction,
  cache: InMemoryCache,
) {
  if (!env.CLIENT_SIDE_GAS_FEES_PAGE) return null
  const router = express.Router()

  router.get(PATH, async (req, res) => {
    // One entry whatever the query string: the data doesn't depend on it
    const data = await cache.get(
      { key: ['gas-fees'], ttl: 5 * 60, staleWhileRevalidate: 25 * 60 },
      () => getGasFeesData(manifest, PATH),
    )
    res.status(200).send(await render(data, req.originalUrl))
  })

  return router
}
