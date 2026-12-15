import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import type { UopsBackfillDayRecord } from './UopsBackfillDayRepository'
import { UopsBackfillRepository } from './UopsBackfillRepository'

describeDatabase(UopsBackfillRepository.name, (db) => {
  const jobs = db.uopsBackfill
  const days = db.uopsBackfillDay
  const projectId = ProjectId('base')
  const day = UnixTime(UnixTime.DAY)
  const job = {
    id: 'a',
    projectId,
    firstDay: day,
    lastDay: day,
    allowDecrease: false,
    rulesHash: 'rules',
    adjustCountHash: 'adjust',
    commitSha: 'sha',
  }
  beforeEach(async () => {
    await jobs.insert(job)
  })
  afterEach(async () => {
    await jobs.deleteAll()
    await db.activity.deleteAll()
    await db.hourlyActivity.deleteAll()
    await db.indexerState.deleteAll()
  })

  it('reserves the project until publication and never reuses a declaration ID', async () => {
    expect(await jobs.findActive(projectId)).toEqual(
      await jobs.findById(job.id),
    )
    await expect(jobs.insert({ ...job, id: 'b' })).toBeRejectedWith(/unique/)
    await jobs.update(job.id, 'running', { status: 'computed' })
    await expect(jobs.insert({ ...job, id: 'b' })).toBeRejectedWith(/unique/)
    expect(await jobs.update(job.id, 'running', { status: 'failed' })).toEqual(
      false,
    )
    await jobs.update(job.id, 'computed', { status: 'applied' })
    expect(await jobs.findActive(projectId)).toEqual(undefined)
    await expect(jobs.insert(job)).toBeRejectedWith(/unique/)
    await jobs.insert({ ...job, id: 'b' })
    expect((await jobs.findActive(projectId))?.id).toEqual('b')
  })

  it('persists sums and the cursor together only once, keeping the snapshot', async () => {
    const row: UopsBackfillDayRecord = {
      backfillId: job.id,
      day,
      start: 1,
      end: 3,
      storedCount: 5,
      storedUopsCount: 6,
      count: 0,
      uopsCount: 0,
      nextBlock: 1,
      lastHash: null,
      status: 'pending',
      note: null,
      hours: [
        {
          timestamp: day,
          storedCount: 4,
          storedUopsCount: null,
          count: 0,
          uopsCount: 0,
        },
      ],
    }
    await days.insertMany([row])
    const next = {
      ...row,
      nextBlock: 2,
      lastHash: 'hash',
      count: 1,
      uopsCount: 2,
      hours: row.hours.map((hour) => ({ ...hour, count: 1, uopsCount: 2 })),
    }
    await db.transaction(async () => {
      await jobs.getById(job.id, true)
      expect(await days.checkpoint({ ...next, storedCount: 9 }, 1)).toEqual(
        true,
      )
      expect(await days.checkpoint(row, 1)).toEqual(false)
    })
    expect(await days.getByBackfillId(job.id)).toEqual([next])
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
      expect(await db.activity.lockRange(projectId, day, day)).toEqual([
        activity,
      ])
      expect(await db.hourlyActivity.lockRange(projectId, day, day)).toEqual([
        hour,
      ])
      expect(await db.activity.updateUopsCount(projectId, day, 7)).toEqual(true)
      expect(
        await db.hourlyActivity.updateUopsCount(projectId, day, null),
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
    ).toEqual([{ ...hour, uopsCount: null }])
  })
})
