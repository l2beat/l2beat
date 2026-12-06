import { v } from '@l2beat/validate'

/** The app state of each chain we read live. One each, so one can fail alone. */
export const LIVE_PRIVACY_FLOWS_KEYS = {
  ethereum: 'livePrivacyFlows',
  base: 'livePrivacyFlowsBase',
} as const

export type LivePrivacyFlowsChain = keyof typeof LIVE_PRIVACY_FLOWS_KEYS

/**
 * What is in those app states, as JSON: the deposits and withdrawals of the
 * chain's newest blocks, summed per hour. They overlap with the hourly
 * `PrivacyFlowEvent` rows on purpose. A reader takes the rows up to the hour
 * they have synced to and these sums from that hour on, so whatever hour that
 * is, nothing is counted twice or lost.
 */
export type LivePrivacyFlows = v.infer<typeof LivePrivacyFlows>
export const LivePrivacyFlows = v.object({
  /** The start of the first hour read */
  from: v.number(),
  /** The newest block read. Every flow from `from` up to here is counted */
  head: v.object({ number: v.number(), timestamp: v.number() }),
  /** The projects all of whose flows are read, also those with none */
  projectIds: v.array(v.string()),
  hours: v.array(
    v.object({
      projectId: v.string(),
      priceId: v.string(),
      /** The start of the hour the flows happened in */
      hour: v.number(),
      depositsUsd: v.number(),
      depositsCount: v.number(),
      withdrawalsUsd: v.number(),
      withdrawalsCount: v.number(),
    }),
  ),
})
