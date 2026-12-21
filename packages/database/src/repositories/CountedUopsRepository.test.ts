import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import { CountedUopsRepository } from './CountedUopsRepository'

describeDatabase(CountedUopsRepository.name, (db) => {
  const repository = db.countedUops

  const BASE = ProjectId('base')
  const INK = ProjectId('ink')
  const DAY = UnixTime.toStartOf(UnixTime.now(), 'day') - 3 * UnixTime.DAY

  afterEach(async () => {
    await repository.deleteAll()
  })

  describe(CountedUopsRepository.prototype.addMany.name, () => {
    // Why: a day's blocks are counted in many batches.
    it('adds counts to the stored day', async () => {
      await repository.addMany([{ projectId: BASE, timestamp: DAY, count: 3 }])

      await repository.addMany([
        { projectId: BASE, timestamp: DAY, count: 2 },
        { projectId: BASE, timestamp: DAY + UnixTime.DAY, count: 1 },
      ])

      expect(await repository.getInRange(DAY, DAY + UnixTime.DAY)).toEqual([
        { projectId: BASE, timestamp: DAY, count: 5 },
      ])
    })
  })

  describe(CountedUopsRepository.prototype.deleteByProjectFrom.name, () => {
    // Why: Activity counts a project's days again from one day on, and the
    // days before it and other projects are not counted again.
    it("deletes only the project's days from the day on", async () => {
      await repository.addMany([
        { projectId: BASE, timestamp: DAY, count: 1 },
        { projectId: BASE, timestamp: DAY + UnixTime.DAY, count: 2 },
        { projectId: INK, timestamp: DAY + UnixTime.DAY, count: 3 },
      ])

      await repository.deleteByProjectFrom(BASE, DAY + UnixTime.DAY)

      expect(await repository.getInRange(DAY, DAY + 2 * UnixTime.DAY)).toEqual([
        { projectId: BASE, timestamp: DAY, count: 1 },
        { projectId: INK, timestamp: DAY + UnixTime.DAY, count: 3 },
      ])
    })
  })

  describe(CountedUopsRepository.prototype.deleteBefore.name, () => {
    it('deletes the days before the timestamp', async () => {
      await repository.addMany([
        { projectId: BASE, timestamp: DAY, count: 1 },
        { projectId: BASE, timestamp: DAY + UnixTime.DAY, count: 2 },
      ])

      expect(await repository.deleteBefore(DAY + UnixTime.DAY)).toEqual(1)
      expect(await repository.getInRange(DAY, DAY + 2 * UnixTime.DAY)).toEqual([
        { projectId: BASE, timestamp: DAY + UnixTime.DAY, count: 2 },
      ])
    })
  })
})
