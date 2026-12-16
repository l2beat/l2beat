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
