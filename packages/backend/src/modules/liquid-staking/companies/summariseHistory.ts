import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { slotAt, slotStart, type UnixTime } from '@l2beat/shared-pure'
import { NO_VALUE, readParquet } from './readParquet'
import { StakalyticsDataError } from './StakalyticsClient'
import { isAttributed, MIN_STORED_SHARE, readCsv } from './summariseCompanies'

const SLOTS_PER_EPOCH = 32
/**
 * Stakalytics reads the chain once a day, at the epochs that are this many
 * apart from genesis on: 12:00:23 UTC.
 */
const EPOCHS_PER_DAY = 225
/** The end of an interval that has none yet: after every epoch. */
const OPEN = 0x7fffffff
/**
 * Of a frame's stake, in validators that the dataset gives no box at its
 * epoch. Those are ones it attributes only from some days into their time
 * staking, on evidence that came then, and ones that came and went between
 * two frames of its treemap; never over 0.2% of a day's stake so far.
 */
const MAX_SHARE_IN_NO_BOX = 0.01

/** A box of the Stakalytics treemap: validators attributed the same way. */
export interface Box {
  /** Empty when the box is not attributed to anyone. */
  organisation: string
  /** What the attribution rests on: derived, asserted or inferred. */
  basis: string
}

/**
 * What the dataset says of each validator over time: a row per validator
 * and run of epochs, from `from` up to, not including, `to`. Ordered by
 * validator, then by epoch, with no two rows of a validator overlapping.
 */
export interface Intervals {
  rows: number
  validator: Int32Array
  from: Int32Array
  to: Int32Array
  /** The validator's effective balance in ETH, or its box. */
  value: Int32Array
}

