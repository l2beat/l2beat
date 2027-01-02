import type { Logger } from '@l2beat/backend-tools'
import type { Database, LiquidStakingSnapshotRecord } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { withCoreFeatureRpcMetricsContext } from '../../../tools/coreFeatureRpcMetrics'
import { Indexer } from '../../../tools/uif/Indexer'
import { INDEXER_NAMES } from '../../../tools/uif/indexerIdentity'
import { ManagedMultiIndexer } from '../../../tools/uif/multi/ManagedMultiIndexer'
import type {
  Configuration,
  ManagedMultiIndexerOptions,
  TrimRemovalConfiguration,
  WipeRemovalConfiguration,
} from '../../../tools/uif/multi/types'
import type { LiquidStakingProjectConfig, SharedBlockFinder } from '../types'
import { getLiquidStakingReads } from './liquidStakingReads'

/** Hours per update, so a long backfill saves its progress as it goes. */
const MAX_HOURS_PER_UPDATE = 24

// Liquid Collective's TUPProxy allows a zero-sender eth_call while paused.
const CALL_WHEN_PAUSED = '0x2514f7d4' // CallWhenPaused()

interface LiquidStakingIndexerDeps
  extends Omit<ManagedMultiIndexerOptions<LiquidStakingProjectConfig>, 'name'> {
  db: Database
  rpc: Pick<IRpcClient, 'call' | 'multicall'>
  blockFinder: SharedBlockFinder
}

/**
 * Reads a project's token state at the last Ethereum block at or before each
 * full hour, using multicall.
 */
export class LiquidStakingIndexer extends ManagedMultiIndexer<LiquidStakingProjectConfig> {
  constructor(
    private readonly $: LiquidStakingIndexerDeps,
    logger: Logger,
  ) {
    super(
      {
        ...$,
        name: INDEXER_NAMES.LIQUID_STAKING,
        updateRetryStrategy: Indexer.getInfiniteRetryStrategy(),
      },
      logger,
    )
  }

  override async multiUpdate(
    from: number,
    to: number,
    configurations: Configuration<LiquidStakingProjectConfig>[],
  ): Promise<() => Promise<number>> {
    const first = UnixTime.toEndOf(UnixTime(from), 'hour')
    const last = Math.min(
      UnixTime.toStartOf(UnixTime(to), 'hour'),
      first + (MAX_HOURS_PER_UPDATE - 1) * UnixTime.HOUR,
    )

    const records = await withCoreFeatureRpcMetricsContext(
      'liquidStaking.snapshot',
      { chain: 'ethereum' },
      async () => {
        // No project has the newest hour yet, so an hourly run skips the query.
        if (last > first) {
          this.$.blockFinder.reuseStoredBlocks(first, UnixTime(last))
        }
        const records: LiquidStakingSnapshotRecord[] = []
        for (let t = first; t <= last; t += UnixTime.HOUR) {
          for (const configuration of configurations) {
            records.push(await this.readSnapshot(UnixTime(t), configuration))
          }
        }
        return records
      },
    )

    return async () => {
      await this.$.db.liquidStakingSnapshot.upsertMany(records)
      this.logger.info('Saved liquid staking snapshots', {
        from: first,
        to: last,
        records: records.length,
      })
      return last
    }
  }

  private async readSnapshot(
    timestamp: UnixTime,
    configuration: Configuration<LiquidStakingProjectConfig>,
  ): Promise<LiquidStakingSnapshotRecord> {
    const blockNumber =
      await this.$.blockFinder.getBlockNumberAtOrBefore(timestamp)
    const { calls, toState } = getLiquidStakingReads(
      configuration.properties,
      blockNumber,
    )
    const responses = await this.$.rpc.multicall(calls, blockNumber)
    if (configuration.properties.contracts.type === 'rate') {
      // Rate-only protocols put their single protocol read before any quotes.
      const [rateCall] = calls
      const [rateResponse] = responses
      if (
        rateCall &&
        rateResponse?.success === false &&
        rateResponse.data.toString() === CALL_WHEN_PAUSED
      ) {
        responses[0] = {
          success: true,
          data: await this.$.rpc.call(rateCall, blockNumber),
        }
      }
    }
    return {
      configurationId: configuration.id,
      projectId: configuration.properties.projectId,
      timestamp,
      blockNumber,
      ...toState(responses, timestamp),
    }
  }

  override async wipeData(
    configurations: WipeRemovalConfiguration[],
  ): Promise<void> {
    const deletedRecords =
      await this.$.db.liquidStakingSnapshot.deleteByConfigIds(
        configurations.map((configuration) => configuration.id),
      )
    if (deletedRecords > 0) {
      this.logger.info('Wiped liquid staking snapshots', { deletedRecords })
    }
  }

  override async trimData(
    configurations: TrimRemovalConfiguration[],
  ): Promise<void> {
    for (const configuration of configurations) {
      const [from, to] = configuration.range
      const deletedRecords =
        await this.$.db.liquidStakingSnapshot.deleteByConfigInTimeRange(
          configuration.id,
          UnixTime(from),
          UnixTime(to),
        )
      if (deletedRecords > 0) {
        this.logger.info('Trimmed liquid staking snapshots', {
          id: configuration.id,
          from,
          to,
          deletedRecords,
        })
      }
    }
  }
}
