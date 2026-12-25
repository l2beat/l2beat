import { readFileSync } from 'node:fs'
import { getEnv } from '@l2beat/backend-tools'
import { ProjectService } from '@l2beat/config'
import {
  createConnectionErrorLogger,
  createDatabase,
  createQueryLogger,
  runInBackground,
  wrapDatabaseWithQueryNames,
} from '@l2beat/database'
import { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import { getConfig } from './config'
import {
  renderDocsPage,
  SCALAR_SCRIPT_FILE,
  SCALAR_SCRIPT_PATH,
} from './docs/renderDocsPage'
import { corsMiddleware } from './middleware/corsMiddleware'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'
import { loggerMiddleware } from './middleware/loggerMiddleware'
import { OpenApi } from './OpenApi'
import { addActivityRoutes } from './routes/activity/routes'
import {
  addCropsRoutes,
  CROPS_TAG_DESCRIPTION,
  describeCropsApi,
} from './routes/crops/routes'
import { addDefiRoutes, DEFI_TAG_DESCRIPTION } from './routes/defi/routes'
import { addInteropRoutes } from './routes/interop/routes'
import { addProjectsRoutes } from './routes/projects/routes'
import { addTvsRoutes } from './routes/tvs/routes'
import { createLogger } from './utils/logger/createLogger'

function main() {
  const env = getEnv()
  const config = getConfig(env)
  const logger = createLogger(env)
  const logQueries = env.boolean('DATABASE_LOG_ENABLED', false)
  const databaseConfig = {
    ...config.database,
    surviveConnectionLoss: true,
    onConnectionError: createConnectionErrorLogger(logger.for('Database')),
  }
  const db = logQueries
    ? wrapDatabaseWithQueryNames(
        createDatabase({
          ...databaseConfig,
          log: createQueryLogger(
            logger.for('Database'),
            env.optionalString('DEPLOYMENT_ENV') === 'production',
          ),
        }),
      )
    : createDatabase(databaseConfig)

  const ps = new ProjectService()

  const app = express()
  app.disable('x-powered-by')
  const openapi = new OpenApi(
    app,
    {
      openapi: '3.1.0',
      info: {
        title: 'ETHBEAT API',
        version: '1.0.0',
        description: getApiDescription(),
      },
      servers: [{ url: config.openapi.url }],
      tags: [
        {
          name: 'projects',
          description:
            'Endpoints for listing projects and retrieving detailed information about individual projects.',
        },
        {
          name: 'tvs',
          description:
            'Endpoints for retrieving Total Value Secured (TVS) data',
        },
        {
          name: 'activity',
          description: 'Endpoints for retrieving activity data',
        },
        {
          name: 'interop',
          description: 'Endpoints for retrieving interoperability data',
        },
        { name: 'defi', description: DEFI_TAG_DESCRIPTION },
        { name: 'crops', description: CROPS_TAG_DESCRIPTION },
      ],
      externalDocs: {
        description: 'Changelog',
        url: 'https://l2beat.notion.site/L2BEAT-API-Changelog-2c4094a2aee7809786e6e6b6e7486e01',
      },
    },
    // A body that drifted from its schema is still the best answer we have,
    // so it is sent, and the error is ours to notice
    (invalid) =>
      logger
        .for('OpenApi')
        .error('Response does not match its schema', invalid),
  )
  const cache = new InMemoryCache({
    logger: logger.for('Cache'),
    enabled: config.cacheEnabled,
    // Attribute queries when they start. A later request can join a refresh
    // after the stale window closes, but its queries remain background work.
    runInBackground: logQueries ? runInBackground : undefined,
  })

  app.get('/', (_, res) => {
    res.redirect('/docs')
  })

  app.get('/health', (_, res) => {
    res.status(200).send('OK')
  })

  // Browser tools, such as client generators, read the spec from other origins
  app.get('/openapi', corsMiddleware(), (_, res) => {
    res.json(openapi.getOpenApiSchema())
  })

  const docsPage = renderDocsPage({
    analyticsClientId: config.analytics ? config.analytics.clientId : undefined,
  })
  app.get('/docs', (_, res) => {
    res.type('html').send(docsPage)
  })
  // Read once, so serving it never touches the disk
  const scalarScript = readFileSync(SCALAR_SCRIPT_FILE)
  app.get(SCALAR_SCRIPT_PATH, (_, res) => {
    res
      .type('js')
      .set('Cache-Control', 'public, max-age=31536000, immutable')
      .send(scalarScript)
  })

  // Registered after docs and health, so those are not logged
  app.use(corsMiddleware())
  app.use(loggerMiddleware(logger, logQueries))

  addProjectsRoutes(openapi, ps, db, cache)
  addTvsRoutes(openapi, ps, db, cache)
  addActivityRoutes(openapi, ps, db, cache)
  addInteropRoutes(openapi, ps, db, cache)
  addDefiRoutes(openapi, ps, db, cache)
  addCropsRoutes(openapi, app)

  app.use(notFoundHandler())
  app.use(errorHandler(logger))

  app.listen(config.api.port, () => {
    logger.info('Started', { port: config.api.port })
  })
}

function getApiDescription() {
  return [
    'Requests are rate limited. Over the limit, the answer is HTTP 429. The `/v1/crops` endpoints are the exception: they are static files, described below.',
    '',
    '# CROPS',
    '',
    describeCropsApi(),
  ].join('\n')
}

main()
