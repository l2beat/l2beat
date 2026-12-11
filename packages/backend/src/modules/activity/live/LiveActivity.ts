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
import type { ChainHead, HeadReader } from '../../chain-head/ChainHead'
import type { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import type { UopsAnalyzer } from '../services/uops/types'

export class LiveActivity implements HeadReader {
  readonly feature = 'activity.live'
  readonly transactions = true
  private readonly indexerId: string

  constructor(
    private readonly $: {
      projectId: ProjectId
      batchSize: number
      configHash: string
      counter: BlockTxsCountService
      uopsAnalyzer: UopsAnalyzer | undefined
      db: Database
    },
    private readonly logger: Logger,
  ) {
    assert(
      Number.isInteger($.batchSize) && $.batchSize > 0,
      'Invalid activity batch size',
    )
    this.indexerId = createIndexerId(INDEXER_NAMES.LIVE_ACTIVITY, $.projectId)
    this.logger = logger
      .for(this)
      .tag({ tag: $.projectId, project: $.projectId })
  }

  /** Must finish before the hourly indexer reads any stored counts. */
  async initialize() {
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

  async read(head: ChainHead) {
    const { projectId, batchSize, counter, uopsAnalyzer } = this.$
    const latest = head.tip.number
    let tip = await this.newest()
    if (tip && latest <= tip.number) {
      // A load-balanced node may simply be behind. Only unwind if we
      // actually have a different block at the height it reports.
      const at = latest === tip.number ? tip : await this.stored(latest)
      if (!at || (await head.contains(at))) return
      await this.unwind(head, tip, at)
      return
    }

    let next =
      tip && tip.timestamp >= UnixTime.now() - LIVE_BUFFER_SECONDS
        ? tip.number + 1
        : latest
    while (next <= latest) {
      const end = Math.min(next + batchSize - 1, latest)
      const blocks = await head.getBlocks(next, end)
      if (tip && next === tip.number + 1 && blocks[0].parentHash !== tip.hash) {
        await this.unwind(head, tip, tip)
        return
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
      await this.commit(tip, async () => {
        if (tip && next > tip.number + 1) {
          await this.$.db.liveActivityBlock.deleteByProject(projectId)
        }
        await this.$.db.liveActivityBlock.upsertMany(rows)
      })
      tip = rows[rows.length - 1]
      next = end + 1
    }
  }

  private async newest(): Promise<LiveActivityBlockRecord | undefined> {
    const [tip] = await this.$.db.liveActivityBlock.getNewest(
      this.$.projectId,
      1,
    )
    return tip
  }

  private async stored(
    number: number,
  ): Promise<LiveActivityBlockRecord | undefined> {
    const [block] = await this.$.db.liveActivityBlock.getByProjectNumberRange(
      this.$.projectId,
      number,
      number,
    )
    return block
  }

  private async unwind(
    head: ChainHead,
    tip: LiveActivityBlockRecord,
    fork: LiveActivityBlockRecord,
  ) {
    const { db, projectId } = this.$
    const boundary = await head.findFork(fork, (number) => this.stored(number))
    if (!boundary) return
    const { ancestor, replaced } = boundary
    await this.commit(tip, async () => {
      if (ancestor) {
        await db.liveActivityBlock.deleteByProjectAfter(
          projectId,
          ancestor.number,
        )
      } else {
        await db.liveActivityBlock.deleteByProject(projectId)
      }
    })
    this.logger.info('Removed reorged activity blocks', {
      from: replaced.number,
      to: tip.number,
    })
  }

  /** Lock only this project's state while committing. A second backend
   * during deploy or a cleanup can change the tip while RPC calls run. */
  private async commit(
    expected: LiveActivityBlockRecord | undefined,
    write: () => Promise<void>,
  ) {
    const { db, configHash } = this.$
    await db.transaction(async () => {
      const state = await db.indexerState.findByIndexerId(this.indexerId, {
        forUpdate: true,
      })
      assert(state?.configHash === configHash, 'Activity configuration changed')
      const actual = await this.newest()
      assert(
        actual?.hash === expected?.hash && actual?.number === expected?.number,
        'Activity tip changed',
      )
      await write()
    })
  }
}
