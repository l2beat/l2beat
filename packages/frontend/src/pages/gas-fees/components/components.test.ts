import { expect } from 'earl'
import type { PriceOfSpeed } from '~/server/features/gas-fees/tipping/toPriceOfSpeed'
import { placeFlags } from './compare/placeFlags'
import { sortCostRows } from './costs/sortCostRows'
import { placeChips } from './tipping/placeChips'
import { getSpeedGain } from './tipping/speedGain'
import { tipBandOf } from './tipping/tipBands'

describe(placeChips.name, () => {
  it('puts a chip that would overlap one above it below the line', () => {
    const placed = placeChips(
      [
        { key: 'ours', x: 100, width: 60 },
        { key: 'a', x: 120, width: 60 },
        { key: 'b', x: 300, width: 60 },
      ],
      400,
    )
    expect(placed.map((p) => p.lane)).toEqual(['above', 'below', 'above'])
  })

  it('moves chips apart when more crowd than the lanes hold', () => {
    const placed = placeChips(
      [
        { key: 'ours', x: 190, width: 52 },
        { key: 'a', x: 189, width: 60 },
        { key: 'b', x: 227, width: 40 },
        { key: 'c', x: 222, width: 52 },
      ],
      288,
    )
    const widths = { ours: 52, a: 60, b: 40, c: 52 }
    for (const lane of ['above', 'below']) {
      const inLane = placed
        .filter((p) => p.lane === lane)
        .sort((x, y) => x.left - y.left)
      inLane.forEach((chip, i) => {
        const before = inLane[i - 1]
        if (!before) return
        const end = before.left + widths[before.key as keyof typeof widths]
        expect(chip.left >= end).toEqual(true)
      })
    }
  })

  it('keeps chips inside the track', () => {
    expect(placeChips([{ key: 'a', x: 395, width: 60 }], 400)[0]?.left).toEqual(
      340,
    )
  })
})

describe(getSpeedGain.name, () => {
  const speed = (
    fastSeconds: number | undefined,
    twoGweiSeconds: number,
    fastUsd = 0.03,
  ) =>
    ({
      comparisonTip: { gwei: 2, usd: 0.21, seconds: twoGweiSeconds },
      fastTip: { usd: fastUsd, seconds: fastSeconds },
    }) as PriceOfSpeed

  it('says how much sooner 2 gwei gets you in', () => {
    expect(getSpeedGain(speed(25, 17))).toEqual(
      expect.subset({ gain: '8s sooner', waits: '25s to 17s' }),
    )
  })

  it('says "no sooner" when 2 gwei does not help', () => {
    expect(getSpeedGain(speed(17.2, 16.8))?.waits).toEqual('17s either way')
    expect(getSpeedGain(speed(17, 19))).toEqual(
      expect.subset({ gain: 'no sooner', waits: '17s and 19s' }),
    )
  })

  it('needs both waits and a positive extra cost', () => {
    expect(getSpeedGain(speed(undefined, 17))).toEqual(undefined)
    expect(getSpeedGain(speed(25, 17, 0.5))).toEqual(undefined)
  })
})

describe(sortCostRows.name, () => {
  const row = (name: string, cost: number | null, isEthereum = false) => ({
    name,
    isEthereum,
    sortValues: { cost, cheaper: null, totalFees: 0 },
  })
  const rows = [
    row('a', 2),
    row('none', null),
    row('eth', 9, true),
    row('b', 1),
  ]

  it('keeps Ethereum first and a row without a value last, both ways', () => {
    const names = (desc: boolean) =>
      sortCostRows(rows, 'cost', desc).map((r) => r.name)
    expect(names(false)).toEqual(['eth', 'b', 'a', 'none'])
    expect(names(true)).toEqual(['eth', 'a', 'b', 'none'])
  })
})

describe(tipBandOf.name, () => {
  it('puts a tip on a bound in the band that starts there', () => {
    expect([0.1, 1, 2, 2.5].map(tipBandOf)).toEqual([
      'middle',
      'high',
      'high',
      undefined,
    ])
  })
})

describe(placeFlags.name, () => {
  it('steps flags that would collide down to the right', () => {
    const placed = placeFlags(
      [
        { x: 100, width: 60 },
        { x: 110, width: 200 },
        { x: 150, width: 200 },
      ],
      3,
    )
    expect(placed.map((f) => f.lane)).toEqual([2, 1, 0])
  })

  it('leaves a flag a dot when its line would cross a name', () => {
    const placed = placeFlags(
      [
        { x: 100, width: 60 },
        { x: 120, width: 200 },
        // Its name fits the top lane, but its line would run through the second name
        { x: 200, width: 60 },
      ],
      2,
    )
    expect(placed.map((f) => f.named)).toEqual([true, true, false])
  })

  it('keeps a dot off the names', () => {
    const placed = placeFlags(
      [
        { x: 100, width: 200 },
        { x: 150, width: undefined },
        { x: 400, width: undefined },
      ],
      1,
    )
    expect(placed.map((f) => f.lane)).toEqual([0, undefined, 0])
  })
})
