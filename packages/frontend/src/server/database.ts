import type {
  Database,
  IdleConnectionError,
  KyselyLogEvent,
} from '@l2beat/database'
import { compiledToSqlQuery, createDatabase } from '@l2beat/database'
import { env } from '~/env'
import { getLogger } from './utils/logger'
import {
  getQueryName,
  getRequestContext,
  wrapDatabaseWithQueryNames,
} from './utils/requestContext'

let db: Database | undefined
let liveBlobsDb: Database | undefined

export function getDb() {
  db ??= connect(createConnectionTag(), pool(), 'Database')
  return db
}

/**
 * Only for the live blobs feed: a burst of page renders can queue hundreds of
 * queries on the shared pool, and the feed's reads would wait behind them.
 * Its connections never close when idle: the polling reuses only one, and the
 * others would close between blocks, 12 s apart, to be opened again for each.
 */
export function getLiveBlobsDb() {
  liveBlobsDb ??= connect(
    `${createConnectionTag()}-live-blobs`,
    { max: 3, idleTimeoutMillis: 0 },
    'LiveBlobsDatabase',
  )
  return liveBlobsDb
}

function connect(
  applicationName: string,
  poolConfig: { min?: number; max?: number; idleTimeoutMillis?: number },
  logTag: string,
) {
  return !env.MOCK
    ? wrapDatabaseWithQueryNames(
        createDatabase({
          application_name: applicationName,
          connectionString: env.DATABASE_URL,
          ssl: ssl(),
          ...poolConfig,
          ...statementTimeout(),
          log: env.DATABASE_LOG_ENABLED ? makeDbLogger(logTag) : undefined,
          onIdleConnectionError: makeIdleConnectionErrorLogger(logTag),
        }),
      )
    : createThrowingProxy()
}

function createThrowingProxy() {
  return new Proxy({} as Database, {
    get: () => {
      throw new Error(
        'DB has been called on mock! Report it to engineering team :)',
      )
    },
  })
}

// Tag is limited to 63 characters, so it will cut off the excess
export function createConnectionTag() {
  const suffix =
    env.DEPLOYMENT_ENV === 'production'
      ? 'prod'
      : env.DEPLOYMENT_ENV === 'staging'
        ? 'staging'
        : env.DEPLOYMENT_ENV === 'preview'
          ? 'preview'
          : 'dev'
  const base = `FE-${suffix}`

  if (env.COOLIFY_RESOURCE_UUID) {
    return `${base}-${env.COOLIFY_RESOURCE_UUID}`
  }

  return base
}

function ssl() {
  return env.NODE_ENV === 'production' ||
    env.DATABASE_URL.includes('amazonaws.com')
    ? { rejectUnauthorized: false }
    : undefined
}

/**
 * `min` keeps that many idle connections open past `idleTimeoutMillis`
 * (default 10 s), so a burst of renders doesn't have to open them all at
 * once. It doesn't open them up front.
 */
export function pool() {
  switch (env.DEPLOYMENT_ENV) {
    case 'production':
      return {
        min: 50,
        max: 200,
      }
    case 'staging':
    case 'preview':
      return {
        min: 2,
        max: 5,
      }
    default:
      return {
        min: 2,
      }
  }
}

/**
 * Server-side timeout: Postgres cancels the statement itself, so the query
 * stops even when the HTTP request that started it has already timed out or
 * been abandoned. `query_timeout` would only reject the client promise and
 * leave the statement running.
 */
export function statementTimeout() {
  return { statement_timeout: env.DATABASE_STATEMENT_TIMEOUT_MS }
}

/**
 * Without this, pg-pool rethrows the error as uncaught and the process exits.
 * The pool has already dropped the connection and opens a new one on demand.
 */
export function makeIdleConnectionErrorLogger(tag: string) {
  const logger = getLogger().for(tag)

  return (event: IdleConnectionError) => {
    logger.warn('Idle database connection closed', {
      error: event.error,
      code: readErrorCode(event.error),
      ageMs: event.ageMs,
      idleMs: event.idleMs,
      poolTotalCount: event.poolTotalCount,
      poolIdleCount: event.poolIdleCount,
    })
  }
}

// Postgres SQLSTATE, e.g. 57P05 for idle_session_timeout. Absent when the
// socket closed without a Postgres error.
function readErrorCode(error: Error): string | undefined {
  const code = (error as { code?: unknown }).code
  return typeof code === 'string' ? code : undefined
}

export function makeDbLogger(tag: string, baseLogger = getLogger()) {
  const logger = baseLogger.for(tag)

  return (event: KyselyLogEvent) => {
    const requestContext = getRequestContext()
    const userWaiting = requestContext?.userWaiting ?? false
    const failed = event.level === 'error'
    // Polling and cache refreshes would bury the queries users wait on.
    if (!failed && !userWaiting) {
      return
    }

    const fields = {
      queryName: getQueryName(),
      durationMs: event.queryDurationMillis,
      userWaiting,
      requestId: requestContext?.requestId,
      requestPath: requestContext?.requestPath,
      trpcPath: requestContext?.trpcPath,
      sql: compiledToSqlQuery(event.query),
      ...(env.NODE_ENV === 'production'
        ? {
            sqlTemplate: event.query.sql,
            queryParameters: JSON.stringify(event.query.parameters),
          }
        : {}),
    }
    if (failed) {
      logger.error('Query failed', { ...fields, error: event.error })
    } else {
      logger.info('Query executed', fields)
    }
  }
}
