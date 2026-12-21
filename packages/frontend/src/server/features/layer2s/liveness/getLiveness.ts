import type { ProjectRiskView } from '@l2beat/config'
import type {
  AggregatedLivenessRecord,
  AnomalyRecord,
  IndexerConfigurationRecord,
  RealTimeAnomalyRecord,
} from '@l2beat/database'
import type { TrackedTxConfigEntry } from '@l2beat/shared'
import type { ProjectId, TrackedTxsConfigSubtype } from '@l2beat/shared-pure'
import { assert, UnixTime } from '@l2beat/shared-pure'
import groupBy from 'lodash/groupBy'
import isEmpty from 'lodash/isEmpty'
import range from 'lodash/range'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { ps } from '~/server/projects'
import type { ChartRange } from '~/utils/range/range'
import { getConfigurationsSyncedUntil } from '../../utils/getConfigurationsSyncedUntil'
import type { TrackedTxsProject } from '../../utils/getTrackedTxsProjects'
import { getTrackedTxsProjects } from '../../utils/getTrackedTxsProjects'
import type {
  LivenessAnomaly,
  LivenessDataPoint,
  LivenessDetails,
  LivenessProject,
  LivenessResponse,
} from './types'
import { getAnomalyFailureMechanism } from './utils/getAnomalyFailureMechanism'

export async function getLiveness(projectId?: ProjectId) {
  if (env.MOCK) {
    return getMockLivenessData()
  }

  return await getLivenessData(projectId)
}

async function getLivenessData(projectId?: ProjectId) {
  const db = getDb()
  const projects: LivenessResponse = {}

  const [configurations, livenessProjects] = await Promise.all([
    db.indexerConfiguration.getByIndexerId('tracked_txs_indexer'),
    ps.getProjects({
      select: ['trackedTxsConfig'],
      optional: ['livenessConfig', 'scalingRisks'],
      whereNot: ['archivedAt'],
    }),
  ])

  const trackedTxsProjects = getTrackedTxsProjects(
    livenessProjects,
    configurations,
    'liveness',
  )
  const projectIds = trackedTxsProjects.map((p) => p.id)

  const targetTimestamp =
    UnixTime.toStartOf(UnixTime.now(), 'hour') -
    UnixTime.HOUR -
    15 * UnixTime.MINUTE

  const last30Days = UnixTime.toStartOf(
    UnixTime.now() - 30 * UnixTime.DAY,
    'day',
  )

  const [
    last30DaysRecords,
    last90DaysRecords,
    lastMaxRecords,
    anomalyRecords,
    realTimeAnomalyRecords,
  ] = await Promise.all([
    db.aggregatedLiveness.getAggregatesByTimeRange(
      [targetTimestamp - 30 * UnixTime.DAY, targetTimestamp],
      projectId,
    ),
    db.aggregatedLiveness.getAggregatesByTimeRange(
      [targetTimestamp - 90 * UnixTime.DAY, targetTimestamp],
      projectId,
    ),
    db.aggregatedLiveness.getAggregatesByTimeRange(
      [null, targetTimestamp],
      projectId,
    ),
    db.anomalies.getByProjectIdsFrom(
      projectId ? [projectId] : projectIds,
      last30Days,
    ),
    db.realTimeAnomalies.getApprovedAnomaliesByProjectIds(
      projectId ? [projectId] : projectIds,
    ),
  ])

  const groupedLast30Days = groupBy(last30DaysRecords, (r) => r.projectId)
  const groupedLast90Days = groupBy(last90DaysRecords, (r) => r.projectId)
  const groupedMax = groupBy(lastMaxRecords, (r) => r.projectId)
  const anomaliesByProjectId = groupBy(anomalyRecords, (r) => r.projectId)
  const realTimeAnomaliesByProjectId = groupBy(
    realTimeAnomalyRecords,
    (r) => r.projectId,
  )

  for (const trackedTxProject of trackedTxsProjects) {
    const project = livenessProjects.find((p) => p.id === trackedTxProject.id)
    const livenessConfig = project?.livenessConfig
    const riskView =
      project?.scalingRisks?.stacked ?? project?.scalingRisks?.self

    const project30Days = groupedLast30Days?.[trackedTxProject.id]
    const project90Days = groupedLast90Days?.[trackedTxProject.id]
    const projectMax = groupedMax?.[trackedTxProject.id]
    if (
      isEmpty(project30Days) &&
      isEmpty(project90Days) &&
      isEmpty(projectMax)
    ) {
      continue
    }
    const anomalies = anomaliesByProjectId[trackedTxProject.id] ?? []
    const realTimeAnomalies =
      realTimeAnomaliesByProjectId[trackedTxProject.id] ?? []

    const livenessData: LivenessProject = {
      stateUpdates: mapAggregatedLivenessRecords(
        project30Days,
        project90Days,
        projectMax,
        'stateUpdates',
        trackedTxProject,
        configurations,
        anomalies,
        targetTimestamp,
      ),
      batchSubmissions: mapAggregatedLivenessRecords(
        project30Days,
        project90Days,
        projectMax,
        'batchSubmissions',
        trackedTxProject,
        configurations,
        anomalies,
        targetTimestamp,
      ),
      proofSubmissions: mapAggregatedLivenessRecords(
        project30Days,
        project90Days,
        projectMax,
        'proofSubmissions',
        trackedTxProject,
        configurations,
        anomalies,
        targetTimestamp,
      ),
      anomalies: getAnomalies(
        anomalies,
        realTimeAnomalies,
        projectMax,
        riskView,
      ),
    }
    // duplicate data from one subtype to another if configured
    if (livenessConfig) {
      const { from, to } = livenessConfig.duplicateData
      const data = livenessData[from]
      assert(data, 'From data must exist')
      livenessData[to] = { ...data }
    }

    projects[trackedTxProject.id.toString()] = livenessData
  }

  return projects
}

