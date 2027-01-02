import { type InteropBridgeType, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type AggregatedInteropTokenRecord,
  AggregatedInteropTokenRepository,
} from './AggregatedInteropTokenRepository'

describeDatabase(AggregatedInteropTokenRepository.name, (db) => {
  const repository = db.aggregatedInteropToken

  beforeEach(async () => {
    await repository.deleteAll()
    await db.interopAggregateStatus.deleteAll()
  })

  describe(AggregatedInteropTokenRepository.prototype.getAll.name, () => {
    it('returns empty array when no records exist', async () => {
      const result = await repository.getAll()
      expect(result).toEqual([])
    })

    it('returns all records', async () => {
      const records = [
        record({
          id: 'id1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferTypeStats: {
            taxi: { transferCount: 2, totalDurationSum: 90 },
          },
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        }),
        record({
          id: 'id2',
          timestamp: UnixTime(200),
          srcChain: 'arbitrum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        }),
        record({
          id: 'id3',
          timestamp: UnixTime(300),
          srcChain: 'polygon',
          dstChain: 'ethereum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
        }),
      ]

      await repository.insertMany(records)

      const result = await repository.getAll()
      expect(result).toEqualUnsorted(records)
    })
  })

  describe(
    AggregatedInteropTokenRepository.prototype
      .deleteAllButEarliestPromotedPerDayBefore.name,
    () => {
      it('keeps earliest record per day and deletes others before timestamp', async () => {
        // Day 1: timestamps at 100, 200, 300 - should keep 100
        // Day 2: timestamps at 100 + DAY, 200 + DAY - should keep 100 + DAY
        const day1Early = UnixTime(100)
        const day1Mid = UnixTime(200)
        const day1Late = UnixTime(300)
        const day2Early = UnixTime(100 + UnixTime.DAY)
        const day2Mid = UnixTime(200 + UnixTime.DAY)

        const record1 = record({
          id: 'id1',
          timestamp: day1Early,
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const record2 = record({
          id: 'id2',
          timestamp: day1Mid,
          srcChain: 'arbitrum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        const record3 = record({
          id: 'id3',
          timestamp: day1Late,
          srcChain: 'polygon',
          dstChain: 'ethereum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
        })
        const record4 = record({
          id: 'id4',
          timestamp: day2Early,
          srcChain: 'ethereum',
          dstChain: 'polygon',
          abstractTokenId: 'token4',
          transferCount: 2,
          totalDurationSum: 4000,
          volume: 8000,
        })
        const record5 = record({
          id: 'id5',
          timestamp: day2Mid,
          srcChain: 'arbitrum',
          dstChain: 'polygon',
          abstractTokenId: 'token5',
          transferCount: 4,
          totalDurationSum: 5000,
          volume: 9000,
        })
        const records = [record1, record2, record3, record4, record5]

        await repository.insertMany(records)

        const deleted =
          await repository.deleteAllButEarliestPromotedPerDayBefore(
            UnixTime(500 + UnixTime.DAY),
          )
        expect(deleted).toEqual(3) // Should delete record2, record3, record5

        const remaining = await repository.getAll()
        expect(remaining).toEqualUnsorted([record1, record4])
      })

      it('does not delete records at or after the timestamp', async () => {
        const day1Early = UnixTime(100)
        const day1Mid = UnixTime(200)
        const day2Early = UnixTime(100 + UnixTime.DAY)
        const day2Mid = UnixTime(200 + UnixTime.DAY)
        const day3Early = UnixTime(100 + 2 * UnixTime.DAY)

        const record1 = record({
          id: 'id1',
          timestamp: day1Early,
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const record2 = record({
          id: 'id2',
          timestamp: day1Mid,
          srcChain: 'arbitrum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        const record3 = record({
          id: 'id3',
          timestamp: day2Early,
          srcChain: 'polygon',
          dstChain: 'ethereum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
        })
        const record4 = record({
          id: 'id4',
          timestamp: day2Mid,
          srcChain: 'ethereum',
          dstChain: 'polygon',
          abstractTokenId: 'token4',
          transferCount: 2,
          totalDurationSum: 4000,
          volume: 8000,
        })
        const record5 = record({
          id: 'id5',
          timestamp: day3Early,
          srcChain: 'arbitrum',
          dstChain: 'polygon',
          abstractTokenId: 'token5',
          transferCount: 4,
          totalDurationSum: 5000,
          volume: 9000,
        })
        const records = [record1, record2, record3, record4, record5]

        await repository.insertMany(records)

        // Delete before day2Mid (which is 200 + DAY)
        const deleted =
          await repository.deleteAllButEarliestPromotedPerDayBefore(day2Mid)
        // Should delete record2 (day1Mid), but keep record1 (earliest of day1)
        // Should keep record3 (earliest of day2) and record4 (at timestamp boundary)
        // Should keep record5 (after timestamp)
        expect(deleted).toEqual(1)

        const remaining = await repository.getAll()
        expect(remaining).toEqualUnsorted([record1, record3, record4, record5])
      })

      it('returns 0 when no records exist', async () => {
        const deleted =
          await repository.deleteAllButEarliestPromotedPerDayBefore(
            UnixTime(100),
          )
        expect(deleted).toEqual(0)
      })

      it('returns 0 when all records are after timestamp', async () => {
        const day1Early = UnixTime(100 + UnixTime.DAY)
        const day2Early = UnixTime(100 + 2 * UnixTime.DAY)

        await repository.insertMany([
          record({
            id: 'id1',
            timestamp: day1Early,
            srcChain: 'ethereum',
            dstChain: 'arbitrum',
            abstractTokenId: 'token1',
            transferCount: 5,
            totalDurationSum: 1000,
            volume: 5000,
          }),
          record({
            id: 'id2',
            timestamp: day2Early,
            srcChain: 'arbitrum',
            dstChain: 'ethereum',
            abstractTokenId: 'token2',
            transferCount: 3,
            totalDurationSum: 2000,
            volume: 6000,
          }),
        ])

        const deleted =
          await repository.deleteAllButEarliestPromotedPerDayBefore(
            UnixTime(50),
          )
        expect(deleted).toEqual(0)

        const remaining = await repository.getAll()
        expect(remaining).toHaveLength(2)
      })

      it('keeps earliest record when only one record per day exists', async () => {
        const day1Early = UnixTime(100)
        const day2Early = UnixTime(100 + UnixTime.DAY)
        const day3Early = UnixTime(100 + 2 * UnixTime.DAY)

        const record1 = record({
          id: 'id1',
          timestamp: day1Early,
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const record2 = record({
          id: 'id2',
          timestamp: day2Early,
          srcChain: 'arbitrum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        const record3 = record({
          id: 'id3',
          timestamp: day3Early,
          srcChain: 'polygon',
          dstChain: 'ethereum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
        })
        const records = [record1, record2, record3]

        await repository.insertMany(records)

        const deleted =
          await repository.deleteAllButEarliestPromotedPerDayBefore(
            UnixTime(500 + 2 * UnixTime.DAY),
          )
        // All records are earliest of their day, so nothing to delete
        expect(deleted).toEqual(0)

        const remaining = await repository.getAll()
        expect(remaining).toEqualUnsorted(records)
      })

      it('handles multiple records on same day correctly', async () => {
        // All records on the same day
        const day1Early = UnixTime(100)
        const day1Mid = UnixTime(200)
        const day1Late = UnixTime(300)

        const record1 = record({
          id: 'id1',
          timestamp: day1Early,
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const record2 = record({
          id: 'id2',
          timestamp: day1Mid,
          srcChain: 'arbitrum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        const record3 = record({
          id: 'id3',
          timestamp: day1Late,
          srcChain: 'polygon',
          dstChain: 'ethereum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
        })
        const records = [record1, record2, record3]

        await repository.insertMany(records)

        const deleted =
          await repository.deleteAllButEarliestPromotedPerDayBefore(
            UnixTime(500),
          )
        // Should keep earliest (record1), delete others
        expect(deleted).toEqual(2)

        const remaining = await repository.getAll()
        expect(remaining).toEqualUnsorted([record1])
      })
    },
  )

  describe(
    AggregatedInteropTokenRepository.prototype.deleteByTimestamp.name,
    () => {
      it('deletes records with matching timestamp and returns count', async () => {
        const record1 = record({
          id: 'id1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const record2 = record({
          id: 'id2',
          timestamp: UnixTime(200),
          srcChain: 'arbitrum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        const record3 = record({
          id: 'id3',
          timestamp: UnixTime(200),
          srcChain: 'polygon',
          dstChain: 'ethereum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
        })
        const record4 = record({
          id: 'id4',
          timestamp: UnixTime(300),
          srcChain: 'ethereum',
          dstChain: 'polygon',
          abstractTokenId: 'token4',
          transferCount: 2,
          totalDurationSum: 4000,
          volume: 8000,
        })
        const records = [record1, record2, record3, record4]

        await repository.insertMany(records)

        const deleted = await repository.deleteByTimestamp(UnixTime(200))
        expect(deleted).toEqual(2)

        const remaining = await repository.getAll()
        expect(remaining).toEqualUnsorted([record1, record4])
      })

      it('returns 0 when no records match timestamp', async () => {
        await repository.insertMany([
          record({
            id: 'id1',
            timestamp: UnixTime(100),
            srcChain: 'ethereum',
            dstChain: 'arbitrum',
            abstractTokenId: 'token1',
            transferCount: 5,
            totalDurationSum: 1000,
            volume: 5000,
          }),
          record({
            id: 'id2',
            timestamp: UnixTime(200),
            srcChain: 'arbitrum',
            dstChain: 'ethereum',
            abstractTokenId: 'token2',
            transferCount: 3,
            totalDurationSum: 2000,
            volume: 6000,
          }),
        ])

        const deleted = await repository.deleteByTimestamp(UnixTime(300))
        expect(deleted).toEqual(0)

        const remaining = await repository.getAll()
        expect(remaining).toHaveLength(2)
      })

      it('returns 0 when no records exist', async () => {
        const deleted = await repository.deleteByTimestamp(UnixTime(100))
        expect(deleted).toEqual(0)
      })
    },
  )

  describe(
    AggregatedInteropTokenRepository.prototype.getByChainsAndTimestamp.name,
    () => {
      it('returns records matching timestamp, srcChains, dstChains, and bridgeType', async () => {
        const record1 = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
          bridgeType: 'lockAndMint',
        })
        const record2 = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
          bridgeType: 'burnAndMint',
        })
        const record3 = record({
          id: 'protocol1',
          timestamp: UnixTime(200),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
          bridgeType: 'unknown',
        })
        const record4 = record({
          id: 'protocol3',
          timestamp: UnixTime(100),
          srcChain: 'polygon',
          dstChain: 'ethereum',
          abstractTokenId: 'token4',
          transferCount: 2,
          totalDurationSum: 4000,
          volume: 8000,
          bridgeType: 'unknown',
        })
        const records = [record1, record2, record3, record4]

        await repository.insertMany(records)

        const result = await repository.getByChainsAndTimestamp(
          UnixTime(100),
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
          ['lockAndMint'],
        )

        expect(result).toEqualUnsorted([record1])
      })

      it('returns records matching multiple srcChains and dstChains', async () => {
        const record1 = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const record2 = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'arbitrum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        const record3 = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
        })
        const record4 = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'arbitrum',
          dstChain: 'ethereum',
          abstractTokenId: 'token4',
          transferCount: 2,
          totalDurationSum: 4000,
          volume: 8000,
        })
        const records = [record1, record2, record3, record4]

        await repository.insertMany(records)

        const result = await repository.getByChainsAndTimestamp(
          UnixTime(100),
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
        )

        expect(result).toEqualUnsorted([record1, record2, record3, record4])
      })

      it('returns empty array when no records exist', async () => {
        const result = await repository.getByChainsAndTimestamp(
          UnixTime(100),
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
        )

        expect(result).toEqual([])
      })

      it('filters by bridgeType when provided', async () => {
        const record1 = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
          bridgeType: 'lockAndMint',
        })
        const record2 = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
          bridgeType: 'burnAndMint',
        })
        const record3 = record({
          id: 'protocol3',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
          bridgeType: 'lockAndMint',
        })
        const records = [record1, record2, record3]

        await repository.insertMany(records)

        const result = await repository.getByChainsAndTimestamp(
          UnixTime(100),
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
          ['lockAndMint'],
        )

        expect(result).toEqualUnsorted([record1, record3])
      })

      it('filters by protocolIds when provided', async () => {
        const record1 = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const record2 = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        const record3 = record({
          id: 'protocol3',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
        })
        await repository.insertMany([record1, record2, record3])

        const result = await repository.getByChainsAndTimestamp(
          UnixTime(100),
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
          undefined,
          ['protocol1', 'protocol3'],
        )

        expect(result).toEqualUnsorted([record1, record3])
      })

      it('returns all matching records when bridgeType is undefined', async () => {
        const record1 = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
          bridgeType: 'lockAndMint',
        })
        const record2 = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
          bridgeType: 'burnAndMint',
        })
        const records = [record1, record2]

        await repository.insertMany(records)

        const result = await repository.getByChainsAndTimestamp(
          UnixTime(100),
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
        )

        expect(result).toEqualUnsorted([record1, record2])
      })

      it('excludes same-chain transfers by default', async () => {
        const crossChain = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const sameChain = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        await repository.insertMany([crossChain, sameChain])

        const result = await repository.getByChainsAndTimestamp(
          UnixTime(100),
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
        )

        expect(result).toEqual([crossChain])
      })

      it('includes same-chain transfers when includeSameChainTransfers is true', async () => {
        const crossChain = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
        })
        const sameChain = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
        })
        await repository.insertMany([crossChain, sameChain])

        const result = await repository.getByChainsAndTimestamp(
          UnixTime(100),
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
          undefined,
          undefined,
          { includeSameChainTransfers: true },
        )

        expect(result).toEqualUnsorted([crossChain, sameChain])
      })
    },
  )

  describe(
    AggregatedInteropTokenRepository.prototype.getByChainsIdAndTimestamp.name,
    () => {
      it('returns records matching timestamp, id, srcChains, dstChains, and bridgeType', async () => {
        const record1 = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
          bridgeType: 'lockAndMint',
        })
        const record2 = record({
          id: 'protocol2',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
          bridgeType: 'lockAndMint',
        })
        const record3 = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token3',
          transferCount: 7,
          totalDurationSum: 3000,
          volume: 7000,
          bridgeType: 'burnAndMint',
        })
        const records = [record1, record2, record3]

        await repository.insertMany(records)

        const result = await repository.getByChainsIdAndTimestamp(
          UnixTime(100),
          'protocol1',
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
          'lockAndMint',
        )

        expect(result).toEqualUnsorted([record1])
      })

      it('excludes same-chain transfers by default', async () => {
        const crossChain = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
          bridgeType: 'lockAndMint',
        })
        const sameChain = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
          bridgeType: 'lockAndMint',
        })
        await repository.insertMany([crossChain, sameChain])

        const result = await repository.getByChainsIdAndTimestamp(
          UnixTime(100),
          'protocol1',
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
          'lockAndMint',
        )

        expect(result).toEqual([crossChain])
      })

      it('includes same-chain transfers when includeSameChainTransfers is true', async () => {
        const crossChain = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token1',
          transferCount: 5,
          totalDurationSum: 1000,
          volume: 5000,
          bridgeType: 'lockAndMint',
        })
        const sameChain = record({
          id: 'protocol1',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'ethereum',
          abstractTokenId: 'token2',
          transferCount: 3,
          totalDurationSum: 2000,
          volume: 6000,
          bridgeType: 'lockAndMint',
        })
        await repository.insertMany([crossChain, sameChain])

        const result = await repository.getByChainsIdAndTimestamp(
          UnixTime(100),
          'protocol1',
          ['ethereum', 'arbitrum'],
          ['ethereum', 'arbitrum'],
          'lockAndMint',
          { includeSameChainTransfers: true },
        )

        expect(result).toEqualUnsorted([crossChain, sameChain])
      })
    },
  )
  describe(
    AggregatedInteropTokenRepository.prototype.getByTokenChainsAndTimestamp
      .name,
    () => {
      const chains = ['ethereum', 'arbitrum']
      const wanted = {
        id: 'protocol',
        timestamp: UnixTime(100),
        srcChain: 'ethereum',
        dstChain: 'arbitrum',
        abstractTokenId: 'token',
      }

      // Why: the token page builds its numbers from these rows alone, so a
      // missing filter would add other tokens', snapshots' or chains' numbers.
      // How: one distractor per filter, each differing in just that column.
      it('returns only rows of the token, snapshot and chains', async () => {
        await repository.insertMany([
          record(wanted),
          record({ ...wanted, abstractTokenId: 'other' }),
          record({ ...wanted, timestamp: UnixTime(200) }),
          record({ ...wanted, srcChain: 'base' }),
          record({ ...wanted, dstChain: 'base' }),
          record({ ...wanted, dstChain: 'ethereum' }),
        ])

        const result = await repository.getByTokenChainsAndTimestamp(
          'token',
          UnixTime(100),
          chains,
          chains,
        )

        expect(result).toEqual([record(wanted)])
      })

      // Why: ties between protocols go to the first row, so the order must not
      // follow storage. How: insert the lanes in reverse.
      it('orders rows by lane', async () => {
        const lanes = [
          { ...wanted, srcChain: 'arbitrum', dstChain: 'ethereum' },
          { ...wanted, id: 'a' },
          { ...wanted, id: 'b', bridgeType: 'burnAndMint' as const },
          { ...wanted, id: 'b', bridgeType: 'lockAndMint' as const },
        ].map(record)
        await repository.insertMany([...lanes].reverse())

        const result = await repository.getByTokenChainsAndTimestamp(
          'token',
          UnixTime(100),
          chains,
          chains,
        )

        expect(result).toEqual(lanes)
      })

      it('returns nothing for an empty chain list', async () => {
        await repository.insertMany([record(wanted)])

        expect(
          await repository.getByTokenChainsAndTimestamp(
            'token',
            UnixTime(100),
            [],
            chains,
          ),
        ).toEqual([])
      })
    },
  )

  describe(
    AggregatedInteropTokenRepository.prototype
      .getLatestPromotedTimestampForToken.name,
    () => {
      // Snapshots 100-300 are promoted unless a case says otherwise. Each case
      // seeds the expected snapshot plus a newer distractor that would win if
      // the filter named in the case were missing.
      const cases: {
        name: string
        records: Partial<Parameters<typeof record>[0]>[]
        blocked?: UnixTime[]
        upTo?: UnixTime
        expected: UnixTime | undefined
      }[] = [
        {
          name: 'returns the newest promoted snapshot with the token',
          records: [
            { timestamp: UnixTime(100) },
            { timestamp: UnixTime(200) },
            { timestamp: UnixTime(300), abstractTokenId: 'other' },
          ],
          expected: UnixTime(200),
        },
        {
          name: 'skips snapshots that are not promoted',
          records: [{ timestamp: UnixTime(100) }, { timestamp: UnixTime(200) }],
          blocked: [UnixTime(200)],
          expected: UnixTime(100),
        },
        {
          name: 'ignores snapshots after upTo',
          records: [{ timestamp: UnixTime(100) }, { timestamp: UnixTime(200) }],
          upTo: UnixTime(100),
          expected: UnixTime(100),
        },
        {
          name: 'ignores rows outside the chains',
          records: [
            { timestamp: UnixTime(100) },
            { timestamp: UnixTime(200), dstChain: 'base' },
          ],
          expected: UnixTime(100),
        },
        {
          name: 'ignores same-chain rows',
          records: [
            { timestamp: UnixTime(100) },
            { timestamp: UnixTime(200), dstChain: 'ethereum' },
          ],
          expected: UnixTime(100),
        },
        {
          name: 'ignores rows without transfers',
          records: [
            { timestamp: UnixTime(100) },
            { timestamp: UnixTime(200), transferCount: 0 },
          ],
          expected: UnixTime(100),
        },
        {
          name: 'returns undefined when the token was never aggregated',
          records: [{ timestamp: UnixTime(100), abstractTokenId: 'other' }],
          expected: undefined,
        },
      ]

      for (const testCase of cases) {
        it(testCase.name, async () => {
          for (const timestamp of [
            UnixTime(100),
            UnixTime(200),
            UnixTime(300),
          ]) {
            await db.interopAggregateStatus.upsertAuto({
              timestamp,
              status: testCase.blocked?.includes(timestamp)
                ? 'blocked'
                : 'promoted',
            })
          }
          await repository.insertMany(testCase.records.map(tokenRecord))

          const result = await repository.getLatestPromotedTimestampForToken(
            'token',
            {
              upTo: testCase.upTo ?? UnixTime(300),
              sourceChains: ['ethereum', 'arbitrum'],
              destinationChains: ['ethereum', 'arbitrum'],
            },
          )

          expect(result).toEqual(testCase.expected)
        })
      }

      function tokenRecord(
        overrides: Partial<Parameters<typeof record>[0]>,
      ): AggregatedInteropTokenRecord {
        return record({
          id: 'protocol',
          timestamp: UnixTime(100),
          srcChain: 'ethereum',
          dstChain: 'arbitrum',
          abstractTokenId: 'token',
          ...overrides,
        })
      }
    },
  )
})

