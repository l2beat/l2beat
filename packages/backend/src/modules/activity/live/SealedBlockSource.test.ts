import { Logger } from '@l2beat/backend-tools'
import type { Database, SyncMetadataRecord } from '@l2beat/database'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import omit from 'lodash/omit'
import range from 'lodash/range'
import { mockDatabase } from '../../../test/database'
import type { ActivityBlock } from '../services/txs/types'
import { SealedBlockSource } from './SealedBlockSource'

const SEAL = UnixTime.HOUR
const BLOCK_SECONDS = 3
/** Block 100 is the last one of the synced hour, as in `synced` */
const HOUR = UnixTime.fromDate(new Date('2026-11-06T12:00:00Z'))

/**
 * Methodology: a made-up chain with a block every 3 seconds, whose block 100
 * closed the last synced hour. The clock is fake, so a test chooses which
 * blocks are an hour old, runs the source, and looks at what it asked for.
 */
describe(SealedBlockSource.name, () => {
  let time: InstalledClock

  beforeEach(() => {
    time = install({ now: UnixTime.toDate(HOUR), toFake: ['Date'] })
  })

  afterEach(() => {
    time.uninstall()
  })

  describe(SealedBlockSource.prototype.run.name, () => {
    it('holds only blocks as old as the hourly target requires', async () => {
      // Why: younger blocks are not final enough to publish
      const { source, chain } = setup()
      sealUpTo(time, 109)

      await source.run()
      await source.getBlocks(101, 110)
      // 110 was asked for to learn its age, but not held
      expect(chain.fetched(110)).toEqual(2)

      sealUpTo(time, 110)
      await source.run()
      chain.reset()
      const blocks = await source.getBlocks(101, 110)

      expect(numbers(blocks)).toEqual(range(101, 111))
      // only the check that the newest is still on the chain
      expect(chain.requests()).toEqual([[110, 110]])
    })

    it('asks nothing until the next blocks can be old enough', async () => {
      const { source, chain } = setup()
      sealUpTo(time, 110)
      await source.run()
      chain.reset()

      await source.run()
      sealUpTo(time, 119)
      await source.run()
      expect(chain.requests()).toEqual([])

      sealUpTo(time, 120)
      await source.run()
      expect(chain.requests()).toEqual([
        [120, 120],
        [111, 119],
      ])
    })

    const idle: [string, Partial<SyncMetadataRecord>][] = [
      ['is behind, as in a backfill', { blockTarget: 101 }],
      ['has saved nothing yet', { blockSyncedUntil: null, syncedUntil: null }],
      [
        'has reached the end of a chain that stopped',
        { syncedUntil: HOUR - UnixTime.HOUR },
      ],
    ]
    for (const [name, sync] of idle) {
      it(`asks nothing while the indexer ${name}`, async () => {
        const { source, chain } = setup({ sync: { ...synced(), ...sync } })
        sealUpTo(time, 200)

        await source.run()

        expect(chain.requests()).toEqual([])
      })
    }

    it('waits longer after each failure and then continues', async () => {
      // Why: a dead RPC, or a chain that stopped, must not be asked all day.
      // How: with 200 blocks ready each run would read, so a run that asks
      // nothing is one that waits
      const { source, chain } = setup()
      sealUpTo(time, 200)
      chain.down = true
      await source.run()
      await minutes(1)
      await source.run()
      expect(chain.requests().length).toEqual(2)
      await minutes(1)
      await source.run()
      expect(chain.requests().length).toEqual(2)

      chain.down = false
      await minutes(1)
      await source.run()
      chain.reset()
      await source.getBlocks(101, 110)
      expect(chain.requests()).toEqual([[110, 110]])
    })

    it('never holds more than it may', async () => {
      // How: ten blocks take 5 MB, so a second ten would pass the 8 MB
      const { source, chain } = setup({ calldata: 'f'.repeat(512 * 1024) })
      sealUpTo(time, 200)
      await source.run()
      await minutes(1)
      await source.run()
      chain.reset()

      await minutes(1)
      await source.run()
      expect(chain.requests()).toEqual([])

      await source.getBlocks(101, 120)
      expect(chain.requests()).toEqual([
        [111, 120],
        [110, 110],
      ])
    })

    it('lets go of the blocks once they are saved', async () => {
      const { source, chain, db } = setup()
      sealUpTo(time, 110)
      await source.run()

      db.syncMetadata.getByFeatureAndId = mockFn().resolvesTo({
        ...synced(),
        blockTarget: 110,
        blockSyncedUntil: 110,
      })
      await minutes(1)
      await source.run()
      chain.reset()
      await source.getBlocks(101, 110)

      expect(chain.requests()).toEqual([[101, 110]])
    })
  })

  describe(SealedBlockSource.prototype.getBlocks.name, () => {
    it('returns the same counts as fetching, unread calls included', async () => {
      const { source, chain } = setup({ calldata: '0x1234' })
      sealUpTo(time, 110)
      await source.run()

      const blocks = await source.getBlocks(101, 110)

      expect(blocks).toEqual(
        range(101, 111).map((n) => omit(chain.block(n), 'hash', 'parentHash')),
      )
    })

    it('fetches the blocks before and after the held ones', async () => {
      const { source, chain } = setup()
      sealUpTo(time, 110)
      await source.run()
      chain.reset()

      const blocks = await source.getBlocks(98, 113)

      expect(numbers(blocks)).toEqual(range(98, 114))
      expect(chain.requests()).toEqual([
        [98, 100],
        [111, 113],
        [110, 110],
      ])
    })

    it('fetches a range it holds nothing of, as a resync asks for', async () => {
      const { source, chain } = setup()
      sealUpTo(time, 110)
      await source.run()
      chain.reset()

      await source.getBlocks(1, 100)

      expect(chain.requests()).toEqual([[1, 100]])
    })

    it('keeps what it returned, for when saving it fails', async () => {
      const { source, chain } = setup()
      sealUpTo(time, 110)
      await source.run()
      await source.getBlocks(101, 110)
      chain.reset()

      await source.getBlocks(101, 110)

      expect(chain.requests()).toEqual([])

      // Why: the save can fail for long enough for a reorg to happen
      chain.reorgFrom(105)
      await minutes(1)
      const blocks = await source.getBlocks(101, 110)
      expect(blocks).toEqual(range(101, 111).map((n) => chain.block(n)))
    })

    it('fetches everything when a reorg replaced held blocks', async () => {
      // Why: the counts must be those of the chain at the time of the hour
      const { source, chain } = setup()
      sealUpTo(time, 110)
      await source.run()
      chain.reorgFrom(105)

      const blocks = await source.getBlocks(101, 110)

      expect(blocks).toEqual(range(101, 111).map((n) => chain.block(n)))
    })

    it('does not mix two chains when a reorg lands while it fetches the rest', async () => {
      const { source, chain } = setup()
      sealUpTo(time, 110)
      await source.run()

      const blocks = source.getBlocks(101, 113)
      chain.reorgFrom(105)

      expect(await blocks).toEqual(range(101, 114).map((n) => chain.block(n)))
    })

    it('notices a reorg between two reads', async () => {
      // Why: the newest held block is then from the new chain, so checking it
      // says nothing about the ones from before
      const { source, chain } = setup()
      sealUpTo(time, 110)
      await source.run()
      chain.reorgFrom(105)
      sealUpTo(time, 120)
      await source.run()

      const blocks = await source.getBlocks(101, 120)

      expect(blocks).toEqual(range(101, 121).map((n) => chain.block(n)))
    })

    it('fetches when it cannot check the held blocks', async () => {
      // How: the check is the first request, so only that one fails
      const { source, chain } = setup()
      sealUpTo(time, 110)
      await source.run()
      chain.reset()
      chain.failNext = true

      const blocks = await source.getBlocks(101, 110)

      expect(numbers(blocks)).toEqual(range(101, 111))
      expect(chain.requests()).toEqual([
        [110, 110],
        [101, 110],
      ])
    })
  })

  async function minutes(count: number) {
    await time.tickAsync(count * 60_000)
  }
})

