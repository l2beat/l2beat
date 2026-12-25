import { readFileSync } from 'node:fs'
import type { Server } from 'node:http'
import type { Logger } from '@l2beat/backend-tools'
import compression from 'compression'
import timeout from 'connect-timeout'
import type { NextFunction, Request, Response } from 'express'
import express from 'express'
import sirv from 'sirv'
import type { ViteDevServer } from 'vite'
import { CLIENT_ENV_KEYS, env, rawEnv } from '~/env'
import { isFrontendCacheEnabled } from '~/utils/FrontendInMemoryCache'
import { createServerPageRouter } from '../pages/ServerPageRouter'
import {
  CLIENT_ASSETS_OUTPUT_DIR,
  CLIENT_ASSETS_PATH,
  CLIENT_IMPORT_MAP_PATH,
  CLIENT_TEMPLATE_PATH,
} from '../paths.mjs'
import type {
  ClientSsrData,
  RenderData,
  ServerRenderFunction,
} from '../ssr/types'
import { jsonForInlineScript } from '../utils/jsonForInlineScript'
import { type Manifest, manifest } from '../utils/Manifest'
import { themeScript } from '../utils/theme'
import { getTokenGraphs } from './features/tokens/getTokenGraphs'
import { ErrorHandler } from './middlewares/ErrorHandler'
import { LlmsLinkHeaderMiddleware } from './middlewares/LlmsLinkHeaderMiddleware'
import { MetricsMiddleware } from './middlewares/MetricsMiddleware'
import { RequestContextMiddleware } from './middlewares/RequestContextMiddleware'
import { RequestIdMiddleware } from './middlewares/RequestIdMiddleware'
import { SafeSendHandler } from './middlewares/SafeSendHandler'
import { TrailingSlashMiddleware } from './middlewares/TrailingSlashMiddleware'
import { loadPagePreloads } from './PagePreloads'
import { flushLogsBeforeExit } from './processHealth'
import { createApiRouter } from './routers/ApiRouter'
import { createLegacyPathsRouter } from './routers/LegacyPathsRouter'
import { createLlmsTxtRouter } from './routers/LlmsTxtRouter'
import { createMarkdownAlternatesRouter } from './routers/MarkdownAlternatesRouter'
import { createMigratedProjectsRouter } from './routers/MigratedProjectsRouter'
import { createRobotsRouter } from './routers/RobotsRouter'
import { createSitemapRouter } from './routers/SitemapRouter'
import { createStableNamesRouter } from './routers/StableNamesRouter'
import { createSupersededBadgeRouter } from './routers/SupersededBadgeRouter'
import { createTrpcRouter } from './routers/TrpcRouter'

const port = process.env.PORT ?? 3000

type ServerOptions =
  | {
      dev: true
      app: express.Application
      vite: ViteDevServer
      render: ServerRenderFunction
    }
  | {
      dev: false
      app: express.Application
      render: ServerRenderFunction
    }