function record({
  id,
  timestamp,
  srcChain,
  dstChain,
  abstractTokenId,
  transferTypeStats,
  transferCount = 1,
  transfersWithDurationCount = transferCount,
  totalDurationSum = 0,
  bridgeType = 'unknown',
  volume = 1000,
  minTransferValueUsd,
  maxTransferValueUsd,
  mintedValueUsd,
  burnedValueUsd,
}: {
  id: string
  timestamp: UnixTime
  srcChain: string
  dstChain: string
  abstractTokenId: string
  transferTypeStats?: AggregatedInteropTokenRecord['transferTypeStats']
  transferCount?: number
  transfersWithDurationCount?: number
  totalDurationSum?: number
  bridgeType?: InteropBridgeType
  volume?: number
  minTransferValueUsd?: number
  maxTransferValueUsd?: number
  mintedValueUsd?: number
  burnedValueUsd?: number
}): AggregatedInteropTokenRecord {
  return {
    timestamp,
    id,
    bridgeType,
    srcChain,
    dstChain,
    abstractTokenId,
    transferTypeStats,
    transferCount,
    transfersWithDurationCount,
    totalDurationSum,
    volume,
    minTransferValueUsd,
    maxTransferValueUsd,
    mintedValueUsd,
    burnedValueUsd,
  }
}