function setup(options: { sync?: SyncMetadataRecord; calldata?: string } = {}) {
  const chain = new FakeChain(options.calldata)
  const db = mockDatabase({
    syncMetadata: mockObject<Database['syncMetadata']>({
      getByFeatureAndId: mockFn().resolvesTo(options.sync ?? synced()),
    }),
  })
  const source = new SealedBlockSource(
    {
      projectId: ProjectId('chain'),
      batchSize: 100,
      sealSeconds: SEAL,
      source: chain,
      db,
    },
    Logger.SILENT,
  )
  return { source, chain, db }
}

class FakeChain {
  down = false
  failNext = false
  private log: [number, number][] = []
  private forkedAt = Number.POSITIVE_INFINITY

  constructor(private readonly calldata?: string) {}

  getBlocks(from: number, to: number): Promise<ActivityBlock[]> {
    this.log.push([from, to])
    if (this.down || this.failNext) {
      this.failNext = false
      return Promise.reject(new Error('RPC is down'))
    }
    return Promise.resolve(range(from, to + 1).map((n) => this.block(n)))
  }

  block(number: number): ActivityBlock {
    return {
      number,
      timestamp: HOUR + (number - 100) * BLOCK_SECONDS,
      txsCount: number >= this.forkedAt ? 7 : 1,
      uopsCount: 2,
      unreadUops: this.calldata
        ? [
            {
              kind: 'account',
              contract: '',
              selector: '0x12345678',
              count: 1,
              missed: 0,
              exampleTxHash: '0x1',
              exampleAccount: null,
              exampleCalldata: this.calldata,
            },
          ]
        : [],
      hash: this.hash(number),
      parentHash: this.hash(number - 1),
    }
  }

  reorgFrom(number: number) {
    this.forkedAt = number
  }

  requests() {
    return this.log
  }

  fetched(number: number) {
    return this.log.filter(([from, to]) => from <= number && number <= to)
      .length
  }

  reset() {
    this.log = []
  }

  private hash(number: number) {
    return `${number >= this.forkedAt ? 'new' : 'old'}-${number}`
  }
}

function synced(): SyncMetadataRecord {
  return {
    feature: 'activity',
    id: 'chain',
    target: HOUR,
    syncedUntil: HOUR,
    blockTarget: 100,
    blockSyncedUntil: 100,
  }
}

/** Makes `number` the newest block old enough to hold */
function sealUpTo(time: InstalledClock, number: number) {
  time.setSystemTime((HOUR + (number - 100) * BLOCK_SECONDS + SEAL) * 1000)
}

function numbers(blocks: ActivityBlock[]) {
  return blocks.map((block) => block.number)
}
