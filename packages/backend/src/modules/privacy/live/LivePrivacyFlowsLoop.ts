import type { Logger } from '@l2beat/backend-tools'
import {
  type Database,
  LIVE_PRIVACY_FLOWS_KEYS,
  type LivePrivacyFlows,
  type LivePrivacyFlowsChain,
} from '@l2beat/database'
import type { BlockProvider, IRpcClient, LogsProvider } from '@l2beat/shared'
import { assert, UnixTime, unique } from '@l2beat/shared-pure'
import { TimeLoop } from '../../../tools/TimeLoop'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { PrivacyFlowIndexerConfig } from '../types'
import {
  type ExtractedPrivacyFlow,
  extractPrivacyFlows,
  getPrivacyFlowValueUsd,
} from '../utils/extractPrivacyFlows'
import {
  fetchPrivacyLogMatchesInBlocks,
  type PrivacyLogMatch,
} from '../utils/privacyLogIndexerUtils'

/**
 * The hourly data is usually one to two hours behind. The rest is room for it
 * to lag, as the page shows nothing live when the two do not meet.
 */
const HOURS_READ = 12

/**
 * Keeps the deposits and withdrawals of a chain's newest blocks in one app state
 * row, for the BN254 flows page. Short-lived: delete it with the page, or once
 * live data has a home in the backend.
 *
 * Each run reads the logs of all the hours again and replaces the row. So there
 * is no progress to keep, and a reorg is gone with the next run.
 *
 * Flows split exactly where the hourly ones end. Value can be off until its next
 * hour on Base: the value of an hour already has the blocks on the full hour,
 * and so do the sums from that hour on. Ethereum has no blocks on a full hour.
 */
export class LivePrivacyFlowsLoop extends TimeLoop {
  /**
   * What each log turned out to be, as some take several requests to tell. The
   * key has the block's hash, so a log of a replaced block is never used.
   */
  private extracted = new Map<string, ExtractedPrivacyFlow | undefined>()

  constructor(
    private readonly $: {
      chain: LivePrivacyFlowsChain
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
    this.logger = logger.for(this).tag({ tag: $.chain, chain: $.chain })
  }

  async run(): Promise<void> {
    const head = await this.$.blockProvider.getLatestBlockNumber()

    const from =
      UnixTime.toStartOf(UnixTime.now(), 'hour') - HOURS_READ * UnixTime.HOUR
    const [blockFrom, { timestamp }] = await Promise.all([
      this.$.db.privacyBlockTimestamp.findBlockNumberByChainAndTimestamp(
        this.$.chain,
        from,
      ),
      this.$.blockProvider.getBlockHeader(head),
    ])
    assert(blockFrom !== undefined, `Missing block number at ${from}`)

    const matches = await fetchPrivacyLogMatchesInBlocks(
      this.$.configurations,
      { ...this.$, blockFrom, blockTo: head, logger: this.logger },
    )
    const flows = await this.extract(matches)
    const snapshot: LivePrivacyFlows = {
      from,
      head: { number: head, timestamp },
      projectIds: unique(
        this.$.configurations.map((c) => c.properties.projectId),
      ),
      // The first block read is the last one before the first hour.
      hours: await this.sumPerHour(flows.filter((f) => f.timestamp >= from)),
    }
    await this.$.db.appState.insert({
      key: LIVE_PRIVACY_FLOWS_KEYS[this.$.chain],
      value: JSON.stringify(snapshot),
      updatedBy: LivePrivacyFlowsLoop.name,
    })
    // Kibana rules watch for these to stop or fall behind, per service name.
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

  private async sumPerHour(
    flows: ExtractedPrivacyFlow[],
  ): Promise<LivePrivacyFlows['hours']> {
    const getPrice = await this.getPriceLookup(flows)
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

  /**
   * The hourly indexer values a flow at the price of the hour it happened in.
   * The newest hours have no price yet, so they take the last one there is.
   */
  private async getPriceLookup(flows: ExtractedPrivacyFlow[]) {
    const now = UnixTime.now()
    const prices = await this.$.db.privacyPrice.getPricesByPriceIdsInRange(
      unique(flows.map((flow) => flow.configuration.properties.priceId)),
      now - (HOURS_READ + 1) * UnixTime.HOUR,
      now,
    )
    return (priceId: string, hour: UnixTime): number => {
      const price = prices
        .filter((p) => p.priceId === priceId && p.timestamp <= hour)
        .at(-1)
      assert(price, `Missing price for ${priceId} at ${hour}`)
      return price.priceUsd
    }
  }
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
