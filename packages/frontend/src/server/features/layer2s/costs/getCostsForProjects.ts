import type { ProjectSummedL2CostRecord } from '@l2beat/database'
import type { ProjectId } from '@l2beat/shared-pure'
import { getDb } from '~/server/database'
import type { ChartRange } from '~/utils/range/range'
import type { LatestCostsResponse } from './types'

export async function getCostsForProjects(
  projectIds: ProjectId[],
  range: ChartRange,
) {
  const db = getDb()
  const response: LatestCostsResponse = {}

  const [syncMetadata, records] = await Promise.all([
    db.syncMetadata.getByFeatureAndIds('l2costs', projectIds),
    db.aggregatedL2Cost.getSummedPerProjectInTimeRange(projectIds, range),
  ])

  const recordByProject = new Map<string, ProjectSummedL2CostRecord>(
    records.map((r) => [r.projectId, r]),
  )

  for (const { id, syncedUntil } of syncMetadata) {
    const record = recordByProject.get(id)
    if (record === undefined || syncedUntil === null) continue
    response[id] = {
      gas: {
        overhead: record.overheadGas,
        calldata: record.calldataGas,
        compute: record.computeGas,
        blobs: record.blobsGas,
      },
      eth: {
        overhead: record.overheadGasEth,
        calldata: record.calldataGasEth,
        compute: record.computeGasEth,
        blobs: record.blobsGasEth,
      },
      usd: {
        overhead: record.overheadGasUsd,
        calldata: record.calldataGasUsd,
        compute: record.computeGasUsd,
        blobs: record.blobsGasUsd,
      },
      range: [record.firstTimestamp, record.lastTimestamp],
      syncedUntil,
    }
  }
  return response
}
