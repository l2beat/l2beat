import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type {
  Bn254Protocol,
  Bn254Tracker,
} from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { formatTimestamp } from '~/utils/dates'

// Shared by the page and its markdown.
export const BN254_FLOWS_SCOPE =
  'Privacy protocols reviewed on ETHBEAT that verify proofs over the BN254 curve and whose value we track. This page does not assess the advisory. It follows what the protocols hold and what has moved in and out since it came out.'

export const BN254_FLOWS_DATA_NOTES = {
  heading: 'How to read the figures',
  paragraphs: [
    'Value secured is in USD, so it moves with token prices as well as with deposits and withdrawals.',
    'Net flow is deposits minus withdrawals, each at its price at the time, so it excludes price moves. Deposits and withdrawals count from the advisory, for the tokens we index in each protocol. Hourly figures count them up to the same time for every protocol. Where we do not index them, the table says so and the totals leave them out.',
  ],
}

export const NET_FLOW_DESCRIPTION =
  'Deposits minus withdrawals since the advisory, each at its price at the time. Excludes price moves. Green marks more leaving, red more coming in.'

/** Only for the page: its markdown has the hourly figures. */
export const BN254_FLOWS_LIVE_NOTE =
  'While the figures are live, deposits and withdrawals are read from Ethereum and Base as blocks arrive. Value secured is then the last hourly value plus the deposits and minus the withdrawals since, for the tokens we index. It leaves out price moves and anything else that changed a balance since that hour. Protocols we cannot follow live stay at their last hourly figures, and the totals add those to the live ones. The note under the totals names them. The newest figures can still change when a chain replaces a block or an hour gets its final price. The charts always show hourly data.'

/**
 * When each figure was measured, and which protocols the totals leave out while
 * data catches up. Flows get their own date only when it differs from the
 * value's.
 */
export function getFreshnessNote({
  protocols,
  tvsTimestamp,
  flowsUntil,
}: Bn254Tracker) {
  const parts: string[] = []
  if (tvsTimestamp !== undefined) {
    parts.push(
      `Value as of ${at(tvsTimestamp)}.`,
      ...getMissingValueNote(protocols),
    )
  }
  if (flowsUntil !== undefined) {
    if (flowsUntil !== tvsTimestamp) {
      parts.push(`Deposits and withdrawals counted to ${at(flowsUntil)}.`)
    }
    parts.push(...getAwaitingFlowsNote(protocols))
  }
  return parts.join(' ')
}

/** The same for the live figures, with what they leave out. */
export function getLiveFreshnessNote({
  protocols,
  tvsTimestamp,
  head,
  baseHead,
  hourlyProtocolIds,
}: LiveBn254Tracker) {
  const hourly = getNames(protocols, (p) => hourlyProtocolIds.includes(p.id))
  const countedTo = Math.min(
    head.timestamp,
    baseHead?.timestamp ?? head.timestamp,
  )
  return [
    `Deposits and withdrawals counted to ${at(countedTo)} and added to the value of ${at(tvsTimestamp)}. Price moves since then are not included.`,
    ...(hourly ? [`Hourly data only: ${hourly}.`] : []),
    ...getMissingValueNote(protocols),
    ...getAwaitingFlowsNote(protocols),
  ].join(' ')
}

function getMissingValueNote(protocols: Bn254Protocol[]) {
  const names = getNames(protocols, (p) => p.valueSecured === undefined)
  return names ? [`Value leaves out ${names}: no data.`] : []
}

function getAwaitingFlowsNote(protocols: Bn254Protocol[]) {
  const names = getNames(protocols, (p) => p.flows === 'awaiting')
  return names
    ? [
        `Deposits and withdrawals leave out ${names} until indexing reaches the advisory.`,
      ]
    : []
}

function getNames(
  protocols: Bn254Protocol[],
  included: (protocol: Bn254Protocol) => boolean,
) {
  return protocols
    .filter(included)
    .map((p) => p.name)
    .join(', ')
}

function at(timestamp: number) {
  return formatTimestamp(timestamp, { mode: 'datetime' })
}
