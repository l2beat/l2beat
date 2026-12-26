import { slotStart, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { StakalyticsDataError } from './StakalyticsClient'
import type { Box } from './stakeFrames'
import {
  getFrameEpochs,
  type Intervals,
  readIntervals,
  summariseHistory,
} from './summariseHistory'
import {
  ATTRIBUTIONS,
  epochOf,
  STAKE,
  STAKE_OUT_OF_ORDER,
  STAKE_OVERLAPPING,
} from './test/fixtures'

const OPEN = 0x7fffffff

describe(readIntervals.name, () => {
  const stake = {
    name: 'stake.parquet',
    valueColumn: 'effective_balance_eth',
    maxUnpackedBytes: 1024 * 1024,
  } as const

  it("reads each validator's balance over time, open where it has no end", async () => {
    const intervals = await readIntervals(STAKE, stake)

    expect(rowsOf(intervals)).toEqual([
      [0, 0, OPEN, 200],
      [1, epochOf(3), OPEN, 200],
      [2, 0, epochOf(5), 100],
      [2, epochOf(5), OPEN, 200],
      [3, 0, OPEN, 200],
      [4, 0, OPEN, 100],
      [5, 0, OPEN, 100],
      [6, 0, epochOf(3), 200],
    ])
  })

  it("reads each validator's box over time", async () => {
    const intervals = await readIntervals(ATTRIBUTIONS, {
      ...stake,
      name: 'attributions.parquet',
      valueColumn: 'node_id',
    })

    expect(rowsOf(intervals).slice(3, 5)).toEqual([
      [3, 0, epochOf(2), 4],
      [3, epochOf(2), OPEN, 3],
    ])
  })

  it('throws a data error on validators out of order', async () => {
    await expect(readIntervals(STAKE_OUT_OF_ORDER, stake)).toBeRejectedWith(
      StakalyticsDataError,
      'Stakalytics intervals are out of order',
    )
  })

  it('throws a data error on a validator with two values at an epoch', async () => {
    await expect(readIntervals(STAKE_OVERLAPPING, stake)).toBeRejectedWith(
      StakalyticsDataError,
      'Stakalytics intervals are out of order',
    )
  })
})

describe(getFrameEpochs.name, () => {
  const time = (epoch: number) => UnixTime(slotStart(epoch * 32))

  it('has the epoch of each day from the first at or after the start, then the one the release runs to', () => {
    const midnight = UnixTime.fromDate(new Date('2024-01-01T00:00:00Z'))

    expect(getFrameEpochs(midnight, epochOf(2) + 100)).toEqual([
      epochOf(0),
      epochOf(1),
      epochOf(2),
      epochOf(2) + 100,
    ])
  })

  it('starts at the epoch of a day that the start is', () => {
    expect(getFrameEpochs(time(epochOf(1)), epochOf(2))).toEqual([
      epochOf(1),
      epochOf(2),
    ])
  })

  it('leaves out the epoch of a day read just before the start', () => {
    expect(getFrameEpochs(UnixTime(time(epochOf(1)) + 1), epochOf(3))).toEqual([
      epochOf(2),
      epochOf(3),
    ])
  })

  it('has only the epoch of a release from before the start', () => {
    expect(getFrameEpochs(time(epochOf(3)), epochOf(2))).toEqual([epochOf(2)])
  })
})

describe(summariseHistory.name, () => {
  const boxes = new Map<number, Box>([
    [1, { organisation: 'bitmine', basis: 'asserted' }],
    [2, { organisation: 'coinbase', basis: 'derived' }],
    [3, { organisation: 'coinbase', basis: 'inferred' }],
    [4, { organisation: 'lido', basis: 'derived' }],
    [5, { organisation: '', basis: 'inferred' }],
    [6, { organisation: 'kraken', basis: '' }],
  ])
  const epochs = [100, 200, 300]

  it('sums the validators active at each epoch by the organisation of their box then, every basis together', () => {
    const frames = summariseHistory(
      intervals([
        [0, 0, OPEN, 300],
        // Starts at the second epoch, and grows at the third.
        [1, 200, 300, 100],
        [1, 300, OPEN, 150],
        // Gone from the third epoch on.
        [2, 0, 300, 200],
        [3, 0, OPEN, 400],
      ]),
      intervals([
        [0, 0, OPEN, 1],
        [1, 150, OPEN, 2],
        // Changes hands at the second epoch.
        [2, 0, 200, 1],
        [2, 200, 300, 3],
        [3, 0, OPEN, 4],
      ]),
      boxes,
      epochs,
    )

    expect(frames).toEqual([
      {
        timestamp: slotStart(100 * 32),
        epoch: 100,
        totalEth: 900,
        companies: { bitmine: 500 },
      },
      {
        timestamp: slotStart(200 * 32),
        epoch: 200,
        totalEth: 1000,
        companies: { bitmine: 300, coinbase: 300 },
      },
      {
        timestamp: slotStart(300 * 32),
        epoch: 300,
        totalEth: 850,
        companies: { bitmine: 300, coinbase: 150 },
      },
    ])
  })

  it('counts a run of epochs from its first up to, not including, its last', () => {
    const frames = summariseHistory(
      intervals([
        [0, 101, 200, 10],
        [1, 100, 201, 20],
        [2, 300, OPEN, 5],
      ]),
      intervals([
        [0, 0, OPEN, 1],
        [1, 0, OPEN, 1],
        [2, 0, OPEN, 1],
      ]),
      boxes,
      epochs,
    )

    expect(frames.map((frame) => frame.companies)).toEqual([
      { bitmine: 20 },
      { bitmine: 20 },
      { bitmine: 5 },
    ])
  })

  it('leaves out the protocols read by the page, and stake without an organisation or a basis', () => {
    const [frame] = summariseHistory(
      intervals([
        [0, 0, OPEN, 100],
        [1, 0, OPEN, 400],
        [2, 0, OPEN, 300],
        [3, 0, OPEN, 200],
      ]),
      intervals([
        [0, 0, OPEN, 1],
        [1, 0, OPEN, 4],
        [2, 0, OPEN, 5],
        [3, 0, OPEN, 6],
      ]),
      boxes,
      [100],
    )

    expect(frame).toEqual({
      timestamp: slotStart(100 * 32),
      epoch: 100,
      totalEth: 1000,
      companies: { bitmine: 100 },
    })
  })

  it('counts a validator in no box at an epoch for nobody then', () => {
    const frames = summariseHistory(
      intervals([
        [0, 0, OPEN, 990],
        // In a box from after the first epoch, and never in one.
        [1, 0, OPEN, 5],
        [2, 0, OPEN, 5],
      ]),
      intervals([
        [0, 0, OPEN, 4],
        [1, 150, OPEN, 1],
      ]),
      boxes,
      epochs,
    )

    expect(frames.map((frame) => frame.totalEth)).toEqual([1000, 1000, 1000])
    expect(frames.map((frame) => frame.companies)).toEqual([
      {},
      { bitmine: 5 },
      { bitmine: 5 },
    ])
  })

  it('follows a validator through balances and boxes that change at different epochs', () => {
    const frames = summariseHistory(
      intervals([
        [0, 0, OPEN, 1_000],
        // Five balances, the last two after a gap; the fourth is at none of
        // the epochs.
        [1, 0, 150, 10],
        [1, 150, 250, 20],
        [1, 250, 350, 30],
        [1, 450, 470, 40],
        [1, 470, OPEN, 40],
        [3, 0, OPEN, 7],
      ]),
      intervals([
        [0, 0, OPEN, 4],
        // Boxes that end before, inside and after the balances they meet,
        // and one, 3, that covers two balances.
        [1, 0, 50, 2],
        [1, 50, 120, 1],
        [1, 120, 320, 3],
        [1, 320, 400, 1],
        [1, 400, OPEN, 2],
        // A validator with a box and no balance.
        [2, 0, OPEN, 1],
        [3, 0, OPEN, 1],
      ]),
      boxes,
      [100, 200, 300, 340, 400, 500],
    )

    expect(frames.map((frame) => frame.totalEth)).toEqual([
      1_017, 1_027, 1_037, 1_037, 1_007, 1_047,
    ])
    expect(frames.map((frame) => frame.companies)).toEqual([
      { bitmine: 17 },
      { bitmine: 7, coinbase: 20 },
      { bitmine: 7, coinbase: 30 },
      { bitmine: 37 },
      { bitmine: 7 },
      { bitmine: 7, coinbase: 40 },
    ])
  })

  it('throws a data error on an epoch without stake', () => {
    expect(() =>
      summariseHistory(
        // Nothing before the second epoch.
        intervals([[0, 150, OPEN, 100]]),
        intervals([[0, 0, OPEN, 4]]),
        boxes,
        epochs,
      ),
    ).toThrow(StakalyticsDataError, 'Stakalytics frame has no stake')
  })

  it('throws a data error when over 1% of the stake at an epoch is in no box', () => {
    expect(() =>
      summariseHistory(
        intervals([
          [0, 0, OPEN, 989],
          [1, 0, OPEN, 11],
        ]),
        intervals([
          [0, 0, OPEN, 4],
          [1, 250, OPEN, 1],
        ]),
        boxes,
        epochs,
      ),
    ).toThrow(StakalyticsDataError, 'Stakalytics stake is in no box')
  })

  it('throws a data error on a box that boxes.csv does not have', () => {
    expect(() =>
      summariseHistory(
        intervals([[0, 0, OPEN, 100]]),
        intervals([[0, 0, OPEN, 99]]),
        boxes,
        epochs,
      ),
    ).toThrow(StakalyticsDataError, 'Stakalytics box is not described')
  })

  it('accepts a box that boxes.csv does not have at none of the epochs', () => {
    const frames = summariseHistory(
      intervals([[0, 0, OPEN, 100]]),
      intervals([
        [0, 0, 100, 99],
        [0, 100, OPEN, 1],
      ]),
      boxes,
      epochs,
    )

    expect(frames.map((frame) => frame.companies.bitmine)).toEqual([
      100, 100, 100,
    ])
  })
})

/** Rows of validator, from, to and value. */
function intervals(rows: [number, number, number, number][]): Intervals {
  const column = (i: number) => Int32Array.from(rows.map((row) => row[i]))
  return {
    rows: rows.length,
    validator: column(0),
    from: column(1),
    to: column(2),
    value: column(3),
  }
}

function rowsOf(intervals: Intervals) {
  return Array.from({ length: intervals.rows }, (_, i) => [
    intervals.validator[i],
    intervals.from[i],
    intervals.to[i],
    intervals.value[i],
  ])
}
