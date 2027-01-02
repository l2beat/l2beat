import type { Logger } from '@l2beat/backend-tools'
import type { Database, SyncMetadataRecord } from '@l2beat/database'
import { assert, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { TimeLoop } from '../../../tools/TimeLoop'
import type { ActivityBlockSource } from '../indexers/types'
import type { ActivityBlock } from '../services/txs/types'

const INTERVAL_MS = 5_000
/** The hour is due with about this much left to fetch */
const SECONDS_PER_READ = 30
/** Asking for a block too early wastes a request, so slow chains wait for a few */
const MIN_BLOCKS_PER_READ = 10
/** The busiest chain needs a third of it for an hour. The rest is for the calldata of unread calls */
const MAX_HELD_CHARS = 8 * 1024 * 1024
const MAX_PAUSE_MINUTES = 16
/** Spares the batches of an hour a check each. A save retried for longer checks again */
const CONFIRMED_SECONDS = 10

/** Consecutive blocks, each the child of the one before */
interface HeldBlocks {
  from: number
  to: number
  /** Of the last block */
  hash: string
  /** One flat string: its size is known, and it keeps no RPC response alive */
  json: string
}

/**
 * Spreads an hour's block reads over the hour. Fetched all at once when the
 * hour is due, they wait in the rate limiter for up to 40 minutes.
 *
 * Reads a block only once it is `sealSeconds` old, the age the hourly target
 * waits for too, and only while the indexer has nothing else to do. Whatever
 * is not held, or cannot be confirmed to still be on the chain, is fetched
 * from `source` when the indexer asks for it.
 */
export class SealedBlockSource extends TimeLoop implements ActivityBlockSource {
  /** Oldest first, linked to one another too */
  private held: HeldBlocks[] = []
  private confirmed: { hash: string; until: UnixTime } | undefined
  private blocksPerRead = MIN_BLOCKS_PER_READ
  private nextReadAt: UnixTime = 0
  private failures = 0

  constructor(
    private readonly $: {
      projectId: ProjectId
      batchSize: number
      sealSeconds: number
      /** Its blocks must have hashes and parent hashes, or none are held */
      source: ActivityBlockSource
      db: Database
    },
    protected logger: Logger,
  ) {
    super({ intervalMs: INTERVAL_MS })
    this.logger = logger
      .for(this)
      .tag({ tag: $.projectId, project: $.projectId })
  }

  async getBlocks(from: number, to: number): Promise<ActivityBlock[]> {
    const newest = this.held.at(-1)
    const held = this.getHeld(from, to)
    const first = held.at(0)
    const last = held.at(-1)
    if (!newest || !first || !last) {
      return await this.$.source.getBlocks(from, to)
    }

    const [before, after] = await Promise.all([
      this.fetch(from, first.number - 1),
      this.fetch(last.number + 1, to),
    ])
    // Checked after the fetch, or a reorg in between would mix two chains
    if (before.length + after.length > 0) this.confirmed = undefined
    if (!(await this.isOnChain(newest))) {
      return await this.$.source.getBlocks(from, to)
    }
    return [...before, ...held, ...after]
  }

  async run(): Promise<void> {
    if (UnixTime.now() < this.nextReadAt) return
    this.nextReadAt = UnixTime.now() + SECONDS_PER_READ
    try {
      const next = await this.findNextBlock()
      if (next !== undefined) await this.read(next)
      this.failures = 0
    } catch (error) {
      const pause = Math.min(2 ** this.failures, MAX_PAUSE_MINUTES)
      this.failures++
      this.blocksPerRead = MIN_BLOCKS_PER_READ
      this.nextReadAt = UnixTime.now() + pause * UnixTime.MINUTE
      this.logger.warn('Cannot read blocks ahead of the hour', { pause, error })
    }
  }

  private async findNextBlock(): Promise<number | undefined> {
    const sync = await this.$.db.syncMetadata.getByFeatureAndId(
      'activity',
      this.$.projectId,
    )
    const synced = sync && getSyncedBlock(sync)
    if (synced === undefined) return

    this.held = this.held.filter((blocks) => blocks.to > synced)
    return (this.held.at(-1)?.to ?? synced) + 1
  }

  private async read(from: number): Promise<void> {
    const sealed = UnixTime.now() - this.$.sealSeconds
    const to = from + this.blocksPerRead - 1

    // The last one first: when it is old enough, so are the ones before it
    const [last] = await this.$.source.getBlocks(to, to)
    assert(last?.hash, 'Block without a hash')
    if (last.timestamp > sealed) {
      this.nextReadAt = last.timestamp + this.$.sealSeconds
      return
    }
    const blocks = [...(await this.$.source.getBlocks(from, to - 1)), last]

    const parent = this.held.at(-1)?.hash
    if (!isLinked(blocks, parent)) {
      this.held = []
      throw new Error('Blocks are not from one chain')
    }
    const json = JSON.stringify(blocks.map(withoutHashes))
    const heldChars = this.held.reduce((sum, { json }) => sum + json.length, 0)
    if (heldChars + json.length > MAX_HELD_CHARS) {
      this.blocksPerRead = MIN_BLOCKS_PER_READ
      this.nextReadAt = UnixTime.now() + MAX_PAUSE_MINUTES * UnixTime.MINUTE
      return
    }
    this.held.push({ from, to, hash: last.hash, json })

    const secondsPerBlock =
      (last.timestamp - blocks[0].timestamp) / (blocks.length - 1)
    this.blocksPerRead = Math.max(
      MIN_BLOCKS_PER_READ,
      Math.min(
        Math.round(SECONDS_PER_READ / secondsPerBlock),
        this.$.batchSize,
      ),
    )
    this.nextReadAt =
      last.timestamp +
      Math.ceil(secondsPerBlock * this.blocksPerRead) +
      this.$.sealSeconds
  }

  /** The held blocks of the range, without a gap between them */
  private getHeld(from: number, to: number): ActivityBlock[] {
    return this.held
      .filter((blocks) => blocks.to >= from && blocks.from <= to)
      .flatMap((blocks): ActivityBlock[] => JSON.parse(blocks.json))
      .filter((block) => block.number >= from && block.number <= to)
  }

  /** The held blocks are linked, so all are on the chain when the newest is */
  private async isOnChain(newest: HeldBlocks): Promise<boolean> {
    const now = UnixTime.now()
    if (newest.hash === this.confirmed?.hash && now < this.confirmed.until) {
      return true
    }
    try {
      const [block] = await this.$.source.getBlocks(newest.to, newest.to)
      if (block?.hash === newest.hash) {
        this.confirmed = { hash: newest.hash, until: now + CONFIRMED_SECONDS }
        return true
      }
      this.held = []
      this.logger.warn('Held blocks were replaced', { number: newest.to })
    } catch (error) {
      this.logger.warn('Cannot check held blocks against the chain', { error })
    }
    return false
  }

  private async fetch(from: number, to: number): Promise<ActivityBlock[]> {
    return from <= to ? await this.$.source.getBlocks(from, to) : []
  }
}

/** The last block of the last hour, or undefined when the indexer has yet to reach it or the chain has stopped */
function getSyncedBlock(sync: SyncMetadataRecord): number | undefined {
  const { target, syncedUntil, blockTarget, blockSyncedUntil } = sync
  if (
    syncedUntil !== null &&
    syncedUntil >= target &&
    blockTarget !== null &&
    blockSyncedUntil !== null &&
    blockSyncedUntil >= blockTarget
  ) {
    return blockSyncedUntil
  }
}

function isLinked(blocks: ActivityBlock[], parent: string | undefined) {
  let previous = parent
  for (const block of blocks) {
    if (previous !== undefined && block.parentHash !== previous) return false
    previous = block.hash
  }
  return true
}

function withoutHashes({ hash, parentHash, ...block }: ActivityBlock) {
  return block
}
