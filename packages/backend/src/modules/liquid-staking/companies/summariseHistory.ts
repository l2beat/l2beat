import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { slotStart, type UnixTime } from '@l2beat/shared-pure'
import { parquetReadObjects } from 'hyparquet'
import { zstdDecompressSync } from 'zlib'
import { StakalyticsDataError } from './StakalyticsClient'
import { isAttributed, MIN_STORED_SHARE, readCsv } from './summariseCompanies'

const SLOTS_PER_EPOCH = 32
/** A release has a frame a week, then one at the epoch it runs to. */
const EPOCHS_PER_WEEK = (7 * 24 * 60 * 60) / (SLOTS_PER_EPOCH * 12)

/** A box of the Stakalytics treemap: validators attributed the same way. */
export interface Box {
  /** Empty when the box is not attributed to anyone. */
  organisation: string
  /** What the attribution rests on: derived, asserted or inferred. */
  basis: string
}

/** The stake of a box at a frame. */
export interface BoxStake {
  epoch: number
  boxId: number
  eth: number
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
    boxes.set(toCount(row.box_id, 'box_id'), {
      organisation: row.organisation,
      basis: row.basis,
    })
  }
  return boxes
}

/** Its pages unpack to about 0.5 MB today. */
const MAX_UNPACKED_BYTES = 32 * 1024 * 1024

/**
 * The treemap.parquet file: each box's stake at each frame. A file that
 * cannot be read, with its hash already checked, is one we cannot use.
 */
export async function readTreemap(
  bytes: Uint8Array,
  maxUnpackedBytes = MAX_UNPACKED_BYTES,
): Promise<BoxStake[]> {
  let rows: Record<string, unknown>[]
  let unpacked = 0
  try {
    rows = await parquetReadObjects({
      // A copy: the bytes may be a view into a larger buffer.
      file: new Uint8Array(bytes).buffer,
      columns: ['epoch', 'node_id', 'eth'],
      compressors: {
        // Each page declares its length, which bounds what a corrupt one
        // unpacks to, and all of them together have a budget of our own.
        ZSTD: (input, outputLength) => {
          unpacked += outputLength
          if (unpacked > maxUnpackedBytes) {
            throw new Error('Pages unpack to too much')
          }
          return zstdDecompressSync(input, { maxOutputLength: outputLength })
        },
      },
    })
  } catch (error) {
    throw new StakalyticsDataError('Stakalytics treemap is unreadable', error)
  }
  return rows.map((row) => ({
    epoch: toCount(row.epoch, 'epoch'),
    boxId: toCount(row.node_id, 'node_id'),
    eth: toCount(row.eth, 'eth'),
  }))
}

/**
 * Each frame's stake by organisation, counted as the snapshot is: every
 * basis together, outside the protocols the page reads itself. Only the
 * organisations the snapshot stores are kept, those with at least
 * MIN_STORED_SHARE of the stake at the latest frame, at every frame. Oldest
 * first.
 */
export function summariseHistory(
  stakes: BoxStake[],
  boxes: Map<number, Box>,
): EthereumStakingCompaniesHistoryRecord[] {
  const byEpoch = new Map<
    number,
    { totalEth: number; companies: Map<string, number> }
  >()
  for (const stake of stakes) {
    const box = boxes.get(stake.boxId)
    // Its stake could belong to anyone, so no frame with it can be summed.
    if (!box) {
      throw new StakalyticsDataError('Stakalytics box is not described', {
        boxId: stake.boxId,
      })
    }
    let frame = byEpoch.get(stake.epoch)
    if (!frame) {
      frame = { totalEth: 0, companies: new Map() }
      byEpoch.set(stake.epoch, frame)
    }
    frame.totalEth += stake.eth
    if (isAttributed(box.organisation, box.basis)) {
      frame.companies.set(
        box.organisation,
        (frame.companies.get(box.organisation) ?? 0) + stake.eth,
      )
    }
  }

  const frames = [...byEpoch].sort(([a], [b]) => a - b)
  const latest = frames.at(-1)?.[1]
  if (!latest) {
    throw new StakalyticsDataError('Stakalytics treemap is empty')
  }
  const stored = new Set(
    [...latest.companies]
      .filter(([, eth]) => eth >= latest.totalEth * MIN_STORED_SHARE)
      .map(([id]) => id),
  )
  return frames.map(([epoch, frame]) => ({
    timestamp: slotStart(epoch * SLOTS_PER_EPOCH),
    epoch,
    totalEth: frame.totalEth,
    companies: Object.fromEntries(
      [...frame.companies].filter(([id, eth]) => stored.has(id) && eth > 0),
    ),
  }))
}

/** A whole number that is not negative, from a CSV cell or a Parquet value. */
function toCount(value: unknown, column: string): number {
  const number =
    typeof value === 'bigint' || (typeof value === 'string' && value !== '')
      ? Number(value)
      : value
  if (
    typeof number !== 'number' ||
    !Number.isSafeInteger(number) ||
    number < 0
  ) {
    throw new StakalyticsDataError('Stakalytics value is not a count', {
      column,
      value: String(value),
    })
  }
  return number
}

/**
 * Whether a release's history covers the days from `from` on: it starts no
 * later, and no two of its frames are over a week apart. One that does not
 * would have the chart draw a company's stake over weeks that nobody
 * measured.
 */
export function coversHistory(
  frames: EthereumStakingCompaniesHistoryRecord[],
  from: UnixTime,
): boolean {
  const oldest = frames.at(0)
  if (!oldest || oldest.timestamp > from) return false
  return frames.every(
    (frame, i) =>
      i === 0 || frame.epoch - (frames[i - 1]?.epoch ?? 0) <= EPOCHS_PER_WEEK,
  )
}
