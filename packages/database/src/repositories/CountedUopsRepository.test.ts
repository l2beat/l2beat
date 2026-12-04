import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import { CountedUopsRepository } from './CountedUopsRepository'

describeDatabase(CountedUopsRepository.name, (db) => {
  const repository = db.countedUops

  const DAY = UnixTime.toStartOf(UnixTime.now(), 'day') - 3 * UnixTime.DAY

  afterEach(async () => {
    await repository.deleteAll()
  })

  describe(CountedUopsRepository.prototype.addMany.name, () => {
    // Why: a day's blocks are counted in many batches.
    it('adds counts to the stored day', async () => {
      await repository.addMany([{ chain: 'base', timestamp: DAY, count: 3 }])

      await repository.addMany([
        { chain: 'base', timestamp: DAY, count: 2 },
        { chain: 'base', timestamp: DAY + UnixTime.DAY, count: 1 },
      ])

      expect(await repository.getInRange(DAY, DAY + UnixTime.DAY)).toEqual([
        { chain: 'base', timestamp: DAY, count: 5 },
      ])
    })
  })
  describe(CountedUopsRepository.prototype.deleteBefore.name, () => {
    it('deletes the days before the timestamp', async () => {
      await repository.addMany([
        { chain: 'base', timestamp: DAY, count: 1 },
        { chain: 'base', timestamp: DAY + UnixTime.DAY, count: 2 },
      ])

      expect(await repository.deleteBefore(DAY + UnixTime.DAY)).toEqual(1)
      expect(await repository.getInRange(DAY, DAY + 2 * UnixTime.DAY)).toEqual([
        { chain: 'base', timestamp: DAY + UnixTime.DAY, count: 2 },
      ])
    })
  })
})
