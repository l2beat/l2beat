import type { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  LivePrivacyCheckpointRecord,
  LivePrivacyEventRecord,
} from '@l2beat/database'
import { hashJson } from '@l2beat/shared'
import { assert, UnixTime } from '@l2beat/shared-pure'
import { INDEXER_NAMES } from '../../../tools/uif/indexerIdentity'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { ChainHead } from '../../chain-head/ChainHead'
import type { ChainTargetIndexer } from '../../chain-head/ChainTargetIndexer'
import { LiveIndexer } from '../../chain-head/LiveIndexer'
import type { PrivacyFlowIndexerConfig } from '../types'
import { extractPrivacyFlows } from '../utils/extractPrivacyFlows'
import { fetchPrivacyLogMatchesInBlocks } from '../utils/privacyLogIndexerUtils'
import { ReceiptLogCache } from '../utils/ReceiptLogCache'

export const LIVE_PRIVACY_FLOWS_CHAIN = 'ethereum'
export const HOURS_READ = 12

export class PrivacyCheckpointChanged extends Error {}

// A node can answer eth_getLogs before all of a numbered block's logs are
// indexed. Revisit at least three minutes of Ethereum blocks on each advance.
const REPLAY_BLOCKS = 16

export class LivePrivacyIndexer extends LiveIndexer {
  private readonly configHash: string
  private prepared = false
  constructor(
    target: ChainTargetIndexer,
    readonly db: Database,
    readonly configurations: Configuration<PrivacyFlowIndexerConfig>[],
    logger: Logger,
  ) {
    super(target, 'privacy.liveFlows', logger)
    assert(target.rpc.chain === LIVE_PRIVACY_FLOWS_CHAIN, 'Expected Ethereum')
    this.configHash = hashJson(JSON.stringify(configurations))
  }

  override get name() {
    return INDEXER_NAMES.LIVE_PRIVACY
  }

  private async prepare() {
    const indexerId = INDEXER_NAMES.LIVE_PRIVACY
    await this.db.transaction(async () => {
      const state = await this.db.indexerState.findByIndexerId(indexerId, {
        forUpdate: true,
      })
      if (state?.configHash === this.configHash) return
      await this.db.indexerState.upsert({
        indexerId,
        configHash: this.configHash,
        safeHeight: 0,
      })
      await this.rewind(0)
    })
    this.prepared = true
  }

  override retainedFrom() {
    return (
      UnixTime.toStartOf(UnixTime.now(), 'hour') - HOURS_READ * UnixTime.HOUR
    )
  }

  override checkpoint() {
    return this.db.livePrivacy.checkpoint()
  }

  checkpointAtOrBefore(height: number) {
    return this.db.livePrivacy.checkpoint(height)
  }

  override async rewind(height: number) {
    await this.db.livePrivacy.rewind(height)
    await this.db.appState.deleteByKey('livePrivacyFlows')
  }

  /** Both publishing a view and extending a range require the same cursor. */
  async commit(
    head: ChainHead,
    expected: LivePrivacyCheckpointRecord | undefined,
    write: () => Promise<void>,
  ) {
    await this.withConfiguration(head, async () => {
      const actual = await this.checkpoint()
      if (
        actual?.hash !== expected?.hash ||
        actual?.number !== expected?.number
      ) {
        throw new PrivacyCheckpointChanged('Privacy checkpoint changed')
      }
      await write()
    })
  }

  async removeDisputedSnapshot(head: ChainHead, value: string) {
    await this.withConfiguration(head, async () => {
      const current = await this.db.appState.findByKey('livePrivacyFlows')
      if (current?.value === value) {
        await this.db.appState.deleteByKey('livePrivacyFlows')
      }
    })
  }

  private async withConfiguration(head: ChainHead, write: () => Promise<void>) {
    await this.target.commit(head, async () => {
      const state = await this.db.indexerState.findByIndexerId(
        INDEXER_NAMES.LIVE_PRIVACY,
        { forUpdate: true },
      )
      assert(
        state?.configHash === this.configHash,
        'Privacy configuration changed',
      )
      await write()
    })
  }

