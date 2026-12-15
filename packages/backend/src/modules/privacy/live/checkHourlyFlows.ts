import type { Database, LivePrivacyEventRecord } from '@l2beat/database'
import type { UnixTime } from '@l2beat/shared-pure'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { PrivacyFlowIndexerConfig } from '../types'

export class HourlyFlowMismatch extends Error {
  constructor(
    message: string,
    readonly firstBlock: number,
    cause: unknown,
  ) {
    super(message, { cause })
  }
}

/** Compare raw amounts and counts, since the current hour uses a provisional
 * price. Each configuration has its own progress during a backfill. */
export async function checkHourlyFlows(
  db: Database,
  configs: Configuration<PrivacyFlowIndexerConfig>[],
  flows: LivePrivacyEventRecord[],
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
  // A later mismatch must not hide an earlier omission in the published range.
  let mismatch: HourlyFlowMismatch | undefined
  for (const flow of flows) {
    const { configurationId, timestamp } = flow
    if (!isCovered(configurationId, timestamp)) {
      continue
    }
    const key = `${configurationId}:${flow.txHash}:${flow.logIndex}`
    const row = expected.get(key)
    if (
      !row ||
      row.blockNumber !== flow.blockNumber ||
      row.timestamp !== timestamp ||
      row.amount !== flow.amount ||
      row.count !== flow.count
    ) {
      const block = Math.min(
        flow.blockNumber,
        row?.blockNumber ?? flow.blockNumber,
      )
      if (!mismatch || block < mismatch.firstBlock) {
        mismatch = new HourlyFlowMismatch(
          'Live privacy flow differs from hourly data',
          block,
          { key },
        )
      }
    }
    expected.delete(key)
  }
  for (const row of expected.values()) {
    if (!mismatch || row.blockNumber < mismatch.firstBlock) {
      mismatch = new HourlyFlowMismatch(
        'Missing live privacy flows',
        row.blockNumber,
        { missing: expected.size },
      )
    }
  }
  if (mismatch) throw mismatch
}
