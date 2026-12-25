import { createTrackedTxId } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  RealTimeLivenessRepository,
} from './RealTimeLivenessRepository'

describeDatabase(RealTimeLivenessRepository.name, (db) => {
  const repository = db.realTimeLiveness

  const txIdA = createTrackedTxId.random()
  const txIdB = createTrackedTxId.random()
  const txIdC = createTrackedTxId.random()

  const START = UnixTime.now()
  const DATA = [
    {
      timestamp: START - 1 * UnixTime.HOUR,
      blockNumber: 12345,
      txHash: '0x1234567890abcdef',
      configurationId: txIdA,
      groupingKey: undefined,
    },
    {
      timestamp: START - 2 * UnixTime.HOUR,
      blockNumber: 12340,
      txHash: '0xabcdef1234567890',
      configurationId: txIdA,
      groupingKey: undefined,
    },
    {
      timestamp: START - 3 * UnixTime.HOUR,
      blockNumber: 12346,
      txHash: '0xabcdef1234567890',
      configurationId: txIdB,
      groupingKey: undefined,
    },
    {
      timestamp: START - 3 * UnixTime.HOUR,
      blockNumber: 12347,
      txHash: '0x12345678901abcdef',
      configurationId: txIdC,
      groupingKey: undefined,
    },
  ]

  beforeEach(async function () {
    this.timeout(10000)

    await repository.deleteAll()
    await repository.upsertMany(DATA)
  })

  describe(RealTimeLivenessRepository.prototype.upsertMany.name, () => {
    it('only new rows', async () => {
      const newRows = [
        {
          timestamp: START - 5 * UnixTime.HOUR,
          blockNumber: 12349,
          txHash: '0x1234567890abcdef1',
          configurationId: txIdA,
          groupingKey: undefined,
        },
        {
          timestamp: START - 6 * UnixTime.HOUR,
          blockNumber: 12350,
          txHash: '0xabcdef1234567892',
          configurationId: txIdA,
          groupingKey: undefined,
        },
      ]
      await repository.upsertMany(newRows)

      const results = await repository.getAll()
      expect(results).toEqualUnsorted([
        ...DATA.map((e) => ({
          ...e,
        })),
        ...newRows,
      ])
    })

    it('update on conflict', async () => {
      const newRows = [
        {
          timestamp: START - 4 * UnixTime.HOUR,
          blockNumber: 12348,
          txHash: '0xabcdef1234567890',
          configurationId: txIdB,
          groupingKey: undefined,
        },
        {
          timestamp: START - 4 * UnixTime.HOUR,
          blockNumber: 12349,
          txHash: '0x12345678901abcdef',
          configurationId: txIdC,
          groupingKey: undefined,
        },
      ]
      await repository.upsertMany(newRows)

      const results = await repository.getAll()
      expect(results).toEqualUnsorted([DATA[0]!, DATA[1]!, ...newRows])
    })

    it('keeps the earliest transaction for each grouping key', async () => {
      const grouped = [
        {
          timestamp: START - 4 * UnixTime.MINUTE,
          blockNumber: 20,
          txHash: '0xgrouped-later',
          configurationId: txIdA,
          groupingKey: 'epoch-1',
        },
        {
          timestamp: START - 5 * UnixTime.MINUTE,
          blockNumber: 10,
          txHash: '0xgrouped-earlier',
          configurationId: txIdA,
          groupingKey: 'epoch-1',
        },
        {
          timestamp: START - 3 * UnixTime.MINUTE,
          blockNumber: 30,
          txHash: '0xgrouped-other-config',
          configurationId: txIdB,
          groupingKey: 'epoch-1',
        },
      ]

      await repository.upsertMany(grouped)

      const results = await repository.getAll()
      expect(results).toEqualUnsorted([...DATA, grouped[1]!, grouped[2]!])
    })

    it('replaces a grouped transaction only when an earlier one arrives', async () => {
      const first = {
        timestamp: START - 4 * UnixTime.MINUTE,
        blockNumber: 20,
        txHash: '0xgrouped-first',
        configurationId: txIdA,
        groupingKey: 'epoch-1',
      }
      const earlier = {
        ...first,
        timestamp: START - 5 * UnixTime.MINUTE,
        blockNumber: 10,
        txHash: '0xgrouped-earlier',
      }
      const later = {
        ...first,
        timestamp: START - 3 * UnixTime.MINUTE,
        blockNumber: 30,
        txHash: '0xgrouped-later',
      }

      await repository.upsertMany([first])
      await repository.upsertMany([earlier])
      await repository.upsertMany([later])

      const results = await repository.getAll()
      expect(results).toEqualUnsorted([...DATA, earlier])
    })
  })

  describe(RealTimeLivenessRepository.prototype.getLatestRecords.name, () => {
    it('should return latest records', async () => {
      const results = await repository.getLatestRecords([txIdA, txIdB, txIdC])

      expect(results).toEqualUnsorted([DATA[0]!, DATA[2]!, DATA[3]!])
    })

    it('should return only the requested configurations', async () => {
      const results = await repository.getLatestRecords([txIdA, 'missing'])

      expect(results).toEqual([DATA[0]!])
    })
  })
})
