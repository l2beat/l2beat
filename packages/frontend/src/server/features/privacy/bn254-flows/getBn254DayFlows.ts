import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import { getLiveProtocolIds } from './addLiveFlows'
import { readLive } from './getLiveBn254Tracker'
import { getListedFlows, type RecentBn254Flow, toFlows } from './getRecentFlows'

const cache = new FrontendInMemoryCache('getBn254DayFlows')

export interface Bn254DayFlows {
  /** Newest first */
  flows: RecentBn254Flow[]
  /** The stretches `flows` has every flow of, in whole minutes, oldest first */
  known: { from: number; toExclusive: number }[]
}

/**
 * Every flow of the last 24 hours and a little, for the chart to look back at.
 * Only of the protocols with live data, so old and new minutes count the same
 * ones. Undefined when there is no live data to look back from.
 */
export function getBn254DayFlows(): Promise<Bn254DayFlows | undefined> {
  if (env.MOCK) return Promise.resolve(undefined)
  return cache.get({ key: ['day'], ttl: 60, cacheNullish: true }, read)
}

async function read(): Promise<Bn254DayFlows | undefined> {
  const { hourly, live, snapshot, tokenByBucketId } = await readLive()
  const { flowsUntil } = hourly
  if (!live || !snapshot?.recent || flowsUntil === undefined) return undefined

  const protocolIds = getLiveProtocolIds(live)
  // The running minute is the live chart's
  const to = UnixTime.toStartOf(live.head.timestamp, 'minute')
  const from = UnixTime.toStartOf(live.head.timestamp, 'hour') - UnixTime.DAY
  const rows = await getDb().privacyFlowEvent.getByTimeRange(
    protocolIds,
    from,
    UnixTime(flowsUntil),
  )
  const newer = getListedFlows(snapshot, protocolIds, tokenByBucketId) ?? []
  return {
    flows: [
      ...newer.filter((f) => f.timestamp >= flowsUntil && f.timestamp < to),
      ...rows.flatMap((row) => toFlows(row, tokenByBucketId)),
    ],
    known: [
      { from, toExclusive: flowsUntil },
      { from: Math.max(flowsUntil, live.recentFlowsFrom), toExclusive: to },
    ].filter((stretch) => stretch.from < stretch.toExclusive),
  }
}
