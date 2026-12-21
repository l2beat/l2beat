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
    await db.indexerConfiguration.deleteAll()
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

  it('finds the last day whose blocks all lie below a height', async () => {
    const row = { projectId, count: 1, uopsCount: 1 }
    await db.activity.addMany([
      { ...row, timestamp: day - UnixTime.DAY, start: 1, end: 2 },
      { ...row, timestamp: day, start: 3, end: 5 },
      {
        ...row,
        projectId: ProjectId('other'),
        timestamp: day,
        start: 1,
        end: 1,
      },
    ])
    const last = (block: number) =>
      db.activity.getLastDayEndingBefore(projectId, block)
    expect(await last(2)).toEqual(undefined)
    // The live indexer can still add blocks to a day it has only reached
    expect(await last(5)).toEqual(day - UnixTime.DAY)
    expect(await last(6)).toEqual(day)
  })

  // Why: a row lock does not stop an insert, and the locking statement
  // cannot see a row committed while it waited.
  // Why: the first writer of an indexer has no row to lock, so a row lock
  // would let two of them through at once.
  it('reads the first configuration, added while it waited for the lock', async () => {
    const config = (id: string) => ({
      id: id.repeat(12),
      indexerId: 'indexer',
      properties: '',
      currentHeight: null,
      minHeight: 1,
      maxHeight: 2,
    })
    await db.indexerConfiguration.insertMany([
      { ...config('c'), indexerId: 'other' },
    ])
    let locked = () => {}
    let release = () => {}
    const isLocked = new Promise<void>((resolve) => (locked = resolve))
    const mayInsert = new Promise<void>((resolve) => (release = resolve))
    const writer = db.transaction(async () => {
      await db.indexerConfiguration.lockByIndexerId('indexer')
      locked()
      await mayInsert
      await db.indexerConfiguration.insertMany([config('b')])
    })
    await isLocked
    const reader = db.transaction(() =>
      db.indexerConfiguration.lockByIndexerId('indexer'),
    )
    // Long enough for the reader to reach the lock and wait on it
    await new Promise((resolve) => setTimeout(resolve, 200))
    release()
    await writer
    expect((await reader).map((c) => c.id)).toEqual(['b'.repeat(12)])
  })

  it('keeps one checkpoint per project, the latest', async () => {
    const checkpoint = {
      projectId: 'base',
      key: 'a',
      nextBlock: 5,
      state: '{}',
    }
    await db.uopsBackfillCheckpoint.upsert(checkpoint)
    await db.uopsBackfillCheckpoint.upsert({
      ...checkpoint,
      projectId: 'other',
    })
    await db.uopsBackfillCheckpoint.upsert({
      ...checkpoint,
      key: 'b',
      nextBlock: 9,
    })
    expect(await db.uopsBackfillCheckpoint.findByProjectId('base')).toEqual({
      ...checkpoint,
      key: 'b',
      nextBlock: 9,
    })
    // A checkpoint past the block belongs to a later day
    expect(await db.uopsBackfillCheckpoint.deleteUpTo('base', 8)).toEqual(0)
    expect(await db.uopsBackfillCheckpoint.deleteUpTo('base', 9)).toEqual(1)
    expect(await db.uopsBackfillCheckpoint.findByProjectId('base')).toEqual(
      undefined,
    )
    expect(await db.uopsBackfillCheckpoint.deleteAll()).toEqual(1)
  })

  it('moves a checkpoint back only under another key', async () => {
    const ahead = {
      projectId: 'base',
      key: 'a',
      nextBlock: 310,
      state: '{"blocks":310}',
    }
    await db.uopsBackfillCheckpoint.upsert(ahead)
    // A slower deployment recounting the same day
    await db.uopsBackfillCheckpoint.upsert({
      ...ahead,
      nextBlock: 110,
      state: '{"blocks":110}',
    })
    expect(await db.uopsBackfillCheckpoint.findByProjectId('base')).toEqual(
      ahead,
    )

    const further = { ...ahead, nextBlock: 410, state: '{"blocks":410}' }
    await db.uopsBackfillCheckpoint.upsert(further)
    expect(await db.uopsBackfillCheckpoint.findByProjectId('base')).toEqual(
      further,
    )

    // Another day or other rules start over, wherever the old key had got
    const restarted = { ...ahead, key: 'b', nextBlock: 110, state: '{}' }
    await db.uopsBackfillCheckpoint.upsert(restarted)
    expect(await db.uopsBackfillCheckpoint.findByProjectId('base')).toEqual(
      restarted,
    )
    await db.uopsBackfillCheckpoint.deleteAll()
  })
})
