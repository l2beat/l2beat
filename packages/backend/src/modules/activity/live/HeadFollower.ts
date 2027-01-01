import type { Logger } from '@l2beat/backend-tools'
import { type Database, LIVE_BUFFER_SECONDS } from '@l2beat/database'
import { NotFoundOnRpcError } from '@l2beat/shared'
import { type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { TimeLoop } from '../../../tools/TimeLoop'
import {
  createIndexerId,
  INDEXER_NAMES,
} from '../../../tools/uif/indexerIdentity'
import type { ActivityBlock } from '../services/txs/types'

/** Shorter than most chains take for a few blocks */
const INTERVAL_MS = 10_000
/** Each run in a row that stores no block, failed ones too, waits one more interval, up to a minute */
const MAX_IDLE_SKIPS = 5
/** A project stores every few seconds; one line a minute is enough for a rule */
const STORED_LOG_EVERY_MS = 60_000
/** Stored blocks remembered to find where a reorg forked off */
const REMEMBERED_BLOCKS = 64

/** A counted block with the hashes that place it in the chain */
export interface LinkedBlock extends ActivityBlock {
  hash: string
  parentHash: string
  gasUsed: number
}

export interface BlockFetcher {
  getLatestBlockNumber(): Promise<number>
  /** Both ends included, oldest first */
  getBlocks(from: number, to: number): Promise<LinkedBlock[]>
}

type StoredTip = Pick<LinkedBlock, 'number' | 'hash' | 'timestamp'>

/**
 * Stores every block of a project's chain once, as soon as the RPC has it. A
 * block is stored only as the child of the block stored before it, so the
 * stored blocks stay one chain through reorgs and through nodes that disagree.
 * Only one may run per project, or both would rewrite its blocks
 */
export class HeadFollower extends TimeLoop {
  /** The newest stored blocks, oldest first. Read from the database on the first run */
  private remembered: StoredTip[] | undefined
  private idleRuns = 0
  private skips = 0
  private storedSinceLog = 0
  private lastStoredLogAt = 0

  constructor(
    private readonly $: {
      projectId: ProjectId
      batchSize: number
      /** Of what the counts depend on: blocks stored under another one are deleted */
      configHash: string
      fetcher: BlockFetcher
      db: Database
    },
    protected logger: Logger,
  ) {
    super({ intervalMs: INTERVAL_MS })
    this.logger = logger
      .for(this)
      .tag({ tag: $.projectId, project: $.projectId })
  }

  /** Must finish before anything reads the stored blocks */
  async initialize(): Promise<void> {
    const indexerId = createIndexerId(
      INDEXER_NAMES.LIVE_ACTIVITY,
      this.$.projectId,
    )
    const state = await this.$.db.indexerState.findByIndexerId(indexerId)
    if (state?.configHash === this.$.configHash) return

    // deleted before the hash is saved, so a failed delete is tried again
    const deleted = await this.$.db.liveActivityBlock.deleteByProject(
      this.$.projectId,
    )
    await this.$.db.indexerState.upsert({
      indexerId,
      safeHeight: 0,
      configHash: this.$.configHash,
    })
    this.logger.info('Config changed, deleted stored blocks', { deleted })
  }

  async run(): Promise<void> {
    if (this.skips > 0) {
      this.skips--
      return
    }
    let stored = 0
    try {
      stored = await this.follow()
      this.logStored(stored)
    } catch (error) {
      // the RPC named a block its node behind the load balancer has not got yet
      if (!(error instanceof NotFoundOnRpcError)) throw error
      this.logger.info('Latest block not served yet', { error })
    } finally {
      this.idleRuns =
        stored > 0 ? 0 : Math.min(this.idleRuns + 1, MAX_IDLE_SKIPS)
      this.skips = this.idleRuns
    }
  }

  /** A Kibana rule watches for these to stop, for one project or for all */
  private logStored(stored: number) {
    this.storedSinceLog += stored
    const now = Date.now()
    if (
      this.storedSinceLog === 0 ||
      now - this.lastStoredLogAt < STORED_LOG_EVERY_MS
    ) {
      return
    }
    const tip = this.remembered?.at(-1)
    this.logger.info('Stored live activity blocks', {
      blocks: this.storedSinceLog,
      head: tip?.number,
      delaySeconds: tip && UnixTime.now() - tip.timestamp,
    })
    this.storedSinceLog = 0
    this.lastStoredLogAt = now
  }

  /** Stores the blocks up to the latest one and returns how many it stored */
  async follow(): Promise<number> {
    const latest = await this.$.fetcher.getLatestBlockNumber()
    const remembered = await this.getRemembered(latest)
    let next = (remembered.at(-1)?.number ?? latest - 1) + 1
    let stored = 0

    while (next <= latest) {
      const last = Math.min(next + this.$.batchSize - 1, latest)
      const blocks = await this.$.fetcher.getBlocks(next, last)
      const tip = this.remembered?.at(-1)
      if (tip && blocks[0]?.parentHash !== tip.hash) {
        await this.unwind()
        return stored
      }
      if (!isLinked(blocks)) {
        this.logger.info('Fetched blocks are from different forks', {
          from: next,
          to: last,
        })
        return stored
      }

      await this.$.db.liveActivityBlock.upsertMany(
        blocks.map((block) => ({
          projectId: this.$.projectId,
          number: block.number,
          hash: block.hash,
          parentHash: block.parentHash,
          timestamp: block.timestamp,
          count: block.txsCount,
          uopsCount: block.uopsCount,
          gasUsed: block.gasUsed,
          // Saved with the block, for Activity to record when it sums it
          ...(block.unreadUops && { unreadUops: block.unreadUops }),
        })),
      )
      this.remembered = [...(this.remembered ?? []), ...blocks].slice(
        -REMEMBERED_BLOCKS,
      )
      stored += blocks.length
      next = last + 1
    }
    return stored
  }

  /**
   * Picks up from the remembered blocks, unless they are older than the
   * cleaner keeps them and the chain has moved on, as after an outage: every
   * block since would be fetched for nobody to read
   */
  private async getRemembered(latest: number): Promise<StoredTip[]> {
    if (this.remembered === undefined) {
      this.remembered = await this.$.db.liveActivityBlock.getNewest(
        this.$.projectId,
        REMEMBERED_BLOCKS,
      )
    }
    const tip = this.remembered.at(-1)
    if (
      tip !== undefined &&
      latest > tip.number &&
      tip.timestamp < UnixTime.now() - LIVE_BUFFER_SECONDS
    ) {
      this.remembered = []
    }
    return this.remembered
  }

  /**
   * The next block is not the child of the stored tip. Forgets and deletes
   * the stored blocks the chain no longer has, newest first, so that the next
   * run fetches what replaced them
   */
  private async unwind() {
    const remembered = [...(this.remembered ?? [])]
    let forkedAt: StoredTip | undefined
    while (remembered.length > 0 && forkedAt === undefined) {
      const tip = remembered[remembered.length - 1]
      const [current] = await this.$.fetcher.getBlocks(tip.number, tip.number)
      if (current?.hash === tip.hash) forkedAt = tip
      else remembered.pop()
    }
    const replaced = (this.remembered?.length ?? 0) - remembered.length

    // forgotten only once deleted, so a failed delete is tried again next run
    if (forkedAt === undefined) {
      await this.$.db.liveActivityBlock.deleteByProject(this.$.projectId)
      this.logger.warn('Reorg deeper than the remembered blocks, restarting', {
        replaced,
      })
    } else if (replaced > 0) {
      await this.$.db.liveActivityBlock.deleteByProjectAfter(
        this.$.projectId,
        forkedAt.number,
      )
      this.logger.info('Deleted reorged blocks', {
        after: forkedAt.number,
        replaced,
      })
    } else {
      // the stored tip is still on the chain: the child came from another fork
      this.logger.info('Next block is from a different fork', {
        tip: forkedAt.number,
      })
    }
    this.remembered = remembered
  }
}

function isLinked(blocks: LinkedBlock[]): boolean {
  for (let i = 1; i < blocks.length; i++) {
    if (blocks[i].parentHash !== blocks[i - 1].hash) return false
  }
  return true
}
