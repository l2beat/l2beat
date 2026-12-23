import { LivePrivacyFlows } from '@l2beat/database'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { BN254_LIVE_FOR_SECONDS } from '~/pages/privacy/bn254-flows/bn254Advisory'
import { getDb } from '~/server/database'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { ps } from '~/server/projects'
import { getLogger } from '~/server/utils/logger'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import {
  addLiveFlows,
  type LiveBn254Hour,
  type LiveBn254Tracker,
} from './addLiveFlows'
import { NO_FLOWS } from './bn254Stats'
import { type Bn254Tracker, getBn254Tracker } from './getBn254Tracker'

/** Every open page polls; one read serves them all for this long. */
const SHARED_READ_SECONDS = 3

const cache = new FrontendInMemoryCache('getLiveBn254Tracker')

export interface LiveBn254Response {
  /** The server's clock at the read, to age the head by: a device's may be off. */
  readAt: number
  /** Undefined without a recent block, or one that continues the hourly data. */
  live: LiveBn254Tracker | undefined
  /** What to fall back to: a page open for hours has old ones. */
  hourly: Bn254Tracker | undefined
}

/**
 * For the page only. The .md page and the public API keep the hourly figures,
 * as a live one can still change with a reorg or the hour's price.
 */
export async function getLiveBn254Tracker(): Promise<LiveBn254Response> {
  if (env.MOCK)
    return { readAt: getMockNow(), live: undefined, hourly: undefined }

  try {
    const { hourly, live, snapshot } = await readLive()
    const readAt = UnixTime.now()
    if (live && readAt - live.head.timestamp <= BN254_LIVE_FOR_SECONDS) {
      return { readAt, live, hourly }
    }
    warnUnavailable(
      live
        ? 'old block'
        : snapshot
          ? 'does not continue hourly data'
          : 'no snapshot',
    )
    return { readAt, live: undefined, hourly }
  } catch (error) {
    warnUnavailable('failed read', error)
    throw error
  }
}

/** The hourly figures, and the live ones and the snapshot they are from. */
export async function readLive() {
  const [{ tracker, valuePriceIds, tokenByBucketId, indexedHours }, snapshot] =
    await Promise.all([
      cache.get(
        { key: ['hourly'], ttl: 5 * 60, staleWhileRevalidate: 25 * 60 },
        getHourly,
      ),
      cache.get(
        { key: ['snapshot'], ttl: SHARED_READ_SECONDS, cacheNullish: true },
        readSnapshot,
      ),
    ])
  return {
    hourly: tracker,
    live:
      snapshot &&
      addLiveFlows(
        tracker,
        snapshot,
        valuePriceIds,
        tokenByBucketId,
        indexedHours,
      ),
    snapshot,
    tokenByBucketId,
  }
}

let lastWarning = 0

/** Repeats while it lasts, which keeps the Kibana rule that watches it active. */
function warnUnavailable(reason: string, error?: unknown) {
  const now = UnixTime.now()
  if (now - lastWarning < UnixTime.MINUTE) return
  lastWarning = now
  getLogger()
    .for('getLiveBn254Tracker')
    .warn('Live BN254 figures unavailable', { reason, error })
}

async function getHourly() {
  const tracker = await getBn254Tracker()
  const projects = await ps.getProjects({
    ids: tracker.protocols.map((p) => ProjectId(p.id)),
    select: ['tvsConfig', 'privacyInfo'],
  })
  const valuePriceIds = Object.fromEntries(
    projects.map((p) => [p.id, p.tvsConfig.map((token) => token.priceId)]),
  )
  const tokenByBucketId = Object.fromEntries(
    projects.flatMap((p) =>
      p.privacyInfo.tokens.flatMap(({ token, buckets }) =>
        buckets.map((bucket) => [bucket.id, token]),
      ),
    ),
  )
  const indexedHours = await getIndexedHours(tracker)
  return { tracker, valuePriceIds, tokenByBucketId, indexedHours }
}

// A daily point can start before the 12-hour live snapshot.
async function getIndexedHours({
  protocols,
  flowsUntil,
}: Bn254Tracker): Promise<LiveBn254Hour[]> {
  if (flowsUntil === undefined) return []
  const from = flowsUntil - UnixTime.DAY
  const rows = await getDb().privacyFlowEvent.getBucketedByProjectIds(
    protocols.filter((p) => typeof p.flows === 'object').map((p) => p.id),
    from,
    flowsUntil,
    'hour',
  )
  const hours = Array.from({ length: 24 }, (_, i) => ({
    hour: from + i * UnixTime.HOUR,
    ...NO_FLOWS,
  }))
  for (const row of rows) {
    const hour = hours[(row.timestamp - from) / UnixTime.HOUR]
    if (!hour) continue
    hour.depositsCount += row.depositCount
    hour.withdrawalsCount += row.withdrawalCount
    hour.depositsUsd += row.depositValueUsd
    hour.withdrawalsUsd += row.withdrawalValueUsd
  }
  return hours
}

async function readSnapshot(): Promise<LivePrivacyFlows | undefined> {
  const row = await getDb().appState.findByKey('livePrivacyFlows')
  return row && LivePrivacyFlows.parse(JSON.parse(row.value))
}
