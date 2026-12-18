import type { Logger } from '@l2beat/backend-tools'
import {
  type Database,
  LIVE_BUFFER_SECONDS,
  type LiveActivityBlockRecord,
} from '@l2beat/database'
import { assert, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { toActivityBlock } from '../../../providers/ActivityBlockProviders'
import {
  createIndexerId,
  INDEXER_NAMES,
} from '../../../tools/uif/indexerIdentity'
import type { ChainHead } from '../../chain-head/ChainHead'
import type { ChainTargetIndexer } from '../../chain-head/ChainTargetIndexer'
import { LiveIndexer } from '../../chain-head/LiveIndexer'
import type { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import type { UopsAnalyzer } from '../services/uops/types'

export class LiveActivity extends LiveIndexer {
  private readonly indexerId: string

  constructor(
    target: ChainTargetIndexer,
    private readonly $: {
      projectId: ProjectId
      batchSize: number
      configHash: string
      counter: BlockTxsCountService
      uopsAnalyzer: UopsAnalyzer | undefined
      db: Database
    },
    logger: Logger,
  ) {
    super(
      target,
      'activity.live',
      logger.tag({ tag: $.projectId, project: $.projectId }),
    )
    assert(
      Number.isInteger($.batchSize) && $.batchSize > 0,
      'Invalid activity batch size',
    )
    this.indexerId = createIndexerId(INDEXER_NAMES.LIVE_ACTIVITY, $.projectId)
  }

  override get name() {
    return this.indexerId
  }

  /** Must finish before the hourly indexer reads any stored counts. */
  async prepare() {
    const { db, projectId, configHash } = this.$
    await db.transaction(async () => {
      const state = await db.indexerState.findByIndexerId(this.indexerId, {
        forUpdate: true,
      })
      if (state?.configHash === configHash) return
      await db.indexerState.upsert({
        indexerId: this.indexerId,
        safeHeight: 0,
        configHash,
      })
      await db.liveActivityBlock.deleteByProject(projectId)
    })
  }

  override retainedFrom() {
    return UnixTime.now() - LIVE_BUFFER_SECONDS
  }

  override async sync(head: ChainHead, to: number) {
    const { projectId, batchSize, counter, uopsAnalyzer } = this.$
    const tip = await this.checkpoint()
    if (tip && tip.number >= to) return to

    const resume = tip && tip.timestamp >= this.retainedFrom()
    const next = resume ? tip.number + 1 : to
    const end = Math.min(next + batchSize - 1, to)
    const blocks = await head.getBlocks(next, end)
    if (resume) {
      assert(blocks[0].parentHash === tip.hash, 'Activity parent changed')
    }
    const rows = blocks.map((block): LiveActivityBlockRecord => {
      const counts = counter.adjust(toActivityBlock(block, uopsAnalyzer))
      return {
        projectId,
        number: block.number,
        hash: block.hash,
        parentHash: block.parentHash,
        timestamp: block.timestamp,
        count: counts.txsCount,
        uopsCount: counts.uopsCount,
        gasUsed: block.gasUsed,
      }
    })
    await this.commit(head, tip, async () => {
      if (tip && next > tip.number + 1) {
        await this.$.db.liveActivityBlock.deleteByProject(projectId)
      }
      await this.$.db.liveActivityBlock.upsertMany(rows)
    })
    return end
  }

  override async rewind(height: number) {
    await this.$.db.liveActivityBlock.deleteByProjectAfter(
      this.$.projectId,
      height,
    )
  }

  override async checkpoint(): Promise<LiveActivityBlockRecord | undefined> {
    const [tip] = await this.$.db.liveActivityBlock.getNewest(
      this.$.projectId,
      1,
    )
    return tip
  }

  async stored(number: number): Promise<LiveActivityBlockRecord | undefined> {
    const [block] = await this.$.db.liveActivityBlock.getByProjectNumberRange(
      this.$.projectId,
      number,
      number,
    )
    return block
  }

  /** Lock only this project's state while committing. A second backend
   * during deploy or a cleanup can change the tip while RPC calls run. */
  private async commit(
    head: ChainHead,
    expected: LiveActivityBlockRecord | undefined,
    write: () => Promise<void>,
  ) {
    const { db, configHash } = this.$
    await this.target.commit(head, async () => {
      const state = await db.indexerState.findByIndexerId(this.indexerId, {
        forUpdate: true,
      })
      assert(state?.configHash === configHash, 'Activity configuration changed')
      const actual = await this.checkpoint()
      assert(
        actual?.hash === expected?.hash && actual?.number === expected?.number,
        'Activity tip changed',
      )
      await write()
    })
  }
}
