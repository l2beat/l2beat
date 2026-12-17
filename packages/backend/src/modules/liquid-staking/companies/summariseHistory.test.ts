import { slotStart } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { StakalyticsDataError } from './StakalyticsClient'
import {
  type Box,
  type BoxStake,
  coversHistory,
  readBoxes,
  readTreemap,
  summariseHistory,
} from './summariseHistory'

/**
 * Three frames of three boxes, with the dataset's columns (epoch, time,
 * node_id, eth, validators) and its ZSTD pages; written with pyarrow.
 */
const TREEMAP = Buffer.from(
  'UEFSMRUEFTAVPEwVBhUAEgAAKLUv/SAYrQAAaAAAJwYACAcAAAAAAAACAECMAWABFQAVFBUm' +
    'LBUQFRAVBhUGHAAAACi1L/0gClEAAAIAAAAQAQIDUKkVBBUwFUJMFQYVABIAACi1L/0gGMEA' +
    'AMCDG99ltQUAwCP/r/K1BQDAg9bNBrYFABUAFRQVJiwVEBUQFQYVBhwAAAAotS/9IApRAAAC' +
    'AAAAEAECA1CpFQQVMBU6TBUGFQASAAAotS/9IBilAABgAQADAAIAAAAAAAAAAgBg4AFgARUA' +
    'FRQVJiwVEBUQFQYVBhwAAAAotS/9IApRAAACAAAAEAECA4RhFQQVgAEVYkwVEBUAEgAAKLUv' +
    '/SBARQEAuGQAhAMAyAAsAQD0+gBeAZABAAAAAAAABwBgYDBwJRloDmADzWGgDRUAFRYVKCwV' +
    'EBUQFQYVBhwAAAAotS/9IAtZAAACAAAAEAEDA4jG+hUEFYABFUxMFRAVABIAACi1L/0gQO0A' +
    'ALADABwABgAJAA8ABwAKAAwAAAAAAAAAB1QCAAMBFQAVFhUoLBUQFRAVBhUGHAAAACi1L/0g' +
    'C1kAAAIAAAAQAQMDiMb6FQQZbDUAGAZzY2hlbWEVCgAVBCUCGAVlcG9jaAAVBCUCGAR0aW1l' +
    'JRRMjBEcLAAAAAAAFQQlAhgHbm9kZV9pZAAVBCUCGANldGgAFQQlAhgKdmFsaWRhdG9ycwAW' +
    'EBkcGVwmABwVBBk1AAYQGRgFZXBvY2gVDBYQFoYBFqQBJmAmCCksFQQVABUCABUAFRAVAgA8' +
    'KQYZJgAQAAAAJgAcFQQZNQAGEBkYBHRpbWUVDBYQFoYBFqoBJooCJqwBKSwVBBUAFQIAFQAV' +
    'EBUCADwpBhkmABAAAAAmABwVBBk1AAYQGRgHbm9kZV9pZBUMFhAWhgEWogEmrAMm1gIpLBUE' +
    'FQAVAgAVABUQFQIAPCkGGSYAEAAAACYAHBUEGTUABhAZGANldGgVDBYQFtoBFs4BJvgEJvgD' +
    'KSwVBBUAFQIAFQAVEBUCADwpBhkmABAAAAAmABwVBBk1AAYQGRgKdmFsaWRhdG9ycxUMFhAW' +
    '2gEWuAEmsAYmxgUpLBUEFQAVAgAVABUQFQIAPCkGGSYAEAAAABbGBhYQJggW9gYAKCBwYXJx' +
    'dWV0LWNwcC1hcnJvdyB2ZXJzaW9uIDI2LjAuMRlcHAAAHAAAHAAAHAAAHAAAAM8BAABQQVIx',
  'base64',
)
/** The same without the eth column. */
const TREEMAP_WITHOUT_ETH = Buffer.from(
  'UEFSMRUEFTAVPEwVBhUAEgAAKLUv/SAYrQAAaAAAJwYACAcAAAAAAAACAECMAWABFQAVFBUm' +
    'LBUQFRAVBhUGHAAAACi1L/0gClEAAAIAAAAQAQIDUKkVBBUwFUJMFQYVABIAACi1L/0gGMEA' +
    'AMCDG99ltQUAwCP/r/K1BQDAg9bNBrYFABUAFRQVJiwVEBUQFQYVBhwAAAAotS/9IApRAAAC' +
    'AAAAEAECA1CpFQQVMBU6TBUGFQASAAAotS/9IBilAABgAQADAAIAAAAAAAAAAgBg4AFgARUA' +
    'FRQVJiwVEBUQFQYVBhwAAAAotS/9IApRAAACAAAAEAECA4RhFQQVgAEVTEwVEBUAEgAAKLUv' +
    '/SBA7QAAsAMAHAAGAAkADwAHAAoADAAAAAAAAAAHVAIAAwEVABUWFSgsFRAVEBUGFQYcAAAA' +
    'KLUv/SALWQAAAgAAABABAwOIxvoVBBlcNQAYBnNjaGVtYRUIABUEJQIYBWVwb2NoABUEJQIY' +
    'BHRpbWUlFEyMERwsAAAAAAAVBCUCGAdub2RlX2lkABUEJQIYCnZhbGlkYXRvcnMAFhAZHBlM' +
    'JgAcFQQZNQAGEBkYBWVwb2NoFQwWEBaGARakASZgJggpLBUEFQAVAgAVABUQFQIAPCkGGSYA' +
    'EAAAACYAHBUEGTUABhAZGAR0aW1lFQwWEBaGARaqASaKAiasASksFQQVABUCABUAFRAVAgA8' +
    'KQYZJgAQAAAAJgAcFQQZNQAGEBkYB25vZGVfaWQVDBYQFoYBFqIBJqwDJtYCKSwVBBUAFQIA' +
    'FQAVEBUCADwpBhkmABAAAAAmABwVBBk1AAYQGRgKdmFsaWRhdG9ycxUMFhAW2gEWuAEm4gQm' +
    '+AMpLBUEFQAVAgAVABUQFQIAPCkGGSYAEAAAABbsBBYQJggWqAUAKCBwYXJxdWV0LWNwcC1h' +
    'cnJvdyB2ZXJzaW9uIDI2LjAuMRlMHAAAHAAAHAAAHAAAAIgBAABQQVIx',
  'base64',
)