export function createServer(baseLogger: Logger, options: ServerOptions) {
  const logger = baseLogger.for('HTTP Server')
  const { app, render } = options
  const productionTemplate = options.dev
    ? undefined
    : readFileSync(CLIENT_TEMPLATE_PATH, 'utf-8')
  const pagePreloads = loadPagePreloads(!options.dev)

  // Before every router so llms.txt, sitemaps and markdown lists are compressed too
  if (!options.dev) {
    app.use(compression())
  }

  // These routers are explicitly added before the express.static to avoid being overwritten by the static files
  app.use('/', createRobotsRouter(env.DEPLOYMENT_ENV))
  app.use('/', createSitemapRouter())
  app.use(LlmsLinkHeaderMiddleware())

  if (options.dev) {
    app.use('/', express.static('./static'))
  } else {
    app.use(
      CLIENT_ASSETS_PATH,
      sirv(CLIENT_ASSETS_OUTPUT_DIR, { maxAge: 31536000, immutable: true }),
    )
    const { imports } = JSON.parse(
      readFileSync(CLIENT_IMPORT_MAP_PATH, 'utf-8'),
    )
    app.use('/', createStableNamesRouter(imports))
    app.use(
      '/static',
      sirv('./dist/static', { maxAge: 31536000, immutable: true }),
    )
    app.use('/', sirv('./static', { maxAge: 3600 }))
  }
  app.use('/', createSupersededBadgeRouter(manifest))

  const renderToHtml = async (data: RenderData, url: string) => {
    const rendered = await render(data, url)
    const template = await getTemplate(options, url, productionTemplate)
    const clientSsrData: ClientSsrData = {
      ...data.ssr,
      glossaryTerms: rendered.glossaryTerms,
    }

    // Pass the data through functions, so `replace` does not read a `$&` or
    // `$'` in it as a pattern
    return template
      .replace('<!--app-head-->', () => rendered.head)
      .replace('<!--page-preloads-->', () => pagePreloads(data.ssr.page))
      .replace('<!--app-html-->', () => rendered.html)
      .replace('<!--ssr-data-->', () => jsonForInlineScript(clientSsrData))
      .replace('<!--env-data-->', () => jsonForInlineScript(getClientEnvData()))
      .replace('<!--theme-script-->', () => themeScript)
  }

  app.use(timeout('25s'))
  app.use(SafeSendHandler)
  app.use(RequestIdMiddleware())
  app.use(RequestContextMiddleware())
  app.use(MetricsMiddleware())

  // After the metrics middleware, so requests for markdown are logged like page requests.
  app.use('/', createLlmsTxtRouter())
  app.use('/', createMarkdownAlternatesRouter())
  app.use('/', createMigratedProjectsRouter())
  app.use('/', createLegacyPathsRouter())
  app.use('/api/trpc', createTrpcRouter())

  app.use('/', createApiRouter())

  app.get('/health', (_, res) => {
    res.status(200).send('OK')
  })

  // After the API routers, so API calls with a trailing slash are still answered directly.
  app.use(TrailingSlashMiddleware())

  // Last, because the page router ends with a catch-all 404 page.
  if (options.dev) {
    app.use(
      '/',
      createDevPageRouterMiddleware(options.vite, manifest, renderToHtml),
    )
  } else {
    app.use('/', createServerPageRouter(manifest, renderToHtml))
  }

  if (!options.dev) {
    app.use(ErrorHandler(baseLogger))
  }

  const server = app.listen(port, () => {
    logger.info('Started', {
      port,
      url: options.dev
        ? `http://localhost:${port}`
        : `Server running on port ${port}`,
    })

    fetch(`http://localhost:${port}/`)
      .then(() => logger.info('Warmup request completed'))
      .catch((error) => logger.warn('Warmup request failed', { error }))

    // Every token page waits on this build when it is cold; only worth it when cached.
    if (isFrontendCacheEnabled()) {
      getTokenGraphs()
        .then(() => logger.info('Token graphs warmed'))
        .catch((error) => logger.warn('Token graphs warmup failed', { error }))
    }
  })

  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      logger.error(`Port ${port} is already in use.`)
      process.exit(1)
    }

    logger.error('Unhandled server error:', err)
    process.exit(1)
  })

  stopOnShutdownSignal(server, logger)
}

// Node runs as PID 1 in the container, where the kernel ignores the default
// SIGTERM action. Without an explicit handler `docker stop` waits the full
// grace period (30s on Coolify) on every deploy before killing the process.
function stopOnShutdownSignal(server: Server, logger: Logger) {
  const forceExitAfterMs = 5_000
  for (const signal of ['SIGTERM', 'SIGINT'] as const) {
    process.once(signal, () => {
      logger.info(`Received ${signal}, shutting down`)
      // Flushed right away, so a deploy's restart is told apart from a crash
      // in the logs even when an open request outlasts the forced exit. Both
      // exits wait for the latest flush, which holds the last requests' logs.
      let latestFlush = flushLogsBeforeExit()
      server.close(() => {
        latestFlush = flushLogsBeforeExit()
        void latestFlush.finally(() => process.exit(0))
      })
      setTimeout(
        () => void latestFlush.finally(() => process.exit(0)),
        forceExitAfterMs,
      ).unref()
    })
  }
}

function createDevPageRouterMiddleware(
  vite: ViteDevServer,
  _manifest: Manifest,
  renderToHtml: (data: RenderData, url: string) => Promise<string>,
) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const mod = await vite.ssrLoadModule('/src/pages/ServerPageRouter.ts')
      const createRouter =
        mod.createServerPageRouter as typeof import('../pages/ServerPageRouter').createServerPageRouter
      const router = createRouter(_manifest, renderToHtml)
      return router(req, res, next)
    } catch (error) {
      return next(error)
    }
  }
}

async function getTemplate(
  options: ServerOptions,
  url: string,
  productionTemplate: string | undefined,
) {
  if (options.dev) {
    const template = readFileSync('index.html', 'utf-8')
    return await options.vite.transformIndexHtml(url, template)
  }

  if (!productionTemplate) {
    throw new Error(`Missing production template at ${CLIENT_TEMPLATE_PATH}`)
  }

  return productionTemplate
}

function getClientEnvData() {
  return Object.fromEntries(
    Object.entries(rawEnv).filter(([key]) => CLIENT_ENV_KEYS.includes(key)),
  )
}
