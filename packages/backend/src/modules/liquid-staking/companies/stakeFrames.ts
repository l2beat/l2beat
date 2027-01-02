import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { slotStart } from '@l2beat/shared-pure'
import { StakalyticsDataError } from './StakalyticsClient'
import { isAttributed, MIN_STORED_SHARE, readCsv } from './summariseCompanies'

const SLOTS_PER_EPOCH = 32

/** A box of the Stakalytics treemap: validators attributed the same way. */
export interface Box {
  /** Empty when the box is not attributed to anyone. */
  organisation: string
  /** What the attribution rests on: derived, asserted or inferred. */
  basis: string
}

/**
 * The boxes.csv file: the organisation and the basis that validators.csv
 * gives each validator of a box, for every box the history has.
 */
export async function readBoxes(
  lines: AsyncIterable<string>,
): Promise<Map<number, Box>> {
  const boxes = new Map<number, Box>()
  for await (const row of readCsv(lines, ['box_id', 'organisation', 'basis'])) {
    const boxId = Number(row.box_id)
    if (row.box_id === '' || !Number.isSafeInteger(boxId) || boxId < 0) {
      throw new StakalyticsDataError('Stakalytics box has no number', {
        boxId: row.box_id,
      })
    }
    boxes.set(boxId, { organisation: row.organisation, basis: row.basis })
  }
  return boxes
}

/**
 * The organisation that the stake of a box is counted for; none for a box
 * that nobody is counted for.
 */
export function getOrganisation(
  boxes: Map<number, Box>,
  boxId: number,
): string | undefined {
  const box = boxes.get(boxId)
  // Its stake could belong to anyone, so no frame with it can be summed.
  if (!box) {
    throw new StakalyticsDataError('Stakalytics box is not described', {
      boxId,
    })
  }
  return isAttributed(box.organisation, box.basis)
    ? box.organisation
    : undefined
}

/** The stake at an epoch, before the organisations to store are picked. */
export interface FrameStake {
  epoch: number
  totalEth: number
  companies: Map<string, number>
}

/**
 * The frames to store, given oldest first: with only the organisations the
 * snapshot stores, those with at least MIN_STORED_SHARE of the stake at the
 * latest frame, at every frame.
 */
export function toHistory(
  frames: FrameStake[],
): EthereumStakingCompaniesHistoryRecord[] {
  const latest = frames.at(-1)
  if (!latest) {
    throw new StakalyticsDataError('Stakalytics history is empty')
  }
  const stored = new Set(
    [...latest.companies]
      .filter(([, eth]) => eth >= latest.totalEth * MIN_STORED_SHARE)
      .map(([id]) => id),
  )
  return frames.map((frame) => ({
    timestamp: slotStart(frame.epoch * SLOTS_PER_EPOCH),
    epoch: frame.epoch,
    totalEth: frame.totalEth,
    companies: Object.fromEntries(
      [...frame.companies].filter(([id, eth]) => stored.has(id) && eth > 0),
    ),
  }))
}

/** The same organisations, each with the same ETH. */
export function isSameStake(
  a: Record<string, number>,
  b: Record<string, number>,
) {
  const ids = Object.keys(a)
  return (
    ids.length === Object.keys(b).length && ids.every((id) => a[id] === b[id])
  )
}
