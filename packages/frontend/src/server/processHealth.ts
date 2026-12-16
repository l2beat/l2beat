import { inspect } from 'node:util'
import type { Logger } from '@l2beat/backend-tools'
import { flushLogs } from './utils/logger'

const FLUSH_BEFORE_EXIT_TIMEOUT_MS = 3_000
const MEMORY_LOG_INTERVAL_MS = 60_000

/**
 * Node's default for an uncaught exception or rejection prints the error to
 * stderr and exits, so it never reaches Elastic Search. Prints it the same
 * way, logs it and waits for the log to be sent; the process still exits
 * with code 1.
 */
export function logCrashesBeforeExit(logger: Logger) {
  let exiting = false
  const crash = (thrown: unknown, origin: string) => {
    if (exiting) {
      return
    }
    exiting = true
    // A throw anywhere here would come back as an uncaught exception that
    // `exiting` ignores, leaving a crashed process running
    try {
      const error = toError(thrown)
      printToStderr(error, origin)
      logger.critical('Process crashed', {
        error,
        origin,
        uptimeSeconds: Math.round(process.uptime()),
        ...readMemoryMb(),
      })
    } catch {
      process.stderr.write(`Process crashed (${origin}); logging it failed\n`)
    } finally {
      void flushLogs(FLUSH_BEFORE_EXIT_TIMEOUT_MS).finally(() =>
        process.exit(1),
      )
    }
  }

  process.on('uncaughtException', (error, origin) => crash(error, origin))
  process.on('unhandledRejection', (reason) =>
    crash(reason, 'unhandledRejection'),
  )
}

// The logger keeps only an Error's name, message and stack, so a rejection
// with a plain object or no reason would be logged with no cause at all
function toError(thrown: unknown): Error {
  if (thrown instanceof Error) {
    return thrown
  }
  return new Error(`Non-Error thrown: ${inspectOrDescribeFailure(thrown)}`)
}

// The logger drops `cause` chains and fields such as pg's `code` and
// `detail`, which Node's own stderr dump had
function printToStderr(error: Error, origin: string) {
  process.stderr.write(
    `Process crashed (${origin}): ${inspectOrDescribeFailure(error)}\n`,
  )
}

function inspectOrDescribeFailure(value: unknown): string {
  try {
    return inspect(value, { depth: 6 })
  } catch {
    return '<inspecting it threw>'
  }
}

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
  await flushLogs(FLUSH_BEFORE_EXIT_TIMEOUT_MS)
}

function readMemoryMb() {
  const usage = process.memoryUsage()
  const toMb = (bytes: number) => Math.round(bytes / 1024 / 1024)
  return {
    rssMb: toMb(usage.rss),
    heapUsedMb: toMb(usage.heapUsed),
    heapTotalMb: toMb(usage.heapTotal),
    externalMb: toMb(usage.external),
    arrayBuffersMb: toMb(usage.arrayBuffers),
  }
}
