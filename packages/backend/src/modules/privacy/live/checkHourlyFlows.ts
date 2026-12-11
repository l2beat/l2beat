import type { Database } from '@l2beat/database'
import type { UnixTime } from '@l2beat/shared-pure'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { PrivacyFlowIndexerConfig } from '../types'
import type { ExtractedPrivacyFlow } from '../utils/extractPrivacyFlows'

/** Compare raw amounts and counts, since the current hour uses a provisional
 * price. Each configuration has its own progress during a backfill. */
export async function checkHourlyFlows(
  db: Database,
  configs: Configuration<PrivacyFlowIndexerConfig>[],
  flows: ExtractedPrivacyFlow[],
  from: UnixTime,
  to: UnixTime,
) {
  const { heights, sealed } = await db.transaction(async () => {
    const heights = await db.indexerConfiguration.getByConfigurationIds(
      configs.map((c) => c.id),
    )
    const sealed = await db.privacyFlowEvent.getByTimeRange(
      [...new Set(configs.map((c) => c.properties.projectId))],
      from,
      to,
    )
    return { heights, sealed }
  }, 'repeatable read')
  const covered = new Map(heights.map((c) => [c.id, c.currentHeight]))
  // UIF progress includes the last processed second. The query ends at 'to' exclusively.
  function isCovered(id: string, timestamp: UnixTime) {
    const height = covered.get(id)
    return height != null && timestamp <= height && timestamp < to
  }
  const expected = new Map(
    sealed
      .filter((row) => isCovered(row.configurationId, row.timestamp))
      .map((row) => [
        `${row.configurationId}:${row.txHash}:${row.logIndex}`,
        row,
      ]),
  )
  for (const flow of flows) {
    const { configuration, log, timestamp } = flow
    if (!isCovered(configuration.id, timestamp)) {
      continue
    }
    const key = `${configuration.id}:${log.transactionHash}:${log.logIndex}`
    const row = expected.get(key)
    if (
      !row ||
      row.blockNumber !== log.blockNumber ||
      row.timestamp !== timestamp ||
      row.amount !== flow.amount ||
      row.count !== flow.count
    ) {
      throw new Error('Live privacy flow differs from hourly data', {
        cause: { key },
      })
    }
    expected.delete(key)
  }
  if (expected.size > 0) {
    throw new Error('Missing live privacy flows', {
      cause: { missing: expected.size },
    })
  }
}
