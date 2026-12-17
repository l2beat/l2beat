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
 * dataset, which reads the chain once a day, at noon UTC: those of a range
 * of days, oldest first.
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
 * The frames of the days from `from` to `to`, each read on its day, with
 * the last one before `from` when that day has none: a day without a frame
 * is drawn as the last one before it. Hidden on the snapshot's terms: it
 * runs to the same day, and is drawn only with the snapshot's companies.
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
  const dayOf = (frame: EthereumStakingCompaniesHistoryRecord) =>
    UnixTime.toStartOf(frame.timestamp, 'day')
  const first = frames.findLastIndex((frame) => dayOf(frame) <= from)
  const last = frames.findLastIndex((frame) => dayOf(frame) <= to)
  const shown = frames.slice(Math.max(first, 0), Math.max(last, 0) + 1)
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