describe(readBoxes.name, () => {
  it('reads each box with its organisation and basis', async () => {
    const boxes = await readBoxes(
      lines([
        'box_id,path,organisation,allocator,box_entity,basis,method',
        '4,"Lido › curated, v1 › Attestant",lido,lido/1,lido/1/29,derived,lido.signing_key',
        '932,BitMine,bitmine,bitmine,bitmine,asserted,decision.attribute',
        '1224,Unattributed › Cluster r86,,,cluster/r86,inferred,cluster',
      ]),
    )

    expect([...boxes]).toEqual([
      [4, { organisation: 'lido', basis: 'derived' }],
      [932, { organisation: 'bitmine', basis: 'asserted' }],
      [1224, { organisation: '', basis: 'inferred' }],
    ])
  })

  it('throws a data error on a box without a number', async () => {
    await expect(
      readBoxes(lines(['box_id,organisation,basis', ',bitmine,asserted'])),
    ).toBeRejectedWith(StakalyticsDataError, 'Stakalytics value is not a count')
  })
})

describe(readTreemap.name, () => {
  it("reads each box's stake at each frame from a ZSTD Parquet file", async () => {
    expect(await readTreemap(TREEMAP)).toEqual([
      { epoch: 0, boxId: 1, eth: 100 },
      { epoch: 0, boxId: 3, eth: 900 },
      { epoch: 1575, boxId: 1, eth: 200 },
      { epoch: 1575, boxId: 2, eth: 300 },
      { epoch: 1575, boxId: 3, eth: 500 },
      { epoch: 1800, boxId: 1, eth: 250 },
      { epoch: 1800, boxId: 2, eth: 350 },
      { epoch: 1800, boxId: 3, eth: 400 },
    ])
  })

  it('reads a view into a larger buffer', async () => {
    const padded = Buffer.concat([Buffer.alloc(7), TREEMAP, Buffer.alloc(5)])

    const stakes = await readTreemap(padded.subarray(7, 7 + TREEMAP.length))

    expect(stakes.length).toEqual(8)
  })

  it('throws a data error on a file without a column', async () => {
    await expect(readTreemap(TREEMAP_WITHOUT_ETH)).toBeRejectedWith(
      StakalyticsDataError,
      'Stakalytics treemap is unreadable',
    )
  })

  it('throws a data error on a file that unpacks to too much', async () => {
    await expect(readTreemap(TREEMAP, 32)).toBeRejectedWith(
      StakalyticsDataError,
      'Stakalytics treemap is unreadable',
    )
  })

  it('throws a data error on a file that is not Parquet', async () => {
    await expect(
      readTreemap(Buffer.from('<html>Not found</html>')),
    ).toBeRejectedWith(
      StakalyticsDataError,
      'Stakalytics treemap is unreadable',
    )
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
    [7, { organisation: 'tiny', basis: 'asserted' }],
    [8, { organisation: 'celsius', basis: 'asserted' }],
  ])

  it('sums each frame by organisation, every basis together, oldest first', () => {
    const frames = summariseHistory(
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
    const [frame] = summariseHistory(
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
    const frames = summariseHistory(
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
    const frames = summariseHistory(
      [stake(0, 1, 0), stake(0, 4, 100), stake(1575, 1, 100)],
      boxes,
    )

    expect(frames.map((frame) => frame.companies)).toEqual([
      {},
      { bitmine: 100 },
    ])
  })

  it('throws a data error on a box that boxes.csv does not have', () => {
    expect(() => summariseHistory([stake(0, 99, 100)], boxes)).toThrow(
      StakalyticsDataError,
      'Stakalytics box is not described',
    )
  })

  it('throws a data error without a frame', () => {
    expect(() => summariseHistory([], boxes)).toThrow(
      StakalyticsDataError,
      'Stakalytics treemap is empty',
    )
  })
})

function stake(epoch: number, boxId: number, eth: number): BoxStake {
  return { epoch, boxId, eth }
}

async function* lines(values: string[]): AsyncGenerator<string> {
  yield* values
}

describe(coversHistory.name, () => {
  const frame = (epoch: number) => ({
    timestamp: slotStart(epoch * 32),
    epoch,
    totalEth: 1_000,
    companies: {},
  })
  const frames = [frame(0), frame(1_575), frame(3_150), frame(3_375)]

  it('accepts weekly frames from the first day on, and a last one within a week', () => {
    expect(coversHistory(frames, frame(0).timestamp)).toEqual(true)
    expect(coversHistory(frames, frame(2_000).timestamp)).toEqual(true)
  })

  it('rejects a history with over a week between two frames', () => {
    const holed = [frame(0), frame(1_575), frame(4_725)]

    expect(coversHistory(holed, frame(0).timestamp)).toEqual(false)
  })

  it('rejects a history that starts after the first day', () => {
    expect(coversHistory(frames.slice(1), frame(1_574).timestamp)).toEqual(
      false,
    )
  })
})
