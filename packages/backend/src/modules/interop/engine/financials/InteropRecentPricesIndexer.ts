import type { Logger } from '@l2beat/backend-tools'
import type { Database, InteropRecentPricesRecord } from '@l2beat/database'
import type { PriceProvider } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { INDEXER_NAMES } from '../../../../tools/uif/indexerIdentity'
import {
  ManagedChildIndexer,
  type ManagedChildIndexerOptions,
} from '../../../../tools/uif/ManagedChildIndexer'

export interface Dependencies extends Omit<ManagedChildIndexerOptions, 'name'> {
  db: Database
  priceProvider: PriceProvider
}

export class InteropRecentPricesIndexer extends ManagedChildIndexer {
  constructor(
    private readonly $: Dependencies,
    logger: Logger,
  ) {
    super({ ...$, name: INDEXER_NAMES.INTEROP_RECENT_PRICES }, logger)
  }

  override async update(from: number, to: number): Promise<number> {
    const fullHourInRange = this.findFullHourInRange(from, to)

    if (fullHourInRange === undefined) {
      this.logger.debug('Update skipped, no full hour in range', {
        from,
        to,
      })
      return to
    }

    const coingeckoIds = await this.$.priceProvider.getAllCoingeckoIds()
    this.logger.debug('Fetched coingecko ids', { ids: coingeckoIds.length })

    const marketData = await this.$.priceProvider.getLatestMarketData(
      coingeckoIds.filter((c) => c.length <= 64), // there are random tokens with long names
    )
    this.logger.debug('Fetched prices', { prices: marketData.size })

    const records: InteropRecentPricesRecord[] = []
    for (const [coingeckoId, { price, circulating }] of marketData.entries()) {
      records.push({
        coingeckoId,
        priceUsd: price,
        // CoinGecko reports 0 when it does not know the circulating supply.
        circulatingSupply: circulating > 0 ? circulating : undefined,
        timestamp: fullHourInRange,
      })
    }

    await this.$.db.interopRecentPrices.insertMany(records)
    this.logger.info('Saved prices into DB', {
      target: fullHourInRange,
      records: records.length,
    })

    return to
  }

  findFullHourInRange(from: number, to: number) {
    const target = UnixTime.toStartOf(to, 'hour')

    if (target < from) {
      return undefined
    }

    return target
  }

  override invalidate(targetHeight: number): Promise<number> {
    return Promise.resolve(targetHeight) // this indexer does not invalidate
  }
}
