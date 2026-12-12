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
import { ChainHead } from '../../chain-head/ChainHead'
import type { ChainTargetIndexer } from '../../chain-head/ChainTargetIndexer'
import { LiveIndexer } from '../../chain-head/LiveIndexer'
import type { PrivacyFlowIndexerConfig } from '../types'
import { extractPrivacyFlows } from '../utils/extractPrivacyFlows'
import { fetchPrivacyLogMatchesInBlocks } from '../utils/privacyLogIndexerUtils'
import { ReceiptLogCache } from '../utils/ReceiptLogCache'

export const LIVE_PRIVACY_FLOWS_CHAIN = 'ethereum'
export const HOURS_READ = 12

export class LivePrivacyIndexer extends LiveIndexer {
  private readonly configHash: string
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

  async prepare() {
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
  }

  override checkpoint() {
    return this.db.livePrivacy.checkpoint()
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
    await this.target.commit(head, async () => {
      const state = await this.db.indexerState.findByIndexerId(
        INDEXER_NAMES.LIVE_PRIVACY,
        { forUpdate: true },
      )
      assert(
        state?.configHash === this.configHash,
        'Privacy configuration changed',
      )
      const actual = await this.checkpoint()
      assert(
        actual?.hash === expected?.hash && actual?.number === expected?.number,
        'Privacy checkpoint changed',
      )
      await write()
    })
  }

  current() {
    return this.target.current()
  }

  protected override async sync(head: ChainHead, to: number) {
    const previous = await this.checkpoint()
    if (previous && previous.number >= to) return to
    if (to !== head.tip.number) {
      const tip = await head.rpc.getBlock(to, false)
      assert(
        tip.number === to && (await head.contains(tip)),
        'Inconsistent range end',
      )
      head = new ChainHead(tip, head.rpc, head.revision)
    }
    const { number, timestamp, hash, parentHash } = head.tip
    const windowFrom =
      UnixTime.toStartOf(UnixTime.now(), 'hour') - HOURS_READ * UnixTime.HOUR
    const resume = previous && previous.timestamp >= windowFrom
    if (resume) assert(await head.contains(previous), 'Privacy anchor changed')
    const blockFrom = resume
      ? previous.number + 1
      : await this.db.privacyBlockTimestamp.findBlockNumberByChainAndTimestamp(
          LIVE_PRIVACY_FLOWS_CHAIN,
          windowFrom,
        )
    assert(blockFrom !== undefined, 'Missing block at privacy window start')
    assert(
      blockFrom <= number && timestamp >= windowFrom,
      'Head behind privacy window',
    )

    const events = await this.fetch(head, blockFrom, windowFrom)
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
  ) {
    const matches = await fetchPrivacyLogMatchesInBlocks(this.configurations, {
      blockFrom,
      blockTo: head.tip.number,
      logsProvider: head.rpc,
      getTimestamps: (logs) => head.getLogTimestamps(logs, blockFrom),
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
    const flows = await extractPrivacyFlows(
      matches.filter(
        (m) =>
          m.timestamp >= windowFrom && m.timestamp >= m.configuration.minHeight,
      ),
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
