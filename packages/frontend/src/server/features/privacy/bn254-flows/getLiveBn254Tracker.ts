import {
  LIVE_PRIVACY_FLOWS_KEYS,
  LivePrivacyFlows,
  type LivePrivacyFlowsChain,
} from '@l2beat/database'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { BN254_LIVE_FOR_SECONDS } from '~/pages/privacy/bn254-flows/bn254Advisory'
import { getDb } from '~/server/database'
import { ps } from '~/server/projects'
import { getLogger } from '~/server/utils/logger'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import { addLiveFlows, type LiveBn254Tracker } from './addLiveFlows'
import { type Bn254Tracker, getBn254Tracker } from './getBn254Tracker'

/** Every open page polls; one read serves them all for this long. */
const SHARED_READ_SECONDS = 3

/**
 * Below the limit of the page, which ends live for all protocols on the older
 * head. So a page that polls gets figures without Base before that.
 */
const BASE_LIVE_FOR_SECONDS = BN254_LIVE_FOR_SECONDS - 60

const cache = new FrontendInMemoryCache('getLiveBn254Tracker')

export interface LiveBn254Response {
  /** The server's clock at the read, to age the head by: a device's may be off. */
  readAt: number
  /** Undefined without a recent Ethereum block that continues the hourly data. */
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
    return { readAt: UnixTime.now(), live: undefined, hourly: undefined }

  try {
    const { hourly, live, snapshot } = await readLive()
    const readAt = UnixTime.now()
    if (live && readAt - live.countedTo <= BN254_LIVE_FOR_SECONDS) {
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

async function readLive() {
  const [{ tracker, valuePriceIds }, ethereum, base] = await Promise.all([
    cache.get(
      { key: ['hourly'], ttl: 5 * 60, staleWhileRevalidate: 25 * 60 },
      getHourly,
    ),
    readSnapshot('ethereum'),
    // It has 0.1% of the value, so a failed read must not take the rest down.
    readSnapshot('base').catch(() => undefined),
  ])
  return {
    hourly: tracker,
    live:
      ethereum &&
      addLiveFlows(
        tracker,
        {
          ethereum,
          base:
            base &&
            UnixTime.now() - base.head.timestamp <= BASE_LIVE_FOR_SECONDS
              ? base
              : undefined,
        },
        valuePriceIds,
      ),
    snapshot: ethereum,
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
    select: ['tvsConfig'],
  })
  const valuePriceIds = Object.fromEntries(
    projects.map((p) => [p.id, p.tvsConfig.map((token) => token.priceId)]),
  )
  return { tracker, valuePriceIds }
}

function readSnapshot(
  chain: LivePrivacyFlowsChain,
): Promise<LivePrivacyFlows | undefined> {
  return cache.get(
    { key: ['snapshot', chain], ttl: SHARED_READ_SECONDS, cacheNullish: true },
    async () => {
      const row = await getDb().appState.findByKey(
        LIVE_PRIVACY_FLOWS_KEYS[chain],
      )
      return row && LivePrivacyFlows.parse(JSON.parse(row.value))
    },
  )
}
