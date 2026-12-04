import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type UnreadUopsRecord,
  UnreadUopsRepository,
} from './UnreadUopsRepository'

describeDatabase(UnreadUopsRepository.name, (db) => {
  const repository = db.unreadUops

  const DAY = UnixTime.toStartOf(UnixTime.now(), 'day') - 3 * UnixTime.DAY

  afterEach(async () => {
    await repository.deleteAll()
  })

  describe(UnreadUopsRepository.prototype.addMany.name, () => {
    // Why: a day's blocks are counted in many batches, and each batch adds
    // its own count for the same method on the same day.
    it('adds counts to the stored day and keeps its first example', async () => {
      await repository.addMany([record({ count: 3, exampleTxHash: '0xa' })])

      await repository.addMany([
        record({ count: 2, exampleTxHash: '0xb' }),
        record({ timestamp: DAY + UnixTime.DAY, exampleTxHash: '0xc' }),
      ])

      expect(await repository.getInRange(DAY, DAY + 2 * UnixTime.DAY)).toEqual([
        record({ count: 5, exampleTxHash: '0xa' }),
        record({ timestamp: DAY + UnixTime.DAY, exampleTxHash: '0xc' }),
      ])
    })

    // Why: an example too long to keep is stored without calldata, and the
    // back office needs calldata to suggest a rule.
    it('replaces an example without calldata by one with it', async () => {
      await repository.addMany([
        record({ exampleTxHash: '0xa', exampleCalldata: null }),
      ])

      await repository.addMany([record({ exampleTxHash: '0xb' })])

      expect(await repository.getInRange(DAY, DAY + UnixTime.DAY)).toEqual([
        record({ count: 2, exampleTxHash: '0xb' }),
      ])
    })

    // Why: the share of a contract gap is what its batches held beyond the
    // one each counted as, summed over every batch of the day.
    it('adds the entries of the batches to the stored day', async () => {
      await repository.addMany([
        record({ kind: 'contract', contract: '0x1', count: 1, entries: 4 }),
      ])

      await repository.addMany([
        record({ kind: 'contract', contract: '0x1', count: 2, entries: 7 }),
      ])

      const [result] = await repository.getInRange(DAY, DAY + UnixTime.DAY)
      expect([result?.count, result?.entries]).toEqual([3, 11])
    })

    it('keeps two contracts that share a method apart', async () => {
      await repository.addMany([
        record({ kind: 'contract', contract: '0x1' }),
        record({ kind: 'contract', contract: '0x2' }),
      ])

      const result = await repository.getInRange(DAY, DAY + UnixTime.DAY)

      expect(result.map((r) => r.contract).sort()).toEqual(['0x1', '0x2'])
    })
  })

  describe(UnreadUopsRepository.prototype.getFirstSeen.name, () => {
    it('returns the first day of each method on each chain', async () => {
      await repository.addMany([
        record({}),
        record({ timestamp: DAY + UnixTime.DAY }),
        record({ chain: 'ink', timestamp: DAY + UnixTime.DAY }),
      ])

      const result = await repository.getFirstSeen()

      expect(result.sort((a, b) => a.chain.localeCompare(b.chain))).toEqual([
        {
          chain: 'base',
          kind: 'account',
          contract: '',
          selector: '0x12345678',
          timestamp: DAY,
        },
        {
          chain: 'ink',
          kind: 'account',
          contract: '',
          selector: '0x12345678',
          timestamp: DAY + UnixTime.DAY,
        },
      ])
    })
  })

  describe(UnreadUopsRepository.prototype.deleteBefore.name, () => {
    it('deletes the days before the timestamp', async () => {
      await repository.addMany([
        record({ timestamp: DAY }),
        record({ timestamp: DAY + UnixTime.DAY }),
      ])

      expect(await repository.deleteBefore(DAY + UnixTime.DAY)).toEqual(1)
      expect(
        (await repository.getInRange(DAY, DAY + 2 * UnixTime.DAY)).map(
          (r) => r.timestamp,
        ),
      ).toEqual([DAY + UnixTime.DAY])
    })
  })

  function record(overrides: Partial<UnreadUopsRecord>): UnreadUopsRecord {
    return {
      chain: 'base',
      timestamp: DAY,
      kind: 'account',
      contract: '',
      selector: '0x12345678',
      count: 1,
      entries: 0,
      exampleTxHash: '0xa',
      exampleBlockNumber: 1,
      exampleAccount: '0xaccount',
      exampleCalldata: '0x12345678',
      ...overrides,
    }
  }
})
