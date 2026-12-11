import { v } from '@l2beat/validate'

/**
 * What is in the `livePrivacyFlows` app state, as JSON: the deposits and
 * withdrawals of Ethereum's newest blocks, summed per hour. They overlap with
 * the hourly `PrivacyFlowEvent` rows on purpose. A reader takes the rows up to
 * the hour they have synced to and these sums from that hour on, so whatever
 * hour that is, nothing is counted twice or lost.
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
  /**
   * Each project's newest deposits and newest withdrawals, newest first: all of
   * the last hours, and some older ones. Missing in a snapshot from a backend
   * that does not keep them yet.
   */
  recent: v
    .array(
      v.object({
        projectId: v.string(),
        /** Tells the token, which the project's config has */
        bucketId: v.string(),
        direction: v.enum(['deposit', 'withdrawal']),
        timestamp: v.number(),
        txHash: v.string(),
        logIndex: v.number(),
        /** In whole tokens */
        amount: v.number(),
        valueUsd: v.number(),
      }),
    )
    .optional(),
  /** `recent` has every flow from here on. Missing like `recent` */
  recentFrom: v.number().optional(),
})
