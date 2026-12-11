import type { Milestone } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'

export const BN254_FLOWS_PATH = '/privacy/bn254-flows' as const

/**
 * The advisory the tracker counts from. The blog post only has a date, so the
 * time is that of the Foundation's X post announcing it, decoded from its id
 * (X ids carry their creation time in milliseconds):
 * https://x.com/ethereumfndn/status/2129579712187949567
 */
export const BN254_ADVISORY = {
  publisher: 'Ethereum Foundation',
  url: 'https://blog.ethereum.org/2026/12/06/bn254-security-warning',
  // 2026-12-06 14:12:23 UTC
  timestamp: UnixTime(1796566343),
  /** What the advisory says, in our words, for the page and the chart marker. */
  summary:
    'The Ethereum Foundation advises treating the BN254 curve as insecure against classical (non-quantum) attackers, and Tornado Cash users to withdraw their funds over the coming weeks.',
}

export const BN254_ADVISORY_MILESTONE: Milestone = {
  type: 'disclosure',
  title: 'BN254 advisory',
  date: new Date(BN254_ADVISORY.timestamp * 1000).toISOString(),
  url: BN254_ADVISORY.url,
  linkLabel: 'Read the advisory',
  description: BN254_ADVISORY.summary,
}

/**
 * How old the newest block can be for the figures to count as live. Usually it
 * is under a minute old.
 */
export const BN254_LIVE_FOR_SECONDS = 3 * 60

/** How many the chart of recent flows shows at once. */
export const BN254_RECENT_MINUTES = 30

/** From when on the live figures come with every flow, for that chart. */
export function getRecentChartFrom(headTimestamp: number) {
  return (
    UnixTime.toStartOf(headTimestamp, 'minute') -
    BN254_RECENT_MINUTES * UnixTime.MINUTE
  )
}

/** How many of them the table under it lists. */
export const BN254_RECENT_ROWS = 3

/** Shown in place of a figure our data cannot give yet. */
export const AWAITING_DATA = 'Awaiting data'