function mapAggregatedLivenessRecords(
  records30Days:
    | Omit<AggregatedLivenessRecord, 'timestamp' | 'numberOfRecords'>[]
    | undefined,
  records90Days:
    | Omit<AggregatedLivenessRecord, 'timestamp' | 'numberOfRecords'>[]
    | undefined,
  recordsMax:
    | Omit<AggregatedLivenessRecord, 'timestamp' | 'numberOfRecords'>[]
    | undefined,
  subtype: TrackedTxsConfigSubtype,
  project: TrackedTxsProject,
  configurations: IndexerConfigurationRecord[],
  anomalies: AnomalyRecord[],
  targetTimestamp: UnixTime,
): LivenessDetails | undefined {
  const filteredConfigurations = configurations.filter((c) => {
    const config = project.trackedTxsConfigs?.find((pc) => pc.id === c.id)
    return config?.subtype === subtype
  })

  const livenessConfigs = project.trackedTxsConfigs?.filter(
    (c) => c.type === 'liveness' && c.subtype === subtype,
  )

  const syncedUntil = getConfigurationsSyncedUntil(filteredConfigurations)
  if (!syncedUntil) {
    return undefined
  }

  const todaysAnomalies = anomalies.filter(
    (a) =>
      a.subtype === subtype &&
      a.timestamp + a.duration >= UnixTime.toStartOf(UnixTime.now(), 'day'),
  )
  const maxAnomalyDuration = Math.max(...todaysAnomalies.map((a) => a.duration))

  const last30Days = records30Days?.find((r) => r.subtype === subtype)
  const last90Days = records90Days?.find((r) => r.subtype === subtype)
  const max = recordsMax?.find((r) => r.subtype === subtype)

  const range30dStart = targetTimestamp - 30 * UnixTime.DAY
  const range90dStart = targetTimestamp - 90 * UnixTime.DAY

  return {
    '30d': formatData(last30Days, maxAnomalyDuration, livenessConfigs, [
      range30dStart,
      targetTimestamp,
    ]),
    '90d': formatData(last90Days, maxAnomalyDuration, livenessConfigs, [
      range90dStart,
      targetTimestamp,
    ]),
    max: formatData(max, maxAnomalyDuration, livenessConfigs, [
      null,
      targetTimestamp,
    ]),
    syncedUntil: syncedUntil,
  }
}

