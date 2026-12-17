import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import {
  getMockSnapshot,
  STAKING_COMPANIES_MAX_AGE,
} from './getStakingCompanies'

/**
 * The stake of the largest staking organisations at the frames of the
 * dataset, weekly: enough of them to draw a range of days, oldest first.
 */
export interface StakingCompaniesHistory {
  /** Unix seconds of each frame. */
  timestamps: number[]
  /** All ETH staked at each frame, in the dataset. */
  totalEth: number[]
  /** By organisation id, its ETH at each frame, its token's ETH included. */
  companies: Record<string, number[]>
}

/** For the days from `from` to `to`; none when there is none or it is stale. */
export async function getStakingCompaniesHistory(
  from: UnixTime,
  to: UnixTime,
): Promise<StakingCompaniesHistory | undefined> {
  const frames = env.MOCK
    ? getMockFrames()
    : await getDb().ethereumStakingCompaniesHistory.getAll()
  return toStakingCompaniesHistory(frames, from, to, UnixTime.now())
}

/**
 * The frames around the days, from the last one up to `from` to the first
 * one from `to` on, so that every day lies between two frames where the
 * history reaches that far. Hidden on the snapshot's terms: it runs to the
 * same day, and is drawn only with the snapshot's companies.
 */
export function toStakingCompaniesHistory(
  frames: EthereumStakingCompaniesHistoryRecord[],
  from: number,
  to: number,
  now: number,
): StakingCompaniesHistory | undefined {
  const latest = frames.at(-1)
  if (!latest || now - latest.timestamp > STAKING_COMPANIES_MAX_AGE) {
    return undefined
  }
  const first = frames.findLastIndex((frame) => frame.timestamp <= from)
  const last = frames.findIndex((frame) => frame.timestamp >= to)
  const shown = frames.slice(
    Math.max(first, 0),
    last === -1 ? frames.length : last + 1,
  )
  const ids = new Set(shown.flatMap((frame) => Object.keys(frame.companies)))
  return {
    timestamps: shown.map((frame) => frame.timestamp),
    totalEth: shown.map((frame) => frame.totalEth),
    companies: Object.fromEntries(
      [...ids].map((id) => [
        id,
        shown.map((frame) => frame.companies[id] ?? 0),
      ]),
    ),
  }
}

/**
 * Weekly frames that end at the mock snapshot, each company growing to its
 * stake there from a start of its own, so the layers differ in shape.
 */
function getMockFrames(): EthereumStakingCompaniesHistoryRecord[] {
  const snapshot = getMockSnapshot()
  const weeks = 160
  return Array.from({ length: weeks + 1 }, (_, i) => {
    const age = weeks - i
    return {
      timestamp: UnixTime(snapshot.epochTimestamp - age * 7 * UnixTime.DAY),
      epoch: snapshot.epoch - age * 1_575,
      totalEth: snapshot.totalEth * (1 - age / (weeks * 5)),
      companies: Object.fromEntries(
        snapshot.companies.flatMap((company, j) => {
          const start = (j * weeks) / (snapshot.companies.length * 2)
          const grown = Math.min(Math.max((i - start) / (weeks - start), 0), 1)
          const eth = (company.eth + company.inferredEth) * grown ** (1 + j / 4)
          return eth > 0 ? [[company.id, eth]] : []
        }),
      ),
    }
  })
}
