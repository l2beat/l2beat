import { getEnv } from '@l2beat/backend-tools'
import { ProjectService } from '@l2beat/config'
import {
  ConfigHealthService,
  ConfigReader,
  ConfigWriter,
  DiffHistoryParser,
  getDiscoveryPaths,
  TemplateService,
  UserHandlers,
} from '@l2beat/discovery'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { toJsonSchema, v as z } from '@l2beat/validate'
import express, { type Express } from 'express'
import { existsSync, readFileSync } from 'fs'
import { createServer, type Server } from 'http'
import path, { join } from 'path'
import { getCodePaths } from '../discovery/getCodePaths'
import { adapterCommand } from './agent/chat/providers'
import { createAgentRouter } from './agent/router'
import { attachAnalyzeRouter } from './analyze/router'
import { attachConfigRouter } from './configs/router'
import { DiffoveryController } from './diffovery/DiffoveryController'
import { FlatSourceClient } from './diffovery/FlatSourceClient'
import { attachDiffoveryRouter } from './diffovery/router'
import { executeTerminalCommand } from './executeTerminalCommand'
import { fillSourceCache } from './fillSourceCache'
import { buildAddressUsage, readUsageSources } from './getAddressUsage'
import {
  getCodeFromDisk,
  getCodeFromEtherscan,
  toCodeDeclarations,
} from './getCode'
import { getConfigHealth } from './getConfigHealth'
import { getPreview } from './getPreview'
import { getProject } from './getProject'
import { getProjects } from './getProjects'
import { getTvl, getTvls } from './getTvl'
import { attachLayoutRouter } from './layouts/router'
import { listenOnFreePort } from './listenOnFreePort'
import { attachModulesRouter } from './modules'
import { ProviderCache } from './ProviderCache'
import { renderProjectPage } from './renderProjectPage'
import { safeStringSchema } from './safeStringSchema'
import { searchCode } from './searchCode'
import { TvlCache } from './TvlCache'
import {
  attachTemplateRouter,
  listTemplateFilesSchema,
} from './templates/router'
import { RemoteWorkspaces } from './xref/RemoteWorkspaces'
import { attachXrefRouter, diskWorkspace } from './xref/router'

const ethereumAddressSchema = z.string().transform(ChainSpecificAddress)

export const projectParamsSchema = z.object({
  project: safeStringSchema,
})

const projectQuerySchema = z.object({
  maxDepth: z
    .string()
    .check((v) => /^\d+$/.test(v), 'maxDepth must be a non-negative integer')
    .transform((v) => Number(v))
    .optional(),
})

const projectAddressParamsSchema = z.object({
  project: safeStringSchema,
  address: ethereumAddressSchema,
})

const addressParamsSchema = z.object({
  address: ethereumAddressSchema,
})

const projectSearchTermParamsSchema = z.object({
  project: safeStringSchema,
  searchTerm: z.string(),
  address: ethereumAddressSchema.optional(),
})

const discoverQuerySchema = z.object({
  project: safeStringSchema,
  devMode: z.enum(['true', 'false']).transform((val) => val === 'true'),
})

const matchFlatQuerySchema = z.object({
  project: safeStringSchema,
  address: ethereumAddressSchema,
  against: z.enum(['templates', 'projects']),
})

const nonNegativeIntFromString = z
  .string()
  .check((v) => /^\d+$/.test(v), 'must be a non-negative integer')
  .transform((v) => Number(v))

const positiveIntFromString = z
  .string()
  .check((v) => /^\d+$/.test(v) && Number(v) > 0, 'must be a positive integer')
  .transform((v) => Number(v))

const tvlQuerySchema = z.object({
  top: positiveIntFromString.optional(),
})

// Bounds the work of one request; the largest project has ~460 addresses.
const TVL_HOLDERS_MAX = 2000

const tvlBatchBodySchema = z.object({
  addresses: z
    .array(ethereumAddressSchema)
    .check(
      (addresses) =>
        addresses.length >= 1 && addresses.length <= TVL_HOLDERS_MAX,
      `must list 1 to ${TVL_HOLDERS_MAX} addresses`,
    ),
  top: z
    .number()
    .check((v) => Number.isInteger(v) && v > 0, 'must be a positive integer')
    .optional(),
})

const diffHistoryQuerySchema = z.object({
  offset: nonNegativeIntFromString.optional(),
  limit: positiveIntFromString.optional(),
})

const REMOTE_WORKSPACE_CAPACITY = 4

const PORT_DEFAULT = 2021
const PORT_ATTEMPTS_MAX = 20

