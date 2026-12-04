import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type UndecodedUopsRecord,
  UndecodedUopsRepository,
} from './UndecodedUopsRepository'

describeDatabase(UndecodedUopsRepository.name, (db) => {
  const repository = db.undecodedUops

  const DAY = UnixTime.toStartOf(UnixTime.now(), 'day')

  afterEach(async () => {
    await repository.deleteAll()
  })

  describe(UndecodedUopsRepository.prototype.addMany.name, () => {
    // Why: a day's blocks are counted in many batches, and each batch adds
    // its own count for the same chain, day and selector.
    it('adds counts to the stored day and keeps its first example', async () => {
      await repository.addMany([record('base', DAY, '0x12345678', 3, '0xa')])

      await repository.addMany([
        record('base', DAY, '0x12345678', 2, '0xb'),
        record('base', DAY + UnixTime.DAY, '0x12345678', 1, '0xc'),
      ])

      expect(await repository.getSince(DAY)).toEqual([
        record('base', DAY, '0x12345678', 5, '0xa'),
        record('base', DAY + UnixTime.DAY, '0x12345678', 1, '0xc'),
      ])
    })
  })

  describe(UndecodedUopsRepository.prototype.getFirstSeen.name, () => {
    it('returns the first day of each selector on each chain', async () => {
      await repository.addMany([
        record('base', DAY, '0x12345678', 1, '0xa'),
        record('base', DAY + UnixTime.DAY, '0x12345678', 1, '0xb'),
        record('ink', DAY + UnixTime.DAY, '0x12345678', 1, '0xc'),
      ])

      const result = await repository.getFirstSeen()

      expect(result.sort((a, b) => a.chain.localeCompare(b.chain))).toEqual([
        { chain: 'base', selector: '0x12345678', timestamp: DAY },
        { chain: 'ink', selector: '0x12345678', timestamp: DAY + UnixTime.DAY },
      ])
    })
  })
})

function record(
  chain: string,
  timestamp: UnixTime,
  selector: string,
  count: number,
  exampleTxHash: string,
): UndecodedUopsRecord {
  return {
    chain,
    timestamp,
    selector,
    count,
    exampleTxHash,
    exampleBlockNumber: 1,
    exampleAccount: '0xaccount',
    exampleCalldata: '0x12345678',
  }
}
