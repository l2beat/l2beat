import type { Logger } from '@l2beat/backend-tools'
import type { Database, LivePrivacyFlows } from '@l2beat/database'
import type { BlockProvider } from '@l2beat/shared'
import { assert, UnixTime, unique } from '@l2beat/shared-pure'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { ChainHead, Header, HeadReader } from '../../chain-head/ChainHead'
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
import { ReceiptLogCache } from '../utils/ReceiptLogCache'
import { checkHourlyFlows } from './checkHourlyFlows'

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

/** At least three minutes of Ethereum blocks, the page's freshness window. */
const REMEMBERED_HEIGHTS = 16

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

/** Publish the same bounded snapshot on a cold start, after a fork and
 * while following new blocks. Only the last successful publication can
 * advance the cursor. Keep the logger name used by the live flows alert. */
export class LivePrivacyFlowsLoop implements HeadReader {
  readonly feature = 'privacy.liveFlows'
  readonly transactions = false
  private previous:
    | {
        from: UnixTime
        tip: Header
        hashes: Map<number, string>
        extracted: Map<string, ExtractedPrivacyFlow | undefined>
      }
    | undefined

  constructor(
    private readonly $: {
      db: Database
      blockProvider: BlockProvider
      configurations: Configuration<PrivacyFlowIndexerConfig>[]
    },
    private readonly logger: Logger,
  ) {
    this.logger = logger.for(this)
  }

  async read(head: ChainHead): Promise<void> {
    const { number, timestamp, hash, parentHash } = head.tip
    const hour = UnixTime.toStartOf(UnixTime.now(), 'hour')
    const from = hour - HOURS_READ * UnixTime.HOUR
    const recentFrom = hour - RECENT_WHOLE_HOURS * UnixTime.HOUR
    const previous = this.previous
    if (previous && number < previous.tip.number) {
      // An ancestor means a node is behind. A different hash at a known
      // height means we need to replace the abandoned branch immediately.
      const known = previous.hashes.get(number)
      if (known === hash) return
      // We may have skipped this height or only just started. Confirm the
      // regression before rebuilding. We also recheck its hash before saving.
      if (!known && (await head.rpc.getLatestBlockNumber()) > number) return
    }
    if (previous?.tip.hash === hash && previous.from === from) return

    // Rebuild at every hour boundary to evict old entries and check the
    // overlap with hourly indexing. A reorg also discards the whole window.
    const extend =
      previous &&
      number > previous.tip.number &&
      previous.from === from &&
      (await head.contains(previous.tip))
    const blockFrom = extend
      ? previous.tip.number + 1
      : await this.$.db.privacyBlockTimestamp.findBlockNumberByChainAndTimestamp(
          LIVE_PRIVACY_FLOWS_CHAIN,
          from,
        )
    assert(blockFrom !== undefined, `Missing block number at ${from}`)
    assert(
      blockFrom <= number && timestamp >= from,
      'Privacy head behind live window',
    )

    // Use the head's own RPC for all log groups. Falling through to a
    // lagging provider could turn a range error into an empty success.
    const matches = await fetchPrivacyLogMatchesInBlocks(
      this.$.configurations,
      {
        blockFrom,
        blockTo: number,
        logsProvider: head.rpc,
        blockProvider: this.$.blockProvider,
        logger: this.logger,
      },
    )
    const extracted = await this.extract(head, matches, blockFrom, !!extend)
    const flows = [...extracted.values()].filter(
      (flow): flow is ExtractedPrivacyFlow =>
        flow !== undefined && flow.timestamp >= from,
    )
    const getPrice = await this.getPriceLookup(flows)
    if (!extend) {
      await checkHourlyFlows(
        this.$.db,
        this.$.configurations,
        flows,
        from,
        hour,
      )
    }
    assert(
      (await head.hashAt(number)) === hash,
      'Chain head changed while reading privacy flows',
    )
    const snapshot: LivePrivacyFlows = {
      from,
      head: { number, timestamp },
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
    const hashes = new Map(extend ? previous.hashes : undefined)
    hashes.set(number - 1, parentHash)
    hashes.set(number, hash)
    for (const height of hashes.keys()) {
      if (height <= number - REMEMBERED_HEIGHTS) hashes.delete(height)
    }
    this.previous = {
      from,
      hashes,
      tip: { number, timestamp, hash, parentHash },
      extracted,
    }
    // A Kibana rule watches for these to stop or fall behind.
    this.logger.info('Stored live flows', {
      head: number,
      delaySeconds: UnixTime.now() - timestamp,
    })
  }

  private async extract(
    head: ChainHead,
    matches: PrivacyLogMatch<PrivacyFlowIndexerConfig>[],
    blockFrom: number,
    extend: boolean,
  ) {
    const expected = new Map<string, string>()
    const hashes = new Map<number, string>()
    for (const { log, timestamp } of matches) {
      assert(
        log.blockNumber >= blockFrom &&
          log.blockNumber <= head.tip.number &&
          timestamp <= head.tip.timestamp &&
          log.blockHash,
        'Invalid live log range or hash',
      )
      const tx = log.transactionHash.toLowerCase()
      assert(
        !expected.has(tx) || expected.get(tx) === log.blockHash,
        'Transaction on multiple forks',
      )
      expected.set(tx, log.blockHash)
      const hash = hashes.get(log.blockNumber)
      assert(!hash || hash === log.blockHash, 'Conflicting log block hashes')
      hashes.set(log.blockNumber, log.blockHash)
    }
    // Normal updates cover one or two blocks. Their hashes are already
    // in the tip. On catch-up check intermediate log blocks as well.
    for (const [number, hash] of hashes) {
      if (extend || number >= head.tip.number - 1) {
        assert(
          await head.contains({ number, hash }),
          'Log from a different fork',
        )
      }
    }

    const cached = this.previous?.extracted
    const unseen = matches.filter((match) => !cached?.has(getKey(match)))
    const flows = new Map(
      (
        await extractPrivacyFlows(
          unseen,
          head.rpc,
          new ReceiptLogCache(head.rpc, expected),
        )
      ).map((flow) => [getKey(flow), flow]),
    )
    const current = new Map(extend ? cached : undefined)
    for (const match of matches) {
      const key = getKey(match)
      current.set(key, flows.get(key) ?? cached?.get(key))
    }
    return current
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
