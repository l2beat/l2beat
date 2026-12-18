import type { LivePrivacyFlows } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import {
  addFlows,
  type Bn254Flows,
  getBn254Totals,
  NO_FLOWS,
} from './bn254Stats'
import type { Bn254Protocol, Bn254Tracker } from './getBn254Tracker'
import {
  getRecentFlows,
  getRecentFlowsFrom,
  type RecentBn254Flow,
} from './getRecentFlows'

export interface LiveBn254Hour extends Bn254Flows {
  hour: number
}

export interface LiveBn254Tracker extends Bn254Tracker {
  /** The newest Ethereum block the live figures include. */
  head: { number: number; timestamp: number }
  /** The value secured the live flows were added to. */
  tvsTimestamp: number
  /** The protocols that could not be brought up to `head`. */
  hourlyProtocolIds: string[]
  /**
   * Indexed hours followed by live hours, including quiet hours. The last hour is still running.
   */
  flowHours: LiveBn254Hour[]
  /** The live protocols' newest single flows, for their chart and table. */
  recentFlows: RecentBn254Flow[] | undefined
  /** The first minute from which `recentFlows` has every flow. */
  recentFlowsFrom: number
}

/**
 * The hourly figures with the flows of the newest blocks on top. Undefined when
 * the snapshot does not continue them without a gap.
 *
 * The live sums reach hours back into what the hourly data already has, so only
 * the hours it has not reached are added. Its flows and its values can end at
 * different hours, and each continues from its own end. That makes it safe to
 * combine a cached hourly result with a newer snapshot.
 *
 * The live value is the last hourly one plus deposits and minus withdrawals
 * since, for the tokens value secured counts.
 */
export function addLiveFlows(
  hourly: Bn254Tracker,
  snapshot: LivePrivacyFlows,
  /** The prices of the tokens counted in each protocol's value secured. */
  valuePriceIds: Record<string, string[]>,
  tokenByBucketId: Record<string, { symbol: string }>,
  indexedHours: LiveBn254Hour[],
): LiveBn254Tracker | undefined {
  const { tvsTimestamp, flowsUntil } = hourly
  if (
    tvsTimestamp === undefined ||
    flowsUntil === undefined ||
    !continuesFrom(snapshot, tvsTimestamp) ||
    !continuesFrom(snapshot, flowsUntil)
  ) {
    return undefined
  }

  const hourlyProtocolIds: string[] = []
  const protocols = hourly.protocols.map((protocol): Bn254Protocol => {
    const { valueSecured, flows } = protocol
    if (
      !snapshot.projectIds.includes(protocol.id) ||
      valueSecured === undefined ||
      typeof flows === 'string'
    ) {
      hourlyProtocolIds.push(protocol.id)
      return protocol
    }

    const hours = snapshot.hours.filter((h) => h.projectId === protocol.id)
    const liveValue = hours
      .filter(
        (h) =>
          h.hour >= tvsTimestamp &&
          valuePriceIds[protocol.id]?.includes(h.priceId),
      )
      .reduce((sum, h) => sum + h.depositsUsd - h.withdrawalsUsd, valueSecured)
    return {
      ...protocol,
      // A pool emptied at a newer price than its value had would end below zero.
      valueSecured: Math.max(0, liveValue),
      flows: hours.filter((h) => h.hour >= flowsUntil).reduce(addFlows, flows),
    }
  })
  if (hourlyProtocolIds.length === protocols.length) return undefined

  const liveProtocolIds = getLiveProtocolIds({ protocols, hourlyProtocolIds })
  return {
    ...hourly,
    protocols,
    totals: getBn254Totals(protocols),
    head: snapshot.head,
    tvsTimestamp,
    hourlyProtocolIds,
    flowHours: [
      ...indexedHours,
      ...getFlowHours(snapshot, liveProtocolIds, flowsUntil),
    ],
    recentFlows: getRecentFlows(snapshot, liveProtocolIds, tokenByBucketId),
    recentFlowsFrom: getRecentFlowsFrom(snapshot, liveProtocolIds),
  }
}

export function getLiveProtocolIds({
  protocols,
  hourlyProtocolIds,
}: Pick<LiveBn254Tracker, 'protocols' | 'hourlyProtocolIds'>): string[] {
  return protocols
    .map((p) => p.id)
    .filter((id) => !hourlyProtocolIds.includes(id))
}

function getFlowHours(
  { head, hours }: LivePrivacyFlows,
  protocolIds: string[],
  from: number,
): LiveBn254Hour[] {
  const counted = hours.filter((h) => protocolIds.includes(h.projectId))
  return generateTimestamps(
    [from, UnixTime.toStartOf(head.timestamp, 'hour')],
    'hour',
  ).map((hour) => ({
    hour,
    ...counted.filter((h) => h.hour === hour).reduce(addFlows, NO_FLOWS),
  }))
}

/** Whether the sums from `timestamp` on are all there, with no part of an hour. */
function continuesFrom(snapshot: LivePrivacyFlows, timestamp: number): boolean {
  return (
    timestamp >= snapshot.from &&
    timestamp <= snapshot.head.timestamp &&
    UnixTime.isFull(UnixTime(timestamp), 'hour')
  )
}
