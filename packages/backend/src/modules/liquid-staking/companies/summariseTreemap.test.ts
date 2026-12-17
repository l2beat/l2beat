import { slotStart } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { StakalyticsDataError } from './StakalyticsClient'
import type { Box } from './summariseHistory'
import {
  type BoxStake,
  matchesTreemap,
  readTreemap,
  summariseTreemap,
} from './summariseTreemap'
import { epochOf, TREEMAP } from './test/fixtures'

describe(readTreemap.name, () => {
  it("reads each box's stake at each frame", async () => {
    const stakes = await readTreemap(TREEMAP, {
      name: 'treemap.parquet',
      maxUnpackedBytes: 1024 * 1024,
    })

    expect(stakes.length).toEqual(14)
    expect(stakes.slice(0, 5)).toEqual([
      { epoch: epochOf(-5), boxId: 1, eth: 200 },
      { epoch: epochOf(-5), boxId: 2, eth: 100 },
      { epoch: epochOf(-5), boxId: 4, eth: 500 },
      { epoch: epochOf(-5), boxId: 5, eth: 100 },
      { epoch: epochOf(2), boxId: 1, eth: 200 },
    ])
  })
})

describe(summariseTreemap.name, () => {
  const boxes = new Map<number, Box>([
    [1, { organisation: 'bitmine', basis: 'asserted' }],
    [2, { organisation: 'coinbase', basis: 'derived' }],
    [3, { organisation: 'coinbase', basis: 'inferred' }],
    [4, { organisation: 'lido', basis: 'derived' }],
    [5, { organisation: '', basis: 'inferred' }],
    [6, { organisation: 'kraken', basis: '' }],
    [7, { organisation: 'tiny', basis: 'asserted' }],
    [8, { organisation: 'celsius', basis: 'asserted' }],
  ])

  it('sums each frame by organisation, every basis together, oldest first', () => {
    const frames = summariseTreemap(
      [
        stake(1800, 1, 400),
        stake(1800, 2, 100),
        stake(1800, 3, 150),
        stake(1800, 4, 350),
        stake(1575, 1, 300),
        stake(1575, 2, 200),
        stake(1575, 4, 500),
      ],
      boxes,
    )

    expect(frames).toEqual([
      {
        timestamp: slotStart(1575 * 32),
        epoch: 1575,
        totalEth: 1000,
        companies: { bitmine: 300, coinbase: 200 },
      },
      {
        timestamp: slotStart(1800 * 32),
        epoch: 1800,
        totalEth: 1000,
        companies: { bitmine: 400, coinbase: 250 },
      },
    ])
  })

  it('leaves out the protocols read by the page, and stake without an organisation or a basis', () => {
    const [frame] = summariseTreemap(
      [stake(0, 1, 100), stake(0, 4, 400), stake(0, 5, 300), stake(0, 6, 200)],
      boxes,
    )

    expect(frame).toEqual({
      timestamp: slotStart(0),
      epoch: 0,
      totalEth: 1000,
      companies: { bitmine: 100 },
    })
  })

  it('keeps the organisations with 0.1% of the latest frame, at every frame', () => {
    const frames = summariseTreemap(
      [
        // Celsius was large and is gone; tiny grew to just under 0.1%.
        stake(0, 8, 9_000),
        stake(0, 1, 5),
        stake(0, 4, 995),
        stake(1575, 1, 10),
        stake(1575, 7, 9),
        stake(1575, 4, 9_981),
      ],
      boxes,
    )

    expect(frames.map((frame) => frame.companies)).toEqual([
      { bitmine: 5 },
      { bitmine: 10 },
    ])
    expect(frames.map((frame) => frame.totalEth)).toEqual([10_000, 10_000])
  })

  it('leaves an organisation out of a frame where it has no stake', () => {
    const frames = summariseTreemap(
      [stake(0, 1, 0), stake(0, 4, 100), stake(1575, 1, 100)],
      boxes,
    )

    expect(frames.map((frame) => frame.companies)).toEqual([
      {},
      { bitmine: 100 },
    ])
  })

  it('throws a data error on a box that boxes.csv does not have', () => {
    expect(() => summariseTreemap([stake(0, 99, 100)], boxes)).toThrow(
      StakalyticsDataError,
      'Stakalytics box is not described',
    )
  })

  it('throws a data error without a frame', () => {
    expect(() => summariseTreemap([], boxes)).toThrow(
      StakalyticsDataError,
      'Stakalytics history is empty',
    )
  })
})

describe(matchesTreemap.name, () => {
  const frame = (epoch: number, bitmine = 100) => ({
    timestamp: slotStart(epoch * 32),
    epoch,
    totalEth: 1_000,
    companies: { bitmine },
  })
  // A frame a day for two weeks and a day, and what the treemap has of them.
  const history = Array.from({ length: 16 }, (_, i) => frame(i * 225))
  const treemap = [frame(1_575), frame(3_150), frame(3_375)]

  it('accepts a history with every frame of the treemap, at least a week apart up to its last', () => {
    expect(matchesTreemap(history, treemap)).toEqual(true)
  })

  it('leaves out the frames of the treemap from before the history', () => {
    expect(matchesTreemap(history.slice(1), [frame(0, 5), ...treemap])).toEqual(
      true,
    )
  })

  it('rejects a history with another total at a frame of the treemap', () => {
    const other = [
      { ...frame(1_575), totalEth: 1_001 },
      frame(3_150),
      frame(3_375),
    ]

    expect(matchesTreemap(history, other)).toEqual(false)
  })

  it('rejects a history with another stake of an organisation at a frame of the treemap', () => {
    const other = [frame(1_575), frame(3_150, 99), frame(3_375)]

    expect(matchesTreemap(history, other)).toEqual(false)
  })

  it('rejects a history without an organisation of a frame of the treemap', () => {
    const other = [
      frame(1_575),
      { ...frame(3_150), companies: { bitmine: 100, coinbase: 50 } },
      frame(3_375),
    ]

    expect(matchesTreemap(history, other)).toEqual(false)
  })

  it('rejects a history without a frame of the treemap', () => {
    const other = [frame(1_575), frame(1_600), frame(3_150), frame(3_375)]

    expect(matchesTreemap(history, other)).toEqual(false)
  })

  it('rejects a treemap with over a week between two frames', () => {
    expect(matchesTreemap(history, [frame(1_575), frame(3_375)])).toEqual(false)
  })

  it('rejects a treemap that starts over a week into the history', () => {
    expect(matchesTreemap(history, treemap.slice(1))).toEqual(false)
  })

  it('rejects a treemap that ends before the history', () => {
    expect(matchesTreemap(history, treemap.slice(0, 2))).toEqual(false)
  })
})

function stake(epoch: number, boxId: number, eth: number): BoxStake {
  return { epoch, boxId, eth }
}
