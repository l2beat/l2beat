import { expect } from 'earl'
import { StakalyticsDataError } from './StakalyticsClient'
import {
  type Box,
  getOrganisation,
  isSameStake,
  readBoxes,
  toHistory,
} from './stakeFrames'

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
    ).toBeRejectedWith(StakalyticsDataError, 'Stakalytics box has no number')
  })
})

describe(getOrganisation.name, () => {
  const boxes = new Map<number, Box>([
    [1, { organisation: 'bitmine', basis: 'asserted' }],
    [2, { organisation: 'coinbase', basis: 'inferred' }],
    [3, { organisation: '', basis: 'inferred' }],
    [4, { organisation: 'kraken', basis: '' }],
    [5, { organisation: 'lido', basis: 'derived' }],
  ])

  it('has the organisation of a box, on any basis', () => {
    expect(getOrganisation(boxes, 1)).toEqual('bitmine')
    expect(getOrganisation(boxes, 2)).toEqual('coinbase')
  })

  it('has none for a box that nobody is counted for', () => {
    // No organisation, no basis, and one the page reads itself.
    expect(getOrganisation(boxes, 3)).toEqual(undefined)
    expect(getOrganisation(boxes, 4)).toEqual(undefined)
    expect(getOrganisation(boxes, 5)).toEqual(undefined)
  })

  it('throws a data error on a box that is not described', () => {
    expect(() => getOrganisation(boxes, 6)).toThrow(
      StakalyticsDataError,
      'Stakalytics box is not described',
    )
  })
})

describe(toHistory.name, () => {
  const frame = (epoch: number, companies: Record<string, number>) => ({
    epoch,
    totalEth: 10_000,
    companies: new Map(Object.entries(companies)),
  })

  it('keeps the organisations with 0.1% of the latest frame, at every frame', () => {
    const frames = toHistory([
      // Celsius was large and is gone; tiny grew to just under 0.1%.
      frame(100, { celsius: 9_000, bitmine: 5, tiny: 0 }),
      frame(200, { celsius: 0, bitmine: 10, tiny: 9 }),
    ])

    expect(frames.map((frame) => frame.companies)).toEqual([
      { bitmine: 5 },
      { bitmine: 10 },
    ])
    expect(frames.map((frame) => frame.totalEth)).toEqual([10_000, 10_000])
  })

  it('leaves an organisation out of a frame where it has no stake', () => {
    const frames = toHistory([
      frame(100, { bitmine: 0 }),
      frame(200, { bitmine: 100 }),
    ])

    expect(frames.map((frame) => frame.companies)).toEqual([
      {},
      { bitmine: 100 },
    ])
  })

  it('throws a data error without a frame', () => {
    expect(() => toHistory([])).toThrow(
      StakalyticsDataError,
      'Stakalytics history is empty',
    )
  })
})

describe(isSameStake.name, () => {
  it('holds for the same organisations with the same ETH, in any order', () => {
    expect(
      isSameStake({ bitmine: 10, coinbase: 5 }, { coinbase: 5, bitmine: 10 }),
    ).toEqual(true)
  })

  it('fails on another amount, and on an organisation only one has', () => {
    expect(isSameStake({ bitmine: 10 }, { bitmine: 11 })).toEqual(false)
    expect(isSameStake({ bitmine: 10 }, { bitmine: 10, coinbase: 5 })).toEqual(
      false,
    )
    expect(isSameStake({ bitmine: 10 }, { coinbase: 10 })).toEqual(false)
  })
})

async function* lines(values: string[]): AsyncGenerator<string> {
  yield* values
}
