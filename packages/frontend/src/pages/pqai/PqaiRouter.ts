import type { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import { env } from '~/env'
import {
  serveMarkdown,
  serveMarkdownIfPreferred,
} from '~/server/markdown/markdownAlternate'
import type { RenderFunction } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { getPqaiData, getPqaiMarkdown, PQAI_PATH } from './getPqaiData'

export function createPqaiRouter(
  manifest: Manifest,
  render: RenderFunction,
  cache: InMemoryCache,
) {
  if (!env.CLIENT_SIDE_POST_QUANTUM_ENABLED) {
    return null
  }

  const router = express.Router()
  const getMarkdown = () => getPqaiMarkdown(cache)

  router.get(`${PQAI_PATH}.md`, serveMarkdown(getMarkdown))

  router.get(
    PQAI_PATH,
    serveMarkdownIfPreferred(getMarkdown),
    async (req, res) => {
      const data = await getPqaiData(manifest, cache, req.originalUrl)
      const html = await render(data, req.originalUrl)
      res.status(200).send(html)
    },
  )

  return router
}
