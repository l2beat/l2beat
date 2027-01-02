import type { Project } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { getTrackedTxsProjects } from '../../utils/getTrackedTxsProjects'
import {
  getAnomalies,
  getAnomaliesFrom,
  getLiveness,
  getTargetTimestamp,
} from './getLiveness'
import type { LivenessAnomaly } from './types'

type AnomaliesProject = Project<
  'scalingRisks',
  'archivedAt' | 'trackedTxsConfig'
>

/** The same anomalies `getLiveness` gives for the project, without its averages. */
export async function getProjectAnomalies(
  project: AnomaliesProject,
): Promise<LivenessAnomaly[]> {
  if (env.MOCK) {
    const liveness = await getLiveness()
    return liveness[project.id]?.anomalies ?? []
  }

  return await readProjectAnomalies(getDb(), project)
}

export async function readProjectAnomalies(
  db: Database,
  project: AnomaliesProject,
): Promise<LivenessAnomaly[]> {
  const { trackedTxsConfig } = project
  if (project.archivedAt !== undefined || !trackedTxsConfig) return []

  const [anomalies, realTimeAnomalies] = await Promise.all([
    db.anomalies.getByProjectIdsFrom([project.id], getAnomaliesFrom()),
    db.realTimeAnomalies.getApprovedAnomaliesByProjectIds([project.id]),
  ])
  // The reads below are slow and only describe anomalies.
  if (anomalies.length === 0 && realTimeAnomalies.length === 0) return []

  const [configurations, aggregates] = await Promise.all([
    db.indexerConfiguration.getByIndexerId('tracked_txs_indexer'),
    db.aggregatedLiveness.getAggregatesByTimeRange(
      [null, getTargetTimestamp()],
      project.id,
    ),
  ])
  const [syncedProject] = getTrackedTxsProjects(
    [{ ...project, trackedTxsConfig }],
    configurations,
    'liveness',
  )
  if (!syncedProject || aggregates.length === 0) return []

  return getAnomalies(
    anomalies,
    realTimeAnomalies,
    aggregates,
    project.scalingRisks.stacked ?? project.scalingRisks.self,
  )
}
