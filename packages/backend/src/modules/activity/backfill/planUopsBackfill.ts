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
import { type UopsBackfillRequest, validateBackfill } from './uopsBackfills'

export const RATE_SHARE = 0.25
export interface BackfillProject {
  id: ProjectId
  rpc: IRpcClient
  adjustCountHash: string
}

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

export function sameRules(job: UopsBackfillRecord, project: BackfillProject) {
  return (
    job.rulesHash === UOPS_RULES_HASH &&
    job.adjustCountHash === project.adjustCountHash
  )
}

export function activityIndexerId(projectId: ProjectId) {
  return createIndexerId('activity_block_indexer', projectId)
}

function planUopsBackfill(
  range: UopsBackfillRequest,
  safeHeight: number,
  activity: ActivityRecord[],
  hours: HourlyActivityRecord[],
) {
  const days: UopsBackfillDayRecord[] = []
  for (const [i, row] of activity.entries()) {
    if (row.timestamp < range.firstDay || row.timestamp > range.lastDay)
      continue
    if (row.end >= safeHeight) return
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
    days.push({
      backfillId: range.id,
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
  assert(
    days.length === (range.lastDay - range.firstDay) / UnixTime.DAY + 1,
    'Missing activity day',
  )
  return days
}

// Lock the same indexer row across replicas before checking for an existing job.
// A deployment can precede the end of the last requested UTC day.
export async function startUopsBackfill(
  db: Database,
  project: BackfillProject,
  request: UopsBackfillRequest,
  commitSha: string,
) {
  validateBackfill(request)
  const { id, projectId, firstDay, lastDay } = request
  assert(project.id === projectId, 'Wrong backfill project')
  if (lastDay >= UnixTime.toStartOf(UnixTime.now(), 'day')) return
  return await db.transaction(async () => {
    const height = await db.indexerState.lockSafeHeight(
      activityIndexerId(projectId),
    )
    if (height === undefined) return
    const existing = await db.uopsBackfill.findById(id)
    if (existing) return existing
    const active = await db.uopsBackfill.findActive(projectId)
    assert(!active, 'Another backfill is active for this project')
    const activity = await db.activity.getDailyCountsPerProject(project.id)
    if (
      activity.length === 0 ||
      activity[activity.length - 1].timestamp < lastDay
    )
      return
    const hours = await db.hourlyActivity.getByProjectsAndTimeRange(
      [project.id],
      [firstDay, lastDay + UnixTime.DAY - 1],
    )
    const days = planUopsBackfill(request, height, activity, hours)
    if (!days) return
    await db.uopsBackfill.insert({
      id,
      projectId,
      firstDay,
      lastDay,
      commitSha,
      allowDecrease: request.allowDecrease ?? false,
      rulesHash: UOPS_RULES_HASH,
      adjustCountHash: project.adjustCountHash,
    })
    await db.uopsBackfillDay.insertMany(days)
    return db.uopsBackfill.getById(id)
  })
}
