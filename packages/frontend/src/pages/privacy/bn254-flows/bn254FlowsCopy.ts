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

export const BN254_FLOWS_DATA_NOTES = {
  heading: 'How to read the figures',
  paragraphs: [
    'Value secured is in USD and moves with token prices. Net flow does not: it is deposits minus withdrawals, each at its price at the time.',
    'Deposits and withdrawals count from the advisory, for the tokens we index in each protocol. Hourly figures count them up to the same time for every protocol. Where we do not index them, the table says so and the totals leave them out.',
    'A protocol with more than one pool, such as Tornado Cash with a pool for each token and amount, lists the same figures for each pool. A pool’s value secured is what its contract holds.',
  ],
}

export const NET_FLOW_DESCRIPTION =
  'Deposits minus withdrawals since the advisory, each at its price at the time. Excludes price moves. Green marks more leaving, red more coming in.'

/** Only for the page: its markdown has the hourly figures. */
export const BN254_FLOWS_LIVE_NOTE =
  'While the figures are live, deposits and withdrawals are read from Ethereum as blocks arrive. Value secured is then the last hourly value, plus deposits and minus withdrawals since, in the tokens it counts. Price moves and other balance changes show up with the next hourly value. Protocols marked “Hourly data” stay at their last hourly figures, also in the totals. So do pools: where they are marked “Hourly data”, they need not add up to their live protocol’s figures. The newest figures can still change when Ethereum replaces a block or an hour gets its final price.'

/** Only for the page: its markdown has no charts. */
export const BN254_FLOWS_CHARTS_NOTE =
  'Charts ending today include live data when available. Deposits and withdrawals since the last hourly figures leave out protocols marked “Hourly data”. Without live data, shaded periods are not yet indexed for every protocol. The dashed lines show deposits and withdrawals so far in the current hour, six-hour period or day.'

/** Only for the page: its markdown has no single flows. */
export const BN254_RECENT_FLOWS_NOTE =
  'Recent deposits and withdrawals are read from Ethereum as blocks arrive, and leave out protocols marked “Hourly data”. Their chart shows 30 minutes at a time and goes back 24 hours. Each column is a minute, or two on a small screen, and each tile a flow, its area in proportion to its USD value. A column too small to see at that scale is a thin bar.'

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
  flowsUntil,
  head,
  hourlyProtocolIds,
}: LiveBn254Tracker) {
  const hourly = getNames(protocols, (p) => hourlyProtocolIds.includes(p.id))
  const withPools = getNames(
    protocols,
    (p) => p.pools !== undefined && !hourlyProtocolIds.includes(p.id),
  )
  return [
    `Deposits and withdrawals counted to ${at(head.timestamp)}. Value secured is the ${at(tvsTimestamp)} hourly value, plus the deposits and minus the withdrawals since then in the tokens it counts. Later price moves are not included.`,
    ...(hourly ? [`Hourly data only: ${hourly}.`] : []),
    ...(withPools && flowsUntil !== undefined
      ? [
          `The pools of ${withPools} have hourly data: deposits and withdrawals counted to ${at(flowsUntil)}, value as of ${at(tvsTimestamp)}.`,
        ]
      : []),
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