  current() {
    return this.target.current()
  }

  protected override async sync(head: ChainHead, to: number) {
    // UIF retries a failed update independently of application startup.
    // The view stays idle at safeHeight zero until the first update succeeds.
    if (!this.prepared) await this.prepare()
    const previous = await this.checkpoint()
    if (previous && previous.number >= to) return to
    head = await head.at(to)
    const { number, timestamp, hash, parentHash } = head.tip
    const windowFrom = this.retainedFrom()
    const anchor =
      previous && previous.timestamp >= windowFrom ? previous : undefined
    const windowStart =
      await this.db.privacyBlockTimestamp.findBlockNumberByChainAndTimestamp(
        LIVE_PRIVACY_FLOWS_CHAIN,
        windowFrom,
      )
    // Start the overlap at the previous cursor even after downtime. A late
    // hourly timestamp mapping must not interrupt a continuous live read.
    const blockFrom = anchor
      ? Math.max(windowStart ?? 0, anchor.number - REPLAY_BLOCKS + 1)
      : windowStart
    assert(blockFrom !== undefined, 'Missing block at privacy window start')
    assert(
      !anchor || blockFrom <= anchor.number + 1,
      'Gap after privacy checkpoint',
    )
    assert(
      blockFrom <= number && timestamp >= windowFrom,
      'Head behind privacy window',
    )

    const events = await this.fetch(head, blockFrom, windowFrom, anchor)
    assert(
      (await head.hashAt(number)) === hash,
      'Chain head changed during log read',
    )
    await this.commit(head, previous, async () => {
      await this.db.livePrivacy.append(
        { number, hash, parentHash, timestamp, windowFrom },
        events,
      )
    })
    return number
  }

  private async fetch(
    head: ChainHead,
    blockFrom: number,
    windowFrom: UnixTime,
    anchor?: LivePrivacyCheckpointRecord,
  ) {
    const matches = await fetchPrivacyLogMatchesInBlocks(this.configurations, {
      blockFrom,
      blockTo: head.tip.number,
      logsProvider: head.rpc,
      getTimestamps: (logs) => head.getLogTimestamps(logs, blockFrom, anchor),
    })
    const expected = new Map<string, string>()
    for (const { log } of matches) {
      const tx = log.transactionHash.toLowerCase()
      assert(
        !expected.has(tx) || expected.get(tx) === log.blockHash,
        'Transaction on multiple forks',
      )
      expected.set(tx, log.blockHash)
    }
    // Merge the overlap by event identity. A partial response must never
    // remove a verified event or cause it to be counted a second time.
    const seen = new Set<string>()
    if (anchor && matches.some((m) => m.log.blockNumber <= anchor.number)) {
      for (const event of await this.db.livePrivacy.events(
        windowFrom,
        anchor.number,
      )) {
        seen.add(eventKey(event.configurationId, event.txHash, event.logIndex))
      }
    }
    const flows = await extractPrivacyFlows(
      matches.filter(({ log, timestamp, configuration }) => {
        if (timestamp < windowFrom || timestamp < configuration.minHeight)
          return false
        const key = eventKey(
          configuration.id,
          log.transactionHash,
          log.logIndex,
        )
        if (seen.has(key)) return false
        seen.add(key)
        return true
      }),
      head.rpc,
      new ReceiptLogCache(head.rpc, expected),
    )
    return flows.map(
      ({
        configuration,
        log,
        timestamp,
        count,
        amount,
      }): LivePrivacyEventRecord => ({
        configurationId: configuration.id,
        timestamp,
        count,
        amount,
        blockNumber: log.blockNumber,
        blockHash: log.blockHash,
        txHash: log.transactionHash,
        logIndex: log.logIndex,
      }),
    )
  }
}

function eventKey(configurationId: string, txHash: string, logIndex: number) {
  return `${configurationId}:${txHash}:${logIndex}`
}
