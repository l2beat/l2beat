import type { Logger } from '@l2beat/backend-tools'
import type { Database, LivePrivacyFlows } from '@l2beat/database'
import type { BlockProvider, IRpcClient, LogsProvider } from '@l2beat/shared'
import { assert, UnixTime, unique } from '@l2beat/shared-pure'
import { TimeLoop } from '../../../tools/TimeLoop'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { PrivacyFlowIndexerConfig } from '../types'
import {
  type ExtractedPrivacyFlow,
  extractPrivacyFlows,
  getPrivacyFlowTokenAmount,
  getPrivacyFlowValueUsd,
} from '../utils/extractPrivacyFlows'
import {
  fetchPrivacyLogMatchesInBlocks,
  type PrivacyLogMatch,
} from '../utils/privacyLogIndexerUtils'

/**
 * Ethereum only. Its blocks never fall on a full hour (their timestamps are 11
 * modulo 12), so a sum per hour splits exactly where the hourly data ends.
 */
export const LIVE_PRIVACY_FLOWS_CHAIN = 'ethereum'

/**
 * The hourly data is usually one to two hours behind. The rest is room for it
 * to lag, as the page shows nothing live when the two do not meet.
 */
const HOURS_READ = 12

/**
 * How many single flows to keep at least of each project and direction. A shared limit
 * would let a rush of withdrawals push out every deposit, or a project the page
 * leaves out push out the ones it shows.
 */
const RECENT_LIMIT = 50

/**
 * Before the current hour, how many hours to keep every flow of. The hourly
 * indexer is usually done with older ones, so a list can go on with its rows.
 */
const RECENT_WHOLE_HOURS = 2

type GetPrice = (priceId: string, hour: UnixTime) => number

/**
 * Keeps the deposits and withdrawals of the newest blocks in one app state row,
 * for the BN254 flows page. Short-lived: delete it with the page, or once
 * live data has a home in the backend.
 *
 * Each run reads the logs of all the hours again and replaces the row. So there
 * is no progress to keep, and a reorg is gone with the next run.
 */
export class LivePrivacyFlowsLoop extends TimeLoop {
  /**
   * What each log turned out to be, as some take several requests to tell. The
   * key has the block's hash, so a log of a replaced block is never used.
   */
  private extracted = new Map<string, ExtractedPrivacyFlow | undefined>()

  constructor(
    private readonly $: {
      db: Database
      blockProvider: BlockProvider
      logsProvider: LogsProvider
      rpcClient: IRpcClient
      /** Of each project all or none: the page takes its flows as complete */
      configurations: Configuration<PrivacyFlowIndexerConfig>[]
      intervalMs: number
    },
    protected logger: Logger,
  ) {
    super({ intervalMs: $.intervalMs })
    this.logger = logger.for(this)
  }

  async run(): Promise<void> {
    const head = await this.$.blockProvider.getLatestBlockNumber()

    const from =
      UnixTime.toStartOf(UnixTime.now(), 'hour') - HOURS_READ * UnixTime.HOUR
    const [blockFrom, { timestamp }] = await Promise.all([
      this.$.db.privacyBlockTimestamp.findBlockNumberByChainAndTimestamp(
        LIVE_PRIVACY_FLOWS_CHAIN,
        from,
      ),
      this.$.blockProvider.getBlockHeader(head),
    ])
    assert(blockFrom !== undefined, `Missing block number at ${from}`)

    const matches = await fetchPrivacyLogMatchesInBlocks(
      this.$.configurations,
      { ...this.$, blockFrom, blockTo: head, logger: this.logger },
    )
    // The first block read is the last one before the first hour.
    const flows = (await this.extract(matches)).filter(
      (flow) => flow.timestamp >= from,
    )
    const getPrice = await this.getPriceLookup(flows)
    const recentFrom =
      UnixTime.toStartOf(UnixTime.now(), 'hour') -
      RECENT_WHOLE_HOURS * UnixTime.HOUR
    const snapshot: LivePrivacyFlows = {
      from,
      head: { number: head, timestamp },
      projectIds: unique(
        this.$.configurations.map((c) => c.properties.projectId),
      ),
      hours: sumPerHour(flows, getPrice),
      recent: getRecent(flows, getPrice, recentFrom),
      recentFrom,
    }
    await this.$.db.appState.insert({
      key: 'livePrivacyFlows',
      value: JSON.stringify(snapshot),
      updatedBy: LivePrivacyFlowsLoop.name,
    })
    // A Kibana rule watches for these to stop or fall behind.
    this.logger.info('Stored live flows', {
      head,
      delaySeconds: UnixTime.now() - timestamp,
    })
  }

