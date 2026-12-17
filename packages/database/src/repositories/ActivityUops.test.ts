import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'

describeDatabase('Activity UOPS updates', (db) => {
  const projectId = ProjectId('base')
  const day = UnixTime.toStartOf(UnixTime.now(), 'day')
  afterEach(async () => {
    await db.activity.deleteAll()
    await db.hourlyActivity.deleteAll()
    await db.indexerState.deleteAll()
  })
  it('locks a closed UTC range and updates only existing UOPS', async () => {
    const hour = { projectId, timestamp: day, count: 4, uopsCount: 5 }
    const activity = { ...hour, start: 1, end: 2 }
    await db.activity.addMany([activity])
    await db.hourlyActivity.addMany([
      hour,
      { ...hour, timestamp: day + UnixTime.DAY },
    ])
    await db.indexerState.upsert({ indexerId: 'test', safeHeight: 3 })
    await db.transaction(async () => {
      expect(await db.indexerState.lockSafeHeight('test')).toEqual(3)
      expect(await db.activity.lockDay(projectId, day)).toEqual([activity])
      expect(await db.hourlyActivity.lockDay(projectId, day)).toEqual([hour])
      expect(await db.activity.updateUopsCount(projectId, day, 7)).toEqual(true)
      expect(
        await db.hourlyActivity.updateUopsCount(projectId, day, 8),
      ).toEqual(true)
      expect(
        await db.activity.updateUopsCount(projectId, day + UnixTime.DAY, 7),
      ).toEqual(false)
    })
    expect(await db.activity.getAll()).toEqual([{ ...activity, uopsCount: 7 }])
    expect(
      await db.hourlyActivity.getByProjectsAndTimeRange(
        [projectId],
        [day, day],
      ),
    ).toEqual([{ ...hour, uopsCount: 8 }])
  })
})
