import {
  ConsoleTransport,
  type Env,
  flushLogs,
  getEnv,
  Logger,
  type LoggerOptions,
  type LoggerTransport,
  logCrashesBeforeExit,
  MetricsAggregator,
} from '@l2beat/backend-tools'
import {
  ElasticSearchTransport,
  type ElasticSearchTransportOptions,
} from '@l2beat/backend-tools/elastic-search'
import { RpcMetricsAggregator, withRpcMetricsContext } from '@l2beat/shared'
import { Application } from './Application'
import { getConfig } from './config'
import { Indexer } from './tools/uif/Indexer'

main().catch(() => {
  process.exit(1)
})

async function main() {
  const env = getEnv()

  const logger = createLogger(env)
  logCrashesBeforeExit(logger)

  try {
    await withRpcMetricsContext({ coreFeature: 'uncategorized' }, async () => {
      const config = await getConfig()
      const app = new Application(config, logger)
      await app.start()
    })
  } catch (e) {
    logger.critical('Failed to start the application', e)

    // the process exits right after, and an unsent line would be lost
    await flushLogs(logger, 3_000)

    throw e
  }
}

function createLogger(env: Env): Logger {
  const isLocal = env.optionalString('DEPLOYMENT_ENV') === undefined

  const loggerTransports: LoggerTransport[] = [
    isLocal ? ConsoleTransport.PRETTY : ConsoleTransport.JSON,
  ]

  // Elastic Search logging
  const esEnabled = env.optionalBoolean('ES_ENABLED') ?? false

  if (esEnabled) {
    console.log('Elastic Search logging enabled')
    const options: ElasticSearchTransportOptions = {
      node: env.string('ES_NODE'),
      apiKey: env.string('ES_API_KEY'),
      indexPrefix: env.string('ES_INDEX_PREFIX'),
      bufferAlertBytes: env.optionalInteger('ES_BUFFER_ALERT_BYTES'),
      flushInterval: env.optionalInteger('ES_FLUSH_INTERVAL'),
    }

    loggerTransports.push(new ElasticSearchTransport(options))
  }

  const options: Partial<LoggerOptions> = {
    level: env.string('LOG_LEVEL', 'INFO') as LoggerOptions['level'],
    transports: loggerTransports,
  }

  const metricsEnabled = env.boolean('CLIENT_METRICS_ENABLED', esEnabled)
  MetricsAggregator.setMetricsEnabled(metricsEnabled)
  RpcMetricsAggregator.setMetricsEnabled(metricsEnabled)
  Indexer.setMetricsEnabled(metricsEnabled)

  return new Logger(options)
}
