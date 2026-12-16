import { DuneQueryService } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { Clock } from '../../tools/Clock'
import { DailyIndexer } from '../../tools/DailyIndexer'
import { IndexerService } from '../../tools/uif/IndexerService'
import type { ApplicationModule, ModuleDependencies } from '../types'
import { CurveVerifyingTxsIndexer } from './CurveVerifyingTxsIndexer'
import { readCurveVerifyingDay } from './readCurveVerifyingDay'

/** Ethereum's raw tables trail the chain by minutes, about 3 at most when measured */
const CURVE_VERIFYING_DELAY_SECONDS = 3 * UnixTime.HOUR
/**
 * The service gives up after 2 minutes by default, queueing included, without stopping the run on Dune:
 * a query slower than that would be billed and thrown away on every retry
 */
const DUNE_TIMEOUT_MS = 15 * 60_000

export function createPostQuantumModule({
  config,
  logger,
  db,
  providers,
}: ModuleDependencies): ApplicationModule | undefined {
  if (!config.postQuantum) {
    logger.info('PostQuantumModule disabled')
    return
  }

  logger = logger.tag({ feature: 'post-quantum', module: 'post-quantum' })
  const duneClient = providers.clients.dune
  if (!duneClient) {
    throw new Error('post-quantum needs DUNE_API_KEY')
  }

  const { firstDay, nodeChecks } = config.postQuantum
  const dune = new DuneQueryService({
    logger,
    duneClient,
    timeoutMs: DUNE_TIMEOUT_MS,
  })
  const node = nodeChecks
    ? providers.clients.getRpcClient('ethereum')
    : undefined
  const days = new DailyIndexer(
    logger,
    new Clock(config.clock.minBlockTimestamp, CURVE_VERIFYING_DELAY_SECONDS),
  )
  const curveVerifyingTxsIndexer = new CurveVerifyingTxsIndexer(
    {
      parents: [days],
      indexerService: new IndexerService(db),
      firstDay,
      db,
      blockFinder: providers.block.getBlockProvider('ethereum'),
      readCurveVerifyingDay: (input) =>
        readCurveVerifyingDay(dune, node, logger, input),
    },
    logger,
  )

  logger.info('Post-quantum config loaded', { firstDay, nodeChecks })

  return {
    start: async () => {
      await days.start()
      await curveVerifyingTxsIndexer.start()
    },
  }
}
