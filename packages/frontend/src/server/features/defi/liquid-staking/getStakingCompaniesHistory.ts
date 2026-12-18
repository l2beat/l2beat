import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import {
  getMockSnapshot,
  STAKING_COMPANIES_MAX_AGE,
} from './getStakingCompanies'

/**
 * The stake of the largest staking organisations on each day of a chart, in
 * the dataset, which reads the chain once a day, at noon UTC: a value per
 * day, in the days' order.
 */
export interface StakingCompaniesHistory {
  /** All ETH staked on each day, in the dataset. */
  totalEth: number[]
  /** By organisation id, its ETH on each day, its token's ETH included. */
  companies: Record<string, number[]>
}

/** For `days`, oldest first; none when there is none or it is stale. */
export async function getStakingCompaniesHistory(
  days: UnixTime[],
): Promise<StakingCompaniesHistory | undefined> {
  const frames = env.MOCK
    ? getMockFrames()
    : await getDb().ethereumStakingCompaniesHistory.getAll()
  return toStakingCompaniesHistory(frames, days, UnixTime.now())
}

/**
 * Each day's stake from the frame read on that day. A day without one, as
 * the latest days are until their release, has the last frame before it; a
 * day before every frame has the first. Both are oldest first. Hidden on
 * the snapshot's terms: it runs to the same day, and is drawn only with the
 * snapshot's companies.
 */
export function toStakingCompaniesHistory(
  frames: EthereumStakingCompaniesHistoryRecord[],
  days: number[],
  now: number,
): StakingCompaniesHistory | undefined {
  const latest = frames.at(-1)
  if (!latest || now - latest.timestamp > STAKING_COMPANIES_MAX_AGE) {
    return undefined
  }
  let index = 0
  const shown = days.map((day) => {
    // A day's frame is never before that of the day before it.
    while (isReadBy(frames[index + 1], day)) index++
    return frames[index] ?? latest
  })
  const ids = new Set(shown.flatMap((frame) => Object.keys(frame.companies)))
  return {
    totalEth: shown.map((frame) => frame.totalEth),
    companies: Object.fromEntries(
      [...ids].map((id) => [
        id,
        shown.map((frame) => frame.companies[id] ?? 0),
      ]),
    ),
  }
}

/** Whether there is a frame, read on the day or before it. */
function isReadBy(
  frame: EthereumStakingCompaniesHistoryRecord | undefined,
  day: number,
): boolean {
  return (
    frame !== undefined && UnixTime.toStartOf(frame.timestamp, 'day') <= day
  )
}

/**
 * A frame a day that ends at the mock snapshot, each company growing to its
 * stake there from a start of its own, so the layers differ in shape.
 */
function getMockFrames(): EthereumStakingCompaniesHistoryRecord[] {
  const snapshot = getMockSnapshot()
  const days = 1_120
  return Array.from({ length: days + 1 }, (_, i) => {
    const age = days - i
    return {
      timestamp: UnixTime(snapshot.epochTimestamp - age * UnixTime.DAY),
      epoch: snapshot.epoch - age * 225,
      totalEth: snapshot.totalEth * (1 - age / (days * 5)),
      companies: Object.fromEntries(
        snapshot.companies.flatMap((company, j) => {
          const start = (j * days) / (snapshot.companies.length * 2)
          const grown = Math.min(Math.max((i - start) / (days - start), 0), 1)
          const eth = (company.eth + company.inferredEth) * grown ** (1 + j / 4)
          return eth > 0 ? [[company.id, eth]] : []
        }),
      ),
    }
  })
}
