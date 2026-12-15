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
    createdBy: 'operator',
    rulesHash: 'rules',
    adjustCountHash: 'adjust',
    commitSha: null,
    note: null,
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

  it('enforces a single active job and checks inclusive overlap with computed jobs', async () => {
    expect(await jobs.findRunnable(projectId)).toEqual(
      await jobs.getById(job.id),
    )
    await jobs.update(job.id, 'queued', { status: 'paused' })
    await expect(jobs.insert({ ...job, id: 'b' })).toBeRejectedWith(/unique/)
    expect(await jobs.findRunnable(projectId)).toEqual(undefined)
    expect(await jobs.update(job.id, 'queued', { status: 'running' })).toEqual(
      false,
    )
    await jobs.update(job.id, 'paused', { status: 'computed' })
    expect(await jobs.hasConflict(projectId, day, day + UnixTime.DAY)).toEqual(
      true,
    )
    expect(
      await jobs.hasConflict(projectId, day + UnixTime.DAY, day + UnixTime.DAY),
    ).toEqual(false)
    await jobs.insert({
      ...job,
      id: 'b',
      firstDay: day + UnixTime.DAY,
      lastDay: day + UnixTime.DAY,
    })
    expect((await jobs.getAll()).length).toEqual(2)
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
    await jobs.update(job.id, 'queued', { status: 'running' })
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
    expect((await days.getProgress())[0]?.nextBlock).toEqual(2)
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
