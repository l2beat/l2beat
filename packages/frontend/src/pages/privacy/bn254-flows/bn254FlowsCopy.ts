import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type {
  Bn254Protocol,
  Bn254Tracker,
} from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { formatTimestamp } from '~/utils/dates'

// Shared by the page and its markdown.
export const BN254_FLOWS_SCOPE =
  'Privacy protocols reviewed on ETHBEAT where a proof over the BN254 curve is enough to withdraw funds, and whose value we track. Archived protocols are left out. This page does not assess the advisory.'

/** Only for the markdown: the page says it in its description. */
export const BN254_FLOWS_SUBJECT =
  'It follows what the protocols hold and what moved in or out since the advisory.'

/** Only for the page: its markdown has no charts. */
export const BN254_FLOWS_TABLE_NOTE =
  'The flow columns count from the advisory, whatever the chart range.'

export const BN254_FLOWS_DATA_NOTES = {
  heading: 'How to read the figures',
  paragraphs: [
    'Value secured is in USD and moves with token prices. Net flow does not: it is deposits minus withdrawals, each at its price at the time.',
    'Deposits and withdrawals count from the advisory, for the tokens we index in each protocol. Hourly figures count them up to the same time for every protocol. Where we do not index them, the table says so and the totals leave them out.',
  ],
}

export const NET_FLOW_DESCRIPTION =
  'Deposits minus withdrawals since the advisory, each at its price at the time. Excludes price moves. Green marks more leaving, red more coming in.'

/** Only for the page: its markdown has the hourly figures. */
export const BN254_FLOWS_LIVE_NOTE =
  'While the figures are live, deposits and withdrawals are read from Ethereum as blocks arrive. Value secured is then the last hourly value, plus deposits and minus withdrawals since, in the tokens it counts. Price moves and other balance changes show up with the next hourly value. Protocols marked “Hourly data” stay at their last hourly figures, also in the totals. The newest figures can still change when Ethereum replaces a block or an hour gets its final price.'

/** Only for the page: its markdown has no charts. */
export const BN254_FLOWS_CHARTS_NOTE =
  'The 24H and 7D charts are live while the figures are. Their newest hours of deposits and withdrawals leave out protocols marked “Hourly data” until those hours are indexed. Longer ranges show indexed data only. A chart that is not live says whether its data is hourly, 6-hour or daily.'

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
      flowsUntil === tvsTimestamp
        ? `Value, deposits and withdrawals as of ${at(tvsTimestamp)}.`
        : `Value as of ${at(tvsTimestamp)}.`,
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
  hourlyProtocolIds,
}: LiveBn254Tracker) {
  const hourly = getNames(protocols, (p) => hourlyProtocolIds.includes(p.id))
  return [
    `Deposits and withdrawals counted to ${at(head.timestamp)}. Value secured is the ${at(tvsTimestamp)} hourly value, plus the deposits and minus the withdrawals since then in the tokens it counts. Later price moves are not included.`,
    ...(hourly ? [`Hourly data only: ${hourly}.`] : []),
    ...getMissingValueNote(protocols),
    ...getAwaitingFlowsNote(protocols),
  ].join(' ')
}

/** What the list of recent flows has, and whose it lacks. */
export function getRecentFlowsNote({
  protocols,
  hourlyProtocolIds,
}: LiveBn254Tracker) {
  const missing = getNames(protocols, (p) => hourlyProtocolIds.includes(p.id))
  return [
    'Newest first, read from Ethereum as blocks arrive, for the tokens we index. A row can still disappear when Ethereum replaces a block.',
    ...(missing
      ? [`Not included: ${missing}, as we have no live data for them.`]
      : []),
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