function formatData(
  records:
    | Omit<AggregatedLivenessRecord, 'timestamp' | 'numberOfRecords'>
    | undefined,
  maxAnomalyDuration: number,
  trackedTxsConfigs: TrackedTxConfigEntry[],
  range: ChartRange,
) {
  const [rangeStart] = range
  if (!records) {
    const hasLiveConfigsInRange = trackedTxsConfigs.some((c) => {
      return (
        !c.untilTimestamp || // config is still active
        rangeStart === null || // max range - any config overlaps
        c.untilTimestamp >= rangeStart // config ended after range started
      )
    })
    if (hasLiveConfigsInRange) return null
    return undefined
  }
  return {
    averageInSeconds: Math.round(records.avg),
    minimumInSeconds: records.min,
    maximumInSeconds: Math.max(records.max, maxAnomalyDuration),
  }
}

export function getAnomalies(
  anomalies: AnomalyRecord[],
  realTimeAnomalies: RealTimeAnomalyRecord[],
  projectMax:
    | Omit<AggregatedLivenessRecord, 'timestamp' | 'numberOfRecords'>[]
    | undefined,
  riskView: ProjectRiskView | undefined,
): LivenessAnomaly[] {
  if (!projectMax) {
    return []
  }

  const filteredAnomalies = anomalies.filter((a) => {
    const record = realTimeAnomalies.find(
      (r) =>
        r.start === a.timestamp &&
        r.subtype === a.subtype &&
        r.projectId === a.projectId,
    )

    return !record
  })

  return [
    ...filteredAnomalies.map((a): LivenessAnomaly => {
      const avgInterval = projectMax.find((r) => r.subtype === a.subtype)?.avg
      assert(avgInterval, 'Avg interval must exist')
      const computedEnd = a.timestamp + a.duration
      const isOngoing =
        computedEnd ===
        UnixTime.toStartOf(UnixTime.now(), 'hour') - UnixTime.HOUR

      return {
        start: a.timestamp,
        durationInSeconds: isOngoing
          ? UnixTime.now() - a.timestamp
          : a.duration,
        end: isOngoing ? undefined : computedEnd,
        status: isOngoing ? 'ongoing' : 'recovered',
        subtype: a.subtype,
        avgInterval,
        isApproved: false,
        failureMechanism: getAnomalyFailureMechanism(a.subtype, riskView),
      }
    }),
    ...realTimeAnomalies.map((a): LivenessAnomaly => {
      const avgInterval = projectMax.find((r) => r.subtype === a.subtype)?.avg
      assert(avgInterval, 'Avg interval must exist')

      return {
        start: a.start,
        end: a.end,
        durationInSeconds: a.end ? a.end - a.start : UnixTime.now() - a.start,
        status: a.status,
        subtype: a.subtype,
        avgInterval,
        isApproved: true,
        failureMechanism: getAnomalyFailureMechanism(a.subtype, riskView),
      }
    }),
  ].sort(sortAnomalies)
}

function sortAnomalies(a: LivenessAnomaly, b: LivenessAnomaly) {
  if (a.status === 'ongoing' && b.status === 'ongoing') {
    return b.start - a.start
  }
  if (a.status === 'ongoing') {
    return -1
  }
  if (b.status === 'ongoing') {
    return 1
  }
  return (b.end ?? b.start) - (a.end ?? a.start)
}

