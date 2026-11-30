import { getEnv } from '@l2beat/backend-tools'
import { ProjectService } from '@l2beat/config'
import { createDatabase } from '@l2beat/database'
import { InMemoryCache } from '@l2beat/shared-pure'
import express from 'express'
import swaggerUi from 'swagger-ui-express'
import { getConfig } from './config'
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
import { addInteropRoutes } from './routes/interop/routes'
import { addProjectsRoutes } from './routes/projects/routes'
import { addTvsRoutes } from './routes/tvs/routes'
import { createLogger } from './utils/logger/createLogger'

function main() {
  const env = getEnv()
  const config = getConfig(env)
  const db = createDatabase(config.database)
  const logger = createLogger(env)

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

  app.use(
    '/docs',
    swaggerUi.serve,
    swaggerUi.setup(undefined, {
      customSiteTitle: 'ETHBEAT - Swagger UI',
      // customJsStr is supported by swagger-ui-express at runtime but missing from its types.
      // op1.js is loaded dynamically (not via customJs) because swagger-ui-express renders
      // customJs before customJsStr without defer/async — that order would run op1.js
      // before the proxy stub exists, so queued init() calls would be lost.
      ...(config.analytics &&
        config.analytics.clientId && {
          customJsStr: `
          window.op = window.op || function () { var n = []; return new Proxy(function () { arguments.length && n.push([].slice.call(arguments)) }, { get: function (t, r) { return "q" === r ? n : function () { n.push([r].concat([].slice.call(arguments))) } }, has: function (t, r) { return "q" === r } }) }();
          window.op('init', {
            clientId: '${config.analytics.clientId}',
            trackScreenViews: true,
            trackOutgoingLinks: true,
            trackAttributes: true,
            apiUrl: 'https://opapi.ethbeat.org',
          });
          var s = document.createElement('script');
          s.src = 'https://analytics.ethbeat.org/op1.js';
          s.defer = true;
          s.async = true;
          document.head.appendChild(s);
        `,
        }),
      swaggerOptions: {
        url: '/openapi',
      },
    } as swaggerUi.SwaggerUiOptions),
  )

  // Registered after docs and health, so those are not logged
  app.use(corsMiddleware())
  app.use(loggerMiddleware(logger))

  addProjectsRoutes(openapi, ps, db, cache)
  addTvsRoutes(openapi, ps, db, cache)
  addActivityRoutes(openapi, ps, db, cache)
  addInteropRoutes(openapi, ps, db, cache)
  addCropsRoutes(openapi, app)

  app.use(notFoundHandler())
  app.use(errorHandler(logger))

  app.listen(config.api.port, () => {
    logger.info('Started', { port: config.api.port })
  })
}

function getApiDescription() {
  return [
    'Open to everyone, no API key needed. A key sent by an older integration is ignored.',
    '',
    'Requests are rate limited. Over the limit, the answer is HTTP 429. The `/v1/crops` endpoints are the exception: they are static files, described below.',
    '',
    '# CROPS',
    '',
    describeCropsApi(),
  ].join('\n')
}

main()
