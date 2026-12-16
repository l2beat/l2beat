import type { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import { env } from '~/env'
import {
  serveMarkdown,
  serveMarkdownIfPreferred,
} from '~/server/markdown/markdownAlternate'
import type { RenderFunction } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import {
  getFrameTransactionsData,
  getFrameTransactionsMarkdown,
} from './frame-transactions/getFrameTransactionsData'
import { getPqaiData, getPqaiMarkdown } from './getPqaiData'
import {
  getLeanSphincsData,
  getLeanSphincsMarkdown,
} from './leansphincs/getLeanSphincsData'
import {
  FRAME_TRANSACTIONS_PATH,
  LEANSPHINCS_PATH,
  PQAI_PATH,
} from './pqaiPaths'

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

  router.get(
    `${FRAME_TRANSACTIONS_PATH}.md`,
    serveMarkdown(getFrameTransactionsMarkdown),
  )

  router.get(
    FRAME_TRANSACTIONS_PATH,
    serveMarkdownIfPreferred(getFrameTransactionsMarkdown),
    async (req, res) => {
      const data = await getFrameTransactionsData(manifest, req.originalUrl)
      const html = await render(data, req.originalUrl)
      res.status(200).send(html)
    },
  )

  router.get(`${LEANSPHINCS_PATH}.md`, serveMarkdown(getLeanSphincsMarkdown))

  router.get(
    LEANSPHINCS_PATH,
    serveMarkdownIfPreferred(getLeanSphincsMarkdown),
    async (req, res) => {
      const data = await getLeanSphincsData(manifest, req.originalUrl)
      const html = await render(data, req.originalUrl)
      res.status(200).send(html)
    },
  )

  return router
}
