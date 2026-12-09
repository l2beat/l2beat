import {
  ConsoleTransport,
  Logger,
  type LoggerOptions,
  type LoggerTransport,
} from '@l2beat/backend-tools'
import {
  ElasticSearchTransport,
  type ElasticSearchTransportOptions,
} from '@l2beat/backend-tools/elastic-search'
import { env } from '~/env'

let logger: Logger | undefined
let elasticSearchTransport: ElasticSearchTransport | undefined

/**
 * Gets the singleton Logger instance. Creates a new instance on first call,
 * then returns the cached instance on subsequent calls.
 */
export function getLogger(): Logger {
  if (logger) {
    return logger
  }

  const isLocal = env.NODE_ENV !== 'production'

  const loggerTransports: LoggerTransport[] = [
    isLocal ? ConsoleTransport.PRETTY : ConsoleTransport.JSON,
  ]

  if (env.ES_ENABLED) {
    console.log('Elastic Search logging enabled')

    if (!env.ES_NODE || !env.ES_API_KEY || !env.ES_INDEX_PREFIX) {
      throw new Error('ES_NODE, ES_API_KEY, and ES_INDEX_PREFIX must be set')
    }

    const options: ElasticSearchTransportOptions = {
      node: env.ES_NODE,
      apiKey: env.ES_API_KEY,
      indexPrefix: env.ES_INDEX_PREFIX,
      bufferAlertBytes: env.ES_BUFFER_ALERT_BYTES,
      flushInterval: env.ES_FLUSH_INTERVAL,
    }

    elasticSearchTransport = new ElasticSearchTransport(options)
    loggerTransports.push(elasticSearchTransport)
  }

  const options: Partial<LoggerOptions> = {
    level: env.LOG_LEVEL,
    transports: loggerTransports,
  }

  logger = new Logger(options)
  return logger
}

/**
 * `Logger.flush()` doesn't wait for Elastic Search, so a process that exits
 * right after it loses its last lines. Waits at most `timeoutMs`, so a slow
 * or unreachable Elastic Search can't hold up the exit.
 */
export async function flushLogs(timeoutMs: number): Promise<void> {
  if (!elasticSearchTransport) {
    return
  }
  let timer: NodeJS.Timeout | undefined
  const timeout = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, timeoutMs)
  })
  try {
    await Promise.race([elasticSearchTransport.flush(), timeout])
  } finally {
    clearTimeout(timer)
  }
}
