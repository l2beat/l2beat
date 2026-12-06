import type { Milestone } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'

export const BN254_EVACUATION_PATH = '/privacy/bn254-evacuation' as const

/**
 * The advisory the tracker counts from. The time is the post's, decoded from
 * its id (X ids carry their creation time in milliseconds).
 */
export const BN254_ADVISORY = {
  publisher: 'Ethereum Foundation',
  url: 'https://x.com/ethereumfndn/status/2129579712187949567',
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

/** Whether data up to `timestamp` covers any time after the advisory. */
export function reachesPastAdvisory(timestamp: number | undefined) {
  return timestamp !== undefined && timestamp > BN254_ADVISORY.timestamp
}

/** Shown in place of a figure our data cannot give yet. */
export const AWAITING_DATA = 'Awaiting data'
