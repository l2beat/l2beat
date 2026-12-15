import type { Database, UopsBackfillDayRecord } from '@l2beat/database'
import { assert, UnixTime } from '@l2beat/shared-pure'
import {
  activityIndexerId,
  type BackfillProjects,
  sameRules,
} from './planUopsBackfill'

class StaleBackfill extends Error {}

export async function applyUopsBackfill(
  db: Database,
  projects: BackfillProjects,
  id: string,
  action: { applyBy: string } | 'revert',
) {
  const revert = action === 'revert'
  const expected = revert ? 'applied' : 'computed'
  try {
    await db.transaction(async () => {
      const job = await db.uopsBackfill.getById(id, true)
      assert(job.status === expected, `Job must be ${expected}`)
      const { projectId, firstDay, lastDay } = job
      if (!revert && !sameRules(job, projects.get(projectId)))
        throw new StaleBackfill('Counting rules or project adjustment changed')
      const days = await db.uopsBackfillDay.getByBackfillId(id)
      assert(
        days.some((day) => day.status === 'passed') &&
          !days.some((day) => day.status === 'pending'),
        'No publishable result',
      )
      const height = await db.indexerState.lockSafeHeight(
        activityIndexerId(projectId),
      )
      if (height === undefined || days.some((day) => day.end >= height))
        throw new StaleBackfill('Day no longer below the safe height')
      const activity = await db.activity.lockRange(projectId, firstDay, lastDay)
      const hours = await db.hourlyActivity.lockRange(
        projectId,
        firstDay,
        lastDay,
      )
      const writes: UopsBackfillDayRecord[] = []
      if (activity.length !== days.length)
        throw new StaleBackfill('Activity day added or removed')
      for (const day of days) {
        const row = activity.find((r) => r.timestamp === day.day)
        const applied = revert && day.status === 'passed'
        if (
          !row ||
          row.start !== day.start ||
          row.end !== day.end ||
          row.count !== day.storedCount ||
          row.uopsCount !== (applied ? day.uopsCount : day.storedUopsCount)
        )
          throw new StaleBackfill(
            `Activity changed on ${UnixTime.toYYYYMMDD(day.day)}`,
          )
        const retained = []
        for (const hour of hours) {
          if (UnixTime.toStartOf(hour.timestamp, 'day') !== day.day) continue
          const saved = day.hours.find((h) => h.timestamp === hour.timestamp)
          if (
            !saved ||
            saved.storedCount !== hour.count ||
            hour.uopsCount !==
              (applied ? saved.uopsCount : saved.storedUopsCount)
          )
            throw new StaleBackfill(
              `Hourly activity changed on ${UnixTime.toYYYYMMDD(day.day)}`,
            )
          retained.push(saved)
        }
        // An hour absent from the locking read has been pruned. Never recreate it.
        if (day.status === 'passed') writes.push({ ...day, hours: retained })
      }
      for (const day of writes) {
        assert(
          await db.activity.updateUopsCount(
            projectId,
            day.day,
            revert ? day.storedUopsCount : day.uopsCount,
          ),
          'Lost locked day',
        )
        for (const hour of day.hours) {
          assert(
            await db.hourlyActivity.updateUopsCount(
              projectId,
              hour.timestamp,
              revert ? hour.storedUopsCount : hour.uopsCount,
            ),
            'Lost locked hour',
          )
        }
      }
      await db.uopsBackfill.update(
        id,
        expected,
        action === 'revert'
          ? { status: 'reverted', revertedAt: new Date() }
          : {
              status: 'applied',
              appliedBy: action.applyBy,
              appliedAt: new Date(),
            },
      )
    })
  } catch (error) {
    // Outside the rolled-back transaction. Never clobber a concurrent successful action.
    if (error instanceof StaleBackfill)
      await db.uopsBackfill.update(id, expected, {
        status: 'stale',
        error: error.message,
      })
    throw error
  }
}
