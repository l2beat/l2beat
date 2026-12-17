import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type PrivacyFlowEventRecord,
  PrivacyFlowEventRepository,
} from './PrivacyFlowEventRepository'

describeDatabase(PrivacyFlowEventRepository.name, (db) => {
  const repository = db.privacyFlowEvent

  const START = UnixTime.now()

  beforeEach(async () => {
    await repository.deleteAll()
  })

  describe(PrivacyFlowEventRepository.prototype.upsertMany.name, () => {
    it('adds new rows', async () => {
      const records = [
        flowEvent('a', START, 100, 'deposit', 1, 100n),
        flowEvent('a', START, 101, 'withdrawal', 1, 50n),
      ]

      const inserted = await repository.upsertMany(records)
      expect(inserted).toEqual(2)

      const result = await repository.getAll()
      expect(result).toEqualUnsorted(records)
    })

    it('handles empty array', async () => {
      const inserted = await repository.upsertMany([])
      expect(inserted).toEqual(0)
    })

    it('updates existing records on conflict', async () => {
      const initialRecords = [flowEvent('a', START, 100, 'deposit', 1, 100n)]

      await repository.upsertMany(initialRecords)

      const updatedRecords = [
        {
          ...initialRecords[0]!,
          count: 2,
          amount: 200n,
        },
      ]

      const inserted = await repository.upsertMany(updatedRecords)
      expect(inserted).toEqual(1)

      const result = await repository.getAll()
      expect(result).toEqualUnsorted(updatedRecords)
    })
  })

  describe(
    PrivacyFlowEventRepository.prototype.getBucketedByProjectIds.name,
    () => {
      it('aggregates daily deposits and withdrawals', async () => {
        const records = [
          flowEvent('proj-a', START, 100, 'deposit', 1, 100n, 100),
          flowEvent('proj-a', START, 101, 'deposit', 2, 200n, 200),
          flowEvent('proj-a', START, 102, 'withdrawal', 1, 50n, 50),
          flowEvent('proj-b', START, 103, 'deposit', 1, 300n, 300),
        ]

        await repository.upsertMany(records)

        const result = await repository.getBucketedByProjectIds(
          ['proj-a'],
          START,
          START + UnixTime.DAY,
          'day',
        )

        expect(result).toEqualUnsorted([
          {
            projectId: 'proj-a',
            bucketId: 'bucket',
            timestamp: UnixTime.toStartOf(START, 'day'),
            depositCount: 3,
            withdrawalCount: 1,
            depositAmount: 300n,
            withdrawalAmount: 50n,
            depositValueUsd: 300,
            withdrawalValueUsd: 50,
          },
        ])
      })

      it('aligns hour and six-hour buckets to UTC', async () => {
        const day = UnixTime.toStartOf(START, 'day')
        await repository.upsertMany([
          flowEvent('proj-a', day + 5 * UnixTime.HOUR, 100, 'deposit', 1, 1n),
          flowEvent(
            'proj-a',
            day + 5 * UnixTime.HOUR + 59 * UnixTime.MINUTE,
            101,
            'deposit',
            1,
            1n,
          ),
          flowEvent('proj-a', day + 6 * UnixTime.HOUR, 102, 'deposit', 1, 1n),
        ])

        const hourly = await repository.getBucketedByProjectIds(
          ['proj-a'],
          day,
          day + UnixTime.DAY,
          'hour',
        )
        expect(hourly.map((row) => [row.timestamp, row.depositCount])).toEqual([
          [day + 5 * UnixTime.HOUR, 2],
          [day + 6 * UnixTime.HOUR, 1],
        ])

        const sixHourly = await repository.getBucketedByProjectIds(
          ['proj-a'],
          day,
          day + UnixTime.DAY,
          'six hours',
        )
        expect(
          sixHourly.map((row) => [row.timestamp, row.depositCount]),
        ).toEqual([
          [day, 2],
          [day + 6 * UnixTime.HOUR, 1],
        ])
      })

      it('returns empty array when no data', async () => {
        const result = await repository.getBucketedByProjectIds(
          ['proj-a'],
          START,
          START,
          'day',
        )
        expect(result).toEqual([])
      })

      it('returns empty array when projectIds is empty', async () => {
        await repository.upsertMany([
          flowEvent('proj-a', START, 100, 'deposit', 1, 100n),
        ])
        const result = await repository.getBucketedByProjectIds(
          [],
          START,
          START,
          'day',
        )
        expect(result).toEqual([])
      })
    },
  )

  describe(
    PrivacyFlowEventRepository.prototype.getNonZeroDepositCount.name,
    () => {
      it('counts deposits into the given project buckets within the half-open window', async () => {
        await repository.upsertMany([
          flowEvent('proj-a', UnixTime(START - 1), 100, 'deposit', 1, 1n),
          flowEvent('proj-a', START, 101, 'deposit', 1, 1n),
          flowEvent('proj-a', START, 102, 'deposit', 2, 1n),
          flowEvent('proj-a', START, 103, 'withdrawal', 1, 1n),
          flowEvent(
            'proj-a',
            UnixTime(START + UnixTime.DAY),
            104,
            'deposit',
            1,
            1n,
          ),
          flowEvent('proj-b', START, 105, 'deposit', 1, 1n),
          {
            ...flowEvent('proj-a', START, 106, 'deposit', 1, 1n),
            bucketId: 'other',
          },
        ])

        const result = await repository.getNonZeroDepositCount(
          'proj-a',
          ['bucket'],
          START,
          UnixTime(START + UnixTime.DAY),
        )

        expect(result).toEqual(3)
      })

      it('leaves out zero-amount deposits', async () => {
        await repository.upsertMany([
          flowEvent('proj-a', START, 100, 'deposit', 1, 1n),
          flowEvent('proj-a', START, 101, 'deposit', 1, 0n),
        ])

        const result = await repository.getNonZeroDepositCount(
          'proj-a',
          ['bucket'],
          START,
          UnixTime(START + UnixTime.DAY),
        )

        expect(result).toEqual(1)
      })
    },
  )

  describe(
    PrivacyFlowEventRepository.prototype.deleteByConfigInBlockRange.name,
    () => {
      it('deletes records in block range', async () => {
        const records = [
          flowEvent('a', START, 100, 'deposit', 1, 100n),
          flowEvent('a', START, 101, 'deposit', 1, 200n),
          flowEvent('a', START, 102, 'deposit', 1, 300n),
          flowEvent('b', START, 101, 'deposit', 1, 400n, 0, 'b'.repeat(12)),
        ]

        await repository.upsertMany(records)

        const deleted = await repository.deleteByConfigInBlockRange(
          'a'.repeat(12),
          100,
          101,
        )

        expect(deleted).toEqual(2)

        const result = await repository.getAll()
        expect(result).toEqualUnsorted([records[2]!, records[3]!])
      })
    },
  )

  describe(
    PrivacyFlowEventRepository.prototype.deleteByConfigInTimeRange.name,
    () => {
      it('deletes records in timestamp range', async () => {
        const records = [
          flowEvent('a', START, 100, 'deposit', 1, 100n),
          flowEvent('a', UnixTime(START + 1), 101, 'deposit', 1, 200n),
          flowEvent('a', UnixTime(START + 2), 102, 'deposit', 1, 300n),
          flowEvent(
            'b',
            UnixTime(START + 1),
            103,
            'deposit',
            1,
            400n,
            0,
            'b'.repeat(12),
          ),
        ]

        await repository.upsertMany(records)

        const deleted = await repository.deleteByConfigInTimeRange(
          'a'.repeat(12),
          START,
          UnixTime(START + 1),
        )

        expect(deleted).toEqual(2)

        const result = await repository.getAll()
        expect(result).toEqualUnsorted([records[2]!, records[3]!])
      })
    },
  )

  describe(
    PrivacyFlowEventRepository.prototype.getBucketTotalsByProjectIds.name,
    () => {
      it('aggregates totals by bucket', async () => {
        const records = [
          flowEvent('proj-a', START, 100, 'deposit', 1, 100n, 100),
          flowEvent('proj-a', START, 101, 'deposit', 2, 200n, 200),
          flowEvent('proj-a', START, 102, 'withdrawal', 1, 50n, 50),
          flowEvent(
            'proj-a',
            START,
            103,
            'deposit',
            1,
            300n,
            300,
            'a'.repeat(12),
            0,
            'bucket-2',
          ),
          flowEvent('proj-b', START, 104, 'deposit', 1, 400n, 400),
        ]

        await repository.upsertMany(records)

        const result = await repository.getBucketTotalsByProjectIds(['proj-a'])

        expect(result).toEqualUnsorted([
          {
            projectId: 'proj-a',
            bucketId: 'bucket',
            depositCount: 3,
            withdrawalCount: 1,
            depositAmount: 300n,
            withdrawalAmount: 50n,
            depositValueUsd: 300,
            withdrawalValueUsd: 50,
          },
          {
            projectId: 'proj-a',
            bucketId: 'bucket-2',
            depositCount: 1,
            withdrawalCount: 0,
            depositAmount: 300n,
            withdrawalAmount: 0n,
            depositValueUsd: 300,
            withdrawalValueUsd: 0,
          },
        ])
      })

      it('keeps a small value next to a large one', async () => {
        // Both fit a `real` exactly, but their float4 sum drops the 1:
        // at 2^24 the next float4 is 2 away.
        await repository.upsertMany([
          flowEvent('proj-a', START, 100, 'deposit', 1, 1n, 2 ** 24),
          flowEvent('proj-a', START, 101, 'deposit', 1, 1n, 1),
        ])

        const [result] = await repository.getBucketTotalsByProjectIds([
          'proj-a',
        ])

        expect(result?.depositValueUsd).toEqual(2 ** 24 + 1)
      })

      it('returns empty array when projectIds is empty', async () => {
        const result = await repository.getBucketTotalsByProjectIds([])
        expect(result).toEqual([])
      })
    },
  )

  describe(
    PrivacyFlowEventRepository.prototype.getDepositCountsByTimestamp.name,
    () => {
      it('counts the deposits of the project per timestamp, oldest first', async () => {
        await repository.upsertMany([
          flowEvent('proj-a', UnixTime(START + 2), 102, 'deposit', 1, 100n),
          flowEvent('proj-a', START, 100, 'deposit', 1, 100n),
          flowEvent('proj-a', START, 100, 'deposit', 2, 100n, 0, undefined, 1),
          flowEvent('proj-a', UnixTime(START + 1), 101, 'withdrawal', 1, 100n),
          flowEvent('proj-b', UnixTime(START + 1), 103, 'deposit', 1, 100n),
        ])

        expect(await repository.getDepositCountsByTimestamp('proj-a')).toEqual([
          { timestamp: START, count: 3 },
          { timestamp: UnixTime(START + 2), count: 1 },
        ])
      })

      it('returns nothing without deposits', async () => {
        expect(await repository.getDepositCountsByTimestamp('proj-a')).toEqual(
          [],
        )
      })
    },
  )

  describe(
    PrivacyFlowEventRepository.prototype.getLatestTimestampByProjectIds.name,
    () => {
      it('returns latest timestamp', async () => {
        const records = [
          flowEvent('proj-a', START, 100, 'deposit', 1, 100n),
          flowEvent('proj-a', UnixTime(START + 1), 101, 'deposit', 1, 100n),
        ]

        await repository.upsertMany(records)

        const result = await repository.getLatestTimestampByProjectIds([
          'proj-a',
        ])

        expect(result).toEqual(UnixTime(START + 1))
      })

      it('returns undefined when no data', async () => {
        const result = await repository.getLatestTimestampByProjectIds([
          'proj-a',
        ])
        expect(result).toEqual(undefined)
      })

      it('returns undefined when projectIds is empty', async () => {
        const result = await repository.getLatestTimestampByProjectIds([])
        expect(result).toEqual(undefined)
      })
    },
  )

  describe(
    PrivacyFlowEventRepository.prototype.getFirstTimestampByProjectIds.name,
    () => {
      it('returns the earliest timestamp for the project', async () => {
        await repository.upsertMany([
          flowEvent('proj-a', UnixTime(START + 1), 101, 'deposit', 1, 100n),
          flowEvent('proj-a', START, 100, 'deposit', 1, 100n),
        ])

        const result = await repository.getFirstTimestampByProjectIds([
          'proj-a',
        ])

        expect(result).toEqual(START)
      })

      it('considers all given projects', async () => {
        await repository.upsertMany([
          flowEvent('proj-a', START, 100, 'deposit', 1, 100n),
          flowEvent('proj-b', UnixTime(START - 5), 99, 'deposit', 1, 100n),
        ])

        const result = await repository.getFirstTimestampByProjectIds([
          'proj-a',
          'proj-b',
        ])

        expect(result).toEqual(UnixTime(START - 5))
      })

      it('returns undefined when no data', async () => {
        const result = await repository.getFirstTimestampByProjectIds([
          'proj-a',
        ])
        expect(result).toEqual(undefined)
      })

      it('returns undefined when projectIds is empty', async () => {
        await repository.upsertMany([
          flowEvent('proj-a', START, 100, 'deposit', 1, 100n),
        ])
        const result = await repository.getFirstTimestampByProjectIds([])
        expect(result).toEqual(undefined)
      })
    },
  )

  describe(PrivacyFlowEventRepository.prototype.getByTimeRange.name, () => {
    it('reads the projects from the start to before the end, newest first', async () => {
      await repository.upsertMany([
        flowEvent('a', START - 1, 1, 'deposit', 1, 1n),
        flowEvent('a', START, 2, 'deposit', 1, 1n),
        flowEvent('b', START + 1, 3, 'withdrawal', 1, 1n),
        flowEvent('c', START + 1, 4, 'deposit', 1, 1n),
        flowEvent('a', START + 2, 5, 'deposit', 1, 1n),
      ])

      const result = await repository.getByTimeRange(
        ['a', 'b'],
        START,
        START + 2,
      )

      expect(result.map((r) => r.blockNumber)).toEqual([3, 2])
    })
  })

  describe(PrivacyFlowEventRepository.prototype.getPage.name, () => {
    const read = (options: Partial<Parameters<typeof repository.getPage>[0]>) =>
      repository.getPage({
        projectIds: ['a', 'b'],
        toExclusive: START + 1000,
        limit: 2,
        ...options,
      })
    const blocks = (records: PrivacyFlowEventRecord[]) =>
      records.map((r) => r.blockNumber)

    it('goes through every row once, newest first across projects', async () => {
      await repository.upsertMany([
        flowEvent('a', START, 1, 'deposit', 1, 1n),
        flowEvent('b', START + 1, 2, 'deposit', 1, 1n),
        // One block, so only the hash tells them apart
        flowEvent('a', START + 2, 3, 'deposit', 1, 1n),
        flowEvent('b', START + 2, 4, 'deposit', 1, 1n),
        flowEvent('a', START + 2, 5, 'deposit', 1, 1n),
        flowEvent('c', START + 3, 6, 'deposit', 1, 1n),
      ])

      const first = await read({})
      const second = await read({ cursor: first.at(-1) })
      const third = await read({ cursor: second.at(-1) })

      expect([first, second, third].map(blocks)).toEqual([[5, 4], [3, 2], [1]])
    })

    it('reads one direction, up to a time', async () => {
      await repository.upsertMany([
        flowEvent('a', START, 1, 'withdrawal', 1, 1n),
        flowEvent('a', START + 1, 2, 'deposit', 1, 1n),
        flowEvent('a', START + 2, 3, 'withdrawal', 1, 1n),
      ])

      const result = await read({
        direction: 'withdrawal',
        toExclusive: START + 2,
      })

      expect(blocks(result)).toEqual([1])
    })
  })

  describe(PrivacyFlowEventRepository.prototype.deleteAll.name, () => {
    it('deletes all rows', async () => {
      await repository.upsertMany([
        flowEvent('a', START, 100, 'deposit', 1, 100n),
      ])
      await repository.deleteAll()

      const result = await repository.getAll()
      expect(result).toEqual([])
    })
  })

  afterEach(async () => {
    await repository.deleteAll()
  })
})

function flowEvent(
  projectId: string,
  timestamp: UnixTime,
  blockNumber: number,
  direction: 'deposit' | 'withdrawal',
  count: number,
  amount: bigint,
  valueUsd = 0,
  configurationId = 'a'.repeat(12),
  logIndex?: number,
  bucketId = 'bucket',
): PrivacyFlowEventRecord {
  return {
    configurationId,
    projectId,
    bucketId,
    chain: 'ethereum',
    direction,
    timestamp,
    blockNumber,
    txHash: `0x${blockNumber.toString(16).padStart(64, '0')}`,
    logIndex: logIndex ?? blockNumber,
    count,
    amount,
    priceId: 'ethereum',
    valueUsd,
  }
}
