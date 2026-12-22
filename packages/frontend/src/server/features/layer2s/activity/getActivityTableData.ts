import type { Project } from '@l2beat/config'
import { assert, ProjectId, UnixTime } from '@l2beat/shared-pure'
import groupBy from 'lodash/groupBy'
import partition from 'lodash/partition'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { ps } from '~/server/projects'
import {
  calculatePercentageChange,
  type PercentageChangePeriod,
} from '~/utils/calculatePercentageChange'
import { optionToRange } from '~/utils/range/range'
import { getActivitySyncState, type SyncState } from '../../utils/syncState'
import { countPerSecond } from './utils/countPerSecond'
import { getFullySyncedActivityRange } from './utils/getFullySyncedActivityRange'
import { getLastDayRatio } from './utils/getLastDayRatio'
import { sumTpsCount, sumUopsCount } from './utils/sumActivityCount'
import { getActivityAdjustedTimestamp } from './utils/syncStatus'

interface MetricData {
  pastDayCount: {
    value: number
    change: number
    changePeriod: PercentageChangePeriod
  }
  summedCount: {
    value: number
    change: number
    changePeriod: PercentageChangePeriod
  }
  maxCount: {
    value: number
    timestamp: number
  }
}

interface TotalCountData {
  value: number
  sinceTimestamp: number
}

export type ActivityProjectTableData = {
  tps: MetricData & { totalCount?: TotalCountData }
  uops: MetricData
  ratio: number
  syncState: SyncState
}
type ActivityTableData = Record<string, ActivityProjectTableData | undefined>

export async function getActivityTable(
  projects: Project[],
): Promise<ActivityTableData> {
  if (env.MOCK) {
    return getMockActivityTableData()
  }

  const db = getDb()
  const range = optionToRange('30d')
  const [from, to] = await getFullySyncedActivityRange(range)
  assert(from !== null, 'its null')
  const [records, maxCounts, syncMetadataRecords, activityTotals] =
    await Promise.all([
      db.activity.getByProjectsAndTimeRange(
        [ProjectId.ETHEREUM, ...projects.map((p) => p.id)],
        [from - 30 * UnixTime.DAY, to],
      ),

      db.activity.getMaxCountsForProjects(),
      db.syncMetadata.getByFeatureAndIds('activity', [
        ProjectId.ETHEREUM,
        ...projects.map((p) => p.id),
      ]),
      db.activity.getActivityTotalsForProjects([
        ProjectId.ETHEREUM,
        ...projects.map((p) => p.id),
      ]),
    ])

  const [recentRecords, thirtyDaysAgoRecords] = partition(
    records,
    (r) => r.timestamp >= from,
  )

  const grouped = groupBy(recentRecords, (r) => r.projectId)
  const thirtyDaysAgoGrouped = groupBy(thirtyDaysAgoRecords, (r) => r.projectId)

  const data = Object.fromEntries(
    Object.entries(grouped).map(([projectId, records]) => {
      const lastRecord = records.at(-1)

      if (!lastRecord) {
        return [projectId, undefined]
      }

      const maxCount = maxCounts[projectId]
      assert(
        maxCount !== undefined,
        `Max count for project ${projectId} not found`,
      )

      const syncMetadata = syncMetadataRecords.find((r) => r.id === projectId)
      if (!syncMetadata) {
        return [projectId, undefined]
      }

      const syncState = getActivitySyncState(syncMetadata, to)
      const totalCount = activityTotals[ProjectId(projectId)]
      const syncedUntil = getActivityAdjustedTimestamp(syncState.syncedUntil)
      const pastDayData = records.find((r) => r.timestamp === syncedUntil)
      const sevenDaysAgoData = records.find(
        (r) => r.timestamp === syncedUntil - 7 * UnixTime.DAY,
      )
      const tpsCount = sumTpsCount(records)
      const uopsCount = sumUopsCount(records)
      const thirtyDaysAgoRecords = thirtyDaysAgoGrouped[projectId]

      return [
        projectId,
        {
          tps: {
            pastDayCount: {
              value: countPerSecond(pastDayData?.count ?? 0),
              change: calculatePercentageChange(
                pastDayData?.count ?? 0,
                sevenDaysAgoData?.count ?? 0,
              ),
              changePeriod: '7D',
            },
            summedCount: {
              value: tpsCount,
              change: calculatePercentageChange(
                tpsCount,
                thirtyDaysAgoRecords ? sumTpsCount(thirtyDaysAgoRecords) : 0,
              ),
              changePeriod: 'last30d',
            },
            maxCount: {
              value: countPerSecond(maxCount.count),
              timestamp: maxCount.countTimestamp,
            },
            totalCount: totalCount
              ? {
                  value: totalCount.count,
                  sinceTimestamp: totalCount.sinceTimestamp,
                }
              : undefined,
          },
          uops: {
            pastDayCount: {
              value: countPerSecond(
                pastDayData?.uopsCount ?? pastDayData?.count ?? 0,
              ),
              change: calculatePercentageChange(
                pastDayData?.uopsCount ?? pastDayData?.count ?? 0,
                sevenDaysAgoData?.uopsCount ?? sevenDaysAgoData?.count ?? 0,
              ),
              changePeriod: '7D',
            },
            summedCount: {
              value: uopsCount,
              change: calculatePercentageChange(
                uopsCount,
                thirtyDaysAgoRecords ? sumUopsCount(thirtyDaysAgoRecords) : 0,
              ),
              changePeriod: 'last30d',
            },
            maxCount: {
              value: countPerSecond(maxCount.uopsCount),
              timestamp: maxCount.uopsTimestamp,
            },
          },
          ratio: getLastDayRatio(
            pastDayData?.uopsCount ?? pastDayData?.count ?? 0,
            pastDayData?.count ?? 0,
          ),
          syncState,
        } satisfies ActivityProjectTableData,
      ]
    }),
  )

  return data
}

async function getMockActivityTableData(): Promise<ActivityTableData> {
  const projects = await ps.getProjects({
    where: ['activityConfig'],
    whereNot: ['archivedAt'],
  })

  const now = getMockNow()

  return Object.fromEntries(
    projects.map((project) => [
      project.id,
      {
        tps: {
          pastDayCount: {
            value: 19,
            change: seededNoise('activity-change', project.id, 'tps-7d'),
            changePeriod: '7D',
          },
          summedCount: {
            value: 1500,
            change: seededNoise('activity-change', project.id, 'tps-30d'),
            changePeriod: 'last30d',
          },
          maxCount: {
            value: 30,
            timestamp: now,
          },
          totalCount: {
            value: 50000,
            sinceTimestamp: now - 365 * UnixTime.DAY,
          },
        },
        uops: {
          pastDayCount: {
            value: 20,
            change: seededNoise('activity-change', project.id, 'uops-7d'),
            changePeriod: '7D',
          },
          summedCount: {
            value: 1550,
            change: seededNoise('activity-change', project.id, 'uops-30d'),
            changePeriod: 'last30d',
          },
          maxCount: {
            value: 30,
            timestamp: now - 1 * UnixTime.DAY,
          },
        },
        ratio: 1.1,
        syncState: {
          isSynced: true,
          syncedUntil: now,
          target: now,
        },
      } satisfies ActivityProjectTableData,
    ]),
  )
}
