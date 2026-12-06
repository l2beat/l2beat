import express from 'express'
import type { RenderFunction } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { BN254_PATH } from './bn254Copy'
import { getBn254Data } from './getBn254Data'

export function createBn254Router(manifest: Manifest, render: RenderFunction) {
  const router = express.Router()

  router.get(BN254_PATH, async (req, res) => {
    const data = await getBn254Data(manifest, req.originalUrl)
    const html = await render(data, req.originalUrl)
    res.status(200).send(html)
  })

  return router
}
