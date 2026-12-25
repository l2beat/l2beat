import type { Logger } from '@l2beat/backend-tools'
import type { Pool } from 'pg'

/**
 * The ages tell a server-side idle timeout (`idleMs` near the limit) from a
 * lifetime cap (`ageMs` near it). They are undefined for a connection made
 * before the listener, and `idleMs` also for one in use.
 */
export interface ConnectionError {
  error: Error
  /** Something was using the connection, so its query fails too. */
  inUse: boolean
  ageMs: number | undefined
  idleMs: number | undefined
  poolTotalCount: number
  poolIdleCount: number
}

/**
 * Reports each lost connection once. pg emits 'error' on the pool for an idle
 * connection, but only on the client for one in use. Without
 * `surviveConnectionLoss` nobody listens to the client, so Node throws the
 * error as an uncaught exception and the process exits.
 */
export function reportConnectionErrors(
  pool: Pool,
  report: (event: ConnectionError) => void,
  surviveConnectionLoss: boolean,
) {
  const connectedAtMs = new WeakMap<object, number>()
  const releasedAtMs = new WeakMap<object, number>()
  const inUse = new WeakSet<object>()
  const reported = new WeakSet<object>()

  pool.on('connect', (client) => {
    connectedAtMs.set(client, Date.now())
    if (surviveConnectionLoss) {
      client.on('error', (error) => {
        if (inUse.has(client)) {
          reportOnce(error, client)
        }
      })
    }
  })
  pool.on('acquire', (client) => {
    inUse.add(client)
    releasedAtMs.delete(client)
  })
  pool.on('release', (_error, client) => {
    inUse.delete(client)
    releasedAtMs.set(client, Date.now())
  })
  pool.on('error', reportOnce)

  // A reset socket emits a second error when it closes, by then maybe released
  function reportOnce(error: Error, client: object) {
    if (reported.has(client)) {
      return
    }
    reported.add(client)
    // A throw from a listener is an uncaught exception, the crash this
    // listener is here to prevent
    try {
      report({
        error,
        inUse: inUse.has(client),
        ageMs: msSince(connectedAtMs.get(client)),
        idleMs: msSince(releasedAtMs.get(client)),
        poolTotalCount: pool.totalCount,
        poolIdleCount: pool.idleCount,
      })
    } catch (reportError) {
      console.error('Reporting a connection error failed', reportError)
    }
  }
}

function msSince(timestampMs: number | undefined) {
  return timestampMs === undefined ? undefined : Date.now() - timestampMs
}

export function createConnectionErrorLogger(logger: Logger) {
  return (event: ConnectionError) => {
    logger.warn(getMessage(event), {
      error: event.error,
      code: readErrorCode(event.error),
      ageMs: event.ageMs,
      idleMs: event.idleMs,
      poolTotalCount: event.poolTotalCount,
      poolIdleCount: event.poolIdleCount,
    })
  }
}

export function printConnectionError(event: ConnectionError) {
  // Only the stack: pg attaches the whole client to the error
  console.error(getMessage(event), {
    ...event,
    error: event.error.stack,
  })
}

function getMessage(event: ConnectionError) {
  return event.inUse
    ? 'Database connection lost while in use'
    : 'Idle database connection closed'
}

// Postgres SQLSTATE, e.g. 57P05 for idle_session_timeout. Absent when the
// socket closed without a Postgres error.
function readErrorCode(error: Error): string | undefined {
  const code = (error as { code?: unknown }).code
  return typeof code === 'string' ? code : undefined
}
