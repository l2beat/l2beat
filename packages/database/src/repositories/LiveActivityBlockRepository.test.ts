import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type LiveActivityBlockRecord,
  LiveActivityBlockRepository,
} from './LiveActivityBlockRepository'

describeDatabase(LiveActivityBlockRepository.name, (db) => {
  const repository = db.liveActivityBlock
  const START = UnixTime.toStartOf(UnixTime.now(), 'hour')

  beforeEach(async () => {
    await repository.deleteAll()
  })

  describe(LiveActivityBlockRepository.prototype.upsertMany.name, () => {
    it('replaces a block fetched again after a reorg', async () => {
      await repository.upsertMany([block('a', 1), block('a', 2)])
      const replaced = { ...block('a', 2), hash: '0xother', count: 7 }

      await repository.upsertMany([replaced])

      expect(await repository.getNewest(ProjectId('a'), 10)).toEqual([
        block('a', 1),
        replaced,
      ])
    })

    it('keeps gas above the 32-bit range', async () => {
      const heavy = { ...block('a', 1), gasUsed: 30_000_000_000 }

      await repository.upsertMany([heavy])

      expect(await repository.getNewest(ProjectId('a'), 1)).toEqual([heavy])
    })
  })

  describe(LiveActivityBlockRepository.prototype.getNewest.name, () => {
    it("returns the project's newest blocks, oldest first", async () => {
      await repository.upsertMany([
        block('a', 1),
        block('a', 2),
        block('a', 3),
        block('b', 4),
      ])

      expect(await repository.getNewest(ProjectId('a'), 2)).toEqual([
        block('a', 2),
        block('a', 3),
      ])
    })
  })

  describe(
    LiveActivityBlockRepository.prototype.getOldestTimestamp.name,
    () => {
      it("returns when the project's oldest block is from", async () => {
        await repository.upsertMany([
          block('b', 1),
          block('a', 2),
          block('a', 3),
        ])

        expect(await repository.getOldestTimestamp(ProjectId('a'))).toEqual(
          block('a', 2).timestamp,
        )
        expect(await repository.getOldestTimestamp(ProjectId('c'))).toEqual(
          undefined,
        )
      })
    },
  )

  describe(
    LiveActivityBlockRepository.prototype.getByProjectNumberRange.name,
    () => {
      it("returns the project's blocks in the range, both ends included", async () => {
        await repository.upsertMany([
          block('a', 1),
          block('a', 2),
          block('a', 4),
          block('a', 5),
          block('b', 3),
        ])

        expect(
          await repository.getByProjectNumberRange(ProjectId('a'), 2, 4),
        ).toEqual([block('a', 2), block('a', 4)])
      })

      // Why: Activity saves a block's unread calls with its counts, so they
      // have to come back with the block, and a block searched with none
      // found must not read as one never searched.
      it('returns the unread calls stored with each block', async () => {
        const unread = {
          kind: 'account' as const,
          contract: '',
          selector: '0x12345678',
          count: 2,
          missed: 0,
          exampleTxHash: '0xa',
          exampleAccount: '0xaccount',
          exampleCalldata: '0x12345678',
        }
        const blocks = [
          { ...block('a', 1), unreadUops: [unread] },
          { ...block('a', 2), unreadUops: [] },
          block('a', 3),
        ]
        await repository.upsertMany(blocks)

        expect(
          await repository.getByProjectNumberRange(ProjectId('a'), 1, 3),
        ).toEqual(blocks)
      })
    },
  )

  describe(LiveActivityBlockRepository.prototype.getRecentBuckets.name, () => {
    it('sums every project in ten-second intervals, its end excluded', async () => {
      await repository.upsertMany([
        { ...block('a', 1), timestamp: START + 9 },
        { ...block('a', 2), timestamp: START + 10, uopsCount: null },
        { ...block('a', 3), timestamp: START + 15 },
        { ...block('b', 4), timestamp: START + 25 },
        { ...block('a', 5), timestamp: START + 30 },
        { ...block('a', 6), timestamp: START - 1 },
      ])

      const rows = await repository.getRecentBuckets(START, START + 30)

      expect(
        rows.sort(
          (x, y) =>
            x.bucket - y.bucket || x.projectId.localeCompare(y.projectId),
        ),
      ).toEqual([
        { projectId: 'a', bucket: 0, count: 10, uops: 11, gas: 1_000_000 },
        { projectId: 'a', bucket: 1, count: 50, uops: 53, gas: 5_000_000 },
        { projectId: 'b', bucket: 2, count: 40, uops: 44, gas: 4_000_000 },
      ])
    })
  })

  describe(LiveActivityBlockRepository.prototype.getProjectBuckets.name, () => {
    it("sums the project's blocks in the range, its ends included, per bucket", async () => {
      const minute = UnixTime.toStartOf(START, 'hour')
      await repository.upsertMany([
        { ...block('a', 1), timestamp: minute + 5 },
        { ...block('a', 2), timestamp: minute + 50, uopsCount: null },
        { ...block('a', 3), timestamp: minute + 70 },
        { ...block('a', 4), timestamp: minute + 120 },
        { ...block('a', 6), timestamp: minute + 121 },
        { ...block('b', 5), timestamp: minute + 10 },
      ])

      expect(
        await repository.getProjectBuckets(
          ProjectId('a'),
          minute,
          minute + 120,
          60,
        ),
      ).toEqual([
        {
          timestamp: minute,
          blocks: 2,
          count: 30,
          uopsCount: 31,
          gasUsed: 3_000_000,
        },
        {
          timestamp: minute + 60,
          blocks: 1,
          count: 30,
          uopsCount: 33,
          gasUsed: 3_000_000,
        },
        {
          timestamp: minute + 120,
          blocks: 1,
          count: 40,
          uopsCount: 44,
          gasUsed: 4_000_000,
        },
      ])
    })
  })

  describe(
    LiveActivityBlockRepository.prototype.getContiguousHoursAfter.name,
    () => {
      it("sums the project's blocks above the number per hour", async () => {
        const hour = UnixTime.toStartOf(START, 'hour')
        await repository.upsertMany([
          { ...block('a', 1), timestamp: hour + 10 },
          { ...block('a', 2), timestamp: hour + 20 },
          { ...block('a', 3), timestamp: hour + 30, uopsCount: null },
          { ...block('a', 4), timestamp: hour + UnixTime.HOUR + 5 },
          { ...block('b', 5), timestamp: hour + 40 },
        ])

        expect(
          await repository.getContiguousHoursAfter(ProjectId('a'), 1),
        ).toEqual([
          {
            timestamp: hour,
            count: 50,
            // Block 3 counts no user operations, so its transactions stand in
            uopsCount: 52,
            lastTimestamp: hour + 30,
          },
          {
            timestamp: hour + UnixTime.HOUR,
            count: 40,
            uopsCount: 44,
            lastTimestamp: hour + UnixTime.HOUR + 5,
          },
        ])
      })

      it('has none when the blocks do not run on from the number', async () => {
        await repository.upsertMany([block('a', 3), block('a', 4)])

        expect(
          await repository.getContiguousHoursAfter(ProjectId('a'), 1),
        ).toEqual([])
      })

      it('has none when the blocks have a gap', async () => {
        await repository.upsertMany([block('a', 2), block('a', 4)])

        expect(
          await repository.getContiguousHoursAfter(ProjectId('a'), 1),
        ).toEqual([])
      })
    },
  )

  describe(
    LiveActivityBlockRepository.prototype.deleteByProjectAfter.name,
    () => {
      it("deletes the project's blocks above the number", async () => {
        await repository.upsertMany([
          block('a', 1),
          block('a', 2),
          block('a', 3),
          block('b', 3),
        ])

        const deleted = await repository.deleteByProjectAfter(ProjectId('a'), 1)

        expect(deleted).toEqual(2)
        expect(await repository.getNewest(ProjectId('a'), 10)).toEqual([
          block('a', 1),
        ])
        expect(await repository.getNewest(ProjectId('b'), 10)).toEqual([
          block('b', 3),
        ])
      })
    },
  )

  describe(LiveActivityBlockRepository.prototype.deleteByProject.name, () => {
    it("deletes only the project's blocks", async () => {
      await repository.upsertMany([block('a', 1), block('b', 1)])

      await repository.deleteByProject(ProjectId('a'))

      expect(await repository.getNewest(ProjectId('a'), 10)).toEqual([])
      expect(await repository.getNewest(ProjectId('b'), 10)).toEqual([
        block('b', 1),
      ])
    })
  })

  describe(LiveActivityBlockRepository.prototype.deleteBefore.name, () => {
    it("deletes every project's blocks before the timestamp", async () => {
      await repository.upsertMany([
        block('a', 1),
        block('a', 2),
        block('b', 1),
        block('b', 3),
      ])

      const deleted = await repository.deleteBefore(block('a', 2).timestamp)

      expect(deleted).toEqual(2)
      expect(await repository.getNewest(ProjectId('a'), 10)).toEqual([
        block('a', 2),
      ])
      expect(await repository.getNewest(ProjectId('b'), 10)).toEqual([
        block('b', 3),
      ])
    })
  })

  function block(projectId: string, number: number): LiveActivityBlockRecord {
    return {
      projectId: ProjectId(projectId),
      number,
      hash: `0x${number}`,
      parentHash: `0x${number - 1}`,
      timestamp: START + number * 12,
      count: number * 10,
      uopsCount: number * 11,
      gasUsed: number * 1_000_000,
    }
  }
})
