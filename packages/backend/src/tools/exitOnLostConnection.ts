import type { Logger } from '@l2beat/backend-tools'
import {
  createIdleConnectionErrorLogger,
  type IdleConnectionError,
} from '@l2beat/database'

// Logs reach Elastic Search over the network
export const LOG_FLUSH_MS = 2_000

/**
 * Root indexers stop for good when the database is away for longer than their
 * retries last. Only a restart resumes them, so a lost connection ends the
 * process instead of leaving it up with some of its jobs dead.
 */
export function exitOnLostConnection(
  logger: Logger,
  exit: (code: number) => void = process.exit,
) {
  const logConnection = createIdleConnectionErrorLogger(logger)
  let exiting = false

  return (event: IdleConnectionError) => {
    logConnection(event)
    if (exiting) {
      return
    }
    exiting = true
    logger.warn('Exiting, so that a restart resumes all jobs')
    logger.flush()
    setTimeout(() => exit(1), LOG_FLUSH_MS)
  }
}
