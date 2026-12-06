import type { LivePrivacyFlows } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { addFlows, getBn254Totals } from './bn254Stats'
import type { Bn254Protocol, Bn254Tracker } from './getBn254Tracker'

export interface LiveBn254Tracker extends Bn254Tracker {
  /** The newest Ethereum block the live figures include. */
  head: LivePrivacyFlows['head']
  /** Undefined while the protocols on Base are on hourly figures. */
  baseHead: LivePrivacyFlows['head'] | undefined
  /** Up to when every live figure counts: the older of the two heads. */
  countedTo: number
  /** The value secured the live flows were added to. */
  tvsTimestamp: number
  /** The protocols that could not be brought up to their chain's head. */
  hourlyProtocolIds: string[]
}

/**
 * The hourly figures with the flows of the newest blocks on top. Undefined when
 * the Ethereum snapshot does not continue them without a gap. Without a Base
 * snapshot that does, only the protocols on Base stay hourly.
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
  snapshots: {
    ethereum: LivePrivacyFlows
    base: LivePrivacyFlows | undefined
  },
  /** The prices of the tokens counted in each protocol's value secured. */
  valuePriceIds: Record<string, string[]>,
): LiveBn254Tracker | undefined {
  const { tvsTimestamp, flowsUntil } = hourly
  if (tvsTimestamp === undefined || flowsUntil === undefined) return undefined
  const [ethereum, base] = [snapshots.ethereum, snapshots.base].map((s) =>
    s && continuesFrom(s, tvsTimestamp) && continuesFrom(s, flowsUntil)
      ? s
      : undefined,
  )
  if (!ethereum) return undefined

  const hourlyProtocolIds: string[] = []
  const protocols = hourly.protocols.map((protocol): Bn254Protocol => {
    const { valueSecured, flows } = protocol
    const snapshot = [ethereum, base].find((s) =>
      s?.projectIds.includes(protocol.id),
    )
    if (!snapshot || valueSecured === undefined || typeof flows === 'string') {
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

  return {
    ...hourly,
    protocols,
    totals: getBn254Totals(protocols),
    head: ethereum.head,
    baseHead: base?.head,
    countedTo: Math.min(
      ethereum.head.timestamp,
      base?.head.timestamp ?? ethereum.head.timestamp,
    ),
    tvsTimestamp,
    hourlyProtocolIds,
  }
}

/** Whether the sums from `timestamp` on are all there, with no part of an hour. */
function continuesFrom(snapshot: LivePrivacyFlows, timestamp: number): boolean {
  return (
    timestamp >= snapshot.from &&
    timestamp <= snapshot.head.timestamp &&
    UnixTime.isFull(UnixTime(timestamp), 'hour')
  )
}