  private async extract(
    matches: PrivacyLogMatch<PrivacyFlowIndexerConfig>[],
  ): Promise<ExtractedPrivacyFlow[]> {
    const unseen = matches.filter((match) => !this.extracted.has(getKey(match)))
    const flows = new Map(
      (await extractPrivacyFlows(unseen, this.$.rpcClient)).map((flow) => [
        getKey(flow),
        flow,
      ]),
    )
    this.extracted = new Map(
      matches.map((match) => {
        const key = getKey(match)
        return [key, flows.get(key) ?? this.extracted.get(key)]
      }),
    )
    return [...this.extracted.values()].filter((flow) => flow !== undefined)
  }

  /**
   * The hourly indexer values a flow at the price of the hour it happened in.
   * The newest hours have no price yet, so they take the last one there is.
   */
  private async getPriceLookup(
    flows: ExtractedPrivacyFlow[],
  ): Promise<GetPrice> {
    const now = UnixTime.now()
    const prices = await this.$.db.privacyPrice.getPricesByPriceIdsInRange(
      unique(flows.map((flow) => flow.configuration.properties.priceId)),
      now - (HOURS_READ + 1) * UnixTime.HOUR,
      now,
    )
    return (priceId, hour) => {
      const price = prices
        .filter((p) => p.priceId === priceId && p.timestamp <= hour)
        .at(-1)
      assert(price, `Missing price for ${priceId} at ${hour}`)
      return price.priceUsd
    }
  }
}

function sumPerHour(
  flows: ExtractedPrivacyFlow[],
  getPrice: GetPrice,
): LivePrivacyFlows['hours'] {
  const sums = new Map<string, LivePrivacyFlows['hours'][number]>()
  for (const flow of flows) {
    const { projectId, priceId, direction } = flow.configuration.properties
    const hour = UnixTime.toStartOf(flow.timestamp, 'hour')
    const key = `${projectId}:${priceId}:${hour}`
    const sum = sums.get(key) ?? {
      projectId,
      priceId,
      hour,
      depositsUsd: 0,
      depositsCount: 0,
      withdrawalsUsd: 0,
      withdrawalsCount: 0,
    }
    const valueUsd = getPrivacyFlowValueUsd(flow, getPrice(priceId, hour))
    if (direction === 'deposit') {
      sum.depositsUsd += valueUsd
      sum.depositsCount += flow.count
    } else {
      sum.withdrawalsUsd += valueUsd
      sum.withdrawalsCount += flow.count
    }
    sums.set(key, sum)
  }
  return [...sums.values()]
}

function getRecent(
  flows: ExtractedPrivacyFlow[],
  getPrice: GetPrice,
  /** Keeps every flow from here on */
  wholeFrom: UnixTime,
): LivePrivacyFlows['recent'] {
  const kept = new Map<string, number>()
  return [...flows]
    .sort(
      (a, b) =>
        b.log.blockNumber - a.log.blockNumber ||
        b.log.logIndex - a.log.logIndex,
    )
    .filter((flow) => {
      const { projectId, direction } = flow.configuration.properties
      const key = `${projectId}:${direction}`
      const count = (kept.get(key) ?? 0) + 1
      kept.set(key, count)
      return count <= RECENT_LIMIT || flow.timestamp >= wholeFrom
    })
    .map((flow) => {
      const { projectId, bucketId, direction, priceId } =
        flow.configuration.properties
      const hour = UnixTime.toStartOf(flow.timestamp, 'hour')
      return {
        projectId,
        bucketId,
        direction,
        timestamp: flow.timestamp,
        txHash: flow.log.transactionHash,
        logIndex: flow.log.logIndex,
        amount: getPrivacyFlowTokenAmount(flow),
        valueUsd: getPrivacyFlowValueUsd(flow, getPrice(priceId, hour)),
      }
    })
}

function getKey({
  configuration,
  log,
}: Pick<
  PrivacyLogMatch<PrivacyFlowIndexerConfig>,
  'configuration' | 'log'
>): string {
  return [
    configuration.id,
    log.blockHash,
    log.transactionHash,
    log.logIndex,
  ].join(':')
}
