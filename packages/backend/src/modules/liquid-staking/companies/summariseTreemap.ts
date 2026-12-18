import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { readParquet } from './readParquet'
import {
  type Box,
  type FrameStake,
  getOrganisation,
  isSameStake,
  toHistory,
} from './stakeFrames'

/** A frame of the treemap is a week after the one before, or less. */
const EPOCHS_PER_WEEK = 7 * 225

/** The stake of a box at a frame. */
export interface BoxStake {
  epoch: number
  boxId: number
  eth: number
}

/**
 * The treemap.parquet file: each box's stake at each frame, as Stakalytics
 * sums it for its own page.
 */
export async function readTreemap(
  bytes: Uint8Array,
  options: { name: string; maxUnpackedBytes: number },
): Promise<BoxStake[]> {
  const { rows, columns } = await readParquet(
    bytes,
    ['epoch', 'node_id', 'eth'],
    options,
  )
  const stakes: BoxStake[] = []
  for (let i = 0; i < rows; i++) {
    stakes.push({
      epoch: columns.epoch[i],
      boxId: columns.node_id[i],
      eth: columns.eth[i],
    })
  }
  return stakes
}

/**
 * Each frame of the treemap by organisation, as summariseHistory sums the
 * validators: what its frames of the same epochs have to be. Oldest first.
 */
export function summariseTreemap(
  stakes: BoxStake[],
  boxes: Map<number, Box>,
): EthereumStakingCompaniesHistoryRecord[] {
  const byEpoch = new Map<number, FrameStake>()
  for (const stake of stakes) {
    const organisation = getOrganisation(boxes, stake.boxId)
    let frame = byEpoch.get(stake.epoch)
    if (!frame) {
      frame = { epoch: stake.epoch, totalEth: 0, companies: new Map() }
      byEpoch.set(stake.epoch, frame)
    }
    frame.totalEth += stake.eth
    if (organisation !== undefined) {
      frame.companies.set(
        organisation,
        (frame.companies.get(organisation) ?? 0) + stake.eth,
      )
    }
  }
  return toHistory([...byEpoch.values()].sort((a, b) => a.epoch - b.epoch))
}

/**
 * Whether the history is what the treemap shows: every frame of the treemap
 * from the history's first on is a frame of the history with the same
 * stake, and they come at least weekly, up to the history's last. So one
 * day in seven or more is checked against a sum that Stakalytics made
 * itself. Both oldest first.
 */
export function matchesTreemap(
  history: EthereumStakingCompaniesHistoryRecord[],
  treemap: EthereumStakingCompaniesHistoryRecord[],
): boolean {
  const first = history.at(0)
  const last = history.at(-1)
  if (!first || !last || treemap.at(-1)?.epoch !== last.epoch) return false
  const byEpoch = new Map(history.map((frame) => [frame.epoch, frame]))

  let previous = first.epoch
  for (const published of treemap) {
    if (published.epoch < first.epoch) continue
    const frame = byEpoch.get(published.epoch)
    if (
      !frame ||
      frame.totalEth !== published.totalEth ||
      !isSameStake(frame.companies, published.companies) ||
      published.epoch - previous > EPOCHS_PER_WEEK
    ) {
      return false
    }
    previous = published.epoch
  }
  return true
}
