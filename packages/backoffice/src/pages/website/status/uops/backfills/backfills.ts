import type { BackendRouterOutputs } from '@l2beat/backend/trpc'
import { formatDay } from '../types'

type Activity = BackendRouterOutputs['activity']
export type Backfill = Activity['uopsBackfill']
export type Job = Activity['uopsBackfills']['jobs'][number]

export function dayRange(job: Backfill['job']) {
  return job.firstDay === job.lastDay
    ? formatDay(job.firstDay)
    : `${formatDay(job.firstDay)} – ${formatDay(job.lastDay)}`
}

export function duration(seconds: number) {
  const minutes = Math.ceil(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  return `${hours} h ${minutes % 60} min`
}

export function formatCount(n: number | null) {
  return n?.toLocaleString('en-US') ?? '—'
}

export function availableActions({
  job,
  days,
}: {
  job: Pick<Backfill['job'], 'status' | 'rulesChanged'>
  days: Pick<Backfill['days'][number], 'status'>[]
}) {
  const actions: ('Apply' | 'Revert' | 'Restart' | 'Cancel' | 'Resume')[] = []
  const active = ['queued', 'running', 'paused', 'computed'].includes(
    job.status,
  )
  if (
    job.status === 'computed' &&
    !job.rulesChanged &&
    days.some((d) => d.status === 'passed') &&
    !days.some((d) => d.status === 'pending')
  )
    actions.push('Apply')
  if (job.status === 'applied') actions.push('Revert')
  if (job.status === 'paused' && !job.rulesChanged) actions.push('Resume')
  if (
    job.status === 'failed' ||
    job.status === 'stale' ||
    (active && job.rulesChanged)
  )
    actions.push('Restart')
  if (active) actions.push('Cancel')
  return actions
}