/** The stake at an epoch, before the organisations to store are picked. */
export interface FrameStake {
  epoch: number
  totalEth: number
  companies: Map<string, number>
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
 * The stake.parquet or the attributions.parquet file: each validator's
 * effective balance while active, or its box, over time. Both are checked
 * for the order that summariseHistory reads them in.
 */
export async function readIntervals(
  bytes: Uint8Array,
  options: {
    name: string
    valueColumn: 'effective_balance_eth' | 'node_id'
    maxUnpackedBytes: number
  },
): Promise<Intervals> {
  const { rows, columns } = await readParquet(
    bytes,
    ['validator_index', 'from_epoch', 'to_epoch', options.valueColumn],
    { ...options, nullable: ['to_epoch'] },
  )
  const validator = columns.validator_index
  const from = columns.from_epoch
  const to = columns.to_epoch
  const value = columns[options.valueColumn]
  for (let i = 0; i < rows; i++) {
    if (to[i] === NO_VALUE) to[i] = OPEN
    const isOrdered =
      i === 0 ||
      validator[i] > validator[i - 1] ||
      (validator[i] === validator[i - 1] && from[i] >= to[i - 1])
    if (from[i] >= to[i] || !isOrdered) {
      throw new StakalyticsDataError('Stakalytics intervals are out of order', {
        name: options.name,
        row: i,
      })
    }
  }
  return { rows, validator, from, to, value }
}

/**
 * The epochs the history is read at: the one Stakalytics read the chain at
 * on each day, from the last at or before `from`, and the one the release
 * runs to. Oldest first.
 */
export function getFrameEpochs(from: UnixTime, throughEpoch: number): number[] {
  const first = Math.floor(slotAt(from) / SLOTS_PER_EPOCH / EPOCHS_PER_DAY)
  const epochs: number[] = []
  for (
    let epoch = Math.max(first, 0) * EPOCHS_PER_DAY;
    epoch < throughEpoch;
    epoch += EPOCHS_PER_DAY
  ) {
    epochs.push(epoch)
  }
  epochs.push(throughEpoch)
  return epochs
}

/**
 * The stake of each organisation at each of `epochs`, which are oldest
 * first: every validator active then, with its effective balance, under the
 * organisation of the box it was in. Counted as the snapshot is, so a
 * validator in no box then is nobody's, like one in a box without an
 * organisation.
 */
export function summariseHistory(
  stakes: Intervals,
  attributions: Intervals,
  boxes: Map<number, Box>,
  epochs: number[],
): EthereumStakingCompaniesHistoryRecord[] {
  // An interval covers the frames from the first at or after its start up
  // to the first at or after its end, so each is added where it starts and
  // taken away where it ends, and summed over the frames afterwards.
  const frameEpochs = Int32Array.from(epochs)
  const total = new Float64Array(epochs.length + 1)
  const inNoBox = new Float64Array(epochs.length + 1)
  const organisations = new Map<string, Float64Array>()
  /** By box. Undefined for a box that nobody is counted for. */
  const changes = new Map<number, Float64Array | undefined>()

  const changesOf = (boxId: number) => {
    if (changes.has(boxId)) return changes.get(boxId)
    const box = boxes.get(boxId)
    // Its stake could belong to anyone, so no frame with it can be summed.
    if (!box) {
      throw new StakalyticsDataError('Stakalytics box is not described', {
        boxId,
      })
    }
    let ofOrganisation: Float64Array | undefined
    if (isAttributed(box.organisation, box.basis)) {
      ofOrganisation = organisations.get(box.organisation)
      if (!ofOrganisation) {
        ofOrganisation = new Float64Array(epochs.length + 1)
        organisations.set(box.organisation, ofOrganisation)
      }
    }
    changes.set(boxId, ofOrganisation)
    return ofOrganisation
  }

  let first = 0
  for (let s = 0; s < stakes.rows; s++) {
    const start = firstAtOrAfter(frameEpochs, stakes.from[s])
    const end = firstAtOrAfter(frameEpochs, stakes.to[s])
    if (start === end) continue
    const validator = stakes.validator[s]
    const eth = stakes.value[s]
    total[start] += eth
    total[end] -= eth
    inNoBox[start] += eth
    inNoBox[end] -= eth

    while (
      first < attributions.rows &&
      attributions.validator[first] < validator
    ) {
      first++
    }
    for (
      let a = first;
      a < attributions.rows && attributions.validator[a] === validator;
      a++
    ) {
      const boxStart = Math.max(
        start,
        firstAtOrAfter(frameEpochs, attributions.from[a]),
      )
      const boxEnd = Math.min(
        end,
        firstAtOrAfter(frameEpochs, attributions.to[a]),
      )
      if (boxStart >= boxEnd) continue
      inNoBox[boxStart] -= eth
      inNoBox[boxEnd] += eth
      const ofOrganisation = changesOf(attributions.value[a])
      if (ofOrganisation) {
        ofOrganisation[boxStart] += eth
        ofOrganisation[boxEnd] -= eth
      }
    }
  }

  for (const sum of [total, inNoBox, ...organisations.values()]) {
    for (let i = 1; i < epochs.length; i++) sum[i] += sum[i - 1]
  }
  for (const [i, epoch] of epochs.entries()) {
    // More than that, and the two files are not of the same validators.
    if (inNoBox[i] > total[i] * MAX_SHARE_IN_NO_BOX) {
      throw new StakalyticsDataError('Stakalytics stake is in no box', {
        epoch,
        totalEth: total[i],
        inNoBoxEth: inNoBox[i],
      })
    }
  }
  return toHistory(
    epochs.map((epoch, i) => ({
      epoch,
      totalEth: total[i],
      companies: new Map(
        [...organisations].map(([organisation, sum]) => [organisation, sum[i]]),
      ),
    })),
  )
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

/** The index of the first of `epochs` at or after `epoch`. */
function firstAtOrAfter(epochs: Int32Array, epoch: number): number {
  let low = 0
  let high = epochs.length
  while (low < high) {
    const middle = (low + high) >>> 1
    if (epochs[middle] < epoch) low = middle + 1
    else high = middle
  }
  return low
}
