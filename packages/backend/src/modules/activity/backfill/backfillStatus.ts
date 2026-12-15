import type { Database, UopsBackfillRecord } from '@l2beat/database'
import { assert, UnixTime } from '@l2beat/shared-pure'
import { type BackfillProjects, sameRules } from './planUopsBackfill'

export function backfillStatus(
  job: UopsBackfillRecord,
  projects: BackfillProjects,
) {
  const rulesChanged = !sameRules(job, projects.get(job.projectId))
  const waiting =
    rulesChanged &&
    ['queued', 'running', 'paused', 'computed'].includes(job.status)
  return {
    ...job,
    createdAt: UnixTime.fromDate(job.createdAt),
    updatedAt: UnixTime.fromDate(job.updatedAt),
    startedAt: job.startedAt && UnixTime.fromDate(job.startedAt),
    computedAt: job.computedAt && UnixTime.fromDate(job.computedAt),
    appliedAt: job.appliedAt && UnixTime.fromDate(job.appliedAt),
    revertedAt: job.revertedAt && UnixTime.fromDate(job.revertedAt),
    rulesChanged,
    waitingReason: waiting
      ? 'Counting rules or adjustment changed. Restart or cancel.'
      : job.waitingReason,
    // A draining process cannot date the deploy. Show this as a separate condition.
    waitingSince:
      !waiting && job.waitingSince ? UnixTime.fromDate(job.waitingSince) : null,
  }
}

export async function listBackfills(db: Database, projects: BackfillProjects) {
  const [jobs, days] = await Promise.all([
    db.uopsBackfill.getAll(),
    db.uopsBackfillDay.getProgress(),
  ])
  const progress = new Map<string, { processed: number; remaining: number }>()
  for (const day of days) {
    const counts = progress.get(day.backfillId) ?? {
      processed: 0,
      remaining: 0,
    }
    counts.processed += day.nextBlock - day.start
    if (day.status === 'pending')
      counts.remaining += day.end - day.nextBlock + 1
    progress.set(day.backfillId, counts)
  }
  return {
    projects: [...projects.keys()].sort(),
    jobs: jobs.map((job) => {
      const { processed, remaining } = progress.get(job.id) ?? {
        processed: 0,
        remaining: 0,
      }
      const status = backfillStatus(job, projects)
      const etaSeconds =
        job.startedAt &&
        job.status === 'running' &&
        !status.waitingReason &&
        processed > 0
          ? Math.ceil(
              ((Date.now() - job.startedAt.getTime()) * remaining) /
                processed /
                1000,
            )
          : null
      return { ...status, processed, remaining, etaSeconds }
    }),
  }
}

export async function controlBackfill(
  db: Database,
  projects: BackfillProjects,
  id: string,
  action: 'cancel' | 'resume',
) {
  await db.transaction(async () => {
    const job = await db.uopsBackfill.getById(id, true)
    if (action === 'resume') {
      assert(
        job.status === 'paused' && sameRules(job, projects.get(job.projectId)),
        'Cannot resume this job',
      )
    } else {
      assert(
        ['queued', 'running', 'paused', 'computed'].includes(job.status),
        'Cannot cancel this job',
      )
    }
    await db.uopsBackfill.update(id, job.status, {
      status: action === 'resume' ? 'running' : 'cancelled',
      waitingReason: null,
      waitingSince: null,
    })
  })
}
