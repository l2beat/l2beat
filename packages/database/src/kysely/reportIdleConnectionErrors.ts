import type { Logger } from '@l2beat/backend-tools'
import type { Pool } from 'pg'

/**
 * A pooled connection failed while nothing was using it, e.g. the server
 * closed it. The pool has already dropped it. The ages tell a server-side
 * idle timeout (`idleMs` near the limit) from a lifetime cap (`ageMs` near
 * it). They are undefined only for a connection made before the listener.
 */
export interface IdleConnectionError {
  error: Error
  ageMs: number | undefined
  idleMs: number | undefined
  poolTotalCount: number
  poolIdleCount: number
}

/**
 * pg-pool emits 'error' on the pool when an idle connection fails. With no
 * listener, Node throws it as an uncaught exception and the process exits.
 */
export function reportIdleConnectionErrors(
  pool: Pool,
  report: (event: IdleConnectionError) => void,
) {
  const connectedAtMs = new WeakMap<object, number>()
  const releasedAtMs = new WeakMap<object, number>()

  pool.on('connect', (client) => {
    connectedAtMs.set(client, Date.now())
  })
  pool.on('release', (_error, client) => {
    releasedAtMs.set(client, Date.now())
  })
  pool.on('error', (error, client) => {
    const nowMs = Date.now()
    const connectedAt = connectedAtMs.get(client)
    const releasedAt = releasedAtMs.get(client)
    // A throw from a listener is an uncaught exception, the crash this
    // listener is here to prevent
    try {
      report({
        error,
        ageMs: connectedAt === undefined ? undefined : nowMs - connectedAt,
        idleMs: releasedAt === undefined ? undefined : nowMs - releasedAt,
        poolTotalCount: pool.totalCount,
        poolIdleCount: pool.idleCount,
      })
    } catch (reportError) {
      console.error('Reporting an idle connection error failed', reportError)
    }
  })
}

export function createIdleConnectionErrorLogger(logger: Logger) {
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

export function printIdleConnectionError(event: IdleConnectionError) {
  // Only the stack: pg attaches the whole client to the error
  console.error('Idle database connection closed', {
    ...event,
    error: event.error.stack,
  })
}

// Postgres SQLSTATE, e.g. 57P05 for idle_session_timeout. Absent when the
// socket closed without a Postgres error.
function readErrorCode(error: Error): string | undefined {
  const code = (error as { code?: unknown }).code
  return typeof code === 'string' ? code : undefined
}
