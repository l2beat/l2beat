import { AsyncLocalStorage } from 'node:async_hooks'
import type { Logger } from '@l2beat/backend-tools'
import type { KyselyLogEvent } from './kysely'
import { compiledToSqlQuery } from './utils/compiledToSqlQuery'

export interface RequestContext {
  /** False for work no user waits on: polling, cache refreshes, health checks. */
  userWaiting: boolean
  requestId?: string
  requestPath?: string
  trpcPath?: string
}

interface Storages {
  request: AsyncLocalStorage<RequestContext>
  queryName: AsyncLocalStorage<string>
}

// On globalThis because in dev this module is loaded twice, by Node and by
// Vite's SSR runner, and both copies must share one context.
const STORAGES_KEY = Symbol.for('@l2beat/database/requestContext')
const globalState = globalThis as typeof globalThis & {
  [STORAGES_KEY]?: Storages
}
const storages = (globalState[STORAGES_KEY] ??= {
  request: new AsyncLocalStorage<RequestContext>(),
  queryName: new AsyncLocalStorage<string>(),
})

export function getRequestContext(): RequestContext | undefined {
  return storages.request.getStore()
}

export function runWithRequestContext<T>(
  context: RequestContext,
  fn: () => T,
): T {
  return storages.request.run(context, fn)
}

export function runInBackground<T>(fn: () => T): T {
  return storages.request.run({ userWaiting: false }, fn)
}

function getQueryName(): string | undefined {
  return storages.queryName.getStore()
}

/** Names every query after the repository method that issued it. */
export function wrapDatabaseWithQueryNames<T extends object>(database: T): T {
  const wrappedRepositories = new Map<string, object>()

  return new Proxy(database, {
    get(target, property) {
      const value: unknown = Reflect.get(target, property, target)
      if (typeof property !== 'string') {
        return value
      }
      if (typeof value === 'function') {
        return value.bind(target)
      }
      if (typeof value !== 'object' || value === null) {
        return value
      }
      let wrapped = wrappedRepositories.get(property)
      if (wrapped === undefined) {
        wrapped = wrapRepository(property, value)
        wrappedRepositories.set(property, wrapped)
      }
      return wrapped
    },
  })
}

function wrapRepository<T extends object>(
  repositoryName: string,
  repository: T,
) {
  return new Proxy(repository, {
    get(target, property) {
      const value: unknown = Reflect.get(target, property, target)
      if (typeof property !== 'string' || typeof value !== 'function') {
        return value
      }
      return (...args: unknown[]) =>
        storages.queryName.run(`${repositoryName}.${property}`, () =>
          value.apply(target, args),
        )
    },
  })
}

export function createQueryLogger(
  logger: Logger,
  includeTemplateAndParameters: boolean,
) {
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
      ...formatQuery(event.query, includeTemplateAndParameters),
    }
    if (failed) {
      logger.error('Query failed', { ...fields, error: event.error })
    } else {
      logger.info('Query executed', fields)
    }
  }
}

function formatQuery(
  query: KyselyLogEvent['query'],
  includeTemplateAndParameters: boolean,
) {
  try {
    const sql = compiledToSqlQuery(query)
    return includeTemplateAndParameters
      ? {
          sql,
          sqlTemplate: query.sql,
          queryParameters: JSON.stringify(query.parameters),
        }
      : { sql }
  } catch {
    // pg accepts values such as bigint that the debug formatter can't render.
    // A logging failure must never replace a query result or its original error.
    return { sql: query.sql, sqlTemplate: query.sql }
  }
}
