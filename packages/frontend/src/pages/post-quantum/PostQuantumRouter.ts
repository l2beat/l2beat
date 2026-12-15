import type { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import { POST_QUANTUM_PATH } from '~/pages/post-quantum/postQuantumConstants'
import { getCachedPostQuantumProjects } from '~/server/features/post-quantum/getPostQuantumProjects'
import {
  serveMarkdown,
  serveMarkdownIfPreferred,
} from '~/server/markdown/markdownAlternate'
import type { RenderFunction } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { getPostQuantumData } from './getPostQuantumData'
import { renderPostQuantumMarkdown } from './renderPostQuantumMarkdown'

export function createPostQuantumRouter(
  manifest: Manifest,
  render: RenderFunction,
  cache: InMemoryCache,
) {
  const router = express.Router()

  const getMarkdown = async () =>
    renderPostQuantumMarkdown(await getCachedPostQuantumProjects())

  router.get(`${POST_QUANTUM_PATH}.md`, serveMarkdown(getMarkdown))

  router.get(
    POST_QUANTUM_PATH,
    serveMarkdownIfPreferred(getMarkdown),
    async (req, res) => {
      const data = await getPostQuantumData(manifest, cache, req.originalUrl)
      const html = await render(data, req.originalUrl)
      res.status(200).send(html)
    },
  )

  return router
}