// An explicit PORT is the researcher's choice, so only the default moves on
// to the next port when it is taken.
export async function runDiscoveryUi({ readonly }: { readonly: boolean }) {
  const server = createServer()
  const port =
    process.env.PORT === undefined
      ? await listenOnFreePort(server, PORT_DEFAULT, PORT_ATTEMPTS_MAX)
      : await listenOnFreePort(server, Number(process.env.PORT), 1)
  const flatSourceClient = new FlatSourceClient()
  server.on(
    'request',
    createDiscoveryUiApp({ readonly, port, flatSourceClient }),
  )
  console.log(`Discovery UI live on http://localhost:${port}/ui`)

  const shutdown = new AbortController()
  attachGracefulShutdown(server, shutdown)

  // Only the production image turns this on: a local run or a PR preview
  // starts with an empty cache and would spend the explorer quota on it.
  if (readonly && getEnv().boolean('FILL_SOURCE_CACHE', false)) {
    fillSourceCacheInBackground(flatSourceClient, shutdown.signal)
  }
}

function fillSourceCacheInBackground(
  flatSourceClient: FlatSourceClient,
  signal: AbortSignal,
) {
  const configReader = new ConfigReader(getDiscoveryPaths().discovery)
  fillSourceCache(configReader, flatSourceClient, signal).then(
    (stats) => console.log('Source cache fill finished', stats),
    (error) => console.error('Source cache fill failed', error),
  )
}

