import { flushLogs, type Logger, readMemoryMb } from '@l2beat/backend-tools'
import { getLogger } from './utils/logger'

const FLUSH_BEFORE_EXIT_TIMEOUT_MS = 3_000
const MEMORY_LOG_INTERVAL_MS = 60_000

/**
 * An OOM kill is a SIGKILL that no handler sees, so the only trace it leaves
 * is memory climbing in the minutes before a restart.
 */
export function logMemoryPeriodically(logger: Logger) {
  const interval = setInterval(() => {
    logger.info('Process memory', {
      uptimeSeconds: Math.round(process.uptime()),
      ...readMemoryMb(),
    })
  }, MEMORY_LOG_INTERVAL_MS)
  interval.unref()
}

export async function flushLogsBeforeExit() {
  await flushLogs(getLogger(), FLUSH_BEFORE_EXIT_TIMEOUT_MS)
}
