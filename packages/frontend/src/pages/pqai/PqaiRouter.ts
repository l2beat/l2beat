import type { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import {
  serveMarkdown,
  serveMarkdownIfPreferred,
} from '~/server/markdown/markdownAlternate'
import type { RenderFunction } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import {
  FRAME_TRANSACTIONS_PATH,
  getFrameTransactionsData,
} from './frame-transactions/getFrameTransactionsData'
import { getFrameTransactionsMarkdown } from './frame-transactions/getFrameTransactionsMarkdown'
import { getPqaiData } from './getPqaiData'
import { getPqaiMarkdown } from './getPqaiMarkdown'
import {
  getLeanSphincsData,
  LEANSPHINCS_PATH,
} from './leansphincs/getLeanSphincsData'
import { getLeanSphincsMarkdown } from './leansphincs/getLeanSphincsMarkdown'
import { getPeerDasData, PEERDAS_PATH } from './peerdas/getPeerDasData'
import { getPeerDasMarkdown } from './peerdas/getPeerDasMarkdown'

export function createPqaiRouter(
  manifest: Manifest,
  render: RenderFunction,
  cache: InMemoryCache,
) {
  const router = express.Router()
  const getMarkdown = () => getPqaiMarkdown()

  router.get('/pqai.md', serveMarkdown(getMarkdown))

  router.get(
    '/pqai',
    serveMarkdownIfPreferred(getMarkdown),
    async (req, res) => {
      const data = await getPqaiData(manifest, cache, req.originalUrl)
      const html = await render(data, req.originalUrl)
      res.status(200).send(html)
    },
  )

  const getFramesMarkdown = async () => getFrameTransactionsMarkdown()
  router.get(`${FRAME_TRANSACTIONS_PATH}.md`, serveMarkdown(getFramesMarkdown))
  router.get(
    FRAME_TRANSACTIONS_PATH,
    serveMarkdownIfPreferred(getFramesMarkdown),
    async (req, res) => {
      const data = await getFrameTransactionsData(manifest, req.originalUrl)
      const html = await render(data, req.originalUrl)
      res.status(200).send(html)
    },
  )

  const getSphincsMarkdown = async () => getLeanSphincsMarkdown()
  router.get(`${LEANSPHINCS_PATH}.md`, serveMarkdown(getSphincsMarkdown))
  router.get(
    LEANSPHINCS_PATH,
    serveMarkdownIfPreferred(getSphincsMarkdown),
    async (req, res) => {
      const data = await getLeanSphincsData(manifest, req.originalUrl)
      const html = await render(data, req.originalUrl)
      res.status(200).send(html)
    },
  )

  const getPeerDasMd = async () => getPeerDasMarkdown()
  router.get(`${PEERDAS_PATH}.md`, serveMarkdown(getPeerDasMd))
  router.get(
    PEERDAS_PATH,
    serveMarkdownIfPreferred(getPeerDasMd),
    async (req, res) => {
      const data = await getPeerDasData(manifest, req.originalUrl)
      const html = await render(data, req.originalUrl)
      res.status(200).send(html)
    },
  )

  return router
}
