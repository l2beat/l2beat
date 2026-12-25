import type { Pool } from 'pg'

/**
 * Closes a connection that comes back to the pool inside a transaction, which
 * happens when its ROLLBACK fails. The next queries would run inside that
 * transaction and never be saved.
 */
export function dropOpenTransactions(pool: Pool) {
  pool.on('release', (_error, client) => {
    // Optional so that a pg without it only loses this check
    const status = client.getTransactionStatus?.()
    if (status === 'T' || status === 'E') {
      void client.end()
    }
  })
}