export function createDiscoveryUiApp({
  readonly,
  port,
  flatSourceClient = new FlatSourceClient(),
}: {
  readonly: boolean
  port: number
  flatSourceClient?: FlatSourceClient
}): Express {
  const app = express()

  const STATIC_ROOT = join(__dirname, '../../../../discoui/build')

  const paths = getDiscoveryPaths()
  const configReader = new ConfigReader(paths.discovery)
  const configWriter = new ConfigWriter(configReader, paths.discovery)
  const templateService = new TemplateService(paths.discovery)
  const configHealthService = new ConfigHealthService()
  const projectService = new ProjectService()

  const providerCache = new ProviderCache()
  const tvlCache = new TvlCache()

  const diffHistoryParser = new DiffHistoryParser()
  const diffoveryController = new DiffoveryController(flatSourceClient)

  // Before the body parser, so the agent routes refuse a request unread.
  if (!readonly) {
    app.use(
      '/api/agent',
      createAgentRouter(configReader, {
        cwd: paths.root,
        mcpUrl: `http://localhost:${port}/api/agent/mcp`,
        launch: adapterCommand,
      }),
    )
  }
  app.use(express.json())

  app.get('/health', (_, res) => {
    res.status(200).send('OK')
  })

  app.get('/api/projects', async (_req, res) => {
    const response = await getProjects(configReader, projectService)
    res.json(response)
  })

  app.get('/api/projects/:project', (req, res) => {
    const paramsValidation = projectParamsSchema.safeParse(req.params)
    if (!paramsValidation.success) {
      res.status(400).json({ errors: paramsValidation.message })
      return
    }
    const queryValidation = projectQuerySchema.safeParse(req.query)
    if (!queryValidation.success) {
      res.status(400).json({ errors: queryValidation.message })
      return
    }
    const { project } = paramsValidation.data
    const { maxDepth } = queryValidation.data

    const response = getProject(
      configReader,
      templateService,
      project,
      maxDepth,
    )
    res.json(response)
  })

  app.get('/api/projects/:project/preview', (req, res) => {
    const paramsValidation = projectParamsSchema.safeParse(req.params)
    if (!paramsValidation.success) {
      res.status(400).json({ errors: paramsValidation.message })
      return
    }
    const { project } = paramsValidation.data

    const response = getPreview(configReader, project)
    res.json(response)
  })

  app.get('/api/projects/:project/code/:address', async (req, res) => {
    const paramsValidation = projectAddressParamsSchema.safeParse(req.params)
    if (!paramsValidation.success) {
      res.status(400).json({ errors: paramsValidation.message })
      return
    }
    const { project, address } = paramsValidation.data

    const isLocal = readonly === false
    try {
      const response = isLocal
        ? getCodeFromDisk(configReader, project, address)
        : await getCodeFromEtherscan(
            configReader,
            project,
            address,
            flatSourceClient,
          )
      res.json(toCodeDeclarations(response))
    } catch (e) {
      console.error(e)
      res.status(500).json({ error: 'Failed to fetch code' })
    }
  })

  app.get('/api/template-files', (req, res) => {
    const query = listTemplateFilesSchema.safeParse(req.query)

    if (!query.success) {
      res.status(400).json({ errors: query.message })
      return
    }

    const template = templateService.readTemplateFile(query.data.templateId)

    if (!template) {
      res.status(404).json({ error: 'Template not found' })
      return
    }

    const shapes = templateService.readShapeFile(query.data.templateId)
    const criteria = templateService.readCriteriaFile(query.data.templateId)

    res.json({
      template,
      shapes,
      criteria,
    })
  })

  app.get('/api/config/sync-status/:project', (req, res) => {
    const query = projectParamsSchema.safeParse(req.params)
    if (!query.success) {
      res.status(400).json({ errors: query.message })
      return
    }
    const { project } = query.data

    templateService.reload()

    const discovery = configReader.readDiscovery(project)
    const config = configReader.readConfig(project)

    res.json({
      reasons: templateService.discoveryNeedsRefresh(discovery, config),
    })
  })

  app.get('/api/config-files/:project', (req, res) => {
    const query = projectParamsSchema.safeParse(req.params)

    if (!query.success) {
      res.status(400).json({ errors: query.message })
      return
    }

    const configText = configReader.readRawConfigAsText(query.data.project)

    res.json({
      config: configText,
    })
  })

  app.get('/api/projects/:project/diff-history', (req, res) => {
    const paramsValidation = projectParamsSchema.safeParse(req.params)
    if (!paramsValidation.success) {
      res.status(400).json({ errors: paramsValidation.message })
      return
    }
    const queryValidation = diffHistoryQuerySchema.safeParse(req.query)
    if (!queryValidation.success) {
      res.status(400).json({ errors: queryValidation.message })
      return
    }
    const { project } = paramsValidation.data
    const offset = queryValidation.data.offset ?? 0
    const limit = queryValidation.data.limit ?? 10

    const projectPath = configReader.getProjectPath(project)
    const filePath = path.join(projectPath, 'diffHistory.md')
    if (!existsSync(filePath)) {
      res.json({ total: 0, entries: [] })
      return
    }
    const content = readFileSync(filePath, 'utf-8')
    const entries = diffHistoryParser.parse(content)
    res.json({
      total: entries.length,
      entries: entries.slice(offset, offset + limit),
    })
  })

  app.use(express.static(STATIC_ROOT))

  attachDiffoveryRouter(app, diffoveryController)
  attachLayoutRouter(app, configReader, readonly)

  if (readonly) {
    const remoteWorkspaces = new RemoteWorkspaces(
      configReader,
      flatSourceClient,
      REMOTE_WORKSPACE_CAPACITY,
    )
    attachXrefRouter(app, (project) => remoteWorkspaces.get(project))
  } else {
    attachXrefRouter(app, async (project) =>
      diskWorkspace(configReader, project),
    )
  }

  if (!readonly) {
    attachAnalyzeRouter(app, configReader)
    attachTemplateRouter(app, templateService)
    attachConfigRouter(app, configReader, configWriter, templateService)
    attachModulesRouter(app, configReader, templateService, paths.discovery)

    app.get('/api/config/health', (_, res) => {
      const response = getConfigHealth(
        configReader,
        templateService,
        configHealthService,
      )
      res.json(response)
    })

    app.get('/api/address-usage', (_req, res) => {
      res.json(buildAddressUsage(readUsageSources(configReader)))
    })

    app.get('/api/handlers', (_req, res) => {
      res.json({
        handlers: Object.entries(UserHandlers).map(([type, definition]) => ({
          type,
          schema: toJsonSchema(definition),
          // TODO: add docs
          docs: '',
          // TODO: add examples
          examples: [],
        })),
      })
    })

    app.get('/api/projects/:project/codeSearch', (req, res) => {
      const paramsValidation = projectSearchTermParamsSchema.safeParse({
        project: req.params.project,
        searchTerm: req.query.searchTerm,
        address: req.query.address,
      })

      if (!paramsValidation.success) {
        res.status(400).json({ errors: paramsValidation.message })
        return
      }
      const { project, searchTerm, address } = paramsValidation.data

      const response = searchCode(configReader, project, searchTerm, address)
      res.json(response)
    })

    app.get('/api/terminal/discover', (req, res) => {
      const queryValidation = discoverQuerySchema.safeParse(req.query)
      if (!queryValidation.success) {
        res.status(400).json({ errors: queryValidation.message })
        return
      }
      const { project, devMode } = queryValidation.data

      executeTerminalCommand(
        `l2b discover ${project} ${devMode ? '--dev' : ''}`,
        res,
      )
    })

    app.get('/api/terminal/match-flat', (req, res) => {
      const queryValidation = matchFlatQuerySchema.safeParse(req.query)
      if (!queryValidation.success) {
        res.status(400).json({ errors: queryValidation.message })
        return
      }
      const { project, address, against } = queryValidation.data

      const { codePaths } = getCodePaths(configReader, project, address)
      const implementationPath =
        codePaths.length > 1 ? codePaths[1].path : codePaths[0].path
      const againstPath =
        against === 'templates' ? './projects/_templates/' : './projects/'

      executeTerminalCommand(
        `cd ${path.dirname(
          paths.discovery,
        )} && l2b match-flat file "${implementationPath}" "${againstPath}"`,
        res,
      )
    })

    app.get('/api/terminal/download-all-shapes', (_req, res) => {
      executeTerminalCommand(
        `cd ${path.dirname(paths.discovery)}/../ && l2b download-all-shapes`,
        res,
      )
    })

    app.get('/api/terminal/find-minters', (req, res) => {
      const queryValidation = addressParamsSchema.safeParse(req.query)
      if (!queryValidation.success) {
        res.status(400).json({ errors: queryValidation.message })
        return
      }
      const { address } = queryValidation.data

      executeTerminalCommand(
        `cd ${path.dirname(paths.discovery)}/../../backend && l2b minters ${address}`,
        res,
      )
    })

    app.get('/api/projects/tvl/:address', async (req, res) => {
      const paramsValidation = addressParamsSchema.safeParse(req.params)
      if (!paramsValidation.success) {
        res.status(400).json({ errors: paramsValidation.message })
        return
      }
      const queryValidation = tvlQuerySchema.safeParse(req.query)
      if (!queryValidation.success) {
        res.status(400).json({ errors: queryValidation.message })
        return
      }
      const { address } = paramsValidation.data
      const { top } = queryValidation.data

      try {
        const response = await getTvl(providerCache, tvlCache, address, top)
        res.json(response)
      } catch (e) {
        console.error(e)
        res.status(500).json({ error: 'Failed to estimate TVL' })
      }
    })

    // Values many addresses of one chain at once, answering in their order.
    app.post('/api/projects/tvl', async (req, res) => {
      const bodyValidation = tvlBatchBodySchema.safeParse(req.body)
      if (!bodyValidation.success) {
        res.status(400).json({ errors: bodyValidation.message })
        return
      }
      const { addresses, top } = bodyValidation.data
      const chainNames = new Set(addresses.map(ChainSpecificAddress.longChain))
      const [chainName] = chainNames
      if (chainNames.size !== 1 || chainName === undefined) {
        res.status(400).json({ errors: 'addresses must be on one chain' })
        return
      }

      try {
        const response = await getTvls(
          providerCache,
          tvlCache,
          chainName,
          addresses,
          top,
        )
        res.json(response)
      } catch (e) {
        console.error(e)
        res.status(500).json({ error: 'Failed to estimate TVL' })
      }
    })
  }

  app.get('/ui/p/:project', (req, res) => {
    const indexHtml = readFileSync(join(STATIC_ROOT, 'index.html'), 'utf-8')
    res
      .type('html')
      .send(renderProjectPage(configReader, indexHtml, req.params))
  })

  app.get('/{*splat}', (_req, res) => {
    res.sendFile('index.html', { root: STATIC_ROOT })
  })

  return app
}

const SHUTDOWN_TIMEOUT_MS = 10_000

// Shutdown waits for requests in flight, but not for event streams, like
// each open tab's agent stream, which never finish on their own.
function attachGracefulShutdown(
  server: Server,
  backgroundWork: AbortController,
) {
  let requestsInFlight = 0
  let isShuttingDown = false
  server.on('request', (req, res) => {
    if (req.headers.accept === 'text/event-stream') {
      return
    }
    requestsInFlight++
    res.on('close', () => {
      requestsInFlight--
      if (isShuttingDown && requestsInFlight === 0) {
        server.closeAllConnections()
      }
    })
  })

  const shutdown = () => {
    isShuttingDown = true
    backgroundWork.abort()
    server.close(() => process.exit(0))
    if (requestsInFlight === 0) {
      server.closeAllConnections()
    }
    setTimeout(() => {
      console.error(
        'Could not close connections in time, forcefully shutting down',
      )
      process.exit(1)
    }, SHUTDOWN_TIMEOUT_MS)
  }
  process.on('SIGTERM', shutdown)
  process.on('SIGINT', shutdown)
}
