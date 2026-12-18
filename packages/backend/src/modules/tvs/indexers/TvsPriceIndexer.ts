import type { Logger } from '@l2beat/backend-tools'
import type { CoingeckoCorrection } from '@l2beat/config/build/global/coingeckoCorrections'
import type { TvsPriceRecord } from '@l2beat/database'
import type { PriceProvider } from '@l2beat/shared'
import { CoingeckoId, UnixTime } from '@l2beat/shared-pure'
import { Indexer } from '../../../tools/uif/Indexer'
import { INDEXER_NAMES } from '../../../tools/uif/indexerIdentity'
import { ManagedMultiIndexer } from '../../../tools/uif/multi/ManagedMultiIndexer'
import type {
  Configuration,
  ManagedMultiIndexerOptions,
  TrimRemovalConfiguration,
  WipeRemovalConfiguration,
} from '../../../tools/uif/multi/types'
import { applyCoingeckoCorrections } from '../tools/coingeckoCorrections'
import type { SyncOptimizer } from '../tools/SyncOptimizer'
import type { PriceConfig } from '../types'

export interface TvsPriceIndexerDeps
  extends Omit<ManagedMultiIndexerOptions<PriceConfig>, 'name'> {
  syncOptimizer: SyncOptimizer
  priceProvider: PriceProvider
  coingeckoCorrections: CoingeckoCorrection[]
}

export class TvsPriceIndexer extends ManagedMultiIndexer<PriceConfig> {
  constructor(
    private readonly $: TvsPriceIndexerDeps,
    logger: Logger,
  ) {
    super(
      {
        ...$,
        name: INDEXER_NAMES.TVS_PRICE,
        updateRetryStrategy: Indexer.getInfiniteRetryStrategy(),
      },
      logger,
    )
  }

  override async multiUpdate(
    from: number,
    to: number,
    configurations: Configuration<PriceConfig>[],
  ) {
    const adjustedTo = this.$.priceProvider.getAdjustedTo(from, to)

    if (this.isEmptyRange(from, adjustedTo)) {
      this.logger.info('No timestamps to sync in range', {
        from,
        to,
        adjustedTo,
      })
      return () => Promise.resolve(to)
    }

    this.logger.info('Fetching prices', {
      from,
      to: adjustedTo,
      configurations: configurations.length,
    })

    const records = (
      await Promise.all(
        configurations.map(async (configuration) => {
          try {
            const prices = applyCoingeckoCorrections(
              this.$.coingeckoCorrections,
              'price',
              configuration.properties.priceId,
              await this.$.priceProvider.getUsdPriceHistoryHourly(
                CoingeckoId(configuration.properties.priceId),
                UnixTime(from),
                adjustedTo,
              ),
            )
            const configurationRecords: TvsPriceRecord[] = prices.map((p) => ({
              configurationId: configuration.id,
              timestamp: p.timestamp,
              priceUsd: p.value,
              priceId: configuration.properties.priceId,
            }))

            const optimizedRecords = configurationRecords.filter((p) =>
              this.$.syncOptimizer.shouldTimestampBeSynced(p.timestamp),
            )

            return optimizedRecords
          } catch (error) {
            if (
              error instanceof Error &&
              error.message.startsWith('Insufficient data in response')
            ) {
              this.logger.warn(
                `Failed to fetch prices for ${configuration.properties.priceId}`,
                {
                  priceId: configuration.properties.priceId,
                  error,
                },
              )
              return []
            }

            throw error
          }
        }),
      )
    ).flat()

    this.logger.info('Fetched prices', {
      from,
      to: adjustedTo,
      configurations: configurations.length,
      records: records.length,
    })

    return async () => {
      await this.$.db.tvsPrice.upsertMany(records)

      this.logger.info('Saved prices into DB', {
        from,
        to: adjustedTo,
        records: records.length,
      })

      return adjustedTo
    }
  }

  private isEmptyRange(from: number, adjustedTo: number) {
    return (
      this.$.syncOptimizer.getTimestampsToSync(from, adjustedTo, 1).length === 0
    )
  }

  override async wipeData(configurations: WipeRemovalConfiguration[]) {
    const deletedRecords = await this.$.db.tvsPrice.deleteByConfigIds(
      configurations.map((c) => c.id),
    )
    if (deletedRecords > 0) {
      this.logger.info('Wiped records for configurations', {
        configurations: configurations.length,
        deletedRecords,
      })
    }
  }

  override async trimData(configurations: TrimRemovalConfiguration[]) {
    const configs = configurations.map((c) => ({
      configurationId: c.id,
      fromInclusive: c.range[0],
      toInclusive: c.range[1],
    }))
    const deletedRecords = await this.$.db.tvsPrice.deleteByConfigs(configs)
    if (deletedRecords > 0) {
      this.logger.info('Trimmed records for configurations', {
        configurations: configurations.length,
        deletedRecords,
      })
    }
  }
}
