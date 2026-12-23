import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import { type BlobRecord, BlobsRepository } from './BlobsRepository'

describeDatabase(BlobsRepository.name, (db) => {
  const repository = db.blobs

  const START = UnixTime.now()
  const DATA: BlobRecord[] = [
    {
      id: 1,
      blockNumber: 1000,
      timestamp: START - 1 * UnixTime.HOUR,
      daLayer: 'ethereum',
      from: '0x123',
      to: '0x456',
      topics: ['0xabc', '0xdef'],
      size: BigInt(1000),
    },
    {
      id: 2,
      blockNumber: 2000,
      timestamp: START - 2 * UnixTime.HOUR,
      daLayer: 'avail',
      from: '0x789',
      to: null,
      topics: null,
      size: BigInt(2000),
    },
    {
      id: 3,
      blockNumber: 3000,
      timestamp: START - 3 * UnixTime.HOUR,
      daLayer: 'avail',
      from: '0xabc',
      to: '0xdef',
      topics: ['0x123'],
      size: BigInt(3000),
    },
  ]

  beforeEach(async function () {
    this.timeout(10000)
    await repository.deleteAll()
    await repository.insertMany(DATA)
  })

  describe(BlobsRepository.prototype.insertMany.name, () => {
    it('saves backfills larger than one PostgreSQL bind message', async () => {
      // 10,000 blobs need 70,000 parameters if sent as a single statement.
      const rows = Array.from({ length: 10_000 }, (_, i) => ({
        blockNumber: 10_000 + i,
        timestamp: START,
        daLayer: 'ethereum',
        from: '0x123',
        to: '0x456',
        topics: ['0xabc'],
        size: null,
      }))
      const inserted = await repository.insertMany(rows)

      expect(inserted).toEqual(rows.length)
      const saved = await repository.getByBlockRangeInclusive(
        'ethereum',
        10_000,
        19_999,
      )
      expect(saved).toHaveLength(rows.length)
      expect(new Set(saved.map((row) => row.blockNumber)).size).toEqual(
        rows.length,
      )
    })

    it('add new', async () => {
      const newRows: BlobRecord[] = [
        {
          id: 4,
          blockNumber: 4000,
          timestamp: START - 4 * UnixTime.HOUR,
          daLayer: 'eigen-da',
          from: '0x111',
          to: '0x222',
          topics: ['0x333'],
          size: BigInt(4000),
        },
        {
          id: 5,
          blockNumber: 5000,
          timestamp: START - 5 * UnixTime.HOUR,
          daLayer: 'ethereum',
          from: '0x444',
          to: null,
          topics: null,
          size: BigInt(5000),
        },
      ]

      await repository.insertMany(newRows)

      const results = await repository.getAll()
      expect(results).toEqualUnsorted([...DATA, ...newRows])
    })

    it('empty array', async () => {
      await expect(repository.insertMany([])).not.toBeRejected()
    })
  })

  describe(BlobsRepository.prototype.getAll.name, () => {
    it('should return all rows', async () => {
      const results = await repository.getAll()

      expect(results).toEqualUnsorted(
        DATA.map((e) => ({
          ...e,
        })),
      )
    })
  })

  describe(BlobsRepository.prototype.getByBlockRangeInclusive.name, () => {
    it('should return all rows for related entity', async () => {
      const results = await repository.getByBlockRangeInclusive(
        'avail',
        2000,
        3000,
      )

      expect(results).toEqualUnsorted(DATA.slice(1, 3))
    })
  })

  describe(BlobsRepository.prototype.getByTimestampRange.name, () => {
    it('returns the blobs of the layer in [from, to), with their topics', async () => {
      await repository.deleteAll()
      const base = UnixTime.toStartOf(UnixTime.now(), 'day')
      await repository.insertMany([
        blob({ from: '0xA', to: '0xB', timestamp: base - 1, blockNumber: 10 }),
        blob({
          from: '0xA',
          to: '0xB',
          timestamp: base,
          blockNumber: 11,
          topics: ['0xt1'],
        }),
        blob({ from: '0xA', to: null, timestamp: base + 100, blockNumber: 12 }),
        blob({
          from: '0xA',
          to: '0xB',
          timestamp: base + 200,
          daLayer: 'avail',
          blockNumber: 13,
        }),
        blob({
          from: '0xA',
          to: '0xB',
          timestamp: base + UnixTime.DAY,
          blockNumber: 14,
        }),
      ])

      const results = await repository.getByTimestampRange(
        'ethereum',
        base,
        base + UnixTime.DAY,
      )

      expect(
        results.map(({ blockNumber, to, topics }) => ({
          blockNumber,
          to,
          topics,
        })),
      ).toEqualUnsorted([
        { blockNumber: 11, to: '0xB', topics: ['0xt1'] },
        { blockNumber: 12, to: null, topics: null },
      ])
    })

    it('returns an empty array when nothing is in range', async () => {
      await repository.deleteAll()
      const base = UnixTime.toStartOf(UnixTime.now(), 'day')

      const results = await repository.getByTimestampRange(
        'ethereum',
        base,
        base + UnixTime.DAY,
      )

      expect(results).toEqual([])
    })
  })

  describe(BlobsRepository.prototype.deleteAll.name, () => {
    it('should delete all rows', async () => {
      await repository.deleteAll()

      const results = await repository.getAll()

      expect(results).toEqual([])
    })
  })

  describe(BlobsRepository.prototype.deleteAfter.name, () => {
    it('should delete all rows', async () => {
      await repository.deleteAfter('avail', 2000)

      const results = await repository.getAll()

      expect(results).toEqual(DATA.slice(0, 2))
    })
  })
})

function blob(
  overrides: Partial<Omit<BlobRecord, 'id'>>,
): Omit<BlobRecord, 'id'> {
  return {
    blockNumber: overrides.blockNumber ?? 1,
    timestamp: overrides.timestamp ?? UnixTime.now(),
    daLayer: overrides.daLayer ?? 'ethereum',
    from: overrides.from ?? '0x0',
    to: overrides.to ?? null,
    topics: overrides.topics ?? null,
    size: overrides.size ?? BigInt(100),
  }
}