function getMockLivenessData(): LivenessResponse {
  const projectIds = [
    'arbitrum',
    'optimism',
    'apex-omni',
    'aevo',
    'base',
    'dydx',
    'brine',
    'linea',
    'myria',
    'scroll',
    'polygonzkevm',
  ] as const

  const projects = projectIds.reduce(
    (acc, cur) => {
      acc[cur] = generateMockData(cur)
      return acc
    },
    {} as Record<(typeof projectIds)[number], LivenessProject>,
  )

  return {
    ...projects,
    linea: {
      ...projects.linea,
      batchSubmissions: {
        '30d': generateDataPoint('linea', 'batchSubmissions', '30d'),
        '90d': generateDataPoint('linea', 'batchSubmissions', '90d'),
        max: generateDataPoint('linea', 'batchSubmissions', 'max'),
        syncedUntil: UnixTime.toStartOf(
          getMockNow() - UnixTime.HOUR - 15 * UnixTime.MINUTE,
          'hour',
        ),
      },
      proofSubmissions: {
        '30d': generateDataPoint('linea', 'proofSubmissions', '30d'),
        '90d': generateDataPoint('linea', 'proofSubmissions', '90d'),
        max: generateDataPoint('linea', 'proofSubmissions', 'max'),
        syncedUntil: getMockNow(),
      },
    },
    dydx: {
      ...projects.dydx,
      stateUpdates: {
        '30d': generateDataPoint('dydx', 'stateUpdates', '30d'),
        '90d': generateDataPoint('dydx', 'stateUpdates', '90d'),
        max: generateDataPoint('dydx', 'stateUpdates', 'max'),
        syncedUntil: UnixTime.toStartOf(
          getMockNow() - UnixTime.HOUR - 15 * UnixTime.MINUTE,
          'hour',
        ),
      },
      proofSubmissions: {
        '30d': generateDataPoint('dydx', 'proofSubmissions', '30d'),
        '90d': generateDataPoint('dydx', 'proofSubmissions', '90d'),
        max: generateDataPoint('dydx', 'proofSubmissions', 'max'),
        syncedUntil: UnixTime.toStartOf(
          getMockNow() - 4 * UnixTime.HOUR,
          'hour',
        ),
      },
    },
  }
}

function generateMockData(projectId: string): LivenessProject {
  return {
    batchSubmissions: {
      '30d': generateDataPoint(projectId, 'batchSubmissions', '30d'),
      '90d': generateDataPoint(projectId, 'batchSubmissions', '90d'),
      max: generateDataPoint(projectId, 'batchSubmissions', 'max'),
      syncedUntil: getMockNow(),
    },
    stateUpdates: {
      '30d': generateDataPoint(projectId, 'stateUpdates', '30d'),
      '90d': generateDataPoint(projectId, 'stateUpdates', '90d'),
      max: generateDataPoint(projectId, 'stateUpdates', 'max'),
      syncedUntil: getMockNow(),
    },
    anomalies: generateAnomalies(projectId).sort(sortAnomalies),
  }
}

function generateDataPoint(...keys: string[]): LivenessDataPoint | undefined {
  if (seededNoise('liveness', ...keys, 'missing') < 0.1) {
    return undefined
  }
  return {
    averageInSeconds: generateRandomTime(...keys, 'average'),
    minimumInSeconds: generateRandomTime(...keys, 'minimum'),
    maximumInSeconds: generateRandomTime(...keys, 'maximum'),
  }
}

function generateAnomalies(projectId: string): LivenessAnomaly[] {
  const now = getMockNow()
  const noise = (...keys: (string | number)[]) =>
    seededNoise('liveness-anomalies', projectId, ...keys)

  return range(Math.round(noise('amount') * 15)).map((i) => {
    const isOngoing = noise(i, 'ongoing') < 0.05
    const start =
      now -
      (Math.round(noise(i, 'days-ago') * 29) + 1) * UnixTime.DAY +
      Math.round(noise(i, 'start') * UnixTime.DAY)
    const end = Math.min(
      start + Math.round(noise(i, 'duration') * 2 * UnixTime.DAY),
      now,
    )

    return {
      subtype: noise(i, 'subtype') > 0.5 ? 'batchSubmissions' : 'stateUpdates',
      start,
      end: isOngoing ? undefined : end,
      status: isOngoing ? 'ongoing' : 'recovered',
      durationInSeconds: isOngoing ? now - start : end - start,
      avgInterval: generateRandomTime(projectId, 'anomaly', i),
      isApproved: isOngoing,
      failureMechanism: undefined,
    } as const
  })
}

function generateRandomTime(...keys: (string | number)[]) {
  const magnitude = seededNoise('liveness-time', ...keys, 'magnitude')
  const value = seededNoise('liveness-time', ...keys, 'value')
  if (magnitude < 0.5) {
    return Math.round(value * 3600)
  }
  if (magnitude < 0.9) {
    return 3600 + Math.round(value * 82800)
  }
  return 86400 + Math.round(value * 86400 * 5)
}
