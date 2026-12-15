import { randomUUID } from 'node:crypto'
import type {
  ActivityRecord,
  Database,
  HourlyActivityRecord,
  UopsBackfillDayRecord,
  UopsBackfillRecord,
} from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { assert, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import type { ActivityConfigProject } from '../../../config/Config'
import type { ChainApi } from '../../../config/chain/ChainApi'
import { createIndexerId } from '../../../tools/uif/indexerIdentity'
import { UOPS_RULES_HASH } from '../services/uops/uopsRulesHash'

export const RATE_SHARE = 0.25
export interface BackfillProject {
  id: ProjectId
  rpc: IRpcClient
  adjustCountHash: string
}
export type BackfillProjects = Map<string, BackfillProject>

export function supportsBackfill(
  project: ActivityConfigProject,
  chains: ChainApi[],
) {
  return (
    project.activityConfig.type === 'block' &&
    chains.some(
      (chain) =>
        chain.name === project.chainName &&
        chain.blockApis.some((api) => api.type === 'rpc'),
    )
  )
}

export function sameRules(
  job: UopsBackfillRecord,
  project: BackfillProject | undefined,
) {
  return (
    job.rulesHash === UOPS_RULES_HASH &&
    job.adjustCountHash === project?.adjustCountHash
  )
}

export function activityIndexerId(projectId: ProjectId) {
  return createIndexerId('activity_block_indexer', projectId)
}

interface Range {
  projectId: string
  firstDay: UnixTime
  lastDay: UnixTime
}

export function planUopsBackfill(
  id: string,
  range: Range,
  safeHeight: number,
  activity: ActivityRecord[],
  hours: HourlyActivityRecord[],
) {
  const days: UopsBackfillDayRecord[] = []
  let blocks = 0
  for (const [i, row] of activity.entries()) {
    if (row.timestamp < range.firstDay || row.timestamp > range.lastDay)
      continue
    assert(
      row.end < safeHeight,
      'The indexer has not safely passed the requested day',
    )
    const before = activity[i - 1]
    const after = activity[i + 1]
    let note = null
    if (row.uopsCount === null) note = 'No stored UOPS count'
    else if (
      row.end < row.start ||
      (before && before.end + 1 !== row.start) ||
      (after && after.start !== row.end + 1)
    )
      note = 'Non-contiguous block range'
    if (!note) blocks += row.end - row.start + 1
    days.push({
      backfillId: id,
      day: row.timestamp,
      start: row.start,
      end: row.end,
      storedCount: row.count,
      storedUopsCount: row.uopsCount,
      nextBlock: row.start,
      lastHash: null,
      count: 0,
      uopsCount: 0,
      hours: hours
        .filter((h) => UnixTime.toStartOf(h.timestamp, 'day') === row.timestamp)
        .map((h) => ({
          timestamp: h.timestamp,
          storedCount: h.count,
          storedUopsCount: h.uopsCount,
          count: 0,
          uopsCount: 0,
        })),
      status: note ? 'skipped' : 'pending',
      note,
    })
  }
  assert(days.length > 0, 'No activity rows in this range')
  return { days, blocks }
}

export async function prepareBackfill(
  db: Database,
  projects: BackfillProjects,
  range: Range,
  create?: { createdBy: string; commitSha: string; note: string | null },
) {
  const { firstDay, lastDay } = range
  const project = projects.get(range.projectId)
  assert(project, 'Requires a block project with an EVM RPC')
  assert(
    firstDay >= 0 &&
      firstDay % UnixTime.DAY === 0 &&
      lastDay % UnixTime.DAY === 0 &&
      firstDay <= lastDay &&
      lastDay < UnixTime.toStartOf(UnixTime.now(), 'day'),
    'Choose closed UTC days',
  )
  assert(lastDay - firstDay < 30 * UnixTime.DAY, 'Choose at most 30 days')
  const rate = project.rpc.getRateLimit()?.effectiveCallsPerMinute
  assert(rate && rate > 0, 'No RPC rate limit available')
  const id = randomUUID()
  const indexerId = activityIndexerId(project.id)
  // Serialize starts for this project, including a concurrent transition to computed.
  const height = create
    ? await db.indexerState.lockSafeHeight(indexerId)
    : (await db.indexerState.findByIndexerId(indexerId))?.safeHeight
  assert(height !== undefined, 'Missing activity indexer state')
  assert(
    !(await db.uopsBackfill.hasConflict(project.id, firstDay, lastDay)),
    'Project already active or overlapping a computed job',
  )
  const activity = await db.activity.getDailyCountsPerProject(project.id)
  const hours = await db.hourlyActivity.getByProjectsAndTimeRange(
    [project.id],
    [firstDay, lastDay + UnixTime.DAY - 1],
  )
  const { days, blocks } = planUopsBackfill(id, range, height, activity, hours)
  if (create) {
    await db.uopsBackfill.insert({
      id,
      projectId: project.id,
      firstDay,
      lastDay,
      rulesHash: UOPS_RULES_HASH,
      adjustCountHash: project.adjustCountHash,
      ...create,
    })
    await db.uopsBackfillDay.insertMany(days)
  }
  return {
    id,
    days: days.length,
    skipped: days.filter((d) => d.status === 'skipped').length,
    blocks,
    minimumMinutes: blocks / (rate * RATE_SHARE),
  }
}

export function startUopsBackfill(
  db: Database,
  projects: BackfillProjects,
  input: Range | { restartId: string },
  createdBy: string,
  commitSha: string,
  note: string | null = null,
) {
  return db.transaction(async () => {
    if ('restartId' in input) {
      const old = await db.uopsBackfill.getById(input.restartId, true)
      if (old.status !== 'failed' && old.status !== 'stale') {
        assert(
          ['queued', 'running', 'paused', 'computed'].includes(old.status) &&
            !sameRules(old, projects.get(old.projectId)),
          'Job cannot be restarted',
        )
        await db.uopsBackfill.update(old.id, old.status, {
          status: 'cancelled',
          waitingReason: null,
          waitingSince: null,
        })
      }
      return prepareBackfill(db, projects, old, {
        createdBy,
        commitSha,
        note: old.note,
      })
    }
    return prepareBackfill(db, projects, input, { createdBy, commitSha, note })
  })
}
