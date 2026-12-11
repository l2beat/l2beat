import type { Database, TokenDatabase } from '@l2beat/database'
import { assertUnreachable } from '@l2beat/shared-pure'
import type { TRPCError } from '@trpc/server'
import * as trpcExpress from '@trpc/server/adapters/express'
import express from 'express'
import type { CoingeckoClient } from '../../chains/clients/coingecko/CoingeckoClient'
import type { Config } from '../../config/Config'
import type { TokenIngestionProcessor } from '../../ingestion/TokenIngestionProcessor'
import { getLogger } from '../../logger'
import { createAppRouter } from '../../trpc/appRouter'
import { createTRPCContext } from '../../trpc/trpc'
import type { TvsCoverageService } from '../../tvsCoverage/TvsCoverageService'

const logger = getLogger().for('TrpcRouter')

export interface CreateTrpcRouterDeps {
  config: Config
  db: Database
  tokenDb: TokenDatabase
  coingeckoClient: CoingeckoClient
  etherscanApiKey: string | undefined
  tokenIngestionProcessor: TokenIngestionProcessor
  tvsCoverageService: TvsCoverageService | undefined
}

export function createTrpcRouter(deps: CreateTrpcRouterDeps): express.Router {
  const {
    config,
    db,
    tokenDb,
    coingeckoClient,
    etherscanApiKey,
    tokenIngestionProcessor,
    tvsCoverageService,
  } = deps

  const router = express.Router()

  router.use(
    '/',
    trpcExpress.createExpressMiddleware({
      router: createAppRouter({
        coingeckoClient,
        etherscanApiKey,
        tvsCoverageService,
      }),
      allowMethodOverride: true, // Allow POST for GET queries due to large payload
      createContext: ({ req }) =>
        createTRPCContext({
          headers: new Headers(req.headers as Record<string, string>),
          config,
          db,
          tokenDb,
          tokenIngestionProcessor,
        }),
      onError: (opts) => {
        const logFn = getLogFn(opts.error)
        logFn(opts.error.message, {
          path: opts.path,
          stack: opts.error.stack,
          code: opts.error.code,
          type: opts.type,
          input: opts.input,
        })
      },
    }),
  )

  return router
}

function getLogFn(error: TRPCError) {
  switch (error.code) {
    case 'UNAUTHORIZED':
    case 'BAD_REQUEST':
    case 'METHOD_NOT_SUPPORTED':
    // tRPC answers NOT_FOUND for a path with no procedure: a client mistake
    // or a scanner guessing names, not a fault in this service.
    case 'NOT_FOUND':
      return logger.warn
    case 'PARSE_ERROR':
    case 'INTERNAL_SERVER_ERROR':
    case 'NOT_IMPLEMENTED':
    case 'BAD_GATEWAY':
    case 'SERVICE_UNAVAILABLE':
    case 'GATEWAY_TIMEOUT':
    case 'PAYMENT_REQUIRED':
    case 'FORBIDDEN':
    case 'TIMEOUT':
    case 'CONFLICT':
    case 'PRECONDITION_FAILED':
    case 'PAYLOAD_TOO_LARGE':
    case 'UNSUPPORTED_MEDIA_TYPE':
    case 'UNPROCESSABLE_CONTENT':
    case 'PRECONDITION_REQUIRED':
    case 'TOO_MANY_REQUESTS':
    case 'CLIENT_CLOSED_REQUEST':
      return logger.error
    default:
      assertUnreachable(error.code)
  }
}
